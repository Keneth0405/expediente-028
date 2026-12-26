import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,existsSync} from 'node:fs';
import {handle} from '../lib/game-server.ts';
import {MASTER_ROUTE,PUZZLES,assertRoute,normalize,validatePuzzle,CULPRIT} from '../lib/case-data.ts';
const sql=new DatabaseSync(':memory:');
sql.exec(readFileSync('tests/schema-sqlite.sql','utf8'));
const DB={prepare(query){function bind(...args){return {first:async()=>sql.prepare(query).get(...args)??null,all:async()=>({results:sql.prepare(query).all(...args)}),run:async()=>({meta:{changes:Number(sql.prepare(query).run(...args).changes)}})}}return {...bind(),bind};}};
const files=new Map(),BUCKET={put:async(k,stream,opts)=>files.set(k,{body:await new Response(stream).arrayBuffer(),httpMetadata:opts.httpMetadata}),get:async(k)=>files.get(k)??null};
const env={DB,BUCKET,ADMIN_PASSWORD:'test-only',SESSION_SECRET:'test-only-secret',ALBUM_MEDIA_KEY:'test-album-key'};
let cookie='';
async function call(action,{id='Diana-test',body,query='',admin=false,origin='https://test.invalid'}={}){
 const headers={origin};if(admin)headers.cookie=cookie;
 const options={headers,method:body===undefined?'GET':'POST'};
 if(body!==undefined){if(body instanceof FormData)options.body=body;else{headers['content-type']='application/json';options.body=JSON.stringify(body)}}
 const r=await handle(new Request('https://test.invalid/api/game?action='+action+query,options),env,id||undefined);
 return {status:r.status,data:r.headers.get('Content-Type')?.includes('application/json')?await r.json():await r.arrayBuffer(),cookie:r.headers.get('set-cookie')};
}
assertRoute(MASTER_ROUTE,PUZZLES);assert.equal(MASTER_ROUTE.length,28);assert.deepEqual(MASTER_ROUTE.slice(0,2),['12','06']);assert.equal(MASTER_ROUTE[8],'15');assert.equal(MASTER_ROUTE[9],'22');
assert.equal(PUZZLES.find(x=>x.id==='15').answer,'GAMBITO');
assert.equal((await call('state',{id:''})).status,401);
assert.equal((await call('puzzle',{query:'&id=12'})).status,403);
assert.equal((await call('album')).status,403);
assert.equal((await call('accuse',{body:{name:CULPRIT}})).status,403);
assert.equal((await call('admin-data')).status,403);
assert.equal((await call('admin-login',{id:'author',body:{password:'wrong'}})).status,403);
const auth=await call('admin-login',{id:'author',body:{password:env.ADMIN_PASSWORD}});assert.equal(auth.status,200);cookie=auth.cookie.split(';')[0];assert.ok(auth.cookie.includes('HttpOnly'));assert.ok(auth.cookie.includes('SameSite=Strict'));
let admin=await call('admin-data',{id:'author',admin:true});assert.equal(admin.status,200);assert.equal(admin.data.config.puzzles.length,28);
const originalAlbum=structuredClone(admin.data.config.album);assert.equal(originalAlbum.archive.length,79);
const legacy=structuredClone(admin.data.config);legacy.revision=3;legacy.route=legacy.route.slice(0,22);legacy.puzzles=legacy.puzzles.slice(0,22);legacy.album.book.dedication='TEST custom album';
sql.prepare('INSERT INTO game_config(id,value) VALUES (?,?)').run('main',JSON.stringify(legacy));
sql.prepare('INSERT INTO game_progress(id,step,started,updated,hints) VALUES (?,22,1,0,?)').run('Diana-test','{}');
const migrated=await call('admin-data',{id:'author',admin:true});assert.equal(migrated.data.config.puzzles.length,28);assert.equal(migrated.data.config.album.book.dedication,'TEST custom album');
assert.equal((await call('state')).data.step,0);assert.equal((await call('album')).status,403);
const fd=new FormData();fd.set('file',new File([new Uint8Array([255,216,255,217])],'test.jpg',{type:'image/jpeg'}));
const upload=await call('admin-upload',{id:'author',admin:true,body:fd});assert.equal(upload.status,200);
const key=upload.data.key;migrated.data.config.album.photos=[{key,caption:'Test photo'}];
assert.equal((await call('admin-save',{id:'author',admin:true,body:migrated.data.config})).status,200);
assert.equal((await call('media',{query:'&key='+key})).status,403);
const start=await call('start',{body:{}});assert.equal(start.status,200);assert.equal(start.data.current,'12');assert.equal(start.data.step,0);assert.equal(start.data.files.length,28);assert.equal(start.data.files.filter(x=>x.status==='available').length,28);
assert.equal((await call('state',{id:'other'})).data.started,false);
// Free access and nonsequential solves. Preserve the old sequential save if already started.
assert.notDeepEqual(start.data.files.map(x=>x.id),MASTER_ROUTE);assert.notDeepEqual(start.data.files.map(x=>x.id),[...MASTER_ROUTE].sort());
sql.prepare('INSERT INTO game_progress(id,step,started,updated,hints) VALUES (?,2,1,0,?)').run('existing-v4','{}');
assert.deepEqual((await call('state',{id:'existing'})).data.evidence.map(x=>x.id),MASTER_ROUTE.slice(0,2));
const extra=PUZZLES.find(p=>p.id==='28');assert.equal((await call('answer',{id:'existing',body:{id:extra.id,answer:extra.answer}})).data.correct,true);assert.deepEqual((await call('state',{id:'existing'})).data.evidence.map(x=>x.id),['12','06','28']);
const order=['28','15','12','06',...MASTER_ROUTE.filter(id=>!['28','15','12','06'].includes(id))];
for(let i=0;i<order.length;i++){
 const id=order[i],puzzle=PUZZLES.find(p=>p.id===id),p=await call('puzzle',{query:'&id='+id});
 assert.equal(p.status,200);assert.equal(p.data.solved,false);
 for(const field of ['answer','solution','hints','clue'])assert.ok(!(field in p.data.puzzle),field+' must not leak');
 assert.ok(p.data.puzzle.story.length>120);assert.equal(p.data.puzzle.mechanic.kind,puzzle.mechanic.kind);
 for(const im of puzzle.images??[])assert.ok(existsSync('public'+im.src));
 if(puzzle.mechanic.items)for(const item of puzzle.mechanic.items)if(item.image)assert.ok(existsSync('public'+item.image));
 const mechanicalOrder=puzzle.mechanic.kind==='order'||puzzle.mechanic.kind==='jigsaw';
 const payload={id,answer:puzzle.answer,interaction:mechanicalOrder?puzzle.solution:[],mechanics:{values:mechanicalOrder?[]:puzzle.solution}};
 assert.ok(validatePuzzle(puzzle,payload.answer,payload.interaction,payload.mechanics));
 if(i<27){assert.equal((await call('puzzle',{query:'&id='+order[i+1]})).status,200);assert.equal((await call('hint',{body:{id:order[i+1]}})).status,200);}
 assert.equal((await call('album')).status,403);
 assert.equal((await call('accuse',{body:{name:CULPRIT}})).status,403);
 const wrong=await call('answer',{body:{...payload,answer:'incorrecta'}});assert.equal(wrong.data.correct,false);
 const preview=await call('admin-preview',{id:'author',admin:true,body:{id}});assert.equal(preview.status,200);
 const trial=await call('admin-test',{id:'author',admin:true,body:payload});assert.equal(trial.data.correct,true);assert.equal((await call('state')).data.step,i);
 if(i===0){for(let h=1;h<=3;h++){const hint=await call('hint',{body:{id}});assert.equal(hint.data.level,h);assert.equal(hint.data.hints.length,h)}const read=await call('puzzle',{query:'&id='+id});assert.equal(read.data.shownHints.length,3);}
 const right=await call('answer',{body:{id,answer:' '+puzzle.answer.toLowerCase()+' '}});assert.equal(right.data.correct,true);assert.equal(right.data.token,puzzle.answer);assert.equal(right.data.state.step,i+1);assert.equal(right.data.state.current,null);
 assert.equal(right.data.state.files.filter(x=>x.status==='available').length,27-i,'all unsolved rooms remain accessible');
 assert.equal(right.data.state.files.filter(x=>x.status==='solved').length,i+1);
 assert.equal(right.data.state.evidence.at(-1).token,puzzle.answer);
 const reread=await call('puzzle',{query:'&id='+id});assert.equal(reread.data.solved,true);assert.equal(reread.data.clue,puzzle.clue);
 assert.equal((await call('state')).data.step,i+1);assert.equal((await call('answer',{body:payload})).status,403);
 console.log('PASS',i+1,id,puzzle.type);
}
const pre=await call('state');assert.equal(pre.data.readyForAccusation,true);assert.equal(pre.data.complete,false);assert.equal((await call('album')).status,403);assert.equal((await call('media',{query:'&key='+key})).status,403);
for(const name of ['Gabriel Moreau','Helena Varela','Tomás Bell y Gabriel Moreau']){const r=await call('accuse',{body:{name}});assert.equal(r.data.correct,false);assert.equal((await call('state')).data.readyForAccusation,true)}
assert.equal((await call('accuse',{body:{name:'  tomas bell  '}})).data.correct,true);
const done=await call('state');assert.equal(done.data.complete,true);assert.equal(done.data.step,28);
const album=await call('album');assert.equal(album.status,200);assert.deepEqual(album.data.culprits,[CULPRIT]);assert.equal(album.data.mediaKey,env.ALBUM_MEDIA_KEY);assert.deepEqual(album.data.album.archive,originalAlbum.archive);assert.equal(album.data.album.book.dedication,'TEST custom album');
assert.equal(album.data.album.gifts.length,7);assert.equal(album.data.album.birthdayLetters.length,6);assert.equal(album.data.album.photos[0].key,key);assert.equal((await call('media',{query:'&key='+key})).status,200);
assert.equal((await call('album',{id:'different-player'})).status,403);
admin=await call('admin-data',{id:'author',admin:true});assert.equal(admin.data.players.find(x=>x.id==='Diana-test-v4').step,29);
const edit=structuredClone(admin.data.config);edit.route.reverse();assert.equal((await call('admin-save',{id:'author',admin:true,body:edit})).status,400);
const bad=structuredClone(admin.data.config);bad.puzzles[0].answer='WRONG';assert.equal((await call('admin-save',{id:'author',admin:true,body:bad})).status,400);
assert.equal((await call('admin-reset',{id:'author',admin:true,body:{id:'Diana-test-v4'}})).status,200);assert.equal((await call('state')).data.step,0);assert.equal((await call('album')).status,403);
assert.equal(sql.prepare('SELECT step FROM game_progress WHERE id=?').get('Diana-test').step,22,'legacy save preserved');
assert.equal((await call('start',{body:{},origin:'https://forbidden.invalid'})).status,403);
console.log('PASS: all 28 open chapters, keyword-only, out-of-order progress, sole accusation, album lock, original album preservation, migration, replay and authorization.');

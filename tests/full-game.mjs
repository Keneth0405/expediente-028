import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handle } from '../lib/game-server.ts';
import { REQUIRED_EVIDENCE, SPOTS } from '../lib/exploration.ts';
import { straightPath,matchWord,remainingLetters } from '../lib/puzzle-mechanics.ts';
import { MASTER_ROUTE, PUZZLES, assertRoute, normalize, validatePuzzle } from '../lib/case-data.ts';
const sql=new DatabaseSync(':memory:');
sql.exec(readFileSync('tests/schema-sqlite.sql','utf8'));
const DB={prepare(query){function bind(...args){return {first:async()=>sql.prepare(query).get(...args)??null,all:async()=>({results:sql.prepare(query).all(...args)}),run:async()=>{const r=sql.prepare(query).run(...args);return {meta:{changes:Number(r.changes)}}}}}return {...bind(),bind};}};
const files=new Map();const BUCKET={put:async(k,stream,opts)=>files.set(k,{body:await new Response(stream).arrayBuffer(),httpMetadata:opts.httpMetadata}),get:async(k)=>files.get(k)??null};
const env={DB,BUCKET,ADMIN_PASSWORD:'testing-only-not-production',SESSION_SECRET:'test-HMAC-key-only',ALBUM_MEDIA_KEY:'test-album-key-only'};
const route='01 05 12 15 20 03 04 08 11 16 21 02 07 09 13 17 18 10 14 06 19 22'.split(' ');
const answers=['anillo','norte','llaves','servicio','cruz','legado','archivo','verdad','biblioteca','inventario','tomás bell','reloj','23:28','tomas','bell','firma','cómplice','gabriel','falsificado','lirio','acceso','gabriel moreau'];
const interactions={'07':[3,1,2,0],'14':[1,3,4],'19':[1,3,2,0]};
const wordPuzzle=PUZZLES.find(x=>x.id==='09'),foundWords={};
for(const w of wordPuzzle.words){const hits=new Map();const n=wordPuzzle.grid.join('').length;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const path=straightPath(a,b,wordPuzzle.grid[0].length,wordPuzzle.grid.length);if(matchWord(wordPuzzle.grid,wordPuzzle.words,path)===w)hits.set([...path].sort((x,y)=>x-y).join(','),path);}assert.equal(hits.size,1,w+' should occur exactly once');foundWords[w]=[...hits.values()][0];}
assert.equal(remainingLetters(wordPuzzle.grid,foundWords),'TOMAS');
const mechanicsFor=id=>({words:id==='09'?foundWords:undefined,language:id==='08'?[0,1]:undefined,crossword:id==='13'?['#CLUB####','####ECO##','PAPEL####','####LLAVE']:undefined,usedEvidence:REQUIRED_EVIDENCE[id]??[]});
assert.deepEqual(MASTER_ROUTE,route);assertRoute(route,PUZZLES);
let cookie='';
async function call(action,{id='Diana-test',body,query='',admin=false,origin='https://test.invalid'}={}){
 const headers={'origin':origin};if(id)headers['oai-authenticated-user-id']=id;if(admin)headers.cookie=cookie;
 let options={headers,method:body===undefined?'GET':'POST'};
 if(body!==undefined){if(body instanceof FormData)options.body=body;else{headers['content-type']='application/json';options.body=JSON.stringify(body);}}
 const r=await handle(new Request('https://test.invalid/api/game?action='+action+query,options),env,id||undefined);
 let data=r.headers.get('Content-Type')?.includes('application/json')?await r.json():await r.arrayBuffer();
 return {status:r.status,data,cookie:r.headers.get('set-cookie')};
}
assert.equal((await call('state',{id:''})).status,401);
assert.equal((await call('puzzle',{query:'&id=01'})).status,403);
assert.equal((await call('album')).status,403);
assert.equal((await call('admin-data')).status,403);
assert.equal((await call('discover',{body:{id:'frame'}})).status,403);
assert.equal((await call('admin-login',{id:'author',body:{password:'wrong'}})).status,403);
const auth=await call('admin-login',{id:'author',body:{password:env.ADMIN_PASSWORD}});assert.equal(auth.status,200);cookie=auth.cookie.split(';')[0];assert.ok(auth.cookie.includes('HttpOnly'));assert.ok(auth.cookie.includes('SameSite=Strict'));
assert.equal((await call('admin-data',{id:'Diana-test',admin:true})).status,403);
let admin=await call('admin-data',{id:'author',admin:true});assert.equal(admin.status,200);assert.equal(admin.data.config.puzzles.length,22);assert.equal(admin.data.config.album.archive.length,79);assert.equal(admin.data.mediaKey,env.ALBUM_MEDIA_KEY);
const fd=new FormData();fd.set('file',new File([new Uint8Array([255,216,255,217])],'test.jpg',{type:'image/jpeg'}));
const upload=await call('admin-upload',{id:'author',admin:true,body:fd});assert.equal(upload.status,200);let key=upload.data.key;
admin.data.config.album.photos=[{key,caption:'Fotografía de prueba'}];assert.equal((await call('admin-save',{id:'author',admin:true,body:admin.data.config})).status,200);
assert.equal((await call('media',{query:'&key='+key})).status,403);
const legacy=structuredClone(admin.data.config);delete legacy.revision;const oldWord=legacy.puzzles.find(x=>x.id==='09');oldWord.grid=['INVALIDO'];sql.prepare('UPDATE game_config SET value=? WHERE id=?').run(JSON.stringify(legacy),'main');const migrated=await call('admin-data',{id:'author',admin:true});assert.deepEqual(migrated.data.config.puzzles.find(x=>x.id==='09').grid,wordPuzzle.grid);
const start=await call('start',{body:{}});assert.equal(start.status,200);assert.equal(start.data.current,'01');assert.equal(start.data.step,0);assert.equal(start.data.files.filter(x=>x.status==='available').length,1);
assert.equal(start.data.inventory.length,0);assert.ok(!('mediaKey' in start.data));assert.equal((await call('discover',{body:{id:'paper'}})).status,403);
const hidden=await call('discover',{body:{id:'frame'}});assert.equal(hidden.status,200);assert.equal(hidden.data.item.id,'frame');assert.equal((await call('state')).data.inventory.length,1);
await call('discover',{body:{id:'frame'}});assert.equal((await call('state')).data.inventory.length,1);
const hiddenLetter=await call('discover',{body:{id:'reverse'}});assert.equal(hiddenLetter.status,200);
const placements=start.data.files.map(x=>x.id);
assert.notDeepEqual(placements,route);assert.deepEqual((await call('state')).data.files.map(x=>x.id),placements);
for(let i=0;i<route.length;i++){
 const id=route[i],p=await call('puzzle',{query:'&id='+id});assert.equal(p.status,200);assert.ok(!('answer' in p.data.puzzle));assert.ok(!('hints' in p.data.puzzle));assert.ok(!('sequence' in p.data.puzzle));assert.equal(p.data.solved,false);assert.ok(!('languageAnswers' in p.data.puzzle));assert.ok(!('crosswordSolution' in p.data.puzzle));assert.ok(p.data.puzzle.story.length>150);assert.ok(p.data.puzzle.letter.length>150);
 if(i<21){const next=route[i+1];assert.equal((await call('puzzle',{query:'&id='+next})).status,403);assert.equal((await call('answer',{body:{id:next,answer:answers[i+1],interaction:interactions[next]}})).status,403);}
 const required=REQUIRED_EVIDENCE[id]??[];
 const prior=route.slice(0,i);
 const discoverable=SPOTS.filter(s=>required.includes(s.id)&&s.requires.every(r=>prior.includes(r))&&(!s.puzzle||s.puzzle===id||prior.includes(s.puzzle)));
 for(const spot of discoverable){const currentState=(await call('state')).data;if(!currentState.inventory.some(it=>it.id===spot.id)){const rejected=await call('answer',{body:{id,answer:answers[i],interaction:interactions[id],mechanics:mechanicsFor(id)}});assert.equal(rejected.data.correct,false);assert.match(rejected.data.message,/Falta recuperar/);const d=await call('discover',{body:{id:spot.id}});assert.equal(d.status,200);}}
 if(required.length){const bad=await call('answer',{body:{id,answer:answers[i],interaction:interactions[id],mechanics:{...mechanicsFor(id),usedEvidence:[]}}});assert.equal(bad.data.correct,false);assert.match(bad.data.message,/mesa de investigación/);}
 if(['08','09','13'].includes(id)){const bad=await call('answer',{body:{id,answer:answers[i],interaction:interactions[id],mechanics:{usedEvidence:required}}});assert.equal(bad.data.correct,false);}
 const preview=await call('admin-preview',{id:'author',admin:true,body:{id}});assert.equal(preview.status,200);
 const trial=await call('admin-test',{id:'author',admin:true,body:{id,answer:answers[i],interaction:interactions[id],mechanics:mechanicsFor(id)}});assert.equal(trial.data.correct,true);assert.equal((await call('state')).data.step,i);
 const wrong=await call('answer',{body:{id,answer:'incorrecta',interaction:interactions[id]}});assert.equal(wrong.status,200);assert.equal(wrong.data.correct,false);assert.equal((await call('state')).data.step,i);
 if(interactions[id]){const wrongOrder=await call('answer',{body:{id,answer:answers[i],interaction:[]}});assert.equal(wrongOrder.data.correct,false);}
 if(i===0){for(let level=1;level<=3;level++){const hint=await call('hint',{body:{id}});assert.equal(hint.data.level,level);assert.equal(hint.data.hints.length,level);}assert.equal((await call('hint',{body:{id:route[1]}})).status,403);}
 const right=await call('answer',{body:{id,answer:'  '+answers[i].toUpperCase()+'  ',interaction:interactions[id],mechanics:mechanicsFor(id)}});assert.equal(right.status,200);assert.equal(right.data.correct,true);assert.equal(right.data.state.step,i+1);assert.equal(right.data.state.current,route[i+1]??null);
 if(i===0){assert.ok(right.data.state.inventory.some(x=>x.id==='ring'));const drawer=await call('discover',{body:{id:'drawer'}});assert.equal(drawer.status,200);}
 const resumed=await call('state');assert.equal(resumed.data.step,i+1);assert.equal(resumed.data.files.filter(x=>x.status==='solved').length,i+1);assert.deepEqual(resumed.data.files.map(x=>x.id),placements);assert.equal(resumed.data.files.filter(x=>x.status==='available').length,i===21?0:1);
 assert.equal((await call('puzzle',{query:'&id='+id})).data.solved,true);
 if(i<21)assert.equal((await call('album')).status,403);
 console.log('PASS',id,'→',route[i+1]??'FINAL');
}
const album=await call('album');assert.equal(album.status,200);assert.equal(album.data.album.photos[0].key,key);assert.equal(album.data.culprits.length,2);assert.equal(album.data.album.archive.filter(x=>x.kind==='photo').length,54);assert.equal(album.data.album.archive.filter(x=>x.kind==='video').length,25);assert.equal(album.data.album.gifts.length,7);assert.equal(album.data.album.birthdayLetters.length,6);assert.ok(album.data.album.archive.every(x=>x.message));assert.equal(album.data.mediaKey,env.ALBUM_MEDIA_KEY);assert.equal((await call('media',{query:'&key='+key})).status,200);
assert.equal((await call('state',{id:'different-player'})).data.step,0);assert.equal((await call('album',{id:'different-player'})).status,403);
admin=await call('admin-data',{id:'author',admin:true});assert.equal(admin.data.players.find(x=>x.id==='Diana-test').step,22);
const edited=structuredClone(admin.data.config);[edited.route[1],edited.route[2]]=[edited.route[2],edited.route[1]];assert.equal((await call('admin-save',{id:'author',admin:true,body:edited})).status,400);
const bad=structuredClone(admin.data.config);bad.puzzles[0].answer=bad.puzzles[1].answer;assert.equal((await call('admin-save',{id:'author',admin:true,body:bad})).status,400);
assert.equal((await call('admin-reset',{id:'Diana-test',body:{id:'Diana-test'}})).status,403);
assert.equal((await call('admin-reset',{id:'author',admin:true,body:{id:'Diana-test'}})).status,200);assert.equal((await call('state')).data.step,0);assert.equal((await call('album')).status,403);
assert.equal((await call('media',{query:'&key='+key})).status,403);
assert.equal((await call('start',{body:{},origin:'https://forbidden.invalid'})).status,403);
console.log('PASS: complete route, normalization, wrong answers, locked endpoints, deterministic order, hints, persistent SQLite progress, admin login, authorization, uploads, private album, reset.');

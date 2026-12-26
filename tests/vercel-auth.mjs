import assert from 'node:assert/strict';
import {createHmac,randomUUID} from 'node:crypto';
import {makePlayerToken,validToken,isPlayerToken,handleVercel} from '../lib/vercel-auth.ts';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(readFileSync('tests/schema-sqlite.sql','utf8'));
const DB={prepare(query){function bind(...args){return {first:async()=>sqlite.prepare(query).get(...args)??null,all:async()=>({results:sqlite.prepare(query).all(...args)}),run:async()=>({meta:{changes:Number(sqlite.prepare(query).run(...args).changes)}})}}return {...bind(),bind};}};
const env={DB,PLAYER_PASSWORD:'test-player-secret',ADMIN_PASSWORD:'test-author-secret',SESSION_SECRET:'test-signature-secret',ALBUM_MEDIA_KEY:'test-key'};
let player='',author='';
async function req(action,{body,cookie,header}={}){
 const headers={origin:'https://test.invalid','Content-Type':'application/json'};if(cookie)headers.cookie=cookie;if(header)headers['oai-authenticated-user-id']=header;
 return handleVercel(new Request('https://test.invalid/api/game?action='+action,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body)}),env);
}
assert.ok(isPlayerToken(makePlayerToken(env.SESSION_SECRET),env.SESSION_SECRET));
assert.ok(!isPlayerToken(makePlayerToken('other'),env.SESSION_SECRET));
assert.ok(!isPlayerToken(makePlayerToken(env.SESSION_SECRET,Date.now()-1000),env.SESSION_SECRET));
// No URL token or password is needed: state issues a private, signed browser cookie.
async function direct(cookie,header){
 const r=await req('state',{cookie,header});
 assert.equal(r.status,200);
 const set=r.headers.get('set-cookie');assert.ok(set?.includes('HttpOnly'));assert.ok(set.includes('Secure'));assert.ok(set.includes('SameSite=Strict'));assert.ok(set.includes('Path=/'));
 assert.match(r.headers.get('cache-control'),/no-store/);
 const state=await r.json();assert.equal(state.started,false);assert.ok(state.draftScope.startsWith('p-'));assert.ok(!state.mediaKey);
 return {cookie:set.split(';')[0],id:state.draftScope};
}
const first=await direct(undefined,'spoofed-user');player=first.cookie;
const second=await direct();
assert.notEqual(first.id,second.id);assert.notEqual(player,second.cookie);
assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM game_progress').get().n,0,'viewing the home page must not create a DB progress row');
assert.equal((await req('album')).status,401);
assert.equal((await req('start',{body:{}})).status,401);
assert.equal((await req('admin-invite',{body:{}})).status,403);
const auth=await req('admin-login',{body:{password:env.ADMIN_PASSWORD}});assert.equal(auth.status,200);author=auth.headers.get('set-cookie').split(';')[0];assert.ok(author.startsWith('exp028_admin='));
const data=await req('admin-data',{cookie:author});assert.equal(data.status,200);assert.equal((await data.json()).config.puzzles.length,28);
assert.equal((await req('admin-invite',{cookie:author,body:{}})).status,410);
assert.equal((await req('album',{cookie:player})).status,403);
assert.equal((await req('admin-data',{cookie:player})).status,403);
assert.equal((await req('start',{body:{},cookie:player})).status,200);
const resumed=await req('state',{cookie:player});assert.equal(resumed.status,200);const progress=await resumed.json();assert.equal(progress.started,true);assert.equal(progress.draftScope,first.id);assert.equal(progress.step,0);assert.ok(!progress.mediaKey);assert.equal(resumed.headers.get('set-cookie'),null);
assert.equal((await req('start',{body:{},cookie:second.cookie})).status,200);
assert.equal((await req('answer',{body:{id:'12',answer:'LIRIO'},cookie:player})).status,200);
assert.equal((await (await req('state',{cookie:player})).json()).step,1);
assert.equal((await (await req('state',{cookie:second.cookie})).json()).step,0);
assert.equal((await req('admin-data',{cookie:player+'; '+author+'bad'})).status,403);
const replacement=await direct(player+'invalid');assert.notEqual(replacement.id,first.id);
assert.equal((await req('album',{cookie:player+'invalid'})).status,401);
// Existing assigned links can still recover their original identity.
const legacyId='p-'+randomUUID(),expiry=Date.now()+86400000;const signature=createHmac('sha256',env.SESSION_SECRET).update(legacyId+'.'+expiry).digest('hex');
const oldToken=legacyId+'.'+expiry+'.'+signature;
const redirected=await handleVercel(new Request('https://test.invalid/api/game?action=invite&token='+oldToken),env);
assert.equal(redirected.status,303);assert.equal(redirected.headers.get('location'),'/');
const oldCookie=redirected.headers.get('set-cookie').split(';')[0];
assert.equal((await req('start',{body:{},cookie:oldCookie})).status,200);
const renewed=await req('state',{cookie:oldCookie}),renewedState=await renewed.json();
assert.equal(renewedState.started,true);assert.equal(renewedState.draftScope,legacyId+'-v4');assert.ok(renewed.headers.get('set-cookie'),'near-expiry session renews');
const invalid=await handleVercel(new Request('https://test.invalid/api/game?action=invite&token=invalid'),env);
assert.equal(invalid.status,303);assert.equal(invalid.headers.get('location'),'/');assert.equal(invalid.headers.get('set-cookie'),null);
const authorBrowser=await req('state',{cookie:author});assert.equal(authorBrowser.status,200);assert.ok(authorBrowser.headers.get('set-cookie').startsWith('exp028_play='));
assert.equal((await req('admin-data',{cookie:author})).status,200);
console.log('PASS: direct entry, automatic private browser session, isolated saved progress, legacy link recovery, renewal, independent admin authentication, album gating.');

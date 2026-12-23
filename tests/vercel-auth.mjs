import assert from 'node:assert/strict';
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
assert.equal((await req('state',{header:'spoofed-user'})).status,401);
assert.equal((await req('album')).status,401);
assert.equal((await req('admin-invite',{body:{}})).status,403);
const auth=await req('admin-login',{body:{password:env.ADMIN_PASSWORD}});assert.equal(auth.status,200);author=auth.headers.get('set-cookie').split(';')[0];assert.ok(author.startsWith('exp028_admin='));
const data=await req('admin-data',{cookie:author});assert.equal(data.status,200);assert.equal((await data.json()).config.puzzles.length,22);
async function invite(){
 const result=await req('admin-invite',{cookie:author,body:{}});assert.equal(result.status,200);
 const {url}=await result.json();const response=await handleVercel(new Request(url),env);assert.equal(response.status,303);assert.equal(response.headers.get('location'),'/');
 assert.ok(response.headers.get('set-cookie').includes('HttpOnly'));return response.headers.get('set-cookie').split(';')[0];
}
player=await invite();const second=await invite();assert.notEqual(second,player);
assert.equal((await req('state',{cookie:player})).status,200);
assert.equal((await req('album',{cookie:player})).status,403);
assert.equal((await req('admin-data',{cookie:player})).status,403);
assert.equal((await req('state',{cookie:author})).status,401);
assert.equal((await req('start',{body:{},cookie:player})).status,200);
assert.ok(!(await (await req('state',{cookie:player})).json()).mediaKey);assert.equal((await (await req('state',{cookie:player})).json()).started,true);assert.equal((await (await req('state',{cookie:second})).json()).started,false);assert.equal((await req('state',{cookie:player+'invalid'})).status,401);
assert.equal((await req('admin-data',{cookie:player+'; '+author+'bad'})).status,403);
console.log('PASS: Vercel passwordless player isolation, independent author session, cookie signatures, album gating, spoofed header rejection.');

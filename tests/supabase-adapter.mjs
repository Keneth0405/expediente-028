import assert from 'node:assert/strict';
import {supabaseRuntime} from '../lib/supabase-store.ts';
import {readFileSync} from 'node:fs';
const sql=readFileSync('supabase/01-install.sql','utf8');
const server=readFileSync('lib/game-server.ts','utf8')+readFileSync('lib/vercel-auth.ts','utf8');
const adapter=readFileSync('lib/supabase-store.ts','utf8');
const queries=[...new Set([...server.matchAll(/\.prepare\('([^']+)'\)/g)].map(x=>x[1]))];
assert.ok(queries.length>=14);
const calls=[];
const fetchOriginal=globalThis.fetch;
globalThis.fetch=async(url,options)=>{
 const headers=new Headers(options.headers);
 assert.equal(headers.get('apikey'),'server-test-key');
 calls.push({url,method:options.method,body:options.body});
 if(url.includes('/rpc/')){
  const body=JSON.parse(options.body);
  assert.ok(sql.includes("when '"+body.p_op+"' then"),'RPC operation is defined in SQL');
  return Response.json({rows:[{id:'fixture',step:0}],changes:1});
 }
 return new Response(new Uint8Array([255,216,255,217]),{headers:{'Content-Type':'image/jpeg'}});
};
try{
 const env=supabaseRuntime({SUPABASE_URL:'https://test.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'server-test-key'});
 for(const q of queries)assert.equal((await env.DB.prepare(q).bind('test',1,'{}').run()).meta.changes,1);
 const stored=await env.BUCKET.put('fixture',new Response(new Uint8Array([255,216,255,217])).body,{httpMetadata:{contentType:'image/jpeg'}});
 const fetched=await env.BUCKET.get('fixture');assert.equal(fetched.httpMetadata.contentType,'image/jpeg');
 assert.ok(calls.some(c=>c.url.includes('/storage/v1/object/expediente-028-privado/')));
 assert.throws(()=>env.DB.prepare('SELECT password FROM confidential'));
 assert.match(sql,/revoke all on function public\.exp028_execute\(text,jsonb\) from public, anon, authenticated/);
 assert.match(sql,/grant execute on function public\.exp028_execute\(text,jsonb\) to service_role/);
 console.log('PASS: Supabase RPC mapping, allowlist, service-only SQL configuration and private Storage adapter (mock HTTP).');
}finally{globalThis.fetch=fetchOriginal;}

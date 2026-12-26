import type {GameDatabase, GameBucket, BoundQuery, Runtime} from './runtime-types.ts';
/** A narrow allowlist: no arbitrary SQL is accepted by the database RPC. */
const OPS:Record<string,string>={
 'SELECT value FROM game_config WHERE id=?':'config_get',
 'SELECT * FROM game_progress WHERE id=?':'progress_get',
 'INSERT OR IGNORE INTO game_progress (id,step,started,updated,hints) VALUES (?,0,0,?,?)':'progress_insert',
 'SELECT count,until FROM admin_attempts WHERE id=?':'attempt_get',
 'INSERT INTO admin_attempts(id,count,until) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET count=excluded.count, until=excluded.until':'attempt_set',
 'DELETE FROM admin_attempts WHERE id=?':'attempt_delete',
 'SELECT id,step,started,updated FROM game_progress ORDER BY updated DESC':'players',
 'SELECT COUNT(*) AS n FROM game_progress WHERE step>0':'progress_count',
 'INSERT INTO game_config (id,value) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value':'config_set',
 'DELETE FROM game_progress WHERE id=?':'progress_delete',
 'UPDATE game_progress SET started=1,updated=? WHERE id=?':'progress_start',
 'UPDATE game_progress SET discoveries=?,updated=? WHERE id=?':'discoveries_set',
 'UPDATE game_progress SET hints=?,updated=? WHERE id=?':'hints_set',
 'UPDATE game_progress SET discoveries=?,step=step+1,updated=? WHERE id=? AND step=? AND started=1':'progress_resolve',
 'UPDATE game_progress SET step=step+1,updated=? WHERE id=? AND step=? AND started=1':'progress_advance'
};
export function supabaseRuntime(env:NodeJS.ProcessEnv=process.env):Runtime{
 const url=env.SUPABASE_URL?.replace(/\/+$/,''),secret=env.SUPABASE_SERVICE_ROLE_KEY,bucket=env.SUPABASE_MEDIA_BUCKET??'expediente-028-privado';
 const base:Runtime={ADMIN_PASSWORD:env.ADMIN_PASSWORD,PLAYER_PASSWORD:env.PLAYER_PASSWORD,SESSION_SECRET:env.SESSION_SECRET,ALBUM_MEDIA_KEY:env.ALBUM_MEDIA_KEY};
 if(!url||!secret)return base;
 const headers={apikey:secret,Authorization:'Bearer '+secret};
 const authHeaders=secret.startsWith('sb_secret_')?{apikey:secret}:headers;
 async function rpc(op:string,args:unknown[]){
  const req=await fetch(url+'/rest/v1/rpc/exp028_execute',{method:'POST',headers:{...authHeaders,'Content-Type':'application/json'},body:JSON.stringify({p_op:op,p_args:args}),cache:'no-store'});
  if(!req.ok)throw Error('Error de base de datos ('+req.status+'). Comprueba el SQL y la clave de Supabase.');
  return await req.json() as {rows:Record<string,unknown>[];changes:number};
 }
 const DB:GameDatabase={prepare(query){
  const op=OPS[query];if(!op)throw new Error('Operación de base de datos no reconocida');
  function bind(...args:unknown[]):BoundQuery{return {
   first:async <T=Record<string,unknown>>()=>((await rpc(op,args)).rows[0]??null) as T|null,
   all:async <T=Record<string,unknown>>()=>({results:(await rpc(op,args)).rows as T[]}),
   run:async()=>({meta:{changes:(await rpc(op,args)).changes}})
  };}
  return {...bind(),bind};
 }};
 const objectUrl=(key:string)=>url+'/storage/v1/object/'+encodeURIComponent(bucket)+'/'+encodeURIComponent(key);
 const BUCKET:GameBucket={
  async put(key,stream,options){const content=await new Response(stream).arrayBuffer();const r=await fetch(objectUrl(key),{method:'POST',headers:{...authHeaders,'Content-Type':options.httpMetadata.contentType,'x-upsert':'false'},body:content,cache:'no-store'});if(!r.ok)throw Error('Error al guardar archivo privado ('+r.status+')');},
  async get(key){const r=await fetch(objectUrl(key),{headers:authHeaders,cache:'no-store'});if(r.status===404||r.status===400)return null;if(!r.ok)throw Error('Error al leer archivo privado ('+r.status+')');return {body:r.body,httpMetadata:{contentType:r.headers.get('content-type')??'application/octet-stream'}};}
 };
 return {...base,DB,BUCKET};
}

import {createHmac,createHash,timingSafeEqual} from 'node:crypto';
import {handle} from './game-server.ts';
import type {Runtime} from './runtime-types.ts';
const json=(body:unknown,status=200,headers:Record<string,string>={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...headers}});
const mac=(secret:string,message:string)=>createHmac('sha256',secret).update(message).digest('hex');
const digest=(s:string)=>createHash('sha256').update(s).digest();
const equal=(a:string,b:string)=>timingSafeEqual(digest(a),digest(b));
const AUTHOR='exp028-author';
const PLAYER='diana';
const cookie=(req:Request,name:string)=>req.headers.get('cookie')?.match(new RegExp('(?:^|;\\s*)'+name+'=([^;]+)'))?.[1];
export function validToken(value:string|undefined,secret:string|undefined,subject:string):boolean{
 if(!secret||!value)return false;
 const [expiry,signature,other]=value.split('.');
 if(other||!/^\d{10,16}$/.test(expiry??'')||!signature||Number(expiry)<Date.now())return false;
 return equal(signature,mac(secret,subject+'.'+expiry));
}
export function isPlayerToken(value:string|undefined,secret:string|undefined){return validToken(value,secret,PLAYER);}
export function makePlayerToken(secret:string,expiry=Date.now()+30*86400000){return expiry+'.'+mac(secret,PLAYER+'.'+expiry);}
export async function handleVercel(req:Request,env:Runtime):Promise<Response>{
 const url=new URL(req.url),action=url.searchParams.get('action')??'state';
 if(req.method==='POST'&&req.headers.get('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Origen no permitido.'},403);
 if(action==='player-login'){
   if(req.method!=='POST')return json({error:'Método no permitido.'},405);
   if(!env.DB||!env.PLAYER_PASSWORD||!env.SESSION_SECRET)return json({error:'Falta configurar el acceso privado. Consulta las variables de Vercel.'},503);
   try{
     const key='exp028-player-login', db=env.DB;
     const attempt=await db.prepare('SELECT count,until FROM admin_attempts WHERE id=?').bind(key).first<{count:number;until:number}>();
     if(attempt&&attempt.until>Date.now()&&attempt.count>=5)return json({error:'Demasiados intentos. Vuelve en 15 minutos.'},429);
     const b=await req.json();
     if(typeof b.password!=='string'||b.password.length>250||!equal(b.password,env.PLAYER_PASSWORD)){
       await db.prepare('INSERT INTO admin_attempts(id,count,until) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET count=excluded.count, until=excluded.until').bind(key,attempt&&attempt.until>Date.now()?attempt.count+1:1,Date.now()+900000).run();
       return json({error:'La clave no es correcta.'},403);
     }
     await db.prepare('DELETE FROM admin_attempts WHERE id=?').bind(key).run();
     return json({ok:true},200,{'Set-Cookie':'exp028_player='+makePlayerToken(env.SESSION_SECRET)+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=2592000'});
   }catch(e){console.error('Player login failed:',e instanceof Error?e.message:'unknown');return json({error:'No se pudo iniciar la sesión. Comprueba Supabase.'},503);}
 }
 if(action==='player-logout'&&req.method==='POST')return json({ok:true},200,{'Set-Cookie':'exp028_player=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'});
 // The author identity is derived only on the server. The underlying handler verifies its signed cookie.
 if(action.startsWith('admin-'))return handle(req,env,AUTHOR);
 if(action==='media'&&validToken(cookie(req,'exp028_admin'),env.SESSION_SECRET,AUTHOR))return handle(req,env,AUTHOR);
 if(!isPlayerToken(cookie(req,'exp028_player'),env.SESSION_SECRET))return json({error:'Introduce tu clave de investigación.'},401);
 return handle(req,env,PLAYER);
}

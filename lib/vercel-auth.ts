import {createHmac,createHash,timingSafeEqual,randomUUID} from 'node:crypto';
import {handle} from './game-server.ts';
import type {Runtime} from './runtime-types.ts';
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const mac=(secret:string,message:string)=>createHmac('sha256',secret).update(message).digest('hex');
const digest=(s:string)=>createHash('sha256').update(s).digest();
const equal=(a:string,b:string)=>timingSafeEqual(digest(a),digest(b));
const AUTHOR='exp028-author';
const cookie=(req:Request,name:string)=>req.headers.get('cookie')?.match(new RegExp('(?:^|;\\s*)'+name+'=([^;]+)'))?.[1];
export function validToken(value:string|undefined,secret:string|undefined,subject:string):boolean{
 if(!secret||!value)return false;
 const [expiry,signature,other]=value.split('.');
 return !other&&/^\d{10,16}$/.test(expiry??'')&&!!signature&&Number(expiry)>Date.now()&&equal(signature,mac(secret,subject+'.'+expiry));
}
export function isPlayerToken(value:string|undefined,secret:string|undefined){return validToken(value,secret,'diana');}
export function makePlayerToken(secret:string,expiry=Date.now()+30*86400000){return expiry+'.'+mac(secret,'diana.'+expiry);}
function identity(value:string|undefined,secret:string){
 const [id,expiry,signature,extra]=(value??'').split('.');
 return !extra&&/^p-[a-f0-9-]{36}$/.test(id)&&validToken(expiry+'.'+signature,secret,id)?id:undefined;
}
// A browser gets a signed, opaque identity automatically, without exposing a token in its URL.
const YEAR=365*86400000;
function playerSession(secret:string,id='p-'+randomUUID()){
 const expiry=Date.now()+YEAR;
 return id+'.'+expiry+'.'+mac(secret,id+'.'+expiry);
}
function playerCookie(token:string){
 const seconds=Math.max(0,Math.floor((Number(token.split('.')[1])-Date.now())/1000));
 return 'exp028_play='+token+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='+seconds;
}
function withSession(response:Response,token:string){
 const headers=new Headers(response.headers);
 headers.append('Set-Cookie',playerCookie(token));
 headers.set('Vary','Cookie');
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}
export async function handleVercel(req:Request,env:Runtime):Promise<Response>{
 const url=new URL(req.url),action=url.searchParams.get('action')??'state';
 if(req.method==='POST'&&req.headers.get('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Origen no permitido.'},403);
 if(action==='admin-invite'){
   if(req.method!=='POST')return json({error:'Método no permitido.'},405);
   if(!env.SESSION_SECRET||!validToken(cookie(req,'exp028_admin'),env.SESSION_SECRET,AUTHOR))return json({error:'Acceso de autor requerido.'},403);
   return json({error:'Las nuevas invitaciones ya no son necesarias. Comparte la dirección principal del juego.'},410);
 }
 if(action.startsWith('admin-'))return handle(req,env,AUTHOR);
 if(action==='media'&&validToken(cookie(req,'exp028_admin'),env.SESSION_SECRET,AUTHOR))return handle(req,env,AUTHOR);
 if(!env.SESSION_SECRET)return json({error:'Falta configurar la sesión segura de Vercel.'},503);
 // Preserve already-issued links for recovering an older browser's game.
 if(action==='invite'&&req.method==='GET'){
   const token=url.searchParams.get('token')??'';
   if(!identity(token,env.SESSION_SECRET))return new Response(null,{status:303,headers:{Location:'/','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
   return new Response(null,{status:303,headers:{Location:'/', 'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Set-Cookie':playerCookie(token)}});
 }
 const playToken=cookie(req,'exp028_play'),id=identity(playToken,env.SESSION_SECRET);
 if(id){
   const response=await handle(req,env,id);
   // Renew approaching expiration while retaining the same saved progress.
   if(action==='state'&&req.method==='GET'&&response.ok&&Number(playToken!.split('.')[1])-Date.now()<90*86400000)return withSession(response,playerSession(env.SESSION_SECRET,id));
   return response;
 }
 if(isPlayerToken(cookie(req,'exp028_player'),env.SESSION_SECRET))return handle(req,env,'diana');
 // The welcome screen asks for state first. No database progress row is created
 // until the player starts, and media/answer endpoints cannot bootstrap a session.
 if(action==='state'&&req.method==='GET'){
   const newId='p-'+randomUUID(),token=playerSession(env.SESSION_SECRET,newId);
   const response=await handle(req,env,newId);
   return response.ok?withSession(response,token):response;
 }
 return json({error:'Vuelve a abrir la página principal para iniciar o recuperar tu partida.'},401);
}

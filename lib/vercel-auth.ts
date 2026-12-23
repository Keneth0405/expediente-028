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
export async function handleVercel(req:Request,env:Runtime):Promise<Response>{
 const url=new URL(req.url),action=url.searchParams.get('action')??'state';
 if(req.method==='POST'&&req.headers.get('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Origen no permitido.'},403);
 if(action==='admin-invite'){
   if(req.method!=='POST')return json({error:'Método no permitido.'},405);
   if(!env.SESSION_SECRET||!validToken(cookie(req,'exp028_admin'),env.SESSION_SECRET,AUTHOR))return json({error:'Acceso de autor requerido.'},403);
   const id='p-'+randomUUID(),expiry=Date.now()+365*86400000;
   // The invitation is a signed bearer link, not a password. It can be reopened to resume this game.
   const token=id+'.'+expiry+'.'+mac(env.SESSION_SECRET,id+'.'+expiry);
   return json({url:url.origin+'/api/game?action=invite&token='+encodeURIComponent(token)});
 }
 if(action.startsWith('admin-'))return handle(req,env,AUTHOR);
 if(action==='media'&&validToken(cookie(req,'exp028_admin'),env.SESSION_SECRET,AUTHOR))return handle(req,env,AUTHOR);
 if(!env.SESSION_SECRET)return json({error:'Falta configurar la sesión segura de Vercel.'},503);
 if(action==='invite'&&req.method==='GET'){
   const token=url.searchParams.get('token')??'';
   if(!identity(token,env.SESSION_SECRET))return new Response(null,{status:303,headers:{Location:'/?invitation=invalid','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
   const expiry=Number(token.split('.')[1]),seconds=Math.max(0,Math.floor((expiry-Date.now())/1000));
   return new Response(null,{status:303,headers:{Location:'/', 'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Set-Cookie':'exp028_play='+token+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='+seconds}});
 }
 const id=identity(cookie(req,'exp028_play'),env.SESSION_SECRET);
 if(id)return handle(req,env,id);
 if(isPlayerToken(cookie(req,'exp028_player'),env.SESSION_SECRET))return handle(req,env,'diana');
 return json({error:'Abre el enlace personal que te ha enviado el autor. No necesitas contraseña.',invitationRequired:true},401);
}

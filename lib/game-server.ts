import {MASTER_ROUTE,PUZZLES,DEFAULT_ALBUM,assertRoute,normalize,validatePuzzle,publicPuzzle,publicSuspects,validAccusation,CULPRIT,type Puzzle} from './case-data.ts';
import {STORY,GIFTS} from './story.ts';
import {ARCHIVE_MEDIA,type ArchiveMedia} from './archive-media.ts';
import {BIRTHDAY_LETTERS,birthdayMessage} from './birthday.ts';
import {ALBUM_FINAL_LETTER,ALBUM_LAST_LETTER,ALBUM_BIRTHDAY_LETTERS,ALBUM_PHOTO_MESSAGES,DEFAULT_BOOK,type BookSettings} from './album-content.ts';
import type {Runtime,GameDatabase} from './runtime-types.ts';
type GameConfig={revision?:number;legacyLetters?:{title:string;text:string}[];route:string[];puzzles:Puzzle[];album:typeof DEFAULT_ALBUM & {archive:ArchiveMedia[];gifts:typeof GIFTS;birthdayLetters:typeof BIRTHDAY_LETTERS;book?:BookSettings}};
type Progress={id:string;step:number;started:number;updated:number;hints:string;discoveries:string};
const legacyTitles={"01": "La primera carta", "05": "Las cosas que guardamos", "12": "La mentira perfecta", "15": "El registro de las llaves", "20": "El inventario de los recuerdos", "03": "Seis personas, seis mentiras", "04": "La última voluntad", "08": "Las palabras que olvidamos", "11": "El guardián de los recuerdos", "16": "El archivo olvidado", "21": "El asesino", "02": "La habitación que no debía abrirse", "07": "Las 11:28", "09": "La biblioteca", "13": "El nombre detrás de la tinta", "17": "La firma del doctor", "18": "El último testimonio", "10": "Una carta que no era para él", "14": "Dos verdades", "06": "El jardín de los secretos", "19": "La reconstrucción", "22": "El segundo responsable"} as Record<string,string>;
const legacyLetters=['01','05','12','15','20','03','04','08','11','16','21','02','07','09','13','17','18','10','14','06','19','22'].filter(id=>STORY[id]?.letter).map(id=>({title:legacyTitles[id],text:STORY[id].letter}));
const defaults=():GameConfig=>({revision:4,route:[...MASTER_ROUTE],puzzles:structuredClone(PUZZLES),legacyLetters,album:{...structuredClone(DEFAULT_ALBUM),archive:ARCHIVE_MEDIA.map((a,i)=>({...a,message:a.kind==='photo'?ALBUM_PHOTO_MESSAGES[i]??birthdayMessage(i):'Un instante que podemos volver a vivir juntos.'})),gifts:GIFTS,birthdayLetters:ALBUM_BIRTHDAY_LETTERS,book:structuredClone(DEFAULT_BOOK),finalLetter:ALBUM_FINAL_LETTER,lastLetter:ALBUM_LAST_LETTER,timeline:[{date:'Los primeros meses',text:'Cartas, flores y pequeños detalles que celebran lo nuestro.'},{date:'Seis meses',text:'Un rincón para guardar cartas y recuerdos.'},{date:'Ocho meses',text:'Un rompecabezas para seguir construyendo juntos.'},{date:'Primer aniversario',text:'Una carta sobre elegirnos y crecer juntos.'}]}});
const json=(body:unknown,status=200,headers:Record<string,string>={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...headers}});
const fail=(error:string,status=400)=>json({error},status);
const bytes=(s:string)=>new TextEncoder().encode(s);
const hex=(buf:ArrayBuffer)=>Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('');
async function digest(s:string){return hex(await crypto.subtle.digest('SHA-256',bytes(s)));}
async function sign(secret:string,s:string){const k=await crypto.subtle.importKey('raw',bytes(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await crypto.subtle.sign('HMAC',k,bytes(s)));}
function equal(a:string,b:string){if(a.length!==b.length)return false;let n=0;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return n===0;}
async function admin(req:Request,env:Runtime,userId:string){
 if(!env.SESSION_SECRET)return false;
 const token=req.headers.get('cookie')?.match(/(?:^|;\s*)exp028_admin=([^;]+)/)?.[1]; if(!token)return false;
 const [expiry,mac]=token.split('.');if(!expiry||!mac||!/^\d+$/.test(expiry)||Number(expiry)<Date.now())return false;
 return equal(mac,await sign(env.SESSION_SECRET,userId+'.'+expiry));
}
async function readConfig(db:GameDatabase):Promise<GameConfig>{
 const r=await db.prepare('SELECT value FROM game_config WHERE id=?').bind('main').first<{value:string}>(),d=defaults();if(!r)return d;
 const old=JSON.parse(r.value) as GameConfig;
 const oldAlbum=old.album;
 if(old.revision===4)return {...d,...old,album:{...d.album,...oldAlbum}};
 // New investigation is intentionally independent of the original 22-chapter save.
 // Preserve all customized album content and original collected romantic letters.
 return {...d,legacyLetters:old.puzzles?.filter(p=>p.letter).map(p=>({title:p.title,text:p.letter!}))??d.legacyLetters,album:{...d.album,...oldAlbum}};

}
async function getProgress(db:GameDatabase,id:string):Promise<Progress>{return (await db.prepare('SELECT * FROM game_progress WHERE id=?').bind(id).first<Progress>())??{id,step:0,started:0,updated:0,hints:'{}',discoveries:'[]'};}
async function ensureProgress(db:GameDatabase,id:string){await db.prepare('INSERT OR IGNORE INTO game_progress (id,step,started,updated,hints) VALUES (?,0,0,?,?)').bind(id,Date.now(),'{}').run();}
// V4 stored only a sequential step. Preserve those chapters on first open.
function solvedIds(c:GameConfig,p:Progress):string[]{
 const count=Math.min(p.step,28);
 try{const raw=JSON.parse(p.discoveries);if(Array.isArray(raw)&&raw.length===count&&new Set(raw).size===count&&raw.every(id=>c.route.includes(id)))return raw;}catch{}
 return c.route.slice(0,count);
}
// A filing order independent of both chronology and the suggested clue trail.
const CARD_ORDER=['12','04','19','02','25','15','09','23','01','17','28','05','21','08','26','14','03','20','10','27','06','24','11','18','07','22','16','13'];
function state(c:GameConfig,p:Progress){
 const step=Math.min(p.step,28),solved=solvedIds(c,p);
 return {draftScope:p.id,started:!!p.started,step,current:step===0?c.route[0]:null,complete:p.step===29,readyForAccusation:step===28&&p.step===28,
 files:CARD_ORDER.map(id=>{const x=c.puzzles.find(q=>q.id===id)!;return {id,title:x.title,type:x.type,image:x.images?.[0]?.src,status:solved.includes(id)?'solved':'available'};}),
 evidence:solved.map(id=>{const x=c.puzzles.find(p=>p.id===id)!;return {id,title:x.title,clue:x.clue,token:x.answer};}),
 suspects:publicSuspects(solved),hints:JSON.parse(p.hints),requirements:[]};
}
function check(puzzle:Puzzle,b:any){
 if(typeof b.answer!=='string'||b.answer.length>180||!validatePuzzle(puzzle,b.answer))return {correct:false,message:'La palabra de paso no coincide. Revisa el documento, las pistas y el resultado final.'};
 return {correct:true,clue:puzzle.clue,token:puzzle.answer};
}
function validateConfig(c:GameConfig){
 assertRoute(c.route,c.puzzles);
 for(const p of c.puzzles){
 const base=PUZZLES.find(x=>x.id===p.id)!;
 if(['answer','solution','mechanic','title'].some(k=>JSON.stringify((p as any)[k])!==JSON.stringify((base as any)[k])))throw Error('La mecánica, el título y la clave de '+p.id+' se mantienen fijos para proteger la ruta.');
 if(!p.intro||!p.document||!p.prompt||!p.clue||!Array.isArray(p.hints)||p.hints.length!==3||p.hints.some(h=>!h))throw Error('Completa todos los campos y las tres pistas de cada capítulo.');
 }
 if(!c.album||!Array.isArray(c.album.photos)||!Array.isArray(c.album.letters)||!Array.isArray(c.album.music)||!Array.isArray(c.album.timeline)||typeof c.album.finalLetter!=='string'||typeof c.album.lastLetter!=='string')throw Error('Álbum inválido.');
 if(c.album.book){const b=c.album.book;if(![b.title,b.subtitle,b.recipient,b.from,b.dedication,b.startDate,b.coverPhotoId].every(x=>typeof x==='string')||!b.title.trim()||!b.recipient.trim()||!b.from.trim()||(b.startDate&&!/^\d{4}-\d{2}-\d{2}$/.test(b.startDate)))throw Error('Completa los datos del libro.');for(const k of ['reasons','wishes','openWhen','dates','coupons'] as const){if(!Array.isArray(b[k])||!b[k].length||b[k].length>24||b[k].some(n=>typeof n.title!=='string'||typeof n.text!=='string'))throw Error('Revisa las tarjetas de '+k+'.');}}
 if(c.album.music.some(m=>m.url&&!/^https:\/\//i.test(m.url)))throw Error('Usa enlaces HTTPS para las canciones.');
}
export async function handle(req:Request,env:Runtime,trustedUser?:string){
 const db=env.DB,uid=trustedUser;
 if(!uid)return fail('Inicia sesión para acceder a esta investigación privada.',401);
 if(!db)return fail('El almacenamiento aún no está configurado.',503);
 const url=new URL(req.url),action=url.searchParams.get('action')??'state';
 const isWrite=req.method==='POST';
 if(req.method!=='GET'&&!isWrite)return fail('Método no permitido.',405);
 // Same-origin checks protect private mutations; the auth cookie is additionally SameSite=Strict.
 if(isWrite && req.headers.get('origin') && req.headers.get('origin')!==url.origin)return fail('Origen no permitido.',403);
 try{
 const c=await readConfig(db);const playerId=uid+'-v4';let p=await getProgress(db,playerId);
 const body=async()=>await req.json() as any;
 if(action==='admin-login'&&isWrite){
  if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET)return fail('El autor debe configurar las credenciales privadas antes de entrar.',503);
  const attempt=await db.prepare('SELECT count,until FROM admin_attempts WHERE id=?').bind(uid).first<{count:number;until:number}>();
  if(attempt&&attempt.until>Date.now()&&attempt.count>=5)return fail('Demasiados intentos. Vuelve en 15 minutos.',429);
  const b=await body();if(typeof b.password!=='string'||!equal(await digest(b.password),await digest(env.ADMIN_PASSWORD))){
    const count=attempt&&attempt.until>Date.now()?attempt.count+1:1;
    await db.prepare('INSERT INTO admin_attempts(id,count,until) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET count=excluded.count, until=excluded.until').bind(uid,count,Date.now()+900000).run();
    return fail('Contraseña incorrecta.',403);
  }
  await db.prepare('DELETE FROM admin_attempts WHERE id=?').bind(uid).run();
  const expiry=Date.now()+8*3600000,mac=await sign(env.SESSION_SECRET,uid+'.'+expiry);
  return json({ok:true},200,{'Set-Cookie':'exp028_admin='+expiry+'.'+mac+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800'});
 }
 if(action==='admin-logout'&&isWrite)return json({ok:true},200,{'Set-Cookie':'exp028_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'});
 if(action.startsWith('admin-')){
  if(!await admin(req,env,uid))return fail('Acceso de autor requerido.',403);
  if(action==='admin-data'&&!isWrite){const players=await db.prepare('SELECT id,step,started,updated FROM game_progress ORDER BY updated DESC').all();return json({config:c,players:players.results.filter((x:any)=>x.id.endsWith('-v4')),mediaKey:env.ALBUM_MEDIA_KEY});}
  if((action==='admin-preview'||action==='admin-test')&&isWrite){
   const b=await body(),idx=c.route.indexOf(b.id);
   if(idx<0)return fail('Expediente desconocido.');
   const fixed=c.puzzles.find(x=>x.id===b.id)!;
   const puzzle=b.puzzle?.id===b.id?{...fixed,...b.puzzle}:fixed;
   const simulated={id:'preview',step:idx,started:1,updated:0,hints:'{}',discoveries:'[]'};
   const model=state(c,simulated);
   if(action==='admin-preview')return json({puzzle:publicPuzzle(puzzle),state:model,hints:puzzle.hints,answer:puzzle.answer});
   const checked=check(puzzle,b);
   return json(checked.correct?{...checked,state:state(c,{...simulated,step:idx+1})}:checked);
  }
  if(action==='admin-save'&&isWrite){
   const b=await body() as GameConfig;b.revision=4;validateConfig(b);
   const changed=JSON.stringify(c.route)!==JSON.stringify(b.route);
   if(changed){const existing=await db.prepare('SELECT COUNT(*) AS n FROM game_progress WHERE step>0').first<{n:number}>();if(existing?.n)return fail('Reinicia las partidas antes de cambiar la ruta.',409);}
   await db.prepare('INSERT INTO game_config (id,value) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value').bind('main',JSON.stringify(b)).run();return json({ok:true});
  }
  if(action==='admin-reset'&&isWrite){const b=await body();if(typeof b.id!=='string')return fail('Selecciona una partida.');await db.prepare('DELETE FROM game_progress WHERE id=?').bind(b.id).run();return json({ok:true});}
  if(action==='admin-upload'&&isWrite){
   if(!env.BUCKET)return fail('El almacén privado no está disponible.',503);
   const form=await req.formData();const file=form.get('file');if(!(file instanceof File)||file.size>4*1024*1024||!['image/jpeg','image/png','image/webp','image/gif','audio/mpeg','audio/mp4','audio/wav','audio/ogg','audio/x-wav'].includes(file.type))return fail('Archivo no permitido. Usa JPG, PNG, WEBP, GIF, MP3, M4A, WAV u OGG de hasta 4 MB.');
   const key=crypto.randomUUID();await env.BUCKET.put(key,file.stream(),{httpMetadata:{contentType:file.type}});return json({key,type:file.type,name:file.name});
  }
  return fail('Operación desconocida.',404);
 }
 if(action==='state'&&!isWrite)return json(state(c,p));
 if(action==='start'&&isWrite){await ensureProgress(db,playerId);await db.prepare('UPDATE game_progress SET started=1,updated=? WHERE id=?').bind(Date.now(),playerId).run();return json(state(c,await getProgress(db,playerId)));}
 if(action==='puzzle'&&!isWrite){
  const id=url.searchParams.get('id')??'',index=c.route.indexOf(id);
  if(!p.started||index<0)return fail('Expediente no disponible.',403);
  const puzzle=c.puzzles.find(x=>x.id===id)!,solved=solvedIds(c,p).includes(id);return json({puzzle:publicPuzzle(puzzle),solved,clue:solved?puzzle.clue:undefined,token:solved?puzzle.answer:undefined,shownHints:puzzle.hints.slice(0,JSON.parse(p.hints)[id]??0)});
 }
 if(action==='hint'&&isWrite){
  const b=await body(),index=c.route.indexOf(b.id);if(!p.started||index<0)return fail('Expediente no disponible.',403);
  const puzzle=c.puzzles.find(x=>x.id===b.id)!;const used=JSON.parse(p.hints);const next=Math.min(3,(used[b.id]??0)+1);used[b.id]=next;
  await db.prepare('UPDATE game_progress SET hints=?,updated=? WHERE id=?').bind(JSON.stringify(used),Date.now(),playerId).run();return json({level:next,hints:puzzle.hints.slice(0,next)});
 }
 if(action==='answer'&&isWrite){
  const b=await body();const solved=solvedIds(c,p);if(!p.started||!c.route.includes(b.id)||solved.includes(b.id)||p.step>=28)return fail('Este expediente ya está archivado o no está disponible.',403);
  const puzzle=c.puzzles.find(x=>x.id===b.id)!;
  const checked=check(puzzle,b);if(!checked.correct)return json(checked);
  const r=await db.prepare('UPDATE game_progress SET discoveries=?,step=step+1,updated=? WHERE id=? AND step=? AND started=1').bind(JSON.stringify([...solved,b.id]),Date.now(),playerId,p.step).run();
  if(r.meta.changes!==1)return fail('La partida cambió. Actualiza el expediente.',409);
  p=await getProgress(db,playerId);return json({...checked,state:state(c,p)});
 }
 if(action==='accuse'&&isWrite){
  const b=await body();
  if(!p.started||p.step!==28)return fail('Completa los 28 desafíos antes de reunir a los sospechosos.',403);
  if(typeof b.name!=='string'||b.name.length>100||!validAccusation(b.name))return json({correct:false,message:'La acusación no se sostiene con todas las pruebas. Revisa el móvil, la custodia de la llave, las coartadas y la impresión.'});
  const r=await db.prepare('UPDATE game_progress SET step=step+1,updated=? WHERE id=? AND step=? AND started=1').bind(Date.now(),playerId,p.step).run();
  if(r.meta.changes!==1)return fail('La partida cambió. Actualiza la página.',409);
  return json({correct:true,state:state(c,await getProgress(db,playerId))});
 }
 if(action==='album'&&!isWrite){
  if(p.step!==29)return fail('El último legado permanece sellado.',403);
  return json({album:c.album,mediaKey:env.ALBUM_MEDIA_KEY,culprits:[CULPRIT],letters:c.legacyLetters??legacyLetters});
 }
 if(action==='media'&&!isWrite){
  const key=url.searchParams.get('key')??'';
  if(!/^[a-f0-9-]{36}$/.test(key))return fail('Archivo no encontrado.',404);
  const author=await admin(req,env,uid);
  const inAlbum=c.album.photos.some(x=>x.key===key)||c.album.music.some(x=>x.key===key);
  const puzzleIndex=c.route.findIndex(id=>c.puzzles.find(x=>x.id===id)?.media===key);
  if(!author&&!(p.step===29&&inAlbum)&&!(p.started&&puzzleIndex>=0))return fail('Archivo privado.',403);
  const obj=await env.BUCKET?.get(key);if(!obj)return fail('Archivo no encontrado.',404);
  return new Response(obj.body,{headers:{'Content-Type':obj.httpMetadata?.contentType??'application/octet-stream','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }
 return fail('Operación desconocida.',404);
 }catch(e){console.error('Game request failed:',action,e instanceof Error?e.message:String(e));return fail(action==='admin-save'&&e instanceof Error?e.message:'No se pudo completar la operación. Inténtalo nuevamente.',action==='admin-save'?400:500);}
}

import {MASTER_ROUTE,PUZZLES,DEFAULT_ALBUM,assertRoute,normalize,validatePuzzle,publicPuzzle,publicSuspects,type Puzzle} from './case-data.ts';
import {STORY,EXPANDED_FINAL,EXPANDED_LAST,GIFTS} from './story.ts';
import {ARCHIVE_MEDIA,type ArchiveMedia} from './archive-media.ts';
import {exploration,SPOTS,evidenceRequirements} from './exploration.ts';
import {BIRTHDAY_LETTERS,birthdayMessage} from './birthday.ts';
import {ALBUM_FINAL_LETTER,ALBUM_LAST_LETTER,ALBUM_BIRTHDAY_LETTERS,ALBUM_PHOTO_MESSAGES,DEFAULT_BOOK,type BookSettings} from './album-content.ts';
import type {Runtime,GameDatabase} from './runtime-types.ts';
type GameConfig={revision?:number;route:string[];puzzles:Puzzle[];album:typeof DEFAULT_ALBUM & {archive:ArchiveMedia[];gifts:typeof GIFTS;birthdayLetters:typeof BIRTHDAY_LETTERS;book?:BookSettings}};
type Progress={id:string;step:number;started:number;updated:number;hints:string;discoveries:string};
const defaults=():GameConfig=>({revision:3,route:[...MASTER_ROUTE],puzzles:PUZZLES.map(p=>({...structuredClone(p),...STORY[p.id]})),album:{...structuredClone(DEFAULT_ALBUM),archive:ARCHIVE_MEDIA.map((a,i)=>({...a,message:a.kind==='photo'?ALBUM_PHOTO_MESSAGES[i]??birthdayMessage(i):'Un instante que podemos volver a vivir juntos.'})),gifts:GIFTS,birthdayLetters:ALBUM_BIRTHDAY_LETTERS,book:structuredClone(DEFAULT_BOOK),finalLetter:ALBUM_FINAL_LETTER,lastLetter:ALBUM_LAST_LETTER,timeline:[{date:'Los primeros meses',text:'Cartas, flores y pequeños detalles que celebran lo nuestro.'},{date:'Seis meses',text:'Un rincón para guardar cartas y recuerdos.'},{date:'Ocho meses',text:'Un rompecabezas para seguir construyendo juntos.'},{date:'Primer aniversario',text:'Una carta sobre elegirnos y crecer juntos.'}]}});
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
 return {...d,...old,revision:3,puzzles:old.puzzles.map(p=>{
 const base=d.puzzles.find(x=>x.id===p.id)!;
 const repaired=['08','09','13'].includes(p.id)&&old.revision!==3;
 return {...p,story:p.story??base.story,letter:p.letter===PUZZLES.find(x=>x.id===p.id)?.letter?base.letter:p.letter??base.letter,...(repaired?{type:base.type,document:base.document,prompt:base.prompt,answer:base.answer,hints:base.hints,grid:base.grid,words:base.words,languages:base.languages,languageAnswers:base.languageAnswers,crossword:base.crossword,crosswordSolution:base.crosswordSolution}: {})};
 }),album:{...d.album,...old.album,archive:(old.album.archive??d.album.archive).map((a,i)=>({...a,message:(!a.message||a.message===birthdayMessage(i))?(d.album.archive.find(x=>x.id===a.id)?.message??'Un recuerdo muy especial.'):a.message})),gifts:old.album.gifts??d.album.gifts,birthdayLetters:old.album.birthdayLetters?(old.album.birthdayLetters.map(l=>{const i=BIRTHDAY_LETTERS.findIndex(x=>x.title===l.title&&x.text===l.text);return i>=0?ALBUM_BIRTHDAY_LETTERS[i]:l;})):d.album.birthdayLetters,book:{...DEFAULT_BOOK,...old.album.book},finalLetter:(old.album.finalLetter===DEFAULT_ALBUM.finalLetter||old.album.finalLetter===EXPANDED_FINAL)?d.album.finalLetter:old.album.finalLetter,lastLetter:(old.album.lastLetter===DEFAULT_ALBUM.lastLetter||old.album.lastLetter===EXPANDED_LAST)?d.album.lastLetter:old.album.lastLetter,timeline:old.album.timeline.length?old.album.timeline:d.album.timeline}};
}
async function getProgress(db:GameDatabase,id:string):Promise<Progress>{return (await db.prepare('SELECT * FROM game_progress WHERE id=?').bind(id).first<Progress>())??{id,step:0,started:0,updated:0,hints:'{}',discoveries:'[]'};}
async function ensureProgress(db:GameDatabase,id:string){await db.prepare('INSERT OR IGNORE INTO game_progress (id,step,started,updated,hints) VALUES (?,0,0,?,?)').bind(id,Date.now(),'{}').run();}
function displayOrder(id:string,ids:string[]){
 let hash=2166136261;for(const c of id)hash=Math.imul(hash^c.charCodeAt(0),16777619);
 const shuffled=[...ids].sort();for(let i=shuffled.length-1;i>0;i--){hash=(Math.imul(hash,1664525)+1013904223)>>>0;let j=hash%(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}return shuffled;
}
function state(c:GameConfig,p:Progress){
 const solved=c.route.slice(0,p.step),current=c.route[p.step]??null;
 return {started:!!p.started,step:p.step,current,complete:p.step===22,files:displayOrder(p.id,c.puzzles.map(x=>x.id)).map(id=>{const x=c.puzzles.find(p=>p.id===id)!;const status=solved.includes(id)?'solved':id===current?'available':'locked';return {id,title:status==='locked'?'Expediente sellado':x.title,type:status==='locked'?'Reservado':x.type,status};}),evidence:solved.map(id=>{const x=c.puzzles.find(p=>p.id===id)!;return {id,title:x.title,clue:x.clue,letter:x.letter};}),suspects:publicSuspects(solved),hints:JSON.parse(p.hints),requirements:current?evidenceRequirements(current,solved,JSON.parse(p.discoveries??'[]')):[],...exploration(solved,current,JSON.parse(p.discoveries??'[]'))};
}
function check(puzzle:Puzzle,b:any,requirements:ReturnType<typeof evidenceRequirements>){
 const missing=requirements.filter(x=>!x.found);
 if(missing.length)return {correct:false,message:'Falta recuperar: '+missing.map(x=>x.name).join(', ')+'. Explora la mansión o el reverso de los documentos.'};
 if(requirements.some(x=>!Array.isArray(b.mechanics?.usedEvidence)||!b.mechanics.usedEvidence.includes(x.id)))return {correct:false,message:'Coloca todas las evidencias requeridas en la mesa de investigación.'};
 if(typeof b.answer!=='string'||b.answer.length>180||!validatePuzzle(puzzle,b.answer,b.interaction,b.mechanics??{}))return {correct:false,message:'La hipótesis o el ejercicio no coincide con las pruebas. Completa todo el desafío y vuelve a intentarlo.'};
 return {correct:true,clue:puzzle.clue};
}
function validateConfig(c:GameConfig){
 assertRoute(c.route,c.puzzles);
 if(JSON.stringify(c.route)!==JSON.stringify(MASTER_ROUTE))throw Error('La ruta maestra de los 22 expedientes está fijada.');
 for(const p of c.puzzles){
 const base=PUZZLES.find(x=>x.id===p.id)!;
 // Fixed mechanical data must agree with the tested solution; the author can edit narration, clues and letters.
 if(['08','09','13'].includes(p.id)&&(['answer','grid','words','languages','languageAnswers','crossword','crosswordSolution'].some(k=>JSON.stringify((p as any)[k])!==JSON.stringify((base as any)[k]))))throw Error('La solución interactiva de '+p.id+' está fijada para evitar conexiones rotas.');
 if(!p.title||!p.intro||!p.document||!p.prompt||!p.clue||!Array.isArray(p.hints)||p.hints.length!==3||p.hints.some(h=>!h))throw Error('Completa todos los campos y las tres pistas de cada expediente.');
 if(p.options&&!p.options.some(o=>normalize(o)===normalize(p.answer)))throw Error('La respuesta debe estar incluida en las opciones del expediente '+p.id+'.');
 if(p.sequence&&(!p.items||new Set(p.sequence).size!==p.sequence.length||p.sequence.some(x=>!Number.isInteger(x)||x<0||x>=p.items!.length)))throw Error('Secuencia inválida: '+p.id);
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
 const c=await readConfig(db);let p=await getProgress(db,uid);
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
  if(action==='admin-data'&&!isWrite){const players=await db.prepare('SELECT id,step,started,updated FROM game_progress ORDER BY updated DESC').all();return json({config:c,players:players.results,mediaKey:env.ALBUM_MEDIA_KEY});}
  if((action==='admin-preview'||action==='admin-test')&&isWrite){
   const b=await body(),idx=c.route.indexOf(b.id);
   if(idx<0)return fail('Expediente desconocido.');
   const fixed=c.puzzles.find(x=>x.id===b.id)!;
   const puzzle=b.puzzle?.id===b.id?{...fixed,...b.puzzle}:fixed;
   const solved=c.route.slice(0,idx),found=SPOTS.filter(s=>s.requires.every(r=>solved.includes(r))&&(!s.puzzle||c.route.indexOf(s.puzzle)<=idx)).map(s=>s.id).filter(id=>!Array.isArray(b.missing)||!b.missing.includes(id));
   const simulated={id:'preview',step:idx,started:1,updated:0,hints:'{}',discoveries:JSON.stringify(found)};
   const model=state(c,simulated);
   if(action==='admin-preview')return json({puzzle:publicPuzzle(puzzle),state:model,hints:puzzle.hints,answer:puzzle.answer});
   const checked=check(puzzle,b,model.requirements);
   return json(checked.correct?{...checked,state:state(c,{...simulated,step:idx+1})}:checked);
  }
  if(action==='admin-save'&&isWrite){
   const b=await body() as GameConfig;b.revision=3;validateConfig(b);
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
 if(action==='start'&&isWrite){await ensureProgress(db,uid);await db.prepare('UPDATE game_progress SET started=1,updated=? WHERE id=?').bind(Date.now(),uid).run();return json(state(c,await getProgress(db,uid)));}
 if(action==='puzzle'&&!isWrite){
  const id=url.searchParams.get('id')??'',index=c.route.indexOf(id);
  if(!p.started||index<0||index>p.step)return fail('Este expediente sigue sellado.',403);
  const puzzle=c.puzzles.find(x=>x.id===id)!;return json({puzzle:publicPuzzle(puzzle),solved:index<p.step,clue:index<p.step?puzzle.clue:undefined});
 }
 if(action==='discover'&&isWrite){
 const b=await body(),spot=SPOTS.find(s=>s.id===b.id),solved=c.route.slice(0,p.step);
 if(!p.started||!spot||!spot.requires.every(r=>solved.includes(r))||(spot.puzzle&&c.route.indexOf(spot.puzzle)>p.step))return fail('Todavía no puedes abrir este escondite.',403);
 const found=JSON.parse(p.discoveries??'[]') as string[];
 if(!found.includes(spot.id)){found.push(spot.id);await db.prepare('UPDATE game_progress SET discoveries=?,updated=? WHERE id=?').bind(JSON.stringify(found),Date.now(),uid).run();}
 return json({state:state(c,await getProgress(db,uid)),item:{id:spot.id,name:spot.name,icon:spot.icon,detail:spot.detail,source:spot.source,targets:spot.targets}});
 }
 if(action==='hint'&&isWrite){
  const b=await body(),index=c.route.indexOf(b.id);if(!p.started||index<0||index>p.step)return fail('Expediente bloqueado.',403);
  const puzzle=c.puzzles.find(x=>x.id===b.id)!;const used=JSON.parse(p.hints);const next=Math.min(3,(used[b.id]??0)+1);used[b.id]=next;
  await db.prepare('UPDATE game_progress SET hints=?,updated=? WHERE id=?').bind(JSON.stringify(used),Date.now(),uid).run();return json({level:next,hints:puzzle.hints.slice(0,next)});
 }
 if(action==='answer'&&isWrite){
  const b=await body();if(!p.started||c.route[p.step]!==b.id)return fail('Este expediente no es el siguiente disponible.',403);
  const puzzle=c.puzzles.find(x=>x.id===b.id)!;
  const checked=check(puzzle,b,evidenceRequirements(puzzle.id,c.route.slice(0,p.step),JSON.parse(p.discoveries??'[]')));if(!checked.correct)return json(checked);
  const r=await db.prepare('UPDATE game_progress SET step=step+1,updated=? WHERE id=? AND step=? AND started=1').bind(Date.now(),uid,p.step).run();
  if(r.meta.changes!==1)return fail('La partida cambió. Actualiza el expediente.',409);
  p=await getProgress(db,uid);return json({correct:true,clue:puzzle.clue,state:state(c,p)});
 }
 if(action==='album'&&!isWrite){
  if(p.step!==22)return fail('El último legado permanece sellado.',403);
  return json({album:c.album,mediaKey:env.ALBUM_MEDIA_KEY,culprits:['Tomás Bell','Gabriel Moreau'],letters:c.puzzles.filter(p=>p.letter).map(p=>({title:p.title,text:p.letter}))});
 }
 if(action==='media'&&!isWrite){
  const key=url.searchParams.get('key')??'';
  if(!/^[a-f0-9-]{36}$/.test(key))return fail('Archivo no encontrado.',404);
  const author=await admin(req,env,uid);
  const inAlbum=c.album.photos.some(x=>x.key===key)||c.album.music.some(x=>x.key===key);
  const puzzleIndex=c.route.findIndex(id=>c.puzzles.find(x=>x.id===id)?.media===key);
  if(!author&&!(p.step===22&&inAlbum)&&!(p.started&&puzzleIndex>=0&&puzzleIndex<=p.step))return fail('Archivo privado.',403);
  const obj=await env.BUCKET?.get(key);if(!obj)return fail('Archivo no encontrado.',404);
  return new Response(obj.body,{headers:{'Content-Type':obj.httpMetadata?.contentType??'application/octet-stream','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }
 return fail('Operación desconocida.',404);
 }catch(e){console.error('Game request failed:',action,e instanceof Error?e.message:String(e));return fail(action==='admin-save'&&e instanceof Error?e.message:'No se pudo completar la operación. Inténtalo nuevamente.',action==='admin-save'?400:500);}
}

"use client";
import React,{useEffect,useState} from 'react';
import {Camera,Film,X,Play,ChevronLeft,ChevronRight,LockKeyhole} from 'lucide-react';
export type PrivateAsset={id:string;kind:'photo'|'video';caption:string;message?:string;mime:string;bytes:number};
export function Media({asset,mediaKey}:{asset:PrivateAsset;mediaKey?:string}){
 const [url,setUrl]=useState(''),[error,setError]=useState('');
 useEffect(()=>{let alive=true,blobUrl='';setUrl('');setError('');const controller=new AbortController();
 async function load(){if(!mediaKey){setError('No se pudo abrir el almacén privado.');return;}try{
 const raw=Uint8Array.from(atob(mediaKey.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
 const r=await fetch('/recuerdos-cifrados/'+asset.id+'.bin',{signal:controller.signal});if(!r.ok)throw Error('Archivo no disponible');
 const bytes=new Uint8Array(await r.arrayBuffer());
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:new TextEncoder().encode(asset.id),tagLength:128},key,bytes.slice(12));
 if(alive){blobUrl=URL.createObjectURL(new Blob([data],{type:asset.mime}));setUrl(blobUrl);}
 }catch(e){if(alive)setError('No se pudo cargar este recuerdo. Intenta de nuevo.');}}
 load();return()=>{alive=false;controller.abort();if(blobUrl)URL.revokeObjectURL(blobUrl);};
 },[asset.id,asset.mime,mediaKey]);
 if(error)return <span className="media-loading"><LockKeyhole size={18}/>{error}</span>;
 if(!url)return <span className="media-loading"><span className="loading-orbit"/>Abriendo recuerdo…</span>;
 return asset.kind==='video'?<video src={url} controls playsInline preload="metadata"/>:<img src={url} alt={asset.caption} loading="lazy"/>;
}
export function PrivateArchive({assets,mediaKey,kind}:{assets:PrivateAsset[];mediaKey?:string;kind:'photo'|'video'}){
 const [page,setPage]=useState(0),[selected,setSelected]=useState<PrivateAsset|null>(null);
 const filtered=assets.filter(a=>a.kind===kind),pageSize=12,pages=Math.ceil(filtered.length/pageSize);
 const safePage=Math.min(page,Math.max(0,pages-1)),index=selected?filtered.findIndex(a=>a.id===selected.id):-1;
 useEffect(()=>{if(!selected)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null);if(e.key==='ArrowLeft'&&index>0)setSelected(filtered[index-1]);if(e.key==='ArrowRight'&&index<filtered.length-1)setSelected(filtered[index+1]);};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[selected,index,filtered]);
 return <div className="private-archive">{kind==='photo'&&filtered.length>0&&<><div className="memory-carousel" aria-label="Carrusel de nuestros recuerdos">{filtered.slice(0,6).map(a=><button key={a.id} className="memory-slide" onClick={()=>setSelected(a)}><Media asset={a} mediaKey={mediaKey}/><span>♡ {a.caption}</span></button>)}</div><div className="memory-carousel-label">Desliza para ver más recuerdos <ChevronRight size={15}/></div></>}<div className="archive-heading"><h3>{kind==='photo'?'Todas nuestras fotografías':'Nuestros videos'}</h3><span>{filtered.length} {kind==='photo'?'fotografías':'videos'}</span></div>
 <div className={kind==='photo'?'private-photo-grid':'private-video-grid'}>{filtered.slice(safePage*pageSize,(safePage+1)*pageSize).map(a=><button key={a.id} className={kind==='photo'?'polaroid private-photo':'video-tile'} onClick={()=>setSelected(a)}>{kind==='photo'?<Media asset={a} mediaKey={mediaKey}/>:<div className="video-art"><Film size={26}/><span><Play size={25}/></span></div>}<span>{a.caption}</span></button>)}</div>
 {pages>1&&<div className="archive-pagination"><button className="birthday-page" disabled={!safePage} onClick={()=>setPage(safePage-1)}><ChevronLeft size={18}/> Anterior</button><span>{safePage+1} / {pages}</span><button className="birthday-page" disabled={safePage===pages-1} onClick={()=>setPage(safePage+1)}>Siguiente <ChevronRight size={18}/></button></div>}
 {selected&&<div className="modal birthday-modal private-lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><div className="birthday-photo-dialog" onClick={e=>e.stopPropagation()}><button className="birthday-close" aria-label="Cerrar recuerdo" onClick={()=>setSelected(null)}><X/></button><Media asset={selected} mediaKey={mediaKey}/><h3>{selected.caption}</h3><p className="script-subtitle">{selected.message||'Cada recuerdo contigo es un pedacito de felicidad. ♡'}</p><div className="archive-pagination"><button className="birthday-page" disabled={index<=0} onClick={()=>setSelected(filtered[index-1])}><ChevronLeft size={18}/> Anterior</button><span>{index+1}/{filtered.length}</span><button className="birthday-page" disabled={index>=filtered.length-1} onClick={()=>setSelected(filtered[index+1])}>Siguiente <ChevronRight size={18}/></button></div></div></div>}</div>;
}

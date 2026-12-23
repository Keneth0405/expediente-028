"use client";
import React,{useRef,useState} from 'react';
import {Check,Search} from 'lucide-react';
import {matchWord,straightPath,remainingLetters,clean,type LanguageExercise,type Crossword} from '../lib/puzzle-mechanics';

export function Words({grid,words,found,onChange}:{grid:string[];words:string[];found:Record<string,number[]>;onChange:(v:Record<string,number[]>)=>void}){
 const [first,setFirst]=useState<number|null>(null),[msg,setMsg]=useState('');
 const w=grid[0].length,letters=grid.join('').split(''),marked=new Set(Object.values(found).flat()),complete=Object.keys(found).length===words.length;
 function click(i:number){if(first===null){setFirst(i);setMsg('Selecciona ahora la última letra.');return;}if(first===i){setFirst(null);setMsg('Selección cancelada.');return;}
 const path=straightPath(first,i,w,grid.length),word=matchWord(grid,words,path);setFirst(null);
 if(!word){setMsg('No coincide con una palabra. Prueba otra línea recta.');return;}
 if(found[word]){setMsg('Ya encontraste '+word+'.');return;}
 onChange({...found,[word]:path});setMsg('¡Palabra encontrada: '+word+'!');
 }
 return <div className="wordgame"><p>Toca la primera y la última letra de una palabra. Puedes buscarla en horizontal, vertical, diagonal o al revés.</p><div className="wordgrid" style={{gridTemplateColumns:'repeat('+w+',minmax(0,1fr))'}} aria-label="Cuadrícula de sopa de letras">{letters.map((v,i)=><button key={i} type="button" aria-label={'Fila '+(Math.floor(i/w)+1)+', columna '+(i%w+1)+': '+v} aria-pressed={marked.has(i)||first===i} className={(marked.has(i)?'marked ':'')+(first===i?'selected':'')} onClick={()=>click(i)}>{v}</button>)}</div><div className="wordlist">{words.map(word=><span key={word} className={found[word]?'found':''}>{found[word]&&'✓ '}{word}</span>)}</div><div className="mechanic-progress"><strong>{Object.keys(found).length}/{words.length}</strong> palabras localizadas</div><small role="status">{msg}</small>{complete&&<div className="word-reveal"><Check size={19}/><div><strong>Letras que quedaron libres</strong><p>{remainingLetters(grid,found).split('').join(' · ')}</p></div></div>}<button type="button" className="textbtn" onClick={()=>{onChange({});setFirst(null);setMsg('Sopa reiniciada.');}}>Reiniciar selección</button></div>
}
export function Languages({exercises,selected,onChange}:{exercises:LanguageExercise[];selected:number[];onChange:(a:number[])=>void}){
 return <div className="language-exercises">{exercises.map((e,i)=><fieldset key={i}><legend>{e.lang}</legend><blockquote>{e.text}</blockquote><p>Elige la traducción correcta:</p><div className="option-list">{e.options.map((o,j)=><button type="button" className={selected[i]===j?'chosen':''} aria-pressed={selected[i]===j} key={j} onClick={()=>{const a=[...selected];a[i]=j;onChange(a)}}>{selected[i]===j?'✓':'○'} {o}</button>)}</div></fieldset>)}</div>
}
export function CrosswordGame({crossword,rows,onChange}:{crossword:Crossword;rows:string[];onChange:(v:string[])=>void}){
 const refs=useRef<Record<string,HTMLInputElement|null>>({});
 function update(r:number,c:number,value:string){const letter=clean(value).replace(/[^A-Z]/g,'').slice(-1);let next=[...rows];next[r]=next[r].substring(0,c)+(letter||'.')+next[r].substring(c+1);onChange(next);if(letter&&crossword.pattern[r][c+1]==='.')refs.current[r+':'+(c+1)]?.focus();}
 return <div className="crossword-game"><p>Escribe una letra por casilla. Las cuatro casillas doradas se leen de arriba hacia abajo.</p><div className="crossword-grid" style={{gridTemplateColumns:'repeat('+crossword.pattern[0].length+',minmax(0,1fr))'}}>{crossword.pattern.flatMap((line,r)=>line.split('').map((cell,c)=>cell==='#'?<span className="cross-block" key={r+':'+c}/>:<label key={r+':'+c} className={'cross-cell '+(c===crossword.column?'cross-gold':'')}>{(c===0||line[c-1]==='#')&&<small>{r+1}</small>}<input aria-label={'Crucigrama fila '+(r+1)+', letra '+(c-line.indexOf('.')+1)} ref={el=>{refs.current[r+':'+c]=el}} value={rows[r][c]==='.'?'':rows[r][c]} onChange={e=>update(r,c,e.target.value)} onKeyDown={e=>{if(e.key==='Backspace'&&rows[r][c]==='.'&&line[c-1]==='.')refs.current[r+':'+(c-1)]?.focus();}} maxLength={2} autoComplete="off" autoCapitalize="characters" spellCheck={false}/></label>))}</div><ol className="crossword-clues">{crossword.clues.map((clue,i)=><li key={i}>{clue}</li>)}</ol><button type="button" className="textbtn" onClick={()=>onChange([...crossword.pattern])}>Borrar crucigrama</button></div>
}

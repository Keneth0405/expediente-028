export type LanguageExercise={lang:string;text:string;options:string[]};
export type Crossword={pattern:string[];column:number;clues:string[]};
export type Mechanics={language?:number[];words?:Record<string,number[]>;crossword?:string[];usedEvidence?:string[]};
export const clean=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase();
export function straightPath(first:number,last:number,w:number,h:number){
 if(!Number.isInteger(first)||!Number.isInteger(last)||first<0||last<0||first>=w*h||last>=w*h)return [];
 const x=first%w,y=Math.floor(first/w),dx=last%w-x,dy=Math.floor(last/w)-y;
 if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return [];
 return Array.from({length:Math.max(Math.abs(dx),Math.abs(dy))+1},(_,i)=>(y+i*Math.sign(dy))*w+x+i*Math.sign(dx));
}
export function matchWord(grid:string[],words:string[],path:number[]){
 if(!Array.isArray(path)||!path.length||path.length>64)return undefined;
 const valid=straightPath(path[0],path.at(-1)!,grid[0].length,grid.length);
 if(JSON.stringify(valid)!==JSON.stringify(path))return undefined;
 const text=path.map(i=>grid.join('')[i]).join('');
 return words.find(w=>clean(w)===text||clean(w)===text.split('').reverse().join(''));
}
export function remainingLetters(grid:string[],found:Record<string,number[]>){
 const marked=new Set(Object.values(found).flat());return grid.join('').split('').filter((_,i)=>!marked.has(i)).join('');
}
export function wordsValid(grid:string[],words:string[],found:unknown,answer:string){
 if(!found||typeof found!=='object'||Array.isArray(found))return false;
 const picks=found as Record<string,number[]>;
 return Object.keys(picks).length===words.length&&words.every(w=>Array.isArray(picks[w])&&matchWord(grid,words,picks[w])===w)&&remainingLetters(grid,picks)===clean(answer);
}

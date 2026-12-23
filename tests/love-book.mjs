import assert from 'node:assert/strict';
import {buildBookPages,pageStart} from '../lib/album-pages.ts';
import {ALBUM_PHOTO_MESSAGES,DEFAULT_BOOK,ALBUM_FINAL_LETTER,ALBUM_LAST_LETTER,ALBUM_BIRTHDAY_LETTERS} from '../lib/album-content.ts';
import {ARCHIVE_MEDIA} from '../lib/archive-media.ts';
import {existsSync,readFileSync} from 'node:fs';
const photos=ARCHIVE_MEDIA.filter(x=>x.kind==='photo'),videos=ARCHIVE_MEDIA.filter(x=>x.kind==='video');
const p=buildBookPages({photos:photos.length,videos:videos.length,letters:6,gifts:7});
assert.equal(p.length,37);
assert.equal(new Set(p.map(x=>x.id)).size,p.length);
for(const [kind,length] of [['photos',54],['videos',25],['letters',6],['gifts',7]]){
 const indices=p.filter(x=>x.kind===kind).flatMap(x=>Array.from({length:x.end-x.start},(_,i)=>x.start+i));
 assert.deepEqual(indices,Array.from({length},(_,i)=>i));
}
for(const wide of [false,true])for(let i=0;i<p.length;i++){const start=pageStart(i,wide,p.length);assert.ok(start<=i && i<start+(wide?2:1));assert.ok(start>=0&&start<p.length)}
assert.equal(pageStart(999,true,p.length),36);assert.equal(pageStart(-1,false,p.length),0);
assert.equal(ALBUM_PHOTO_MESSAGES.length,54);assert.equal(new Set(ALBUM_PHOTO_MESSAGES).size,54);
assert.equal(DEFAULT_BOOK.reasons.length,12);assert.equal(DEFAULT_BOOK.wishes.length,6);
assert.ok(!DEFAULT_BOOK.startDate); // No invented relationship date.
for(const v of videos){const path='public/recuerdos-cifrados/'+v.id+'-poster.bin';assert.ok(existsSync(path));const b=readFileSync(path);assert.ok(b.length>100);assert.notEqual(b.subarray(0,2).toString('hex'),'ffd8');}
for(const s of [ALBUM_FINAL_LETTER,ALBUM_LAST_LETTER,...ALBUM_BIRTHDAY_LETTERS.map(x=>x.text)])assert.doesNotMatch(s,/mansi(ó|o)n|expediente|sospechoso|acertijo|crimen|misterio/i);
console.log('PASS: 37 unique interactive book pages, complete photo/video/letter/gift coverage, page navigation, 54 unique photo messages, 25 encrypted posters and standalone romantic letters.');

/* Lyrics with times, found in LRCLIB (https://lrclib.net), an open community library. Only the words typed in the search leave the browser. */
const LYRICS=(()=>{
 const API='https://lrclib.net/api/search?',ME='DIGI POP (https://winstt.github.io/digi-pop/)';
 const plain=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 /* title and artist from the ID3 tag of an MP3 */
 function tags(ab){try{const d=new Uint8Array(ab,0,Math.min(ab.byteLength,3e5));if(String.fromCharCode(d[0],d[1],d[2])!=='ID3'||d[3]<3)return{};
  const v=d[3],be=p=>(d[p]<<24|d[p+1]<<16|d[p+2]<<8|d[p+3])>>>0,sy=p=>d[p]<<21|d[p+1]<<14|d[p+2]<<7|d[p+3],size=p=>v>3?sy(p):be(p),end=Math.min(d.length-10,10+sy(6)),o={};let p=10;if(d[5]&64)p+=v>3?sy(10):be(10)+4;
  while(p<end){const id=String.fromCharCode(...d.subarray(p,p+4)),n=size(p+4);if(!/^[A-Z0-9]{4}$/.test(id)||!n)break;const b=p+10;
   if((id==='TIT2'||id==='TPE1')&&b+n<=d.length){const e=d[b],x=new TextDecoder(e===1?(d[b+1]===254?'utf-16be':'utf-16le'):e===2?'utf-16be':e===3?'utf-8':'windows-1252').decode(d.subarray(b+1,b+n)).replace(/\ufeff/g,'').split('\0')[0].trim();if(x)o[id==='TIT2'?'title':'artist']=x}p=b+n}return o}catch{return{}}}
 const tidy=t=>t.replace(/[([][^)\]]*(remaster|official|video|audio|lyric|feat|ft\.|prod|explicit|hd|hq|4k)[^)\]]*[)\]]/gi,'').replace(/\s-\s[^-]*(remaster|version|edit|mono|stereo)[^-]*$/i,'').replace(/\s(feat|ft)\.?\s.*$/i,'').replace(/\s+/g,' ').trim();
 const lead=a=>a.split(/,|&|;|\/| feat| ft\.| x | vs/i)[0].trim();
 /* what to look for: the tag when there is one, else a file called Artist - Title */
 function guess(name,tag={}){let{title,artist}=tag;if(!title||!artist){const n=String(name||'').replace(/\.[a-z0-9]{2,4}$/i,'').replace(/_/g,' ').replace(/^\s*\d{1,3}[.\s-]+(?=\S)/,'').trim(),i=n.search(/\s[-–—]\s/);if(i>0){artist||=n.slice(0,i);title||=n.slice(i+3)}else title||=n}
  title=tidy(title||'');artist=lead(artist||'');return{title,artist,q:(artist+' '+title).trim()}}
 async function ask(p){const u=API+new URLSearchParams(p),to=()=>({signal:AbortSignal.timeout?.(15000)});let r;try{r=await fetch(u,{...to(),headers:{'Lrclib-Client':ME}})}catch(e){if(e?.name==='TimeoutError')throw new Error('slow');r=await fetch(u,to()).catch(()=>{throw new Error('blocked')})}
  if(r.status===429||r.status===503){const e=new Error('busy');e.wait=Math.min(120,+r.headers.get('Retry-After')||20);throw e}if(!r.ok)throw new Error('failed');const a=await r.json();return Array.isArray(a)?a:[]}
 const stamp=(ms,a='[',b=']')=>{const c=Math.max(0,Math.round(ms/10));return a+String(Math.floor(c/6000)).padStart(2,'0')+':'+String(Math.floor(c/100)%60).padStart(2,'0')+'.'+String(c%100).padStart(2,'0')+b};
 /* the word times of a Lyricsfile (a small YAML document) as lines of [00:12.00] <00:12.00>word <00:12.40>word */
 function wordTimes(y){try{const L=String(y).split(/\r?\n/),s=L.findIndex(l=>/^lines:\s*$/.test(l));if(s<0)return'';const un=x=>{x=x.trim();if(x[0]==='"')return JSON.parse(x);if(x[0]==="'")return x.slice(1,-1).replace(/''/g,"'");return x};let I=-1,cur=null,w=null;const out=[];
   for(let i=s+1;i<L.length;i++){const l=L[i];if(!l.trim())continue;const m=l.match(/^(\s*)(-\s+)?([a-z_]+):\s*(.*)$/);if(!m)return'';const ind=m[1].length;if(!m[2]&&ind===0)break;if(m[2]){if(I<0)I=ind;if(ind===I){cur={w:[]};w=null;out.push(cur)}else{w={};cur.w.push(w)}}const o=w||cur;if(m[3]==='text')o.x=un(m[4]);else if(m[3]==='start_ms')o.t=+m[4]}
   if(!out.some(l=>l.w.length))return'';return out.filter(l=>l.t>=0).map(l=>stamp(l.t)+(l.w.length&&l.w.every(q=>q.t>=0)?l.w.map(q=>stamp(q.t,'<','>')+q.x).join(''):l.x||'')).join('\n')}catch{return''}}
 /* best first: has times, is as long as the song, has the same title */
 async function find(q,g,dur){let a=[];const own=g&&g.title&&g.artist&&q===g.q;if(own)a=await ask({track_name:g.title,artist_name:g.artist});if(!a.length)a=await ask({q});
  const seen=new Set(),T=g&&plain(g.title),R=[];for(const r of a){const words=r.hasWordSync?wordTimes(r.lyricsfile):'',txt=(words||r.syncedLyrics||r.plainLyrics||'').trim();if(!txt||r.instrumental)continue;const timed=!!(words||r.syncedLyrics),off=dur&&r.duration?r.duration-dur:0;
   R.push({title:r.trackName||'',artist:r.artistName||'',album:r.albumName||'',dur:r.duration||0,txt,timed,words:!!words,off,s:(timed?0:1e4)+Math.abs(off)+(own&&plain(tidy(r.trackName||''))!==T?25:0)-(words&&Math.abs(off)<3?4:0)})}
  return R.sort((x,y)=>x.s-y.s).filter(r=>!seen.has(r.txt)&&seen.add(r.txt)).slice(0,8)}
 /* about how long each word is sung, from its syllables */
 const weight=w=>1+.6*Math.max(1,(plain(w).match(/[aeiouy]+/g)||[]).length);
 return{tags,guess,find,wordTimes,weight,stamp}})();

{
const $=i=>document.getElementById(i),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,FPS=60,INF=150,VFPS=12;
/* ================= settings ================= */
const PT0=[[.5,.5],[.22,.25],[.78,.25],[.22,.76],[.78,.76]],newPts=()=>PT0.map(([x,y])=>({x,y,path:'same',item:'mix'}));
const DEF={items:[],dyn:75,npts:1,pts:newPts(),auto:'off',ring:'logo',shMove:true,shTrail:true,shPts:false,shCol:true,shTex:true,shLine:true,shKal:false,shBg:false,shWild:35,swap:'beat',swapN:4,swapRand:false,
 colors:['#2db6ee','#38ff92','#a5226e','#ee663b'],ink:'#000000',paperC:'#ffffff',between:true,cpulse:false,fmode:'still',
 omode:'random',every:6,ochance:35,lines:['#ffffff','#38ff92','#ee663b'],lpick:'random',lanim:'beat',lw:10,lnum:1,lvar:false,ltexs:[],seed:3,lstyle:'smooth',lsmove:'bass',lsz:35,lcnt:45,lsvar:60,lslong:25,lseed:0,lsall:true,lsbeat:false,grid:false,gmix:60,gbar:'punch',dir:false,dirAmt:60,dirKal:'keep',
 texs:[],texMode:'random',texOn:'echoes',texPart:100,texSize:40,texTint:false,texCs:['#000000'],texPick:'random',
 kal:'none',kseg:6,kang:0,kspin:0,kzoom:100,
 bg:'white',bgcs:['#ff3098','#ffd400','#00ce65'],bgAnim:'beat',bgDim:0,
 trail:44,gap:5,fade:0,tail:0,size:46,path:'zigzag',speed:40,travel:60,turn:false,ox:0,oy:0,
 bassTo:'size',bassAmt:45,midTo:'speed',midAmt:50,highTo:'shake',highAmt:25,beat:true,
 sound:'beat',start:0,len:15,shape:'1:1',res:'1080',fps:'60'};
const ITEM={kind:'file',bw:true,dye:false,gsp:100,mplay:'still',shp:'heart',txt:'DIGI POP',font:'snow',tsplit:'word',tcase:true,tstep:'beat',tn:1,toff:0,tfit:false,tkeep:true,cut:'none',thr:128,detail:0,blur:0,invert:false,solid:false,paper:false,cm:'shared',cols:['#ff3098','#ffd400','#00ce65'],iink:'#000000',vs:0,vl:5};
const PRE={
 'DIGI POP':{path:'zigzag',trail:44,gap:5,fade:0,tail:0,size:46,speed:40,travel:60,between:true},
 Solitaire:{path:'solitaire',trail:INF,gap:3,fade:0,tail:0,size:30,speed:50,travel:100,between:false},
 Circle:{path:'circle',trail:72,gap:3,fade:0,tail:0,size:32,speed:45,travel:90,between:true},
 Water:{path:'ripple',trail:60,gap:4,fade:0,tail:0,size:42,speed:40,travel:60,between:false},
 Heart:{path:'heart',trail:84,gap:3,fade:0,tail:0,size:24,speed:45,travel:95,between:true},
 Star:{path:'star',trail:84,gap:3,fade:0,tail:0,size:22,speed:45,travel:100,between:true},
 Bounce:{path:'bounce',trail:60,gap:3,fade:30,tail:-35,size:34,speed:45,travel:100,between:true},
 Tunnel:{path:'still',trail:40,gap:4,fade:0,tail:100,size:32,speed:40,travel:20,between:true},
 Wave:{path:'wave',trail:90,gap:2,fade:0,tail:-60,size:36,speed:35,travel:80,between:true},
 Orbit:{path:'orbit',trail:70,gap:3,fade:60,tail:-50,size:36,speed:45,travel:65,between:true}};
const PALS=[['#2db6ee','#38ff92','#a5226e','#ee663b'],['#ff3098','#00ce65','#d7ce79','#2d297b'],['#ff2e63','#ffd400','#00c2ff','#ffffff'],['#ff5fa2','#ffe600','#16c79a','#5b2bff'],['#e4002b','#ff8200','#ffc72c','#00843d'],
 ['#ff00a8','#00e5ff'],['#ffe600','#ff3b00','#0047ff'],['#ffffff','#9a9a9a','#4a4a4a']];
const WILD=['#2db6ee','#38ff92','#a5226e','#ee663b','#ff3098','#ffd400','#00ce65','#5b2bff','#ff2e2e','#00e5ff','#d7ce79','#2d297b'];
const TEX=[['leopard','Leopard'],['zebra','Zebra'],['tiger','Tiger'],['cow','Cow'],['giraffe','Giraffe'],['snake','Snake'],['dots','Dots'],['lines','Stripes'],['checks','Checks'],['own','My own']];
const TO=[['none','Nothing'],['size','Size punch'],['speed','Speed and band width'],['shake','Shake'],['spin','Rotation'],['hop','Jump']];
const TABS=[['art','Artwork','a'],['move','Movement','a'],['trail','Trail','a'],['col','Colours','b'],['tex','Patterns','b'],['line','Outline','b'],['kal','Mirror','c'],['bg','Background','c'],['song','Song','d'],['out','Export','d'],['show','Show','d'],['shuf','Shuffle','e']];
const pc=v=>v+'%',WHEN=[['beat','On every beat'],['sec','Every second'],['echo','With every echo']];
const PATHS=[['zigzag','Zigzag'],['solitaire','Solitaire cascade'],['circle','Circle'],['ripple','Water, rings into space'],['heart','Heart'],['star','Star'],['triangle','Triangle'],['square','Square'],['eight','Figure eight'],['flower','Flower'],['bounce','Bounce off the edges'],['wave','Wave'],['orbit','Orbit'],['still','Stay in place']];
const SHAPES=[['heart','Heart'],['star','Star'],['circle','Circle'],['triangle','Triangle'],['square','Square'],['diamond','Diamond'],['flower','Flower'],['drop','Drop'],['bolt','Bolt'],['eight','Infinity']];
const POLY={triangle:[[0,-1],[.95,.75],[-.95,.75]],square:[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]],diamond:[[0,-1],[.72,0],[0,1],[-.72,0]],bolt:[[.2,-1],[-.6,.15],[-.05,.15],[-.25,1],[.62,-.25],[.08,-.25],[.45,-1]],star:Array.from({length:10},(_,i)=>{const a=Math.PI*i/5,q=i%2?.42:1;return[Math.sin(a)*q,-Math.cos(a)*q]})};
function shapeAt(k,t){t=((t%1)+1)%1;const a=TAU*t;if(POLY[k]){const p=POLY[k],n=p.length,i=Math.floor(t*n),f=t*n-i,q=p[(i+1)%n];return[p[i][0]+(q[0]-p[i][0])*f,p[i][1]+(q[1]-p[i][1])*f]}
 if(k==='heart'){const z=Math.sin(a);return[z*z*z,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16-.12]}if(k==='eight')return[Math.sin(a),Math.sin(2*a)*.48];if(k==='flower'){const q=.72+.28*Math.cos(6*a);return[q*Math.sin(a),-q*Math.cos(a)]}if(k==='drop'){const z=Math.sin(a/2);return[Math.sin(a)*z*.78,-Math.cos(a)]}return[Math.sin(a),-Math.cos(a)]}
function shapePath(g,k,w,h=w){g.beginPath();const n=POLY[k]?POLY[k].length:120;for(let i=0;i<n;i++){const[x,y]=shapeAt(k,i/n);g.lineTo(x*w,y*h)}g.closePath()}
function shapeAsset(k){const c=new OffscreenCanvas(1000,1000),g=c.getContext('2d');g.translate(500,500);shapePath(g,k,460);if(k==='eight'){g.lineWidth=110;g.scale(.88,.88);g.lineJoin='round';g.stroke()}else g.fill();return picAsset(c,1000,1000,SHAPES.find(q=>q[0]===k)?.[1]||'Shape')}
const FONTS=[['snow','Matyas Snow','400','DPSnow,DPMichroma,sans-serif',1,0],['helv','Helvetica','700','"Helvetica Neue",Helvetica,DPArimo,sans-serif',1,0],['futura','Futura Condensed','900','DPJost,sans-serif',.62,0],['micro','Microgramma','400','DPMichroma,sans-serif',1,.05],['coronet','Coronet, Velvet Underground cover','400','DPItalianno,cursive',1,.012],['hand','Handwriting, after Julia Warhola','700','DPCaveat,cursive',1,.02],['anton','Poster','400','DPAnton,sans-serif',1,0],['elite','Typewriter','400','DPElite,monospace',1,0],['doto','Dots','900','DPDoto,monospace',1,.02]];
const UI={
 'g-npts':[['npts','Starting points','r',1,5,1,v=>v]],
 'g-txt':[['font','Font','s',FONTS.map(f=>[f[0],f[1]])],['tsplit','Show','s',[['word','One word at a time'],['line','One line at a time'],['all','Everything at once']]],['tstep','Next one comes','s',[['beat','On the beat'],['sec','After seconds'],['time','At the times written in the text'],['live','From live speech']]],['tn','Every','r',1,16,1,v=>v],['toff','Words earlier or later','r',-5,5,.05,v=>v?(v>0?'+':'')+(+v).toFixed(2)+' s':'As written'],['tcase','Capital letters','t'],['tfit','Make every word the same width','t'],['tkeep','Earlier words stay in the echoes','t']],
 'g-auto':[['auto','Change my presets by themselves','s',[['off','Never'],['16','Every 16 beats'],['32','Every 32 beats'],['64','Every 64 beats'],['s30','Every 30 seconds'],['s60','Every minute']]]],
 'g-move':[['path','Path','s',[['zigzag','Zigzag'],['solitaire','Solitaire cascade'],['circle','Circle'],['ripple','Water, rings into space'],['heart','Heart'],['star','Star'],['triangle','Triangle'],['square','Square'],['eight','Figure eight'],['flower','Flower'],['bounce','Bounce off the edges'],['wave','Wave'],['orbit','Orbit'],['still','Stay in the centre']]],['turn','Turn with the circle','t'],['size','Artwork size','r',8,120,1,pc],['speed','Speed','r',0,100,1,v=>v],['travel','Travel','r',0,100,1,pc],['ring','Water rings are made from','s',[['logo','The artwork'],...SHAPES.filter(q=>q[0]!=='eight'&&q[0]!=='bolt')]]],
 'g-shuf':[['shMove','Movement','t'],['shTrail','Trail','t'],['shPts','Starting points','t'],['shCol','Colours','t'],['shTex','Patterns','t'],['shLine','Outline','t'],['shKal','Mirror','t'],['shBg','Background','t'],['shWild','How wild','r',0,100,5,pc]],
 'g-swap':[['swap','Next one comes','s',[['beat','After a number of beats'],['sec','After a number of seconds'],['echo','After a number of echoes']]],['swapN','How many','r',1,32,1,v=>v],['swapRand','Random order','t']],
 'g-vid':[['vs','Clip starts at','r',0,10,.1,v=>mmt(v)],['vl','Clip length','r',.5,30,.5,v=>v+' s']],
 'g-cut':[['cut','Cut out','s',[['none','Nothing, keep the whole picture'],['face','Just the face'],['subject','The person or object'],['plain','Remove a plain background']]]],
 'g-bw':[['bw','Threshold: turn it into a black shape','t']],'g-dye':[['dye','Echoes in the echo colours','t']],'g-mov':[['mplay','Its echoes','s',[['still','Stand still'],['sync','Play together'],['wave','Play one after another']]]],'g-gif':[['gsp','Speed of the GIF','r',25,400,5,pc]],
 'g-mask':[['thr','Threshold','r',1,254,1,v=>v],['detail','Detail in photos','r',0,100,1,pc],['blur','Smooth edges','r',0,20,1,v=>v],['invert','Swap black and white','t'],['solid','Fill holes inside','t'],['paper','Colour the light parts','t']],
 'g-icol':[['cm','Colours','s',[['shared','Same as the others'],['own','Its own colours'],['random','Random colours']]]],
 'g-col':[['between','Front colour between each colour','t'],['cpulse','Colours pulse on every beat','t']],
 'g-front':[['fmode','Change the front colour','s',[['still','Never'],['beat','Random on every beat'],['sec','Random every second'],['echo','Random with every echo']]]],
 'g-tex':[['texMode','Taking turns','s',[['random','Random for each echo'],['cycle','One after another'],['beat','All change on every beat']]],['texOn','Use them on','s',[['echoes','Echoes'],['front','Front shape'],['all','Everything']]],['texPart','How many echoes','r',0,100,1,pc],['texSize','Pattern size','r',8,150,1,pc]],
 'g-tex2':[['texPick','Pattern colour order','s',[['random','Random'],['cycle','One after another'],['beat','All change on every beat']]],['texTint','Mix my own pattern with the colours','t']],
 'g-ol1':[['omode','Which shapes','s',[['random','Random echoes'],['every','Every few echoes'],['all','All echoes'],['front','Only the front shape'],['none','None']]],['ochance','How many get one','r',0,100,1,pc],['every','Outline every','r',1,16,1,v=>v+(v>1?' echoes':' echo')],['lnum','Outlines around each shape','r',1,8,1,v=>v]],
 'g-ol2':[['lanim','Outline colours change','s',[['still','Never'],['beat','On every beat'],['run','All the time']]],['lpick','Colour order','s',[['random','Random'],['cycle','One after another']]],['lw','Thickness','r',0,40,1,v=>v],['lvar','Random thickness','t'],['seed','Random variation','r',1,99,1,v=>v]],
 'g-ol3':[['lstyle','Edge','s',[['smooth','Smooth'],['spikes','Spikes'],['even','Even spikes'],['needles','Needles'],['zigzag','Zigzag'],['saw','Saw teeth'],['big','Big spikes'],['hook','Curved spikes'],['tribal','Tribal'],['waves','Waves'],['fuzz','Fuzz'],['mix','A different one on each echo']]],['lsmove','Edge changes','s',[['still','Never'],['live','Moves like a sound wave'],['bass','Grows with the bass'],['beat','New on every beat'],['run','Runs around the shape']]],['lsall','The echoes move with it too','t'],['lsbeat','New spikes on every beat too','t'],['lsz','Edge size','r',5,100,1,pc],['lcnt','How many points','r',10,100,1,v=>v],['lslong','How many are long','r',0,100,1,pc],['lsvar','How much longer','r',0,100,1,pc]],
 'g-kal':[['kal','Mirror effect','s',[['none','None'],['kal','Kaleidoscope'],['h','Left and right'],['v','Top and bottom'],['quad','Four corners'],['ring','Flower, turned copies'],['tile','Mirrored tiles'],['drop','Endless centre']]],['kseg','How many parts','r',2,16,1,v=>v],['kzoom','Zoom','r',30,300,5,pc],['kang','Angle','r',0,360,1,v=>v+' deg'],['kspin','Spin','r',-100,100,5,v=>v]],
 'g-bg':[['bg','Background','s',[['white','White'],['black','Black'],['grey','Grey'],['color','My own colours'],['image','Image'],['clear','Transparent']]]],
 'g-bga':[['bgAnim','Change the colour','s',[['still','Never, use the first one'],...WHEN]]],
 'g-bg2':[['bgDim','Darken the image','r',0,90,1,pc]],
 'g-trail':[['trail','Number of echoes','r',2,INF,1,v=>v>=INF?'Never clears':v],['gap','Time between echoes','r',1,16,1,v=>v+(v>1?' frames':' frame')],['fade','Fade out','r',0,100,1,pc],['tail','Echo size at the end','r',-100,100,5,v=>v?(v>0?'+':'')+v+'%':'Same']],
 'g-src':[['sound','Sound','s',[['beat','Sample beat']]]],
 'g-out':[['shape','Format','s',[['1:1','Square 1:1'],['9:16','Story 9:16'],['4:5','Post 4:5'],['16:9','Wide 16:9'],['screen','Fit this screen']]],['res','Resolution','s',[['720','720 px'],['1080','1080 px'],['2160','2160 px (4K)']]],['fps','Frame rate','s',[['60','60 fps'],['30','30 fps'],['24','24 fps']]]]};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),mmt=(s,d=1)=>{const k=10**d;s=Math.round(s*k)/k;return Math.floor(s/60)+':'+(s%60<10?'0':'')+(s%60).toFixed(d)};
const IM={bg:null,own:null},AS=new Map(); // uploaded pictures; artwork by id
let S={...DEF},sel=null,undo=[],dirty=true,song=null,sim=null,pa=null;
const cur=()=>S.items.find(t=>t.id===sel)||S.items[0],val=id=>id in ITEM?cur()?.[id]:S[id],ready=()=>S.items.filter(t=>AS.get(t.id)?.ok);

/* ================= controls ================= */
const ctl=([id,l,k,a,b,c])=>k==='r'?`<div class="f"><label for="${id}">${l}</label><output id="${id}-v" for="${id}"></output><input type="range" id="${id}" min="${a}" max="${b}" step="${c}"></div>`:
 k==='t'?`<label class="t" for="${id}"><input type="checkbox" id="${id}">${l}</label>`:`<div class="f"><label for="${id}">${l}</label><select id="${id}">${a.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`;
for(const g in UI)$(g).innerHTML=UI[g].map(ctl).join('');
const BANDS=[['bass','Bass, 30–150 Hz','--pink'],['mid','Mids, 150–2,500 Hz','--green'],['high','Highs, 2,500–12,000 Hz','--cy']];
UI.snd=BANDS.flatMap(([b,l])=>[[b+'To',l,'s',TO],[b+'Amt','Amount','r',0,100,1,pc]]);
$('g-snd').innerHTML=BANDS.map(([b,l,c],i)=>`<div class="band" style="border-color:var(${c})">${UI.snd.slice(i*2,i*2+2).map(ctl).join('')}</div>`).join('');
UI.dyn=[['dyn','How much the picture follows them','r',0,100,5,pc]];$('g-dyn').innerHTML=ctl(UI.dyn[0]);
UI.grid=[['grid','Follow the beat grid','t'],['gmix','Beat punch','r',0,100,5,pc],['gbar','First beat of each bar','s',[['punch','Hits harder'],['bars','Colours and edges change only here'],['none','Same as the other beats']]]];$('g-grid').innerHTML=UI.grid.map(ctl).join('');UI.dir=[['dir','Let the song direct the picture','t'],['dirAmt','How much it may change','r',0,100,5,pc],['dirKal','Mirrors','s',[['keep','As set'],['big','Mandala on big moments'],['kinds','One for each kind of part']]]];$('g-dir').innerHTML=UI.dir.map(ctl).join('');
UI.beat=[['beat','Outline and jump colour on every beat','t']];$('g-snd').insertAdjacentHTML('beforeend',ctl(UI.beat[0]));
const FIELDS=Object.values(UI).flat();
$('tabs').innerHTML=[...'abcde'].map(g=>`<div class="g-${g}" role="presentation">${TABS.filter(t=>t[2]===g).map(([k,l])=>`<button role="tab" id="tab-${k}" data-s="${k}" aria-controls="s-${k}">${l}</button>`).join('')}</div>`).join('');
let tab='art';function openTab(k){tab=k;$('panel').className='g-'+TABS.find(t=>t[0]===k)[2];for(const[q] of TABS){$('s-'+q).hidden=q!==k;$('tab-'+q).setAttribute('aria-selected',q===k);$('tab-'+q).tabIndex=q===k?0:-1}$('panel').scrollTop=0;pa=null;$('tab-'+k).scrollIntoView?.({block:'nearest',inline:'center'})}
const more=()=>{const e=$('tabs'),l=e.scrollLeft>6,r=e.scrollLeft<e.scrollWidth-e.clientWidth-6;$('tabL').hidden=!l;$('tabR').hidden=!r};$('tabs').addEventListener('scroll',more,{passive:true});new ResizeObserver(more).observe($('tabs'));document.fonts?.ready.then(more);$('tabL').onclick=()=>$('tabs').scrollBy({left:-180,behavior:'smooth'});$('tabR').onclick=()=>$('tabs').scrollBy({left:180,behavior:'smooth'});
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)openTab(b.dataset.s)};
$('tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const i=(TABS.findIndex(t=>t[0]===tab)+d+TABS.length)%TABS.length;openTab(TABS[i][0]);$('tab-'+tab).focus()};openTab('art');
$('pres').innerHTML=Object.keys(PRE).map(k=>`<button data-p="${k}">${k}</button>`).join('');
$('pals').innerHTML=PALS.map((p,i)=>`<button data-i="${i}" aria-label="Colour set ${i+1}">${p.map(c=>`<i style="background:${c}"></i>`).join('')}</button>`).join('');
$('lens').innerHTML=[5,10,15,30,60].map(n=>`<button data-s="${n}">${n} s</button>`).join('')+'<button data-s="full">Full song</button>';
const LISTS={cols:['colors','echo colour'],lins:['lines','outline colour'],txc:['texCs','pattern colour'],bgl:['bgcs','background colour'],itc:['cols','colour']};
function list(h){const[key,w]=LISTS[h],a=val(key)||[],n=a.length,e=$(h);if(+e.dataset.n!==n){e.dataset.n=n;
  e.innerHTML=a.map((c,i)=>`<div class="sw"><input type="color" id="${h}${i}" data-k="${key}" data-i="${i}" aria-label="${w} ${i+1}">${n>1?`<button data-x="${i}" aria-label="Remove ${w} ${i+1}">×</button>`:''}</div>`).join('')+(n<10?`<button data-add="1" aria-label="Add another ${w}">+</button>`:'')}
 a.forEach((c,i)=>$(h+i).value=c)}
for(const h in LISTS)$(h).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=LISTS[h][0],a=val(k);set({[k]:b.dataset.add?[...a,WILD.filter(c=>!a.includes(c))[0]||'#ffffff']:a.filter((_,i)=>i!=b.dataset.x)})});
const PATS=[['txs','texs'],['ltx','ltexs']];
for(const[h,k] of PATS){$(h).innerHTML=TEX.map(([t,l])=>`<button data-t="${t}"><canvas width="96" height="60"></canvas>${l}</button>`).join('');
 $(h).onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;if(t==='own'&&!IM.own){txTo=k;$('filetx').click();return}const a=S[k];set({[k]:a.includes(t)?a.filter(q=>q!==t):[...a,t]})}}
let txTo='texs';$('txno').onclick=()=>set({texs:[]});$('ltno').onclick=()=>set({ltexs:[]});$('txup').onclick=()=>{txTo='texs';$('filetx').click()};

function sync(){
 const it=cur(),A=it&&AS.get(it.id),vid=A?.vid;if($('font').options.length!==FONTS.length+MYF.length)$('font').replaceChildren(...[...FONTS,...MYF].map(f=>new Option(f[1],f[0])));
 if(vid&&A.dur){$('vs').max=Math.max(0,Math.floor((A.dur-.5)*10)/10);$('vl').max=Math.min(30,Math.max(.5,Math.floor(A.dur*2)/2))}
 const opts=[['beat','Sample beat'],...(SRC.song?[['song',SRC.song.name]]:[]),...(SRC.tap?[['tap',SRC.tap.name]]:[]),...S.items.filter(t=>AS.get(t.id)?.vid).map(t=>[t.id,'Sound of '+AS.get(t.id).name])],key=JSON.stringify(opts);
 if($('sound').dataset.k!==key){$('sound').dataset.k=key;$('sound').replaceChildren(...opts.map(([v,l])=>new Option(l,v)))}
 for(const[id,,k,,,,f] of FIELDS){const e=$(id),v=val(id);if(v===undefined)continue;if(k==='t')e.checked=v;else e.value=v;if(k==='r')$(id+'-v').textContent=f(+v)}
 for(const k of['ink','paperC'])$(k).value=S[k];if(it)$('iink').value=it.iink;
 for(const h in LISTS)list(h);
 const show=(id,v)=>{const e=$(id);(e.closest('.f,.t')||e).hidden=!v};
 show('every',S.omode==='every');show('gmix',S.grid);show('gbar',S.grid);show('dirAmt',S.dir);show('dirKal',S.dir);gridUI();for(const k of['lsmove','lsz','lcnt'])show(k,S.lstyle!=='smooth');show('lsall',S.lstyle!=='smooth'&&(S.lsmove!=='still'||S.lsbeat));show('lsbeat',S.lstyle!=='smooth'&&S.lsmove!=='beat');show('lsvar',['spikes','needles','fuzz','mix'].includes(S.lstyle));show('lslong',S.lstyle==='spikes'||S.lstyle==='mix');$('lsnew').hidden=S.lstyle==='smooth';show('ochance',S.omode==='random');show('texPart',S.texOn!=='front');show('texTint',S.texs.includes('own'));show('turn',S.path==='circle'||S.path==='orbit');show('ring',S.path==='ripple'||S.npts>1&&S.pts.slice(0,S.npts).some(p=>p.path==='ripple'));

 const tx=it?.kind==='text';$('txtbox').hidden=!tx;$('shapebox').hidden=tx;if(tx&&document.activeElement!==$('txt'))$('txt').value=it.txt;show('tn',tx&&(it.tstep==='beat'||it.tstep==='sec')&&it.tsplit!=='all');show('tstep',tx&&it.tsplit!=='all');show('toff',tx&&it.tstep==='time'&&it.tsplit!=='all');lyrUI();lyeUI();$('tapbox').hidden=!(tx&&it.tstep==='time');$('sperow').hidden=!(tx&&it.tstep==='live');ptsUI();dropsUI();
 for(const k of['kzoom','kang','kspin'])show(k,S.kal!=='none');show('kseg',['kal','ring','tile','drop'].includes(S.kal));
 $('bgcw').hidden=S.bg!=='color';show('bgDim',S.bg==='image');$('bgup').hidden=S.bg!=='image'&&!!IM.bg;if(S.bg!=='image')$('bgmsg').hidden=true;else if(!IM.bg){$('bgmsg').hidden=false;$('bgmsg').textContent='Upload a background image, or the background stays grey.'}
 $('swapbox').hidden=S.items.length<2;$('vidbox').hidden=!vid;show('cut',!vid||true);for(const o of $('cut').options)o.disabled=!!A?.mov&&(o.value==='face'||o.value==='subject');
 $('icols').hidden=it?.cm!=='own';$('thrbox').hidden=!it?.bw;$('orgbox').hidden=!!it?.bw;$('gifbox').hidden=!A?.gif;$('tobg').hidden=tx0(it);if(S.bg!=='image')$('tobgm').hidden=true;$('movbox').hidden=!A?.mov;$('itall').hidden=S.items.length<2;
 const ix=S.items.indexOf(it);$('itl').disabled=ix<1;$('itr').disabled=ix<0||ix>=S.items.length-1;$('itembox').hidden=!it;$('itall0').hidden=!it;$('noart').hidden=!!it;
 $('itname').textContent=A?(S.items.length>1?ix+1+'. ':'')+A.name:'';$('hint').hidden=!(A?.photo&&it.cut==='none');$('hint').textContent='This looks like a photo. Cut out the face, or the person or object, for a clean shape.';
 for(const b of $('pres').children)b.setAttribute('aria-pressed',Object.entries(PRE[b.dataset.p]).every(([k,v])=>S[k]===v));
 for(const[h,k] of PATS)for(const b of $(h).children)b.setAttribute('aria-pressed',S[k].includes(b.dataset.t));
 $('mplay').disabled=$('fade').disabled=$('tail').disabled=S.trail>=INF;$('undo').disabled=!undo.length;strip();
 $('songpart').hidden=!!song?.live;$('livenow').hidden=$('golisten0').hidden=!song?.live||!!LV?.tap;$('golisten').hidden=!!song?.live&&!LV?.tap;$('tapout').hidden=!song?.tap;if(song&&!song.live){const z=S.start+clipLen();if(document.activeElement!==$('from'))$('from').value=mmt(S.start,2);if(document.activeElement!==$('to'))$('to').value=mmt(z,2);$('t-a').textContent=mmt(S.start,2);$('t-b').textContent=mmt(z,2);$('t-l').textContent=mmt(clipLen())+' / '+mmss(song.dur);
  for(const b of $('lens').children)b.setAttribute('aria-pressed',b.dataset.s==='full'?clipLen()>song.dur-.05:Math.abs(S.len-b.dataset.s)<.01)}
}
const tx0=it=>!it||it.kind==='text';
const itOf=b=>S.items.find(q=>q.id===b.dataset.id);
function strip(){const e=$('strip'),key=S.items.map(t=>t.id+(AS.get(t.id)?.ok?1:0)+(t.kind==='text'?t.txt.replace(TS,'').replace(WS,'')+t.font:'')).join();if(e.dataset.k!==key){e.dataset.k=key;e.innerHTML=S.items.map((t,i)=>`<button data-id="${t.id}" aria-label="Artwork ${i+1}"><canvas width="168" height="168"></canvas><span>${i+1}</span></button>`).join('');for(const b of e.children){const A=AS.get(b.dataset.id),c=A?.txt?maskOf(itOf(b),0)?.c:A?.thumb;if(c){const k=Math.min(150/c.width,150/c.height);const g=b.firstChild.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,168,168);g.drawImage(c,84-c.width*k/2,84-c.height*k/2,c.width*k,c.height*k)}}}
 for(const b of e.children)b.setAttribute('aria-pressed',b.dataset.id===cur()?.id)}
$('strip').onclick=e=>{const b=e.target.closest('button');if(b){sel=b.dataset.id;gest=0;sync();prev()}};
const move=d=>{const a=[...S.items],i=a.indexOf(cur()),[t]=a.splice(i,1);a.splice(i+d,0,t);set({items:a})};$('itl').onclick=()=>move(-1);$('itr').onclick=()=>move(1);
$('itall0').onclick=()=>{if(!S.items.length)return;sel=null;set({items:[],...(S.items.some(t=>t.id===S.sound)?{sound:SRC.song?'song':'beat'}:{})})};
$('itx').onclick=()=>{if(!cur())return;const i=S.items.indexOf(cur()),a=S.items.filter((_,j)=>j!==i),g=S.items[i].id;sel=a[Math.max(0,i-1)]?.id;set({items:a,...(S.sound===g?{sound:SRC.song?'song':'beat'}:{})})};
$('itall').onclick=()=>{const{id,cut,vs,vl,kind,txt,...r}=cur();set({items:S.items.map(t=>({...t,...r}))})};

let gest=0;
function set(p,keep){if(!keep||!gest){undo.push(S);if(undo.length>80)undo.shift()}gest=keep?1:0;const o=S,q={},n={};for(const k in p)(k in ITEM?q:n)[k]=p[k];S={...S,...n};if(Object.keys(q).length&&cur()){const c=cur();S.items=S.items.map(t=>t===c?{...t,...q}:t)}after(o)}
function quiet(id,p){S={...S,items:S.items.map(t=>t.id===id?{...t,...p}:t)};dirty=true;sync();prev();store()} // a follow-up of the last step, no undo entry of its own
let vt;function after(o){dirty=true;for(const t of S.items){const b=o.items.find(q=>q.id===t.id),A=AS.get(t.id);if(!A)continue;if(A.vid&&A.ok&&(t.vs!==A.vs||t.vl!==A.vl)&&b!==t){clearTimeout(vt);vt=setTimeout(()=>clip(t.id),500)}if(A.txt&&t.tstep==='live'&&b&&b.tstep!=='live')speech(true);if(!A.vid&&!A.txt&&(t.cut==='face'||t.cut==='subject')&&!A.cuts[t.cut])cutNow(t.id)}
 if(S.sound!==o.sound)pickSound(S.sound);sync();prev();store()}
let st;function store(){clearTimeout(st);st=setTimeout(()=>{try{localStorage.setItem('hyper-2',JSON.stringify(S))}catch{}},200)}
$('panel').addEventListener('input',e=>{const t=e.target,i=t.id;if(t.type==='range')set({[i]:+t.value},1);else if(t.type==='color'){const k=t.dataset.k;if(k){const c=[...val(k)];c[t.dataset.i]=t.value;set({[k]:c},1)}else set({[i]:t.value},1)}});
$('panel').addEventListener('change',e=>{const t=e.target;gest=0;if(t.type==='checkbox')set({[t.id]:t.checked});else if(t.id==='cut')pickCut(t.value);else if(t.tagName==='SELECT'&&(t.id in S||t.id in ITEM))set({[t.id]:t.value})});
$('pals').onclick=e=>{const b=e.target.closest('button');if(b)set({colors:[...PALS[b.dataset.i]]})};
$('pres').onclick=e=>{const b=e.target.closest('button');if(b){set({...PRE[b.dataset.p]});frame0()}};
/* ---------- saved presets: every setting of the look, without the artwork and the song ---------- */
const MYK=Object.keys(DEF).filter(k=>!['items','sound','start','len','res','fps','auto','shMove','shTrail','shPts','shCol','shTex','shLine','shKal','shBg','shWild'].includes(k));let MY=[],mine=null;
const cleanPts=v=>newPts().map((d,i)=>{const p=Array.isArray(v)?v[i]:null;return p&&typeof p==='object'?{x:Number.isFinite(p.x)?clamp(p.x,0,1):d.x,y:Number.isFinite(p.y)?clamp(p.y,0,1):d.y,path:p.path==='same'||PATHS.some(q=>q[0]===p.path)?p.path:'same',item:/^(mix|\d{1,2})$/.test(p.item)?p.item:'mix'}:d});
function cleanLook(q){const o={};if(!q||typeof q!=='object')return null;const F=Object.fromEntries(FIELDS.map(f=>[f[0],f]));let n=0;
 for(const k of MYK){const d=DEF[k],v=q[k],f=F[k];let ok=false,r=v;
  if(k==='pts'){r=cleanPts(v);ok=Array.isArray(v)}
  else if(Array.isArray(d)){if(Array.isArray(v)){r=k==='texs'||k==='ltexs'?TEX.map(t=>t[0]).filter(t=>v.includes(t)):v.filter(hex).slice(0,10);ok=r.length>0||k==='texs'||k==='ltexs'}}
  else if(f?.[2]==='r'){ok=Number.isFinite(v);r=clamp(v,f[3],f[4])}else if(f?.[2]==='s')ok=f[3].some(p=>p[0]===v);else if(typeof d==='boolean')ok=typeof v==='boolean';else if(typeof d==='number'){ok=Number.isFinite(v);r=clamp(v,-.6,.6)}else ok=hex(v);
  if(ok)n++;o[k]=ok?r:structuredClone(d)}return n?o:null}
function myRead(){try{const a=JSON.parse(localStorage.getItem('hyper-presets')||'[]');MY=myClean(a)}catch{}}
const myClean=a=>(Array.isArray(a)?a:[]).map(p=>{const look=cleanLook(p?.look),name=String(p?.name||'').trim().slice(0,40);return look&&name?{name,look,pic:/^data:image\/(jpeg|png);base64,[\w+/=]{1,40000}$/.test(p.pic)?p.pic:''}:null}).filter(Boolean).slice(0,200);
function myWrite(t){let ok=true;try{localStorage.setItem('hyper-presets',JSON.stringify(MY))}catch{ok=false}myShow();$('prm').textContent=ok?t:'This browser did not keep the preset. Download it as a file so you do not lose it.'}
function myShow(){if(!mine){mine=true;myRead()}$('prx').disabled=!MY.length;
 $('prl').replaceChildren(...MY.map(p=>{const li=document.createElement('li'),b=document.createElement('button'),x=document.createElement('button'),s=document.createElement('span');b.type=x.type='button';if(p.pic){const i=new Image();i.src=p.pic;i.alt='';b.append(i)}s.textContent=p.name;b.append(s);b.setAttribute('aria-label','Use preset '+p.name);x.textContent='Delete';x.setAttribute('aria-label','Delete preset '+p.name);
  b.onclick=()=>{set(structuredClone(p.look));frame0();$('prn').value=p.name;$('prm').textContent='Using “'+p.name+'”. Saving again under this name makes a new version.'};
  x.onclick=()=>{if(!x.dataset.y){x.dataset.y=1;x.textContent='Sure?';setTimeout(()=>{delete x.dataset.y;x.textContent='Delete'},3000);return}myRead();MY=MY.filter(q=>q.name!==p.name);myWrite('Deleted “'+p.name+'”.');$('prn').focus()};li.append(b,x);return li}))}
function myPic(){try{const c=document.createElement('canvas'),g=c.getContext('2d'),m=Math.min(cv.width,cv.height);c.width=c.height=104;g.fillStyle='#fff';g.fillRect(0,0,104,104);g.imageSmoothingQuality='high';g.drawImage(cv,(cv.width-m)/2,(cv.height-m)/2,m,m,0,0,104,104);return c.toDataURL('image/jpeg',.8)}catch{return''}}
$('prf').onsubmit=e=>{e.preventDefault();myRead();let n=$('prn').value.trim().slice(0,40);if(!n){let i=1;while(MY.some(p=>p.name==='Preset '+i))i++;n='Preset '+i}
 const has=q=>MY.some(p=>p.name.toLowerCase()===q.toLowerCase());if(has(n)){const b=n.replace(/ v\d+$/i,'').slice(0,35);let v=2;while(has(b+' v'+v))v++;n=b+' v'+v}
 const p={name:n,look:structuredClone(Object.fromEntries(MYK.map(k=>[k,S[k]]))),pic:myPic()};if(MY.length>=200){$('prm').textContent='There is room for 200 presets. Delete one first.';return}MY.unshift(p);$('prn').value=n;
 myWrite('Saved “'+n+'”.'+(S.bg==='image'||S.texs.includes('own')||S.ltexs.includes('own')?' Your own background or pattern image is not part of the preset.':''))};
$('prx').onclick=async()=>{myRead();if(MY.length)$('prm').textContent=await give(new Blob([JSON.stringify({app:'digi-pop',presets:MY},null,1)],{type:'application/json'}),'digi-pop-presets.json')};
$('prfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let a=[];try{a=myClean(JSON.parse(await f.text()).presets)}catch{}if(!a.length){$('prm').textContent='No presets found in '+f.name+'. Choose a file made with “Download all”.';return}
 myRead();let n=0;for(const p of a){if(MY.length>=200)break;if(MY.some(q=>q.name===p.name&&JSON.stringify(q.look)===JSON.stringify(p.look)))continue;let m=p.name,i=2;while(MY.some(q=>q.name.toLowerCase()===m.toLowerCase()))m=p.name.slice(0,35)+' '+i++;MY.push({...p,name:m});n++}myWrite(n?n+(n>1?' presets':' preset')+' added from '+f.name+'.':'You already have all the presets in '+f.name+'.')};
for(const[n,v] of[['focus','3px solid #ff3098'],['blur','']])$('prfile').addEventListener(n,()=>document.querySelector('label[for=prfile]').style.outline=v);
$('centre').onclick=()=>set({ox:0,oy:0});
const doUndo=()=>{if(!undo.length)return;const o=S;S=undo.pop();gest=0;if(!S.items.some(t=>t.id===sel))sel=S.items[0]?.id;after(o)};$('undo').onclick=doUndo;
$('reset').onclick=()=>{const{items,sound,start,len,...d}=structuredClone(DEF);set({...d,items:S.items.map(t=>({...t,...ITEM,...AS.get(t.id)?.auto,vs:t.vs,vl:t.vl,kind:t.kind,txt:t.txt}))});frame0()};
function shuffle(){const w=S.shWild/100,r=(a,b)=>Math.round(a+Math.random()*(b-a)),any=a=>a[r(0,a.length-1)],on=q=>Math.random()<q,pals=PALS.slice(0,7),pats=()=>TEX.slice(0,9).map(t=>t[0]).sort(()=>Math.random()-.5).slice(0,r(1,1+Math.round(w*3))),o={};
 const calm=['DIGI POP','Solitaire','Circle','Water','Wave','Heart','Star','Bounce'],name=any(w<.5?calm:Object.keys(PRE)),p=PRE[name],{trail,gap,fade,tail,...mv}=p,inf=trail>=INF;
 if(S.shMove)Object.assign(o,mv,{speed:r(30,42+w*35),travel:r(Math.max(40,p.travel-25),p.travel),ox:0,oy:0});
 if(S.shTrail)Object.assign(o,{trail:S.shMove&&inf?INF:r(25,50+w*50),gap:r(2,4+w*3),fade:on(.25+w*.25)?r(20,70):0,tail:S.shMove&&tail>0?tail:on(.3+w*.4)?r(-12,w>.6?4:0)*5:0});else if(S.shMove)Object.assign(o,{trail,gap,fade,tail});
 if(S.shPts){const n=any(w<.5?[1,1,2,3]:[1,2,3,4,5]);Object.assign(o,{npts:n,pts:newPts().map(q=>({...q,path:on(w*.7)?any(PATHS)[0]:'same'}))});if(S.shMove&&n>1)o.size=Math.round(p.size/(1+n*.16))}
 if(S.shCol)Object.assign(o,{colors:[...any(pals)],cpulse:on(w*.5),fmode:on(w*.8)?any(['beat','sec','echo']):'still'});
 if(S.shTex)Object.assign(o,on(.2+w*.5)?{texs:pats(),texMode:any(['random','cycle','beat']),texCs:on(w)?['#000000',...any(PALS).slice(0,2)]:['#000000'],texPart:r(30+w*30,100),texSize:r(25,60)}:{texs:[]});
 if(S.shLine)Object.assign(o,{omode:any(w<.5?['random','random','every']:['random','every','all']),ochance:r(15,30+w*50),every:r(3,9),seed:r(1,99),lvar:on(w*.4),lnum:on(w*.6)?r(2,2+Math.round(w*3)):1,lw:r(7,12),lines:['#ffffff',...any(PALS).slice(0,r(0,1+Math.round(w*2)))],lanim:on(w)?any(['beat','run']):'still',ltexs:on(w*.2)?pats():[],lstyle:on(.25+w*.5)?any([...LSTY,'mix']):'smooth',lsmove:any(['still','bass','bass','beat','run']),lsz:r(15,30+w*30),lcnt:r(30,70),lsvar:r(30,90),lslong:r(10,45),lseed:r(0,99)});
 if(S.shKal)Object.assign(o,{kal:on(.6)?any(['kal','h','v','quad','ring','drop']):'none',kseg:r(3,8),kzoom:100,kang:r(0,180),kspin:on(w*.6)?any([20,-20]):0});
 if(S.shBg&&S.bg!=='image')Object.assign(o,{bg:any(['white','white','black','color']),bgcs:[...any(pals)],bgAnim:on(w)?any(['beat','sec']):'still'});
 if(Object.keys(o).length){set(o);frame0()}}
$('shuffle').onclick=$('shgo').onclick=shuffle;
function say(t){$('msg').textContent=t||'';$('msg').hidden=!t;if(t)openTab('art')}
const wait=t=>{$('busy').textContent=t||'';$('busy').hidden=!t};

/* ================= pictures and clips to a black shape ================= */
const uid=()=>'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function picAsset(src,w,h,name){
 const k=Math.min(1400/Math.max(w,h),Math.max(1,900/Math.max(w,h)));w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));
 const raw=new OffscreenCanvas(w,h),x=raw.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);const F=gray(x.getImageData(0,0,w,h)),n=w*h;let clear=0,mid=0;
 for(let i=0;i<n;i++)if(F.A[i]<128)clear++;for(let i=0;i<n;i+=7)if(F.A[i]>200&&F.L[i]>50&&F.L[i]<205)mid+=7;
 const A={ok:true,name,w,h,F,raw,thumb:raw,cuts:{},masks:new Map(),alpha:clear>n*.03};A.photo=!A.alpha&&mid>n*.25;A.auto=guess(F,A.alpha);return A}
function gray(im){const{width:w,height:h,data:d}=im,n=w*h,L=new Uint8ClampedArray(n),A=new Uint8ClampedArray(n);for(let i=0;i<n;i++){const j=i*4;A[i]=d[j+3];L[i]=d[j]*.299+d[j+1]*.587+d[j+2]*.114}return{w,h,d,L,A}}
function guess({w,h,L,A},alpha){const n=w*h,thr=alpha?200:otsu(L,A);let sum=0,cnt=0;if(alpha){for(let i=0;i<n;i++)if(A[i]>200){sum+=L[i];cnt++}}
 else{for(let i=0;i<w;i++){sum+=L[i]+L[n-1-i];cnt+=2}for(let j=0;j<h;j++){sum+=L[j*w]+L[j*w+w-1];cnt+=2}sum=255*cnt-sum}const invert=cnt?sum/cnt>150:false;return{thr:alpha?200:invert?255-thr:thr,invert}}
function tone({w,h,L},detail){const n=w*h;if(!detail)return L;const r=Math.round(Math.max(w,h)/22),b=box(box(L,w,h,r),w,h,r),o=new Uint8ClampedArray(n),k=detail/100;for(let i=0;i<n;i++)o[i]=L[i]*(1-k)+(128+(L[i]-b[i])*2.4)*k;return o}
function otsu(L,A){const H=new Float64Array(256);let N=0,T=0;for(let i=0;i<L.length;i++)if(A[i]>128){H[L[i]]++;N++;T+=L[i]}
 let w=0,s=0,best=-1,a=128,b=128;for(let t=0;t<256;t++){w+=H[t];s+=t*H[t];if(!w||w===N)continue;const d=s/w-(T-s)/(N-w),v=w*(N-w)*d*d;if(v>best*1.000001){best=v;a=b=t}else if(v>=best*.999999)b=t}return clamp(Math.round((a+b)/2),40,215)}
function box(a,w,h,r){const o=new Uint8ClampedArray(a.length),q=2*r+1;
 for(let y=0;y<h;y++){let s=0,p=y*w;for(let i=-r;i<=r;i++)s+=a[p+clamp(i,0,w-1)];for(let x=0;x<w;x++){o[p+x]=s/q;s+=a[p+Math.min(w-1,x+r+1)]-a[p+Math.max(0,x-r)]}}
 const z=new Uint8ClampedArray(a.length);for(let x=0;x<w;x++){let s=0;for(let i=-r;i<=r;i++)s+=o[x+w*clamp(i,0,h-1)];for(let y=0;y<h;y++){z[x+y*w]=s/q;s+=o[x+w*Math.min(h-1,y+r+1)]-o[x+w*Math.max(0,y-r)]}}return z}
const scr=new OffscreenCanvas(8,8),sx=scr.getContext('2d',{willReadFrequently:true});
function frameOf(A,f){if(!A.mov)return A.F;const c=A.frames[f%A.frames.length],k=Math.min(2,720/Math.max(c.width,c.height)),w=Math.round(c.width*k),h=Math.round(c.height*k);if(scr.width!==w||scr.height!==h){scr.width=w;scr.height=h}sx.imageSmoothingQuality='high';sx.globalCompositeOperation='copy';sx.drawImage(c,0,0,w,h);return gray(sx.getImageData(0,0,w,h))}
function alphaOf(A,F,s){if(s.cut==='none')return F.A;const c=s.cut==='plain'?(A.mov?plain(F):A.cuts.plain||=plain(F)):A.cuts[s.cut];if(!c)return F.A;const o=new Uint8ClampedArray(c.length);for(let i=0;i<o.length;i++)o[i]=F.A[i]*c[i]/255;return o}
/* ---------- text as artwork ---------- */
let MYF=[];const fontReady=new Map();
function useFont(k){if(!self.DPFONTS)return;const f=[...FONTS,...MYF].find(q=>q[0]===k)||FONTS[0];for(const[n,b,u] of DPFONTS)if(f[3].includes(n)){const id=n+u;if(fontReady.has(id))continue;fontReady.set(id,1);const F=new FontFace(n,Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,u?{unicodeRange:u}:{unicodeRange:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122'});document.fonts.add(F);F.load().then(()=>{for(const A of AS.values())if(A.txt)A.ver++;dirty=true;lastPrev='';$('strip').dataset.k='';sync();prev()},()=>{})}}
async function addFont(f){const n='My'+Math.random().toString(36).slice(2,8),F=new FontFace(n,await f.arrayBuffer());await F.load();document.fonts.add(F);const name=f.name.replace(/\.[^.]+$/,'').slice(0,40),id='my:'+name;MYF=[...MYF.filter(q=>q[0]!==id),[id,name+' (mine)','400',n+',sans-serif',1,0]];$('font').replaceChildren();return id}
const txtAsset=()=>({txt:true,ok:true,name:'Text',cuts:{},masks:new Map(),ver:0,said:[],auto:{}});
const TS=/\[(\d+):(\d+(?:[.:]\d+)?)\]/g,WS=/<(\d+):(\d+(?:[.:]\d+)?)>/g,sec1=(m,x)=>+m*60+ +String(x).replace(':','.');
/* a long line in two or three even rows, so that it stays big */
function rows(x){const k=Math.min(3,Math.ceil(x.length/17)),q=x.split(' ');if(k<2||q.length<2)return x;const o=[''];for(const w of q){const c=o[o.length-1],left=k-o.length;if(c&&left>0&&c.length+w.length/2>=x.length/k)o.push(w);else o[o.length-1]=c?c+' '+w:w}return o.join('\n')}
/* the text as lines in the order they are sung: a = start, x = text, q = its words, T = when each word comes, ex = the words have their own times */
function lyrRows(t){let timed=false;const L=t.txt.split(/\r?\n/).map(l=>{const a=[...l.matchAll(TS)].map(m=>sec1(m[1],m[2]));if(a.length)timed=true;const y=l.replace(TS,'').replace(/^\[[a-z]+:.*\]$/i,''),v=[...y.matchAll(WS)].map((m,i,q)=>({t:sec1(m[1],m[2]),x:y.slice(m.index+m[0].length,q[i+1]?.index).trim()})).filter(q=>q.x);return{a,v,x:y.replace(WS,'').replace(/\s+/g,' ').trim()}}).filter(l=>l.x||l.a.length);
 const R=[];for(const l of L)for(const a of l.a.length?l.a:[null])R.push({a,x:l.x,v:l.v});if(timed)R.sort((p,q)=>(p.a??0)-(q.a??0));
 R.forEach((l,i)=>{const o=l.a??0;l.ex=!!l.v.length&&l.a!=null;if(l.ex){const z=l.a-l.v[0].t;l.q=l.v.map(q=>q.x);l.T=l.v.map(q=>q.t+(Math.abs(z)>1?z:0));return}
  const q=l.q=l.x.split(/\s+/).filter(Boolean),n=R[i+1]?.a??o+3,g=q.map(LYRICS.weight),sum=g.reduce((p,c)=>p+c,0)||1,d=Math.min(.6*q.length,(n-o)*.9)/sum;let at=0;l.T=q.map((_,j)=>{const s=o+at*d;at+=g[j];return s})});return{R,L,timed}}
/* w = what is shown, t = when, r = which line and word of the text it is */
function words(t){const A=AS.get(t.id);if(t.tstep==='live')return{w:A?.said.length?A.said:[' '],t:null};if(A&&A.wo===t)return A.wv;const k=t.txt+t.tsplit+t.tcase;if(A?.wk===k){A.wo=t;return A.wv}const up=q=>t.tcase?q.toUpperCase():q,W=[],T=[],r=[],{R,L,timed}=lyrRows(t);
 if(t.tsplit==='all')W.push(up(L.map(l=>l.x).join('\n')));
 else R.forEach((l,i)=>{if(t.tsplit==='line'||!l.q.length){W.push(up(t.tsplit==='line'&&timed?rows(l.x):l.x));T.push(l.a??0);r.push([i,0])}else l.q.forEach((x,j)=>{W.push(up(x));T.push(l.T[j]);r.push([i,j])})});
 const v={w:W.length?W:[' '],t:timed&&t.tsplit!=='all'?T:null,r};if(A){A.wk=k;A.wv=v;A.wo=t}return v}
/* the same text with word k moved by dt seconds: alone, with its whole line, or with everything after it. It never passes its neighbours. */
function retime(t,k,dt,how){const{t:P,r}=words(t),{R}=lyrRows(t),W=t.tsplit==='word',[i,j]=r[k];if(!W&&how==='word')how='line';let f=k,e=k;if(how==='line'){while(f>0&&r[f-1][0]===i)f--;while(e<r.length-1&&r[e+1][0]===i)e++}
 const lo=(f?P[f-1]+.02:0)-P[f],hi=how==='rest'||e===r.length-1?1e6:P[e+1]-.02-P[e];dt=clamp(dt,Math.min(0,lo),Math.max(0,hi));
 if(W)for(const l of[R[i-1],R[i]])if(l?.q.length&&l.a!=null)l.ex=true; // the words around it stay where they are
 R.forEach((l,n)=>{if(l.a==null)return;const from=n<i?1e9:n>i?(how==='rest'?0:1e9):how==='line'||!W?0:j,to=how==='word'?j:1e9;l.T=l.T.map((s,m)=>m>=from&&m<=to?s+dt:s);if(from===0)l.a+=dt});
 const st=(s,...b)=>LYRICS.stamp(Math.max(0,s)*1000,...b);return{dt,txt:R.map(l=>l.a==null?l.x:st(l.a)+(l.ex?l.q.map((x,m)=>st(l.T[m],'<','>')+x).join(' '):' '+l.x).trimEnd()).join('\n')}}
const mcx=new OffscreenCanvas(4,4).getContext('2d');
function textMask(t,f){const{w}=words(t),F=[...FONTS,...MYF].find(q=>q[0]===t.font)||FONTS[0],P=260,X=F[4],css=`${F[2]} ${P}px ${F[3]}`;useFont(t.font);mcx.font=css;const str=w[f]??' ';if(!str.trim())return null;const wid=q=>Math.max(...q.split('\n').map(l=>mcx.measureText(l).width))*X;
 const L=str.split('\n'),W0=Math.max(8,wid(str)),k=Math.min(1,2000/W0),lh=P*1.04,w1=Math.ceil((W0+P*.5)*k),h1=Math.ceil((lh*(L.length-1)+P*1.5)*k),c=new OffscreenCanvas(w1,h1),g=c.getContext('2d',{willReadFrequently:true});
 g.scale(k,k);g.font=css;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.translate((W0+P*.5)/2,P*1.05);g.scale(X,1);L.forEach((l,i)=>{g.fillText(l,0,i*lh);if(F[5]){g.lineWidth=P*F[5];g.strokeText(l,0,i*lh)}});
 const d=g.getImageData(0,0,w1,h1).data;let x0=w1,y0=h1,x1=-1,y1=-1;for(let y=0,i=3;y<h1;y++)for(let x=0;x<w1;x++,i+=4)if(d[i]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null;
 const m={c,b:null,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};if(!t.tfit&&w.length>1){const A=AS.get(t.id),big=A?.big||Math.max(...w.slice(0,400).map(q=>q.trim()?wid(q):0));if(A)A.big=big;m.nm=Math.max(m.w,m.h,Math.min(big,P*7)*k)}return m}
const MK=['bw','txt','font','tsplit','tcase','tfit','cut','thr','detail','blur','invert','solid','paper'];
function maskOf(s,f=0){const A=AS.get(s.id);if(!A?.ok)return null;if(f<0)return null;f=A.mov?f%A.frames.length:A.txt?(t=>t?f%t:0)(words(s).w.length):0;const cu=s.cut in A.cuts;if(A.mo!==s||A.mv!==A.ver||A.mc!==cu){A.mo=s;A.mv=A.ver;A.mc=cu;const key=MK.map(k=>k==='txt'&&A.txt&&s.tstep!=='live'?words(s).w.join('|'):s[k]).join()+cu+(A.ver||0);if(A.mkey!==key){A.mkey=key;A.masks.clear();A.mid=uid();A.big=0}}
 let m=A.masks.get(f);if(m!==undefined)return m;m=A.txt?textMask(s,f):s.bw?mask(A,frameOf(A,f),s):full(A,f,s);if(m)m.id=A.mid+f;A.masks.set(f,m);if(A.masks.size>140)A.masks.delete(A.masks.keys().next().value);return m}
/* threshold off: the picture keeps its own colours, only the cut-out applies */
function full(A,f,s){const src=A.mov?A.frames[f]:A.raw;let c=src,x0=0,y0=0,x1=src.width-1,y1=src.height-1;
 if(s.cut!=='none'){const F=frameOf(A,f),al=alphaOf(A,F,s),{w,h}=F;c=new OffscreenCanvas(w,h);const g=c.getContext('2d'),im=new ImageData(new Uint8ClampedArray(F.d),w,h);for(let i=0;i<w*h;i++)im.data[i*4+3]=al[i];g.putImageData(im,0,0);x1=w-1;y1=h-1;
  if(!A.mov){x0=w;y0=h;x1=y1=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)if(al[i]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null}}
 return{c,b:null,full:true,rect:c===src&&!A.alpha,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}
function mask(A,F,s){const{w,h}=F,n=w*h,al=alphaOf(A,F,s),L=tone(F,s.detail);let v=new Uint8ClampedArray(n);for(let i=0;i<n;i++){const l=s.invert?255-L[i]:L[i];v[i]=al[i]<8?255:255-(255-l)*al[i]/255}
 if(s.blur)v=box(box(v,w,h,s.blur),w,h,s.blur);const a=new Uint8ClampedArray(n);for(let i=0;i<n;i++)a[i]=Math.min(al[i]<250&&al[i]>7?al[i]:255,255*((s.thr-v[i])/24+.5));
 const fill=a=>{const o=new Uint8Array(n),q=new Int32Array(n);let t=0;const p=i=>{if(!o[i]&&a[i]<128){o[i]=1;q[t++]=i}};for(let x=0;x<w;x++){p(x);p(n-1-x)}for(let y=0;y<h;y++){p(y*w);p(y*w+w-1)}
  for(let k=0;k<t;k++){const i=q[k],x=i%w;if(x)p(i-1);if(x<w-1)p(i+1);if(i>=w)p(i-w);if(i<n-w)p(i+w)}const z=new Uint8ClampedArray(n);for(let i=0;i<n;i++)z[i]=o[i]?a[i]:255;return z};
 const body=s.paper?(A.alpha||s.cut!=='none'?al:fill(a)):null;if(s.solid)a.set(fill(a));
 let x0=w,y0=h,x1=-1,y1=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)if(a[i]>100||body&&body[i]>100){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const cvs=a=>{const c=new OffscreenCanvas(w,h),g=c.getContext('2d'),im=g.createImageData(w,h);for(let i=0;i<n;i++)im.data[i*4+3]=a[i];g.putImageData(im,0,0);return c};
 if(A.mov)return{c:cvs(a),b:body&&cvs(body),x:0,y:0,w,h};if(x1<0)return null;return{c:cvs(a),b:body&&cvs(body),x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}
/* the outline of a shape as curves, so it can grow without pixels */
function trace(c,soft){if(soft){const q=new OffscreenCanvas(Math.ceil(c.width*.4),Math.ceil(c.height*.4)),x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,q.width,q.height);const v=trace(q);if(v)v.k*=c.width/q.width;return v} // jagged GIF edges
 const k=Math.min(2.5,900/Math.max(c.width,c.height)),w=Math.max(1,Math.round(c.width*k)),h=Math.max(1,Math.round(c.height*k)),o=new OffscreenCanvas(w,h),g=o.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(c,0,0,w,h);const d=g.getImageData(0,0,w,h).data,W=w+2,H=h+2,V=new Uint8Array(W*H);
 for(let y=0;y<h;y++)for(let x=0,i=y*w*4+3,j=(y+1)*W+1;x<w;x++,i+=4,j++)V[j]=d[i];
 const T=[null,[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],null],nx=new Int32Array(2*W*H).fill(-1),E=(e,x,y)=>e===0?2*(y*W+x):e===1?2*(y*W+x+1)+1:e===2?2*((y+1)*W+x):2*(y*W+x)+1;
 for(let y=0;y<H-1;y++)for(let x=0,j=y*W;x<W-1;x++,j++){const q=T[(V[j]>127)|(V[j+1]>127)<<1|(V[j+W+1]>127)<<2|(V[j+W]>127)<<3];if(q)for(let i=0;i<q.length;i+=2)nx[E(q[i],x,y)]=E(q[i+1],x,y)}
 const P=new Path2D(),at=e=>{const j=e>>1,x=j%W,y=j/W|0,a=V[j],b=V[e&1?j+W:j+1],t=(127.5-a)/(b-a);return e&1?[x-.5,y+t-.5]:[x+t-.5,y-.5]};let some=false;
 for(let s=0;s<nx.length;s++){if(nx[s]<0)continue;const R=[];let e=s;while(nx[e]>=0){const n=nx[e];nx[e]=-1;R.push(at(e));e=n}if(R.length<12)continue;
  let far=0,m=0;for(let i=1;i<R.length;i++){const q=(R[i][0]-R[0][0])**2+(R[i][1]-R[0][1])**2;if(q>m){m=q;far=i}}R.push(R[0]);const keep=new Uint8Array(R.length);keep[0]=keep[far]=1;const st=[[0,far],[far,R.length-1]];
  while(st.length){const[a,b]=st.pop(),[x0,y0]=R[a],dx=R[b][0]-x0,dy=R[b][1]-y0,l=Math.hypot(dx,dy)||1;let best=.6,bi=-1;for(let i=a+1;i<b;i++){const q=Math.hypot(dx,dy)<1e-6?Math.hypot(R[i][0]-x0,R[i][1]-y0):Math.abs((R[i][0]-x0)*dy-(R[i][1]-y0)*dx)/l;if(q>best){best=q;bi=i}}if(bi>0){keep[bi]=1;st.push([a,bi],[bi,b])}}
  const Q=R.slice(0,-1).filter((_,i)=>keep[i]),n=Q.length;if(n<3)continue;some=true;const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];P.moveTo(...mid(Q[n-1],Q[0]));
  for(let i=0;i<n;i++){const a=Q[(i+n-1)%n],b=Q[i],c=Q[(i+1)%n],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),cs=((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))/(l1*l2||1),e=mid(b,c);if(cs<.72&&l1>3&&l2>3){P.lineTo(...b);P.lineTo(...e)}else P.quadraticCurveTo(...b,...e)}P.closePath()}
 return some?{p:P,k:1/k}:null}
/* curves of a mask, made once; a picture in its own colours gets a two-tone version for the burst */
function curves(m,t,A,fr){if(m.vec!==undefined)return m.vec;if(!m.full)return m.vec={ink:trace(m.c),body:m.b&&trace(m.b),r:1,src:m.b||m.c};const f=A.mov?fr%A.frames.length:0,F=frameOf(A,f),z=mask(A,F,{...t,bw:true,paper:true,solid:false});return m.vec=z?{ink:trace(z.c,A.mov),body:z.b&&trace(z.b,A.mov),r:(A.mov?A.frames[f].width:A.raw.width)/F.w,two:true,src:z.b||z.c}:null}
/* the edge of an outline: spikes, zigzag and the rest, drawn along the shape's contour */
const LSTY=['spikes','even','needles','zigzag','saw','big','hook','tribal','waves','fuzz'],LSK={needles:1.3,waves:1.5,fuzz:.45,big:1.9,hook:1.5,tribal:1.6};
function loops(c,bl=0){const k=Math.min(1,420/Math.max(c.width,c.height)),mg=Math.ceil(bl*k*2.5)+2,w=Math.max(1,Math.round(c.width*k))+2*mg,h=Math.max(1,Math.round(c.height*k))+2*mg,o=new OffscreenCanvas(w,h),g=o.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';if(bl*k>.7)g.filter='blur('+(bl*k).toFixed(1)+'px)';g.drawImage(c,mg,mg,w-2*mg,h-2*mg);g.filter='none';const TH=bl*k>.7?70:127;const d=g.getImageData(0,0,w,h).data,W=w+2,H=h+2,V=new Uint8Array(W*H);
 for(let y=0;y<h;y++)for(let x=0,i=y*w*4+3,j=(y+1)*W+1;x<w;x++,i+=4,j++)V[j]=d[i];
 const T=[null,[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],null],nx=new Int32Array(2*W*H).fill(-1),E=(e,x,y)=>e===0?2*(y*W+x):e===1?2*(y*W+x+1)+1:e===2?2*((y+1)*W+x):2*(y*W+x)+1;
 for(let y=0;y<H-1;y++)for(let x=0,j=y*W;x<W-1;x++,j++){const q=T[(V[j]>TH)|(V[j+1]>TH)<<1|(V[j+W+1]>TH)<<2|(V[j+W]>TH)<<3];if(q)for(let i=0;i<q.length;i+=2)nx[E(q[i],x,y)]=E(q[i+1],x,y)}
 const at=e=>{const j=e>>1,x=j%W,y=j/W|0,a=V[j],b=V[e&1?j+W:j+1],t=(TH+.5-a)/(b-a);return e&1?[x-.5,y+t-.5]:[x+t-.5,y-.5]},out=[];
 for(let s=0;s<nx.length;s++){if(nx[s]<0)continue;const R=[];let e=s;while(nx[e]>=0){const n=nx[e];nx[e]=-1;R.push(at(e));e=n}if(R.length<8)continue;
  let far=0,m=0;for(let i=1;i<R.length;i++){const q=(R[i][0]-R[0][0])**2+(R[i][1]-R[0][1])**2;if(q>m){m=q;far=i}}R.push(R[0]);const keep=new Uint8Array(R.length);keep[0]=keep[far]=1;const st=[[0,far],[far,R.length-1]];
  while(st.length){const[a,b]=st.pop(),[x0,y0]=R[a],dx=R[b][0]-x0,dy=R[b][1]-y0,l=Math.hypot(dx,dy)||1;let best=.5,bi=-1;for(let i=a+1;i<b;i++){const q=Math.abs((R[i][0]-x0)*dy-(R[i][1]-y0)*dx)/l;if(q>best){best=q;bi=i}}if(bi>0){keep[bi]=1;st.push([a,bi],[bi,b])}}
  const Q=R.slice(0,-1).filter((_,i)=>keep[i]);if(Q.length<3)continue;let ar=0;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];ar+=a[0]*b[1]-b[0]*a[1]}out.push({p:Q.map(([x,y])=>[(x-mg)/k,(y-mg)/k]),a:ar/2/k/k})}
 let big=0;for(const r of out)if(Math.abs(r.a)>Math.abs(big))big=r.a;for(const r of out)r.o=Math.sign(r.a)===Math.sign(big);return out}
function edgePath(RS,Z,A,P,base){const out=new Path2D(),st=Z.st;let sd=(Z.sd*7919+13)%2147483647||1;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;P*=LSK[st]||1;if(st==='fuzz')A*=.6;if(st==='waves')A*=.45;if(st==='big')A*=2.6;if(st==='hook')A*=1.9;if(st==='tribal')A*=2.1;const exact=st==='big'||st==='hook'||st==='tribal'||st==='spikes',lg=(Z.lg??25)/100;const vr=(Z.vr??40)/100;
 for(const{p,o,a:ar}of RS){const n0=p.length,cum=[0];for(let i=0;i<n0;i++){const a=p[i],b=p[(i+1)%n0];cum.push(cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=cum[n0];if(L<1||!o&&L<TAU*base*1.6)continue;
  const M=Math.min(3000,Math.max(24,Math.ceil(L/Math.max(.5,Math.min(P/10,4))))),X=new Float32Array(M),Y=new Float32Array(M);for(let i=0,s=0;i<M;i++){const t=i*L/M;while(cum[s+1]<t)s++;const f=(t-cum[s])/(cum[s+1]-cum[s]||1),a=p[s],b=p[(s+1)%n0];X[i]=a[0]+(b[0]-a[0])*f;Y[i]=a[1]+(b[1]-a[1])*f}
  const sg=Math.sign(ar)||1,w=Math.max(2,Math.round(M*Math.min(P,L/6)/L/(exact?.8:3))),NX=new Float32Array(M),NY=new Float32Array(M);for(let i=0;i<M;i++){const a=(i+w)%M,b=(i-w+M)%M,tx=X[a]-X[b],ty=Y[a]-Y[b],l=Math.hypot(tx,ty)||1;NX[i]=ty/l*sg;NY[i]=-tx/l*sg}
  const pt=(u,d,dn)=>{u=(u%M+M)%M;const i=Math.floor(u),j=(i+1)%M,f=u-i;let nx=NX[i]+(NX[j]-NX[i])*f,ny=NY[i]+(NY[j]-NY[i])*f;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const x=X[i]+(X[j]-X[i])*f+nx*base,y=Y[i]+(Y[j]-Y[i])*f+ny*base;return dn?[x,y+d]:[x+nx*d,y+ny*d]};
  const U=[],add=(u,d,dn)=>U.push(pt(u,d,dn));
  if(!o){for(let i=M-1;i>=0;i--)U.push([X[i]-NX[i]*base,Y[i]-NY[i]*base]);U.reverse()}
  else if(L<P*1.2)for(let i=0;i<M;i++)add(i,0);
  else{const k=Math.max(3,Math.round(L/P)),q=M/k,u0=(Z.ph||0)/8*q,ny=u=>pt(u,0)[1]-pt(u,-1)[1];
   const AA=A;for(let i=0;i<k;i++){const a=u0+i*q,A=AA*(Z.fn?Z.fn(i/k):1);
    if(st==='zigzag'){add(a,0);add(a+q/2,A)}
    else if(st==='saw'){add(a,0);add(a+q*.85,A)}
    else if(st==='spikes'){const r1=rnd(),r2=rnd(),l=Z.fn?1:r1<lg?1+vr*(1.5+.7*r2):.55+.15*r2;add(a,0);add(a+q/2,A*l)}else if(st==='even'){add(a,0);add(a+q/2,A*.8)}else if(st==='needles'){const l=1-vr*.6*rnd();add(a,0);add(a+q*.35,0);add(a+q*.5,A*1.1*l);add(a+q*.65,0)}
    else if(st==='fuzz'){add(a,0);add(a+q/2,A*(1-vr+vr*(.15+rnd()**2*1.3)))}
    else if(st==='big'){add(a,0);add(a+q/2,A)}else if(st==='hook'){for(let t=0;t<16;t++){const f=t/16*.78;add(a+f*q,A*Math.pow(f/.78,2.6))}add(a+q*.78,A)}else if(st==='tribal'){for(let t=0;t<24;t++){const f=t/24,c=.58,e=f<c?f/c:(1-f)/(1-c);add(a+f*q,A*Math.pow(e,3.2))}}
    else if(st==='waves'){const S=Math.max(4,Math.ceil(q));for(let t=0;t<S;t++){const f=t/S;add(a+f*q,A*.5*(1-Math.cos(TAU*f)))}}
    else add(a,0)}}
  out.moveTo(...U[0]);for(let i=1;i<U.length;i++)out.lineTo(...U[i]);out.closePath()}
 return out}
let lastPrev='';function prev(){const t=cur();if(!t)return;const A=AS.get(t.id);if(!A?.ok)return;const m=maskOf(t,0),key=t.id+A.mkey;if(key===lastPrev)return;lastPrev=key;if(A.txt){say('');return}say(m?'':'Nothing is dark enough at this threshold. Raise it, or swap black and white.');
 const src=A.mov?A.frames[0]:A.raw;for(const[id,c] of[['pa',src],['pb',m?.c]]){const q=$(id).getContext('2d');q.fillStyle=id==='pa'&&A.alpha&&A.auto.invert?'#2d297b':'#fff';q.fillRect(0,0,320,240);if(c){const k=Math.min(300/c.width,220/c.height);q.imageSmoothingQuality='high';q.drawImage(c,160-c.width*k/2,120-c.height*k/2,c.width*k,c.height*k)}}}
$('lsnew').onclick=()=>set({lseed:(S.lseed||0)+1});
$('autothr').onclick=()=>{const t=cur(),A=AS.get(t?.id);if(!A?.ok||A.txt)return;const F=frameOf(A,0),o=otsu(tone(F,t.detail),alphaOf(A,F,t));set({thr:t.invert?255-o:o})};

/* ---------- cut out a face or object, on this device ---------- */
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.append(s)});
let cutReady=null,run=null;
function cutLib(){return cutReady||=(async()=>{await script('face-api.js');await script('cutout-models.js');const tf=faceapi.tf,M=self.CUTOUT,raw=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
 try{await tf.setBackend('webgl')}catch{}await tf.ready();
 for(const[net,m] of[[faceapi.nets.tinyFaceDetector,M.det],[faceapi.nets.faceLandmark68Net,M.lm]])net.loadFromWeightMap(tf.io.decodeWeights(raw(m.b).buffer,m.w));
 const h=new Uint16Array(raw(M.w).buffer),W=new Float32Array(h.length);for(let i=0;i<h.length;i++){const s=h[i]&32768?-1:1,e=h[i]>>10&31,f=h[i]&1023;W[i]=s*(e?Math.pow(2,e-15)*(1+f/1024):f*Math.pow(2,-24))}
 const last=M.ops.map(()=>-1);last.push(1e9);M.ops.forEach((o,i)=>{for(const k of o[0]==='k'||o[0]==='A'?o.slice(1):[o[1]])last[k]=i});last[M.ops.length]=1e9;
 run=async x=>{const T=[x];for(let i=0;i<M.ops.length;i++){const o=M.ops[i],[t,a]=o,v=T[a];T[i+1]=tf.tidy(()=>{
   if(t==='c'){const[,,f,p,q,n,m,d]=o,z=p*q*n*m;return v.conv2d(tf.tensor4d(W.subarray(f,f+z),[p,q,n,m]),1,'same','NHWC',d).add(tf.tensor1d(W.subarray(f+z,f+z+m)))}
   return t==='r'?v.relu():t==='s'?v.sigmoid():t==='m'?tf.maxPool(v,2,2,'same'):t==='z'?tf.image.resizeBilinear(v,[o[2],o[3]],false,true):t==='A'?v.add(T[o[2]]):tf.concat(o.slice(1).map(k=>T[k]),3)});
   for(const k of new Set(t==='k'||t==='A'?o.slice(1):[a]))if(last[k]===i){T[k].dispose();T[k]=null}if(i%40===0)await tf.nextFrame()}
  const r=T[M.ops.length],d=await r.data();r.dispose();return d}})().catch(e=>{cutReady=null;throw e})}
function grid(d,s,w,h){let lo=1e9,hi=-1e9;for(const v of d){if(v<lo)lo=v;if(v>hi)hi=v}const c=new OffscreenCanvas(s,s),g=c.getContext('2d'),im=g.createImageData(s,s);for(let i=0;i<s*s;i++)im.data[i*4+3]=255*(d[i]-lo)/(hi-lo||1);g.putImageData(im,0,0);
 const o=new OffscreenCanvas(w,h),x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,w,h);const q=x.getImageData(0,0,w,h).data,r=new Uint8ClampedArray(w*h);for(let i=0;i<w*h;i++)r[i]=(q[i*4+3]-128)*3+128;return r}
async function subject(A){if(A.cuts.subject)return A.cuts.subject;const{w,h}=A,c=document.createElement('canvas');c.width=c.height=320;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,320,320);g.imageSmoothingQuality='high';g.drawImage(A.raw,0,0,320,320);
 const tf=faceapi.tf,x=tf.tidy(()=>{const t=tf.browser.fromPixels(c).toFloat();return t.div(t.max()).sub([.485,.456,.406]).div([.229,.224,.225]).expandDims(0)});
 return A.cuts.subject=grid(await run(x),320,w,h)}
async function face(A){const{w,h}=A,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(A.raw,0,0);let f=null;
 for(const z of[416,608,224]){const all=await faceapi.detectAllFaces(c,new faceapi.TinyFaceDetectorOptions({inputSize:z,scoreThreshold:.35})).withFaceLandmarks();f=all.sort((a,b)=>b.detection.box.area-a.detection.box.area)[0];if(f)break}
 if(!f)return null;const p=f.landmarks.positions,sub=await subject(A),J=p.slice(0,17),W=Math.hypot(J[16].x-J[0].x,J[16].y-J[0].y),sx=(J[16].x-J[0].x)/W,sy=(J[16].y-J[0].y)/W,ux=sy,uy=-sx,H=Math.hypot(p[27].x-J[8].x,p[27].y-J[8].y),at=(q,s,u)=>[q.x+sx*s*W+ux*u*H,q.y+sy*s*W+uy*u*H];
 const o=new OffscreenCanvas(w,h),x=o.getContext('2d',{willReadFrequently:true});x.beginPath();J.forEach((q,i)=>x.lineTo(...at(q,(i-8)*.004,-.03)));for(const q of[at(J[16],.3,-.25),at(J[16],.6,.1),at(J[16],.6,1.9),at(J[0],-.6,1.9),at(J[0],-.6,.1),at(J[0],-.3,-.25)])x.lineTo(...q);x.closePath();x.fill();
 const m=x.getImageData(0,0,w,h).data,r=new Uint8ClampedArray(w*h);let a=0,b=0;for(let i=0;i<w*h;i++){r[i]=m[i*4+3]*sub[i]/255;a+=r[i];b+=m[i*4+3]}
 if(a<b*.2){x.clearRect(0,0,w,h);x.beginPath();J.forEach(q=>x.lineTo(q.x,q.y));const e=at(J[16],0,.9),k=at(J[0],0,.9);x.bezierCurveTo(...e,...k,J[0].x,J[0].y);x.fill();const z=x.getImageData(0,0,w,h).data;for(let i=0;i<w*h;i++)r[i]=z[i*4+3]}return r}
function plain({w,h,d}){const n=w*h,r=new Uint8ClampedArray(n).fill(255),q=new Int32Array(n);let t=0;const E=[];for(let x=0;x<w;x+=4)E.push(x,n-1-x);for(let y=0;y<h;y+=4)E.push(y*w,y*w+w-1);
 const md=c=>E.map(i=>d[i*4+c]).sort((a,b)=>a-b)[E.length>>1],B=[md(0),md(1),md(2)],p=i=>{if(r[i]&&Math.hypot(d[i*4]-B[0],d[i*4+1]-B[1],d[i*4+2]-B[2])<52){r[i]=0;q[t++]=i}};E.forEach(p);
 for(let k=0;k<t;k++){const i=q[k],x=i%w;if(x)p(i-1);if(x<w-1)p(i+1);if(i>=w)p(i-w);if(i<n-w)p(i+w)}return box(r,w,h,1)}
const tell=t=>{$('cutmsg').textContent=t;$('cutmsg').hidden=!t};let cutQ=Promise.resolve();
const cutNow=id=>cutQ=cutQ.then(()=>cutRun(id));
async function cutRun(id){const t=S.items.find(q=>q.id===id),A=AS.get(id),m=t?.cut;if(!t||!A||A.mov||m==='none'||m==='plain'||A.cuts[m])return true;
 tell('');wait('Finding the '+(m==='face'?'face':'person or object'));$('cut').disabled=true;await new Promise(r=>setTimeout(r,60));let c=null,ok=true;
 try{await cutLib();c=m==='face'?await face(A):await subject(A)}catch(e){console.warn(e);ok=false}$('cut').disabled=false;wait('');
 if(c){A.cuts[m]=c;dirty=true;sync();prev();return true}tell(ok?'No face found in this picture. Try a larger, front-facing photo, or cut out the person or object.':'The cut-out tool could not run in this browser. Try removing a plain background instead.');if(S.items.find(q=>q.id===id)?.cut===m)quiet(id,{cut:'none'});return false}
async function pickCut(v){const t0=cur(),id=t0.id,A=AS.get(id);tell('');if(v==='none'){set({cut:v,...A.auto,paper:false,detail:0});return}
 set({cut:v});if(v!=='plain'&&!await cutNow(id))return;const t=S.items.find(q=>q.id===id);if(!t||t.cut!==v)return;const ph=A.photo&&v!=='plain',F=frameOf(A,0),o=otsu(tone(F,ph?35:0),alphaOf(A,F,t));quiet(id,{detail:ph?35:0,invert:false,paper:ph,thr:ph?o:Math.max(o,v==='plain'&&!A.photo&&!A.mov?200:o)})}

/* ---------- short clips from a video ---------- */
const seekTo=(v,t)=>new Promise((ok,no)=>{const k=setTimeout(()=>no(new Error('seek')),8000);v.onseeked=()=>{clearTimeout(k);ok()};v.currentTime=t});
async function vidAsset(f,name){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(f);await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=no;setTimeout(no,20000)});
 if(!isFinite(v.duration)){await seekTo(v,1e7);if(!isFinite(v.duration))v.dur=v.currentTime}if(!v.videoWidth)throw 0;return{vid:v,mov:true,file:f,name,dur:v.dur||v.duration,cuts:{},masks:new Map(),ok:false,ver:0,frames:[]}}
let clipQ=Promise.resolve();const clip=id=>clipQ=clipQ.then(()=>clipRun(id)).catch(e=>{console.warn(e);wait('');say('This part of the video could not be read. Try another start time.')});
async function clipRun(id){const t=S.items.find(q=>q.id===id),A=AS.get(id);if(!t||!A)return;const v=A.vid,s=clamp(t.vs,0,Math.max(0,A.dur-.2)),len=Math.min(t.vl,A.dur-s),N=Math.max(1,Math.floor(len*VFPS)),k=Math.min(1,400/Math.max(v.videoWidth,v.videoHeight)),w=Math.max(2,Math.round(v.videoWidth*k)),h=Math.max(2,Math.round(v.videoHeight*k)),out=[];
 for(let i=0;i<N;i++){await seekTo(v,Math.min(A.dur-.01,s+(i+.5)/VFPS));const c=new OffscreenCanvas(w,h),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(v,0,0,w,h);out.push(c);if(i%4===0)wait('Reading the clip '+Math.round(i/N*100)+'%');const n=S.items.find(q=>q.id===id);if(!n||n.vs!==t.vs||n.vl!==t.vl){if(!n)wait('');return}}
 wait('');const first=!A.auto;Object.assign(A,{frames:out,thumb:out[0],ok:true,vs:t.vs,vl:t.vl,ver:A.ver+1});if(first){A.auto=guess(frameOf(A,N>>1),false);A.photo=false;if(A.fresh)quiet(id,A.auto)}dirty=true;sync();prev()}
$('vsnd').onclick=()=>set({sound:cur().id});

/* ---------- palette from a picture ---------- */
function palette(src,w,h){const k=120/Math.max(w,h),W=Math.max(1,Math.round(w*k)),H=Math.max(1,Math.round(h*k)),c=new OffscreenCanvas(W,H),g=c.getContext('2d');g.drawImage(src,0,0,W,H);const d=g.getImageData(0,0,W,H).data,P=[];
 for(let i=0;i<d.length;i+=4)if(d[i+3]>128)P.push([d[i],d[i+1],d[i+2]]);if(!P.length)return[];const D=(a,b)=>2*(a[0]-b[0])**2+4*(a[1]-b[1])**2+3*(a[2]-b[2])**2;
 let C=[P[0]];while(C.length<14){let b=-1,m=null;for(let i=0;i<P.length;i+=3){const q=Math.min(...C.map(c=>D(P[i],c)));if(q>b){b=q;m=P[i]}}if(b<400)break;C.push(m)}
 let N;for(let it=0;it<10;it++){const s=C.map(()=>[0,0,0,0]);for(const p of P){let b=1e9,j=0;C.forEach((c,i)=>{const q=D(p,c);if(q<b){b=q;j=i}});const z=s[j];z[0]+=p[0];z[1]+=p[1];z[2]+=p[2];z[3]++}N=s.map(z=>z[3]);C=C.map((c,i)=>N[i]?s[i].slice(0,3).map(v=>v/N[i]):c)}
 const R=C.map((c,i)=>{const M=Math.max(...c),m=Math.min(...c);return{c,s:Math.pow(N[i]/P.length,.35)*(.12+(M-m)/255),g:M<38||m>232||M-m<26}}).filter((x,i)=>N[i]).sort((a,b)=>a.g-b.g||b.s-a.s),O=[];
 for(const x of R)if(O.length<5&&!x.g&&O.every(o=>D(o,x.c)>5500))O.push(x.c);return O.map(c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''))}
function usePal(src,w,h,what){const p=palette(src,w,h),m=$('palmsg');m.hidden=false;if(!p.length){m.textContent=what+' has only black and white in it, so the colours stay as they were.';return}set({colors:p});m.textContent=p.length+(p.length>1?' colours':' colour')+' taken from '+what+'.'}
$('palart').onclick=()=>{const A=AS.get(cur()?.id);if(A?.ok&&!A.txt)usePal(A.thumb,A.thumb.width,A.thumb.height,A.name)};$('palpic').onclick=()=>$('filepl').click();
async function pic(f){const u=URL.createObjectURL(f),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}const k=Math.min(1,2400/Math.max(im.naturalWidth,im.naturalHeight)),c=new OffscreenCanvas(Math.max(1,Math.round(im.naturalWidth*k)),Math.max(1,Math.round(im.naturalHeight*k)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
const pick=(id,m,fn)=>$(id).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const c=await pic(f);$(m).hidden=true;fn(c,f)}catch{$(m).hidden=false;$(m).textContent=f.name+' could not be read. Use a PNG or JPEG.'}};
pick('filepl','palmsg',(c,f)=>usePal(c,c.width,c.height,f.name));
const isG=f=>/\.(gif|webp)$/i.test(f.name||'')||/^image\/(gif|webp)$/.test(f.type);
async function setBg(f){const A=isG(f)?await openMoving(f,f.name||'Background'):null;IM.bg=A?A.frames[0]:await pic(f);IM.bgA=A}
$('filebg').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{await setBg(f);$('bgmsg').hidden=true;set({bg:'image'});db(s=>s.put(f,'bg')).catch(()=>{})}catch{$('bgmsg').hidden=false;$('bgmsg').textContent=f.name+' could not be read. Use a PNG, JPEG or GIF.'}};
$('tobg').onclick=async()=>{const t=cur(),A=AS.get(t?.id);if(!A?.ok||A.txt)return;try{let f;if(A.gif)f=await db(s=>s.get('it:'+t.id));if(!f){const c=A.mov?A.frames[0]:A.raw;f=new File([await c.convertToBlob({type:'image/png'})],'background.png',{type:'image/png'})}await setBg(f);set({bg:'image'});dirty=true;db(s=>s.put(f,'bg')).catch(()=>{});$('tobgm').hidden=false}catch{say('This picture could not be used as the background.')}};$('bgup').onclick=()=>$('filebg').click();
pick('filetx','txmsg',(c,f)=>{IM.own=c;thumb();set({[txTo]:[...new Set([...S[txTo],'own'])]});db(s=>s.put(f,'tex')).catch(()=>{})});

/* ---------- patterns, drawn as seamless tiles ---------- */
const TC=new Map(),TZ=512;
function tile(k){if(TC.has(k))return TC.get(k);const c=new OffscreenCanvas(TZ,TZ),g=c.getContext('2d'),im=g.createImageData(TZ,TZ);let sd=k.length*977+k.charCodeAt(0);const rn=()=>(sd=sd*16807%2147483647)/2147483647;
 const noise=f=>{const G=Float32Array.from({length:f*f},rn);return(x,y)=>{x=x/TZ*f+f*4;y=y/TZ*f+f*4;const i=Math.floor(x),j=Math.floor(y),s=v=>v*v*(3-2*v),a=s(x-i),b=s(y-j),q=(i,j)=>G[i%f+j%f*f];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}},n4=noise(4),n5=noise(5),n9=noise(9),n20=noise(20);
 const cells=(m,jit)=>{const P=[];for(let j=0;j<m;j++)for(let i=0;i<m;i++)P.push([(i+.5+(j%2)*.5+(rn()-.5)*jit)/m*TZ,(j+.5+(rn()-.5)*jit)/m*TZ,rn()]);return(x,y)=>{let a=1e9,b=1e9,p=null,dx,dy;for(const q of P){let u=Math.abs(x-q[0]),v=Math.abs(y-q[1]);u=Math.min(u,TZ-u);v=Math.min(v,TZ-v);const d=Math.hypot(u,v);if(d<a){b=a;a=d;p=q}else if(d<b)b=d}return[a,b,p]}};
 const leo=cells(6,.55),gir=cells(5,.8),A=TAU/TZ;
 const F={zebra:(x,y)=>Math.sin(A*(y*7+x)+(n4(x,y)-.5)*11+(n9(x,y)-.5)*3)*9,
  tiger:(x,y)=>(Math.sin(A*y*8+(n4(x,y)-.5)*9+(n9(x,y)-.5)*4)-.25-1.1*Math.abs(Math.sin(A*x*1+(n5(x,y)-.5)*5))+.45)*9,
  cow:(x,y)=>(n4(x,y)*.75+n9(x,y)*.25-.53)*60,
  giraffe:(x,y)=>{const[a,b]=gir(x+(n20(x,y)-.5)*16,y+(n20(y,x)-.5)*16);return(b-a-13)*.6},
  leopard:(x,y)=>{const[a,,p]=leo(x+(n9(x,y)-.5)*22,y+(n9(y,x)-.5)*22),R=20+p[2]*11,w=7+n9(y,x)*6;return Math.min(w-Math.abs(a-R),(n20(x,y)-.3)*40)},
  snake:(x,y)=>{const u=Math.abs((x/TZ*8)%1-.5),v=Math.abs((y/TZ*5)%1-.5),d=u+v;return Math.max((.2-d)*50,(.06-Math.abs(d-.5))*50)},
  dots:(x,y)=>{const s=TZ/8,o=Math.floor(y/(s/2))%2*s/2,u=((x+o)%s)-s/2,v=(y%(s/2))-s/4;return s*.185-Math.hypot(u,v)},
  checks:(x,y)=>((Math.floor(x/64)+Math.floor(y/64))%2?1:-1),
  lines:(x,y)=>(Math.abs((((x+y)/TZ*8)%1)-.5)-.25)*45}[k];
 for(let y=0,i=3;y<TZ;y++)for(let x=0;x<TZ;x++,i+=4)im.data[i]=(F(x,y)+.5)*255;g.putImageData(im,0,0);TC.set(k,c);return c}
function thumb(){for(const[h] of PATS)for(const b of $(h).children){const c=b.firstChild,g=c.getContext('2d'),k=b.dataset.t;g.clearRect(0,0,96,60);if(k==='own'){if(IM.own){const z=Math.max(96/IM.own.width,60/IM.own.height);g.drawImage(IM.own,0,0,IM.own.width*z,IM.own.height*z)}else{g.fillStyle='#2d297b';g.fillRect(45,18,6,24);g.fillRect(36,27,24,6)}}else g.drawImage(tile(k),0,0,384,240,0,0,96,60)}}

/* ================= song to frequencies ================= */
const SRC={};let AC=null;const ac=()=>AC||=new (window.AudioContext||webkitAudioContext)();
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-TAU/l,wr=Math.cos(a),wi=Math.sin(a),H=l>>1;for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=i;k<i+H;k++){const q=k+H,tr=re[q]*cr-im[q]*ci,ti=re[q]*ci+im[q]*cr;re[q]=re[k]-tr;im[q]=im[k]-ti;re[k]+=tr;im[k]+=ti;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}}
/* the big shape of a song at every frame: c how calm it is, t how far a build-up is, d how fresh the last drop is, a frames since that drop, f the held breath just before it */
const flat=N=>({c:new Float32Array(N),t:new Float32Array(N),d:new Float32Array(N),a:new Int16Array(N).fill(-1),f:new Uint8Array(N),drops:[]});
const DROP=FPS*8,BURST=48;
function shapeOf(E,air,beats,N,hits){const D=flat(N);if(N<FPS*8)return D;
 const sum=f=>{const C=new Float64Array(N+1);for(let n=0;n<N;n++)C[n+1]=C[n]+f(n);return(a,b)=>{a=clamp(Math.round(a),0,N);b=clamp(Math.round(b),0,N);return b>a?(C[b]-C[a])/(b-a):0}},top=(x,q)=>Float32Array.from(x).sort()[Math.floor(N*q)]||0;
 const en=sum(n=>E[0][n]*.78+E[1][n]*.13+E[2][n]*.09),x=new Float32Array(N);for(let n=0;n<N;n++)x[n]=en(n-18,n+18);
 // of the stretch before, around and after each moment, the steadiest one counts, so the edges between sections stay sharp
 const m1=sum(n=>x[n]),m2=sum(n=>x[n]*x[n]),lv=new Float32Array(N),w=100;for(let n=0;n<N;n++){let best=1e9;for(const[a,b]of[[n-w,n],[n-w/2,n+w/2],[n,n+w]]){if(a<0||b>N)continue;const m=m1(a,b),v=m2(a,b)-m*m;if(v<best){best=v;lv[n]=m}}}
 const ref=Math.max(1e-4,top(lv,.85)),sm=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};for(let n=0;n<N;n++)D.c[n]=1-sm((lv[n]/ref-.28)/.36);
 // short wobbles are not sections
 for(let round=0;round<3;round++){let a=0;for(let n=1;n<=N;n++)if(n===N||D.c[n]>.5!==D.c[a]>.5){let m=0;for(let i=a;i<n;i++)m+=D.c[i]/(n-a);if(a>0&&n<N&&n-a<FPS*(1.5+round)&&!(m>.85&&n-a>FPS*1.5)){const p=D.c[a-1],q=D.c[n];for(let i=a;i<n;i++)D.c[i]=p+(q-p)*(i-a)/(n-a)}a=n}}
 const b=sum(n=>E[0][n]),calm=sum(n=>D.c[n]),z=new Float32Array(N);for(let n=0;n<N;n++)z[n]=b(n,n+150);const bref=Math.max(1e-4,top(z,.85)),cand=[];
 for(let n=FPS*3;n<N-FPS*2;n++){if(!beats[n]&&!(E[0][n]-E[0][n-4]>.28&&E[0][n-5]<.3))continue;const v=(b(n,n+150)-b(n-150,n-6))/bref;if(v>.45&&calm(n-170,n-20)>.4&&calm(n+30,n+210)<.3)cand.push([v,n])}
 const u=sum(n=>air[n]);for(let n=FPS*8;n<N-FPS*3;n++){if(!beats[n]&&!(E[0][n]-E[0][n-4]>.28))continue;const p=u(n-60,n-6),o=Math.max(1e-5,u(n-420,n-300)),q=u(n+15,n+150);if(p>o*1.45&&p>q*1.25&&b(n,n+150)>bref*.65&&calm(n-FPS*20,n)>.3&&calm(n+30,n+210)<.3)cand.push([1.2+p/q*.2,n,1])} // a riser that stops dead, even when kicks roll under it
 cand.sort((p,q)=>q[0]-p[0]);const got=[];for(const[v,n,ro]of cand)if(!got.some(q=>Math.abs(q.n-n)<FPS*9))got.push({n,v,ro});got.sort((p,q)=>p.n-q.n);
 if(hits)for(const g of got){const n=g.n;let pk=0;for(let i=n;i<Math.min(N,n+12);i++)pk=Math.max(pk,E[0][i]);// a drop starts at its first big hit, not where the loud part settles
  for(let k=Math.max(FPS*2,n-FPS*1.6);k<n-4;k++){if(!hits[k])continue;let a=0;for(let i=k;i<k+8;i++)a=Math.max(a,E[0][i]);let pre=0;for(let i=k-40;i<k-3;i++)pre+=E[0][i]/37;if(a>=pk*.6&&a>pre*2.2){g.n=k;break}}}
 for(const g of got){const n=g.n;let k=n-12;while(k>0&&n-k<FPS*24&&(D.c[k-1]>.25||g.ro&&n-k<FPS*8))k--;const q=Math.max(0,D.c[Math.max(0,n-60)]);for(let i=Math.max(k,n-50);i<n;i++)D.c[i]=Math.max(D.c[i],q);for(let i=n;i<Math.min(N,n+60);i++)D.c[i]=Math.min(D.c[i],.1);
  const len=n-k;g.s=clamp(g.v,.5,1)*clamp(.35+len/FPS/10,.45,1);const from=Math.max(k,n-FPS*16);let lo=1e9,hi=0,hp=n;for(let i=from+20;i<n-10;i+=5){const y=u(i-20,i+20);lo=Math.min(lo,y);if(y>hi){hi=y;hp=i}}
  let st=n-Math.min(FPS*4,len*.6),gain=.65;if(hi>lo*1.3&&hp>from+(n-from)*.55){st=from;for(let i=from+20;i<hp;i+=5)if(u(i-20,i+20)<lo+.12*(hi-lo))st=i;gain=1}st=Math.round(Math.min(st,n-Math.min(len,FPS*3)));g.from=st;
  for(let i=Math.max(0,st);i<n;i++)D.t[i]=gain*Math.pow((i-st)/(n-st),1.5);for(let i=Math.max(0,n-14);i<n;i++)D.f[i]=1;
  for(let i=n;i<Math.min(N,n+DROP);i++){D.d[i]=g.s*Math.pow(1-(i-n)/DROP,1.3);D.a[i]=i-n}D.drops.push({n,s:g.s,from:st})}
 return D}
// 24 bands spaced like hearing, 30 Hz to 10 kHz: what the director reads
const MB=24;function melBands(sr,M){const m=f=>2595*Math.log10(1+f/700),q=x=>700*(10**(x/2595)-1),a=m(30),z=m(10000),e=Array.from({length:MB+2},(_,i)=>q(a+(z-a)*i/(MB+1))*M/sr);
 return Array.from({length:MB},(_,b)=>{const[l,c,h]=[e[b],e[b+1],e[b+2]],k=Math.max(1,Math.ceil(l)),v=[];for(let i=k;i<h&&i<M/2;i++)v.push(Math.max(0,Math.min((i-l)/(c-l),(h-i)/(h-c))));if(!v.length)v.push(1);return{k,v,s:v.reduce((p,x)=>p+x,0)||1}})}
async function analyse(buf,name,prog){
 const sr=buf.sampleRate,M=2048,N=Math.max(1,Math.floor(buf.duration*FPS)),ch=[];for(let c=0;c<Math.min(2,buf.numberOfChannels);c++)ch.push(buf.getChannelData(c));
 const win=Float32Array.from({length:M},(_,i)=>.5-.5*Math.cos(TAU*i/M)),re=new Float32Array(M),im=new Float32Array(M),E=[0,1,2].map(()=>new Float32Array(N)),ed=[30,150,2500,12000].map(f=>clamp(Math.round(f*M/sr),1,M/2));ed[1]=Math.max(ed[1],ed[0]+2);
 let t0=performance.now();const OF=new Float32Array(N),pl=new Float32Array(M/2),MEL=new Float32Array(N*MB),mel=melBands(sr,M);
 for(let n=0;n<N;n++){const o=Math.round(n*sr/FPS)-M/2;for(let i=0;i<M;i++){let v=0;for(const c of ch)v+=c[o+i]||0;re[i]=v*win[i]/ch.length;im[i]=0}fft(re,im);
  for(let b=0;b<3;b++){let s=0;for(let k=ed[b];k<ed[b+1];k++)s+=Math.hypot(re[k],im[k])*(b===2?2:1);E[b][n]=Math.sqrt(s/(ed[b+1]-ed[b]))}
  {let fl=0;for(let k=ed[0];k<ed[3];k++){const l=Math.log1p(Math.hypot(re[k],im[k])*4);if(n&&l>pl[k])fl+=(l-pl[k])*(k<ed[1]?3:1);pl[k]=l}OF[n]=fl}
  for(let b=0;b<MB;b++){const w=mel[b];let s=0;for(let i=0;i<w.v.length;i++)s+=w.v[i]*Math.hypot(re[w.k+i],im[w.k+i]);MEL[n*MB+b]=Math.log1p(s*20/w.s)}
  if(n%64===0&&performance.now()-t0>40){prog?.(n/N);await new Promise(r=>setTimeout(r));t0=performance.now()}}
 const air=new Float32Array(N);for(let n=0;n<N;n++)air[n]=E[1][n]+E[2][n];const beats=new Uint8Array(N);let last=-99;
 for(let b=0;b<3;b++){const e=E[b],q=Float32Array.from(e).sort(),lo=q[Math.floor(N*.15)],hi=q[Math.floor(N*.97)],d=hi-lo;let p=0;
  for(let n=0;n<N;n++){const v=d>1e-5?clamp((e[n]-lo)/d,0,1.1):0;e[n]=p=Math.max(v*v,p*.88)}}
 const B=E[0];for(let n=2;n<N;n++)if(B[n]-B[Math.max(0,n-4)]>.28&&B[n]>.35&&n-last>14){beats[n]=1;last=n}
 // hits: sudden new sound across the spectrum, 0 to 1, so a hit counts even inside a quiet part
 const O=new Float32Array(N),OH=new Float32Array(N),hits=new Uint8Array(N);{const q=Float32Array.from(OF).sort(),lo=q[Math.floor(N*.5)],hi=q[Math.floor(N*.995)]||1;for(let n=0;n<N;n++)O[n]=clamp((OF[n]-lo)/Math.max(1e-6,hi-lo),0,1.2);
  for(let n=3;n<N-3;n++){let m=0,s=0;for(let i=Math.max(0,n-45);i<Math.min(N,n+45);i++)s+=O[i];m=s/90;if(O[n]>.35&&O[n]>m*2.2&&O[n]>=O[n-1]&&O[n]>=O[n+1]&&O[n]>=O[n-2]&&O[n]>=O[n+2])hits[n]=1}for(let n=0,p=0;n<N;n++)OH[n]=p=Math.max(O[n],p*.9)}
 return{buf,name,N,E,beats,O:OH,hits,MEL,D:shapeOf(E,air,beats,N,hits),dur:buf.duration}}
function sampleBeat(){const sr=44100,T=16,b=new AudioBuffer({length:sr*T,sampleRate:sr,numberOfChannels:1}),d=b.getChannelData(0),bt=.5;let seed=7;const rn=()=>((seed=seed*16807%2147483647)/1073741823-1);
 const add=(t,len,f)=>{const o=Math.round(t*sr);for(let i=0;i<len*sr&&o+i<d.length;i++)d[o+i]+=f(i/sr)};
 for(let k=0;k<T/bt;k++){const t=k*bt,bar=k>>2;add(t,.35,x=>Math.sin(TAU*(48*x+9*(1-Math.exp(-x*28))))*Math.exp(-x*9)*.75);
  if(k%2)add(t,.2,x=>rn()*Math.exp(-x*22)*.3);add(t+bt/2,.08,x=>rn()*Math.exp(-x*60)*.22);if(k%4===3)add(t+bt*.75,.05,x=>rn()*Math.exp(-x*70)*.2);
  const r=[55,55,65.4,49][bar%4];add(t+bt/2,.22,x=>Math.sin(TAU*r*x)*Math.exp(-x*7)*.35);
  if(bar%4>0||k%3===0)for(const[q,m] of[[0,4],[.5,[6,4.8,8,6][k%4]]])add(t+q*bt,.24,x=>(Math.sin(TAU*r*m*x)+.4*Math.sin(TAU*r*m*2*x))*Math.exp(-x*11)*.17)}
 for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*1.1)*.85;return b}
/* ---------- beat grid: Beat This! (Foscarin, Schlüter, Widmer, JKU Linz, ISMIR 2024, MIT), final0 model, run by @jgorset/beat-this (MIT) in a worker ---------- */
const BTPARTS=['models/beat-this.onnx.1','models/beat-this.onnx.2','models/beat-this.onnx.3'],BTSIZE=83008106;let gridBusy=null,gridErr='',gridProg='',GC=null;
const gridKey=s=>'bg:'+s.name+'|'+s.N;
function gridOf(s){if(!S.grid||!s?.G||s.live||s.tap)return s;const k=s.N+'|'+S.gmix+'|'+S.gbar;if(GC?.s===s&&GC.k===k)return GC.g;
 const N=s.N,{beats:bt,downbeats:db}=s.G,beats=new Uint8Array(N),down=new Uint8Array(N),P=new Float32Array(N).fill(0),mix=S.gmix/100,bar=S.gbar;
 const fr=bt.map(t=>Math.round(t*FPS)).filter(f=>f>=0&&f<N),dn=new Set(db.map(t=>Math.round(t*FPS)));
 for(let j=0;j<fr.length;j++){const f=fr[j],d=[...[-1,0,1]].some(o=>dn.has(f+o)),len=Math.max(8,(fr[j+1]??f+30)-f);if(d)down[f]=1;if(bar!=='bars'||d)beats[f]=1;const top=d&&bar==='punch'?1:.82;for(let k=0;k<len&&f+k<N;k++)P[f+k]=Math.max(P[f+k],top*Math.exp(-k/(len*.22)))}
 const e0=s.E[0],e1=s.E[1],L=new Float32Array(N),w=Math.round(FPS*.4);let q=[];// loudness around each moment, so quiet parts stay quiet
 for(let i=0;i<N;i++){let m=0;for(let j=Math.max(0,i-w);j<=Math.min(N-1,i+w);j+=3)m=Math.max(m,e0[j]*.8+e1[j]*.5);L[i]=Math.min(1,m)}
 const E0=new Float32Array(N);for(let i=0;i<N;i++)E0[i]=e0[i]*(1-mix)+P[i]*L[i]*mix;
 const g={E:[E0,s.E[1],s.E[2]],beats,down};GC={s,k,g};return g}
async function btModel(){let m=await db(q=>q.get('btmodel')).catch(()=>null);if(m&&m.byteLength===BTSIZE)return m;const out=new Uint8Array(BTSIZE);let o=0;
 for(const p of BTPARTS){const r=await fetch(p);if(!r.ok)throw new Error('model');const rd=r.body.getReader();for(;;){const{done,value}=await rd.read();if(done)break;out.set(value,o);o+=value.length;gridProg='Downloading the beat model, '+Math.round(o/BTSIZE*100)+'%';gridUI()}}
 if(o!==BTSIZE)throw new Error('model');db(q=>q.put(out.buffer,'btmodel')).catch(()=>{});return out.buffer}
async function runGrid(s){if(gridBusy||!s?.buf||s.G)return;gridErr='';const old=await db(q=>q.get(gridKey(s))).catch(()=>null);if(old?.beats){s.G=old;dirty=true;gridUI();return}
 gridBusy=s;gridProg='Getting ready';gridUI();
 try{if(location.protocol==='file:')throw new Error('file');const model=await btModel();gridProg='Reading the song';gridUI();
  const b=s.buf,oc=new OfflineAudioContext(1,Math.max(1,Math.ceil(b.duration*22050)),22050),src=oc.createBufferSource();src.buffer=b;src.connect(oc.destination);src.start();const pcm=(await oc.startRendering()).getChannelData(0);
  const t0=performance.now(),base=new URL('ort/',location.href).href,onp=p=>{gridProg='Finding the beat, '+Math.round(p*100)+'%';gridUI()};let r=null,why='';
  try{const w=new Worker('beat-worker.js',{type:'module'});r=await new Promise((ok,no)=>{let any=false;w.onmessage=e=>{any=true;const m=e.data;if(m.done)ok(m);else if(m.error)no(new Error(m.error));else onp(m.p)};w.onerror=e=>no(new Error(any?'worker stopped':'noworker'));w.postMessage({pcm,model:model.slice(0),base})});w.terminate()}
  catch(e){why=e.message;console.warn('beat worker',e)}
  if(!r){gridProg='Finding the beat';gridUI();const M=await import('./beat-worker.js');r=await M.analyse(pcm,model,onp,base)}
  s.G={beats:r.beats,downbeats:r.downbeats,how:r.prov,sec:Math.round((performance.now()-t0)/1000)};db(q=>q.put(s.G,gridKey(s))).catch(()=>{})}
 catch(e){gridErr=e.message==='file'?'The beat grid needs the page online. Open DIGI POP from its web address.':'The beat grid could not be made here, so the song follows its sound as before. Reason: '+String(e?.message||e).slice(0,160);console.warn(e)}
 gridBusy=null;dirty=true;gridUI()}
function gridUI(){const m=$('gridmsg');if(!m)return;const s=song;if((S.grid||S.dir&&s?.N>=FPS*30)&&s&&!s.live&&!s.tap&&s.buf&&!s.G&&!gridBusy&&!gridErr)runGrid(s);
 let t='';if(!S.grid)t='Finds every beat and the first beat of each bar with a neural network, Beat This!, and keeps the picture on them, also where the kick drum stops. The first time it downloads 83 MB.';
 else if(s?.live||s?.tap)t='The beat grid works with songs from a file. Live and tapped sound keep their own beat.';
 else if(gridErr)t=gridErr;else if(gridBusy)t=gridProg+'…';
 else if(s?.G){const b=s.G.beats,bpm=b.length>8?60*(b.length-1)/(b.at(-1)-b[0]):0;t='Found '+b.length+' beats and '+s.G.downbeats.length+' bars, about '+Math.round(bpm)+' BPM. Pink marks under the timeline are the first beats of bars.'}
 m.textContent=t;dirUI()}
/* ---------- the director (director.js) says what the picture does when; without it everything follows song.D ---------- */
function dirOf(s){if(!S.dir||!s?.G||!s.MEL||s.live||s.tap)return null;if(s.DG!==s.G){s.DG=s.G;try{s.DR=directorOf(s)}catch(e){console.warn(e);s.DR={no:'failed'}}}return s.DR.no?null:s.DR}
const shape=s=>dirOf(s)?.D||s?.D;
// which mirror the director puts on when: from a to e, the effect, how many parts, and whether it cuts in hard
function mirrorsOf(R){const own=['kal','ring','tile','drop'].includes(S.kal),k=S.kseg;if(S.dirKal==='kinds'){const V=[['kal',8],['quad',0],['ring',6],['kal',12],['h',0],['kal',5]];return R.sec.filter(q=>q.fam).map(q=>{const v=own?[S.kal,clamp(k+[0,3,-2,6,1][q.fam%5],2,16)]:V[(q.fam-1)%6];return{a:q.a,e:q.e,kal:v[0],seg:v[1],cut:R.arr.some(d=>Math.abs(d.n-q.a)<20&&d.s>.5)}})}
 if(S.dirKal!=='big'||!R.arr.length)return[];const top=Math.max(...R.arr.map(d=>d.s)),bar=n=>Math.max(0,R.bars.findIndex(b=>b>=n-6));
 return R.arr.filter(d=>d.s>=Math.max(.45,top*.7)||d.s===top).map((d,i)=>{const nx=R.sec.find(q=>q.a>d.n+FPS*6),e=Math.min(R.bars[bar(d.n)+8]??song.N,nx?nx.a:song.N);return{a:d.n,e,kal:own?S.kal:'kal',seg:own?clamp(k+2,2,16):[8,12,6,10][i%4],cut:d.s>.5}})}
function dirUI(){const s=song;let t='Reads the whole song first: where it changes, which parts return, where it builds up and where it hits. Your look stays the base. The first time it downloads 83 MB, the same as the beat grid.';
 if(S.dir){if(s?.live||s?.tap)t='The director works with songs from a file.';else if(s&&s.N<FPS*30)t='This file is under 30 seconds, too little to tell its parts apart. Load the whole song: it is read as a whole, and you can still cut any 5 or 15 seconds out of it.';else if(gridErr)t=gridErr;else if(gridBusy||!s?.G)t=(gridProg||'Getting ready')+'…';
  else{const d=dirOf(s),n=(v,w)=>v+' '+w+(v===1?'':'s');t=d?'Read '+n(d.sec.length,'part')+' of '+n(d.kinds,'kind')+' and '+n(d.arr.length,'big moment')+(d.steps?', '+(d.steps===1?'one of them building':d.steps+' of them building')+' in steps':'')+'. The strip under the timeline shows them: the same colour is the same kind of part, a peak is a big moment, yellow is a build-up.':{short:'There are too few bars to direct. The song follows its sound as before.',uneven:'The bars of this song are too uneven to direct. It follows its sound as before.'}[s.DR?.no]||'This song could not be read. It follows its sound as before.'}}
 $('dirmsg').textContent=t;const d=S.dir&&dirOf(s),box=$('dirparts');$('dircut').hidden=!d;if(box.R!==d){box.R=d;box.replaceChildren(...(d?d.sec.map(q=>{const b=document.createElement('button'),h=d.arr.find(x=>x.n>=q.a-30&&x.n<q.e);b.type='button';b.textContent=mmss(q.a/FPS);b.style.borderBottom='6px solid '+WILD[q.fam%WILD.length];b.setAttribute('aria-label','Part from '+mmss(q.a/FPS)+' to '+mmss(q.e/FPS)+(h?', with a big moment':''));b.onclick=()=>{const l=Math.min(clipLen(),song.dur),near=h&&h.n-q.a<60,a=Math.max(0,q.a/FPS-(near?l*.35:0));part(a,a+l);frame0()};return b}):[]))}}
/* ---------- live sound ---------- */
const LN=FPS*60*30;let LV=null;
function liveSong(){return{live:true,name:'Live sound',N:0,dur:1800,E:[0,1,2].map(()=>new Float32Array(LN)),beats:new Uint8Array(LN),D:flat(LN),q:{e:0,ref:.25,b:0,u:0,ul:0,t:0,c:0,calm:0,at:-1,s:0,k:-999},t0:0,last:-99,env:[0,0,0],lo:[.02,.02,.02],hi:[.12,.12,.12]}}
async function goLive(kind){const m=$('livemsg'),m2=$('streammsg');m.hidden=m2.hidden=true;try{let st;if(kind==='tab'){if(!navigator.mediaDevices?.getDisplayMedia)throw{name:'NoTab'};st=await navigator.mediaDevices.getDisplayMedia({video:true,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(!st.getAudioTracks().length){st.getTracks().forEach(t=>t.stop());throw{name:'NoSound'}}}
  else{if(!navigator.mediaDevices?.getUserMedia)throw{name:'NoMic'};const d=$('livein').value;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,...(d?{deviceId:{exact:d}}:{})}})}
  stopLive(true);const a=ac();await a.resume();const src=a.createMediaStreamSource(new MediaStream(st.getAudioTracks())),an=a.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=0;src.connect(an);LV={st,src,an,buf:new Float32Array(an.frequencyBinCount),back:song,snd:S.sound};stopSound();song=liveSong();song.t0=performance.now();st.getAudioTracks()[0].onended=()=>stopLive();
  dirty=true;pos=0;if(!playing)setPlay(true);sync();try{const L=(await navigator.mediaDevices.enumerateDevices()).filter(q=>q.kind==='audioinput'),v=$('livein').value;$('livein').replaceChildren(new Option('Default input',''),...L.filter(q=>q.deviceId&&q.deviceId!=='default').map(q=>new Option(q.label||'Input',q.deviceId)));$('livein').value=v}catch{}}
 catch(e){m.hidden=m2.hidden=false;m.textContent=m2.textContent=e?.name==='NoSound'?'No sound came with that tab. Choose a browser tab, and tick the box that shares its sound.':e?.name==='NoTab'?'This browser cannot listen to another tab. Use Chrome or Edge on a computer, or the microphone.':self!==top?'Live sound is not allowed inside Claude. Open DIGI POP on its own public page to use it.':'The sound input was not allowed. Allow the microphone for this page in the browser settings and try again.'}}
/* ---------- tapped along: the song plays in another app, the beat comes from the finger, so nothing here touches the sound ---------- */
const MODES={groove:'Normal',quiet:'Quiet',build:'Build-up',drop:'Drop'};let taps=[],bpmSet=0;
function tapWrite(s,P,a,b,fin){const D=s.D;let gi=0,ei=0;for(let f=a;f<b;f++){while(gi<P.g.length-1&&P.g[gi+1].f<=f)gi++;while(ei<P.ev.length-1&&P.ev[ei+1].f<=f)ei++;
  const{per,off}=P.g[gi],e=P.ev[ei],was=P.ev[ei-1]?.m,nx=P.ev[ei+1],x=(f-off)/per,i=Math.floor(x+1e-6),fr=Math.max(0,x-i),k=Math.min(1,(f-e.f)/15),hit=Math.floor((f-1-off)/per+1e-6)!==i,odd=(i%2+2)%2,h=x+.5-Math.floor(x+.5),loud=e.m==='groove'||e.m==='drop';
  let t=0;if(e.m==='build'){const to=fin&&nx?.m==='drop'?nx.f-e.f:per*16;t=Math.pow(Math.min(1,(f-e.f)/to),1.5)*(fin&&nx?.m==='drop'?1:.97);if(fin&&nx?.m==='drop'&&nx.f-f<=14)D.f[f]=1}
  s.E[0][f]=loud?Math.exp(-fr*4):.04;s.E[1][f]=loud?.3+(odd?.6*Math.exp(-fr*5):0):e.m==='build'?.2+.5*t:.16;s.E[2][f]=loud?.12+.6*Math.exp(-h*6):e.m==='build'?.1+.6*t:.08;
  if(loud&&hit&&f-s.last>per*.5){s.beats[f]=1;s.last=f}
  const calm=was==='quiet'||was==='build';D.t[f]=t;D.c[f]=e.m==='quiet'?(was==='build'?1:k):e.m==='build'?(was==='quiet'?1:k):e.m==='groove'&&calm?1-k:0;
  if(e.m==='drop'&&f-e.f<DROP){D.d[f]=Math.pow(1-(f-e.f)/DROP,1.3);D.a[f]=f-e.f}}}
function tapSong(P){const N=P.N,s={name:'Tapped, '+Math.round(3600/P.g.at(-1).per*10)/10+' BPM',tap:true,buf:null,N,dur:N/FPS,E:[0,1,2].map(()=>new Float32Array(N)),beats:new Uint8Array(N),D:flat(N),last:-99};tapWrite(s,P,0,N,true);P.ev.forEach((e,i)=>{if(e.m==='drop')s.D.drops.push({n:e.f,s:1,from:P.ev[i-1]?.m==='build'?P.ev[i-1].f:e.f})});return s}
const tapSaved=()=>{try{const P=JSON.parse(localStorage.getItem('dp-tap'));return P?.N>60&&P.N<=LN&&P.g?.length&&P.ev?.length?P:null}catch{return null}};
const tapNow=()=>(performance.now()-song.t0)/1000*FPS;
function tapUI(m){const on=!!LV?.tap;$('tapon').hidden=!on;$('tapstop').hidden=!on;$('shtap').hidden=!on;document.querySelectorAll('[data-tap]').forEach(b=>b.setAttribute('aria-pressed',on&&b.dataset.tap===LV.P.ev.at(-1).m));if(m)$('tapmsg').textContent=m}
function goTap(t,per){stopLive(true);stopSound();AC?.suspend?.();try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
 LV={tap:true,back:song,P:{g:[{f:0,per,off:-1.6}],ev:[{f:0,m:'groove'}]}};song=liveSong();song.name='Tapped along';song.t0=t;dirty=true;pos=0;if(!playing)setPlay(true);sync()}
/* a line through the taps: every tap makes the tempo surer, and it is rounded only once it is sure (a finger is about 20 ms off) */
function tapFit(h){const n=h.length,mk=h.reduce((a,q)=>a+q[0],0)/n,mt=h.reduce((a,q)=>a+q[1],0)/n,xx=h.reduce((a,q)=>a+(q[0]-mk)**2,0);if(xx<4)return null;const p=h.reduce((a,q)=>a+(q[0]-mk)*(q[1]-mt),0)/xx;return{p,sg:60000/p*20/Math.sqrt(xx)/p}}
const tapOff=(h,p)=>{const l=h.slice(-12);return l.reduce((a,q)=>a+q[1]-q[0]*p,0)/l.length};
function tapLine(L,h,p,sg){const b=60000/p,w=Math.round(b);if(!bpmSet&&sg<.2&&Math.abs(b-w)<.3)p=60000/w;Object.assign(L,{h,p,sg,a:tapOff(h,p)});const per=p*FPS/1000,g={f:Math.max(0,Math.round(tapNow())),per,off:(L.a-song.t0)/1000*FPS-1.6},G=L.P.g;if(G.at(-1).f>=g.f)G[G.length-1]=g;else G.push(g);
 const v=Math.round(600000/p)/10;if(!bpmSet)$('tapbpm').value=v;tapUI(bpmSet||sg<.2?v+' BPM, locked. If it slips, tap once on the beat.':'About '+v+' BPM. Keep tapping, every tap makes it more exact.')}
function tapBeat(now){const L=LV?.tap?LV:null;if(taps.length&&now-taps.at(-1)>2200)taps=[];taps.push(now);if(taps.length>64)taps.shift();const n=taps.length;let run=null;
 if(n>=4){const iv=taps.slice(1).map((t,i)=>t-taps[i]).sort((a,b)=>a-b),md=iv[iv.length>>1];let k=0;const h=taps.map((t,i)=>[i?k+=Math.max(1,Math.round((t-taps[i-1])/md)):0,t]),f=tapFit(h);if(f)run={h,...f}}
 const typed=bpmSet?60000/bpmSet:0;
 if(!L){if(!typed&&!run){tapUI('Keep tapping, '+(4-n)+' more.');return}const p=typed||run.p;if(p<250||p>2000){tapUI('That is too fast or too slow. Tap on every beat.');return}goTap(run?taps[0]:now,p*FPS/1000);tapLine(LV,run?run.h:[[0,now]],p,typed?0:run.sg);return}
 if(!typed&&run&&n>=6&&Math.abs(run.p/L.p-1)>.05){tapLine(L,run.h,run.p,run.sg);return} // a new song with another tempo
 const k=Math.round((now-L.a)/L.p);if(Math.abs(now-L.a-k*L.p)<L.p*.3){const h=[...L.h,[k,now]].slice(-200),f=!typed&&tapFit(h);if(f&&f.sg<=L.sg*1.02)tapLine(L,h,f.p,f.sg);else tapLine(L,h,L.p,L.sg)}else tapLine(L,[[0,now]],L.p,L.sg)}
function tapMode(m){if(!LV?.tap)return;const P=LV.P,{per,off}=P.g.at(-1);let f=Math.round(tapNow());if(m==='drop'){const b=Math.round(off+Math.round((f-off)/per)*per);if(b>f)f=b}f=Math.max(f,song.N);while(P.ev.length>1&&P.ev.at(-1).f>=f)P.ev.pop();if(f<=P.ev.at(-1).f)P.ev.pop();P.ev.push({f,m});tapUI()}
$('tapgo').addEventListener('pointerdown',e=>{e.preventDefault();const n=performance.now(),t=e.timeStamp;tapBeat(t>0&&t<=n+1&&n-t<1500?t:n)});$('tapgo').onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();tapBeat(performance.now())}};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-tap]');if(b)tapMode(b.dataset.tap)});
$('tapbpm').onchange=()=>{const v=parseFloat($('tapbpm').value.replace(',','.'));bpmSet=v>=30&&v<=240?v:0;if(!bpmSet){$('tapbpm').value='';return}if(LV?.tap){const p=60000/bpmSet,k=Math.floor((performance.now()-LV.a)/LV.p);tapLine(LV,[[0,LV.a+k*LV.p]],p,0)}tapUI(bpmSet+' BPM. '+(LV?.tap?'Tap once on the beat to line it up.':'Now tap once on the beat to start.'))};
$('tapstop').onclick=()=>{stopLive();taps=[];tapUI('Stopped.')};
$('tapvid').onclick=async()=>{if(!LV?.tap)return;const P={...LV.P,N:song.N};if(P.N<FPS*3){tapUI('Let it run for a few seconds first.');return}P.ev=P.ev.filter(e=>e.f<P.N);SRC.tap=tapSong(P);try{localStorage.setItem('dp-tap',JSON.stringify(P))}catch{}stopLive(true);taps=[];undo.push(S);S={...S,sound:'tap'};await pickSound('tap',true);
 const d=SRC.tap.D.drops.at(-1),g=P.g.findLast(q=>q.f<=(d?.n??0))||P.g[0],len=Math.min(SRC.tap.dur,15),a=d?Math.max(0,d.n/FPS-len*.55):Math.max(0,SRC.tap.dur-len),b=Math.max(0,Math.ceil((a*FPS-g.off)/g.per-.01)*g.per+g.off)/FPS;part(b,b+len);frame0();tapUI('Your take is ready.');openTab('out');$('tapout').hidden=false};
function stopLive(keep){if(!LV)return;if(LV.tap){try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch{}song=LV.back;LV=null;tapUI();if(!keep){dirty=true;pos=0;sync();if(playing)startSound()}return}LV.st.getTracks().forEach(t=>t.stop());LV.src.disconnect();song=LV.back;LV=null;speech(false);if(!keep){dirty=true;pos=0;sync();if(playing)startSound()}}
function feed(){const s=song,L=LV,to=Math.min(LN,Math.floor((performance.now()-s.t0)/1000*FPS));if(to<=s.N)return;if(L.tap){tapWrite(s,L.P,s.N,to);s.N=to;if(to>=LN)stopLive();return}L.an.getFloatFrequencyData(L.buf);const hz=AC.sampleRate/2048,ed=[30,150,2500,12000].map(f=>Math.max(1,Math.round(f/hz))),n0=s.N,dn=to-n0;ed[1]=Math.max(ed[1],ed[0]+2);
 let uu=0;for(let q=0;q<3;q++){let e=0;for(let k=ed[q];k<ed[q+1];k++)e+=L.buf[k]<-110?0:10**(L.buf[k]/20);const v=Math.sqrt(e/(ed[q+1]-ed[q]));if(q)uu+=v;s.hi[q]=Math.max(v,s.hi[q]*.9995**dn,.004);s.lo[q]=Math.min(v,s.lo[q]+(s.hi[q]-s.lo[q])*.0006*dn);const x=clamp((v-s.lo[q])/(s.hi[q]*.92-s.lo[q]+1e-6),0,1.1);s.env[q]=Math.max(x*x,s.env[q]*.88**dn);s.E[q].fill(s.env[q],n0,to)}
 const B=s.E[0],i=to-1;if((s.hi[0]>.006||s.hi[1]>.006)&&B[i]>.35&&B[i]-B[Math.max(0,n0-4)]>.28&&i-s.last>14){s.beats[i]=1;s.last=i}
 {const q=s.q,k=z=>1-Math.exp(-dn/(z*FPS)),loud=s.hi[0]>.006||s.hi[1]>.006,x=loud?s.env[0]*.78+s.env[1]*.13+s.env[2]*.09:0,was=q.b;q.e+=(x-q.e)*k(1.1);q.b+=(s.env[0]-q.b)*k(1.3);q.ref=Math.max(.08,q.e,q.ref*Math.exp(-dn/(FPS*90)));q.u+=(uu-q.u)*k(1);q.ul+=(uu-q.ul)*k(7);
  const v=clamp((q.e/q.ref-.28)/.36,0,1),c=1-v*v*(3-2*v);q.c+=(c-q.c)*k(.5);q.calm=q.c>.45?q.calm+dn:Math.max(0,q.calm-dn*3);const rise=q.calm>FPS*2&&loud?clamp((q.u/(q.ul+1e-5)-1.06)*2.6,0,1):0;q.t+=(rise-q.t)*k(rise>q.t?1.2:2.5);
  if(s.beats[i]){if(q.calm>FPS*3&&was<q.ref*.75&&(q.t>.22||i-q.k<FPS*1.1)){q.at=i;q.s=clamp(.55+q.t*.5+q.calm/FPS/30,.5,1);q.calm=0;q.t=0;q.c=0;q.e=q.ref}q.k=i}
  for(let f=n0;f<to;f++){const a=q.at<0?-1:f-q.at;s.D.c[f]=a>=0&&a<FPS*2?0:q.c;s.D.t[f]=q.t;if(a>=0&&a<DROP){s.D.d[f]=q.s*Math.pow(1-a/DROP,1.3);s.D.a[f]=a}}}
 s.N=to;if(to>=LN){song=liveSong();song.t0=performance.now();dirty=true}}
/* ---------- words from live speech ---------- */
let SR=null;function speech(on){const m=$('spmsg');if(!on){const r=SR;SR=null;try{r?.stop()}catch{}m.textContent='Not listening.';$('spgo').setAttribute('aria-pressed',false);return}
 const C=window.SpeechRecognition||window.webkitSpeechRecognition;if(!C){m.textContent='This browser cannot turn speech into text. Use Chrome, Edge or Safari.';return}if(SR)return;const R=SR=new C();R.lang=$('splang').value;R.continuous=true;R.interimResults=true;$('spgo').setAttribute('aria-pressed',true);m.textContent='Listening.';
 R.onresult=e=>{let x='';for(let i=e.resultIndex;i<e.results.length;i++)x+=e.results[i][0].transcript+' ';x=x.trim();if(!x)return;m.textContent=x.slice(-120);for(const t of S.items)if(t.kind==='text'&&t.tstep==='live'){const A=AS.get(t.id),q=x.split(/\s+/),n=t.tsplit==='word'?1:t.tsplit==='line'?4:8,w=(t.tcase?x=>x.toUpperCase():x=>x)(q.slice(-n).join(' '));if(A.said[A.said.length-1]!==w){if(A.said.length>=20000)A.said.length=0;A.said.push(w);if(!song?.live)dirty=true}}};
 R.onerror=e=>{if(e.error==='no-speech'||e.error==='aborted')return;SR=null;$('spgo').setAttribute('aria-pressed',false);m.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?(self!==top?'Live speech is not allowed inside Claude. Open DIGI POP on its own public page.':'The microphone was not allowed for this page.'):'Speech to text stopped: '+e.error+'.'};R.onend=()=>{if(SR===R)try{R.start()}catch{}};try{R.start()}catch{}}
/* ---------- last songs ---------- */
let HI=[];try{HI=JSON.parse(localStorage.getItem('dp-history'))||[]}catch{}if(!Array.isArray(HI))HI=[];
function remember(f,s){const id=f.name+'|'+f.size;HI=[{id,name:f.name,dur:s.dur,at:Date.now()},...HI.filter(h=>h.id!==id)];const old=HI.splice(30);try{localStorage.setItem('dp-history',JSON.stringify(HI))}catch{}db(q=>{for(const h of old){q.delete('sg:'+h.id);q.delete('sx:'+h.id)}return q.put(f,'sg:'+id)}).catch(()=>{});histUI()}
function histUI(){$('histbox').hidden=!HI.length;$('hist').replaceChildren(...HI.map(h=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=String(h.name).replace(/\.[a-z0-9]{2,4}$/i,'')+(+h.dur?', '+mmss(+h.dur):'');b.onclick=async()=>{let f;try{f=await db(q=>q.get('sg:'+h.id))}catch{}if(f)take([f]);else{$('sn').textContent=h.name+' is no longer stored here. Upload it again.'}};li.append(b);return li}))}
let sndJob=0;
async function pickSound(id,keepPart){stopLive(true);const job=++sndJob;let s=SRC[id];const A=AS.get(id);
 if(!s&&id==='tap'){const P=tapSaved();if(P)s=SRC.tap=tapSong(P)}
 if(!s&&id==='beat')s=SRC.beat=await analyse(sampleBeat(),'Sample beat');
 if(!s&&A?.vid){try{if(A.dur>900)throw new Error('long');wait('Reading the sound');s=await analyse(await ac().decodeAudioData(await A.file.arrayBuffer()),A.name,p=>wait('Finding frequencies '+Math.round(p*100)+'%'));SRC[id]=s;wait('')}catch(e){wait('');$('sn').textContent=e?.message==='long'?'The sound of videos over 15 minutes cannot be read here. Upload the song as an MP3.':'This video has no sound that can be read. Upload a song instead.';if(S.sound===id){S={...S,sound:song?song.id:'beat'};sync()}return}}
 if(!s){id='beat';s=SRC.beat||=await analyse(sampleBeat(),'Sample beat');S={...S,sound:'beat'}}
 if(job!==sndJob)return;s.id=id;song=s;$('sn').textContent=s.name+', '+mmss(s.dur);
 if(!keepPart){const t=S.items.find(q=>q.id===id);S={...S,start:t?Math.min(t.vs,Math.max(0,s.dur-.5)):0,len:t?t.vl:S.len}}else if(S.start>s.dur-.5)S={...S,start:0};
 dirty=true;pos=0;tl0k='';sync();store();if(playing)startSound()}
async function loadSong(f){wait('Reading '+f.name);try{const raw=await f.arrayBuffer(),tag=LYRICS.tags(raw),b=await ac().decodeAudioData(raw);SRC.song=await analyse(b,f.name,p=>wait('Finding frequencies '+Math.round(p*100)+'%'));SRC.song.tag=tag}finally{wait('')}}
const clipLen=()=>song.live?song.dur:Math.max(.2,Math.min(S.len,song.dur-S.start));
function part(a,b,keep){a=clamp(a,0,Math.max(0,song.dur-.5));b=clamp(b,a+.5,Math.max(a+.5,song.dur));set({start:Math.round(a*100)/100,len:Math.round((b-a)*100)/100},keep)}
const secs=t=>{const m=String(t).trim().replace(',','.').match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);return m?(+m[1]||0)*60+ +m[2]:NaN};
$('from').onchange=()=>{const v=secs($('from').value),e=S.start+clipLen();$('from').blur();if(isNaN(v))sync();else{part(v,v<e-.4?e:v+clipLen());frame0()}};
$('to').onchange=()=>{const v=secs($('to').value);$('to').blur();if(isNaN(v)||v<=S.start)sync();else{part(S.start,v);frame0()}};
for(const i of['from','to'])$(i).onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('lens').onclick=e=>{const v=e.target.closest('button')?.dataset.s;if(!v||!song)return;if(v==='full')part(0,song.dur);else{const a=Math.min(S.start,Math.max(0,song.dur-v));part(a,a+ +v)}frame0()};
$('loud').onclick=()=>{if(!song)return;const n=Math.min(song.N,Math.round(clipLen()*FPS)),e=i=>song.E[0][i]*1.4+song.E[1][i]+song.E[2][i]*.6;let s=0,b,at=0;for(let i=0;i<n;i++)s+=e(i);b=s;for(let i=n;i<song.N;i++){s+=e(i)-e(i-n);if(s>b+1e-6){b=s;at=i-n+1}}const l=clipLen();part(at/FPS,at/FPS+l);frame0()};

/* ================= the animation, worked out for every frame ================= */
const tri=p=>{p=((p%1)+1)%1;return p<.5?4*p-1:3-4*p};
const ratio=(s=S.shape)=>{if(s!=='screen')return s.split(':').map(Number);const a=innerWidth||16,b=innerHeight||9;return a>=b?[Math.round(a/b*100)/100,1]:[1,Math.round(b/a*100)/100]};
const dims=(res,s=S.shape)=>{const[a,b]=ratio(s),r=+res,m=Math.min(a,b);return[a,b].map(v=>Math.round(v/m*r/2)*2)};
const hash=(k,n)=>{let x=Math.imul(k+1,374761393)^Math.imul(n*7919+S.seed*104729,668265263);x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296};
function chain(len,salt,rand){const a=[0];return k=>{if(len<2)return 0;if(!rand)return k%len;while(a.length<=k){const i=a.length;a.push((a[i-1]+1+Math.floor(hash(i,salt)*(len-1)))%len)}return a[k]}} // a random walk that never repeats itself twice in a row
const SHK={heart:1,star:1,triangle:1,square:1,eight:1,flower:1};
let typing=false;const typeLook=()=>({...S,items:[{...cur(),tsplit:'all',tstep:'beat'}],npts:1,path:'still',travel:0,trail:2,gap:16,fade:0,tail:0,size:88,ox:0,oy:0,kal:'none',texs:[],ltexs:[],omode:'front',lnum:1,fmode:'still',dyn:0,bassTo:'none',midTo:'none',highTo:'none',beat:S.beat});
function build(){const keep=S;if(typing&&cur()?.kind==='text')S=typeLook();try{build1()}finally{if(sim)sim.look=S;S=keep}}
const MOVES=['zigzag','circle','wave','orbit','bounce']; // the ways of moving the director may swap between
function build1(){
 dirty=false;pa=null;sim=null;const its=ready().map(t=>{const A=AS.get(t.id);let m=maskOf(t,0);if(!m&&A.txt)m={w:600,h:200,nm:600};return{t,A,m}}).filter(q=>q.m);if(!its.length)return;
 if(S.dyn&&(song.live||shape(song)?.drops?.length))for(const{t,A,m}of its)if(!A.mov&&m.c)curves(m,t,A,0);
 const live=!!song.live,inf=S.trail>=INF,ne=S.npts,trail=inf?INF:Math.max(2,Math.min(S.trail,Math.floor(240/ne))),N=live?LN:Math.max(1,Math.round(clipLen()*FPS)),gap=S.gap,R=inf||live?0:trail*gap+gap,T=N+R+1,f32=()=>new Float32Array(T),o0=live?0:Math.round(S.start*FPS);
 const[W,H]=dims(1000),u=Math.min(W,H),tv=S.travel/100*(ne>1?.55:1),sp=S.speed/100,size=its.map(({m})=>{const k=S.size/100*u/(m.nm||Math.max(m.w,m.h));return[m.w*k/2,m.h*k/2]});
 const em=Array.from({length:ne},(_,e)=>{const q=S.pts[e],own=q.item!=='mix'&&its.findIndex(z=>z.t===S.items[+q.item]);return{X:f32(),Y:f32(),Z:f32(),A:f32(),I:new Uint8Array(T),V:new Int16Array(T),st:[],path:ne>1&&q.path!=='same'?q.path:S.path,cx:(ne>1?q.x:.5)+S.ox,cy:(ne>1?q.y:.5)+S.oy,fix:own>=0&&own!==false?own:-1,p:e*.21,card:null,jx:0,jy:0,nc:e,seed:11+e*97,no:-1}});
 const SG=gridOf(song),LE=[f32(),f32(),f32()],B=new Uint16Array(T),E=new Uint32Array(T),LB=new Uint8Array(T),nextIt=chain(its.length,21,S.swapRand);let beats=0,hit=false,flip=0,roll=0,mx=0,my=0;const vis=f32().fill(1),da=new Int16Array(T).fill(-1),ds=f32(),dp0=f32(),AM=S.dyn/100,DR=dirOf(song),SD=DR?.D||song.D,DQ=DR?S.dirAmt/100:0,amp=DR?f32().fill(1):null,fam=DR&&DQ?new Uint8Array(T):null,ln=DR&&DQ&&S.lnum>1?new Uint8Array(T).fill(S.lnum):null,MS=DR?mirrorsOf(DR):[],mir=MS.length?new Int16Array(T).fill(-1):null,mrot=mir&&f32(),mage=mir&&new Int16Array(T),maim=mir&&f32(),pl=its.map(({t})=>t.cm==='own'?t.cols.length:S.colors.length);
 const step=i=>{const n=live?i:(((i-R)%N)+N)%N,f=clamp(o0+n,0,Math.max(0,song.N-1)),e={none:0,size:0,speed:0,shake:0,spin:0,hop:0};
  for(let b=0;b<3;b++){const q=['bass','mid','high'][b];e[S[q+'To']]+=SG.E[b][f]*S[q+'Amt']/100}
  const hk=song.O?clamp((song.O[f]-.3)*2,0,1):0,c0=AM*SD.c[f]*(1-.85*hk),tn=AM*SD.t[f],dp=AM*SD.d[f],held=AM>.2&&SD.f[f]&&hk<.5,ca=c0*(1-Math.min(1,tn*1.3)),boom=SD.a[f]>=0?dp*Math.exp(-SD.a[f]/10):0;
  e.size*=(1-.65*c0)*(1+1.1*dp);e.shake=held?0:e.shake*(1-.95*ca)*(1+1.2*dp)+tn*tn*.5;e.speed*=1-.85*ca;const go=(1-.84*ca)*(1+2.2*tn)*(1+1.5*dp)*(held?.04:1),reach=1-.3*ca-.8*tn,grow=(1-.2*ca)*(1-.45*tn)*(1+boom*.9),twist=tn*tn*.22*Math.sin(i*.55);
  vis[i]=held?.05:Math.max(.05,(1-.75*ca)*(1-.5*tn));if(AM&&SD.a[f]>=0&&SD.a[f]<BURST){da[i]=SD.a[f];ds[i]=dp;dp0[i]=SD.d[f-SD.a[f]]*Math.min(1,AM*2)}
  let zl=1;if(DR){const L=clamp((DR.lvl[f]-.15)/.6,0,1),G=DR.lanes,dn=(l,k)=>DQ*(1-L*(1-k+k*l[f])),hold=DR.hold[f]?1-.7*DQ:1;vis[i]*=(1-.65*dn(G.trail,.5))*hold;amp[i]=1-.85*dn(G.spike,.75);zl=1-.32*dn(G.size,.35);if(fam)fam[i]=DR.fam[f];if(ln)ln[i]=Math.max(2,Math.round(S.lnum*(1-.7*dn(G.line,.6))));
   if(mir){const m=MS.findIndex(q=>f>=q.a&&f<q.e);mir[i]=m;if(m>=0){mage[i]=f-MS[m].a;mrot[i]=(i&&mir[i-1]===m?mrot[i-1]:0)+(.06+.3*L*L)/FPS*(m%2?-1:1)}}}
  if(tn>.06){roll+=(1.5+4.5*tn)/FPS;if(roll>=1){roll-=1;hit=true}} // the build-up rolls faster and faster, like a snare
  LB[i]=Math.min(5,Math.round(SG.E[0][f]*5*(1+dp)));LE[0][i]=SG.E[0][f]*(1+.5*dp);LE[1][i]=SG.E[1][f];LE[2][i]=SG.E[2][f];if(SG.beats[f]){hit=true;beats++}B[i]=beats;E[i]=Math.floor(i/gap);
  const turn=Math.floor((S.swap==='beat'?Math.max(0,beats-1):S.swap==='sec'?i/FPS:i/gap)/S.swapN),dt=sp*(1+3.5*e.speed)*go*(DR?1-(1-zl)*1.3:1)/FPS,J=i%gap===0&&hit&&S.beat;if(J)flip++;
  em.forEach((m,ei)=>{const ti=m.fix>=0?m.fix:nextIt(turn+ei)%its.length,A=its[ti].A,t=its[ti].t,[aw,ah]=size[ti];let fr=0;m.I[i]=ti;
   if(A.mov)fr=movAt(A,t,n);else if(A.txt){const w=words(t);if(t.tstep==='live')fr=A.said.length?A.said.length-1:-1;else if(t.tsplit!=='all'){if(w.t&&t.tstep==='time'){const s=(o0+n)/FPS-t.toff;fr=-1;let a=0,b=w.t.length-1;while(a<=b){const c=a+b>>1;if(w.t[c]<=s){fr=c;a=c+1}else b=c-1}}else fr=Math.floor((t.tstep==='sec'?i/FPS:Math.max(0,beats-1))/t.tn)%w.w.length}}m.V[i]=fr;
   const pt=DQ>.5&&fam&&MOVES.includes(m.path)?MOVES[(MOVES.indexOf(m.path)+fam[i])%MOVES.length]:m.path,X0=m.cx*W,Y0=m.cy*H,rx=Math.max(0,W/2-aw)*tv,ry=Math.max(0,H/2-ah)*tv;m.p+=dt*.9;const p=m.p;let x=X0,y=Y0,a=0;
   if(pt==='zigzag'){x+=rx*(.65*tri(p+.25)+.35*Math.sin(TAU*p));y+=ry*(.8*tri(p*.382+.1)+.2*Math.sin(TAU*p*2))}
   else if(pt==='bounce'){const c=u*.9;x+=rx*tri(p*c/(W-2*aw+1)*.5+.1);y+=ry*tri(p*c/(H-2*ah+1)*.5+.32)}
   else if(pt==='wave'){x+=rx*Math.sin(TAU*p*.3);y+=ry*.7*Math.sin(TAU*p*1.1)}
   else if(pt==='circle'){const r=Math.max(u*.12*tv,Math.min(rx,ry));a=TAU*p*.6;x+=r*Math.sin(a);y-=r*Math.cos(a)}
   else if(pt in SHK){const q=Math.max(u*.12*tv,Math.min(rx,ry)),[a1,b1]=shapeAt(pt,p*.6);x+=q*a1;y+=q*b1}
   else if(pt==='orbit'){const r=.75+.25*Math.sin(TAU*p*.23);a=TAU*p*.6;x+=rx*r*Math.cos(a);y+=ry*r*Math.sin(a)}
   else if(pt==='ripple'){a=.02*Math.sin(TAU*p*.8)}
   else if(pt==='solitaire'){const rnd=()=>(m.seed=m.seed*16807%2147483647)/2147483647,deal=()=>{const d=m.nc++%2?1:-1;m.card={x:X0-d*W*(.1+.3*rnd())*(ne>1?.3:1),y:Math.max(ah,Y0-H/2+ah)+rnd()*H*.15,vx:d*(160+rnd()*330)*(W/1000)*(.35+.65*tv),vy:-rnd()*200}};if(!m.card)deal();const c=m.card,d=dt*2.2;c.vy+=1500*(H/1000)*d;c.x+=c.vx*d;c.y+=c.vy*d;const fl=H*(1+S.oy)-ah;if(c.y>fl&&c.vy>0){c.y=fl;c.vy*=-.82}if(c.x<-aw*1.1||c.x>W+aw*1.1)deal();x=c.x;y=c.y}
   else{x+=u*.12*tv*Math.sin(TAU*p*.5);y+=u*.12*tv*Math.sin(TAU*p*.37)}
   if(m.lp&&m.lp!==pt){m.jx=m.qx-x;m.jy=m.qy-y}m.lp=pt;if(m.jx||m.jy){x+=m.jx;y+=m.jy;m.jx*=.93;m.jy*=.93;if(Math.abs(m.jx)+Math.abs(m.jy)<.5)m.jx=m.jy=0}m.qx=x;m.qy=y; // a new way of moving starts from where the picture is
   if(reach!==1){x=X0+(x-X0)*reach;y=Y0+(y-Y0)*reach}
   if(e.shake){x+=Math.sin(i*2.4+ei)*Math.cos(i*.71)*e.shake*u*.07;y+=Math.sin(i*1.9+2+ei)*Math.cos(i*.53)*e.shake*u*.07}
   y-=e.hop*u*.22;m.X[i]=x/W;m.Y[i]=y/H;m.Z[i]=(1+e.size*.5)*grow*zl;m.A[i]=twist+e.spin*.6*Math.sin(TAU*i/240)+(S.turn&&(m.path==='circle'||m.path==='orbit')?a:m.path==='ripple'?a:0);
   if(i%gap===0){const k=m.st.length,h=ne>1?k*5+ei:k,j=k+ei+flip*(S.between?2:1),ink=S.between&&k%2===0,on=J&&S.omode!=='none'&&S.omode!=='front'||S.omode==='all'||S.omode==='every'&&k%S.every===0||S.omode==='random'&&hash(h,1)*100<S.ochance*(1-.8*ca)||dp>.4&&S.omode!=='none'&&S.omode!=='front';if(on)m.no++;const fm=fam?fam[i]:0,cl=pl[ti],sub=c=>fm&&cl>2?c%Math.max(2,cl>>1)+fm:c;
    m.st.push({i,k,e:ei,it:ti,fr,c:ink?-1:t.cm==='random'?Math.floor(hash(h,9)*WILD.length):sub(S.between?j>>1:j),o:on,lo:S.lpick==='random'?Math.floor(hash(h,2)*97)+fm:m.no+fm,fm,ln:ln?ln[i]:0,w:S.lvar?[.45,1,1.9][Math.floor(hash(h,3)*3)]:1,t:S.texOn!=='front'&&hash(h,4)*100<S.texPart&&!(fm%2),b:beats,r:J})}});
  if(mir){const m=em[0],x=m.X[i]*W-W/2,y=m.Y[i]*H-H/2;mx=i?mx+(x-mx)*.12:x;my=i?my+(y-my)*.12:y;maim[i]=Math.atan2(my,mx)}
  if(i%gap===0)hit=false};
 sim={N,R,B,E,LB,LE,amp,fam,ln,mir,mrot,mage,maim,MS,dir:!!DR,alt:DQ>.5,vis,da,ds,dp0,em,gap,inf,trail,its,live,upto:0,step,run(to){to=Math.min(T,to);while(this.upto<to)step(this.upto++)}};if(live)sim.run(song.N);else{sim.run(T);if(pos>=N)pos=0;for(let i=R;i<T;i++)if(da[i]===0)for(const m of em){const{t,A}=its[m.I[i]],z=A.mov&&m.V[i]>=0&&maskOf(t,m.V[i]);if(z)curves(z,t,A,m.V[i])}}}
const BG={white:'#ffffff',black:'#000000',grey:'#383838'};
const movAt=(A,t,n)=>{const L=A.frames.length,md=(a,b)=>(a%b+b)%b;if(!A.gif)return md(Math.floor(n/FPS*VFPS),L);const at=A.at,z=md(n/FPS*10*t.gsp,at[L-1]);let f=0;while(at[f]<=z&&f<L-1)f++;return f};
class Painter{ // keeps shapes already coloured at the output size
 constructor(W,H,s,q){Object.assign(this,{W,H,s,q,im:{...IM},sp:new Map(),px:0,fa:1,acc:null,k:-1,g0:new Map()});this.u=Math.min(W,H);this.o=Math.max(1,Math.min(1.15*(1+(s.trail<INF?Math.max(0,s.tail):0)/100*1.1),2200/(s.size/100*this.u)));if(q.em.some(m=>m.path==='ripple'))this.o=Math.max(this.o,Math.min(2.2,1500/(s.size/100*this.u)));this.rr=Math.max(.006*this.u*this.o,s.lw/2000*this.u*this.o);
  this.r=s.lw/2000*this.u*(.4+s.size/75)*this.o/1.15*1.15;this.pad=Math.ceil(this.r*(s.lvar?1.9:1)*(s.lw?s.lnum:0))+3;this.zm=this.zm0=s.kal!=='none'&&s.kzoom>100?s.kzoom/100:1;this.rg=new Map();this.ep=new Map();this.j0=s.lnum>1?1:0;this.su=s.size/100*this.u*this.o;this.ea=this.su*(s.lsz??35)/100*.04;this.eP=this.su/(s.lcnt||45);if(s.lstyle&&s.lstyle!=='smooth'&&s.lw)this.pad+=Math.ceil(this.ea*1.2*3.4+this.eP*1.3+this.r*(s.lvar?1.9:1)*s.lnum*4)+4;if(q.em.some(m=>m.path==='ripple'))this.pad=Math.max(this.pad,Math.ceil(this.rr)+3);
  const L=s.trail>=INF?2:q.trail*q.em.length;this.max=clamp(L*3*(s.size/100*this.u*this.o)**2*.8,40e6,130e6);
  const C=(n,salt,r)=>chain(n,salt,r);this.tx=C(s.texs.length,31,s.texMode!=='cycle');this.tc=C(s.texCs.length,33,s.texPick==='random');this.lt=C(s.ltexs.length,35,true);this.bc=C(s.bgcs.length,37,false);
  this.own=q.its.map(({t})=>t.cm==='own'?t.cols:t.cm==='random'?WILD:s.colors);this.fc=this.own.map((c,i)=>{const a=[...new Set([...c,q.its[i].t.cm==='own'?q.its[i].t.iink:s.ink])];return[a,C(a.length,41+i,true)]})}
 keep(key,w,h,fn){let o=this.sp.get(key);if(o){this.sp.delete(key);this.sp.set(key,o);return o}o=new OffscreenCanvas(w,h);fn(o.getContext('2d'));this.sp.set(key,o);this.px+=w*h;while(this.px>this.max&&this.sp.size>6){const[k,v]=this.sp.entries().next().value;this.sp.delete(k);this.px-=v.width*v.height}return o}
 geo(it,fr){const m=maskOf(this.q.its[it].t,fr);if(!m)return null;let g=this.g0.get(m.id);if(!g){const f=this.s.size/100*this.u/(m.nm||Math.max(m.w,m.h))*this.o;g={m,f,w:Math.ceil(m.w*f)+2*this.pad,h:Math.ceil(m.h*f)+2*this.pad};this.g0.set(m.id,g);if(this.g0.size>400)this.g0.delete(this.g0.keys().next().value)}return g}
 base(G,kind){const{m,f,w,h}=G,P=this.pad;return this.keep(m.id+kind,w,h,x=>{x.imageSmoothingQuality='high';x.drawImage(kind==='body'?m.b:m.c,m.x,m.y,m.w,m.h,P,P,m.w*f,m.h*f)})}
 grow(G,j,v){const r=this.r*v;return this.keep(G.m.id+'grow'+j+'|'+v,G.w,G.h,x=>{const b=j?this.grow(G,j-1,v):this.base(G,G.m.b?'body':'ink'),n=Math.max(14,Math.ceil(r*3));for(const q of r>6?[r,r/2]:[r])for(let i=0;i<n;i++)x.drawImage(b,Math.cos(TAU*i/n)*q,Math.sin(TAU*i/n)*q);x.drawImage(b,0,0)})}
 ln(d,head,I){return(head?this.q.ln?.[I]:d.ln)||this.s.lnum}
 lo(d,head,I){return head?this.q.fam?.[I]||0:d.lo}
 edge(d,head,I,bt){const s=this.s,fm=(head?this.q.fam?.[I]:d.fm)||0;if(!s.lstyle||s.lstyle==='smooth')return null;let st=s.lstyle,lv=3,sd=s.seed+(s.lseed||0)*131,ph=0;if(!LSTY.includes(st)&&st!=='mix')st='spikes';if(st==='mix')st=LSTY[Math.floor(hash(head?bt:d.k,17)*LSTY.length)];if(fm){sd+=fm*17;if(this.q.alt&&fm%2&&s.lstyle!=='mix')st=LSTY[(LSTY.indexOf(st)+1)%LSTY.length]}const m=s.lsmove;if(s.lsall)head=true;if(m==='bass')lv=this.q.LB?.[head?I:d.i]||0;else if(m==='beat')sd+=head?bt:d.b;else if(m==='run')ph=(head?Math.floor(I/4):d.k)%8;if(s.lsbeat&&m!=='beat')sd+=(head?bt:d.b)*7;const vr=s.lsvar??60,lg=s.lslong??25;const am=this.q.amp?Math.round(this.q.amp[head?I:d.i]*10)/10:1;let fn=null,lk=am===1?'':'a'+am;
 if(m==='live'&&this.q.LE){const F=Math.floor((head?I:d.i)/2)*2,L=this.q.LE,at=(b,x)=>Math.sqrt(L[b][Math.max(0,F-x)]||0),ss=sd*.731;lk+='L'+F;
  fn=u=>{const j=Math.floor(u*997),r=k=>{const x=Math.sin(j*12.9898+k*78.233+ss)*43758.5453;return x-Math.floor(x)},w0=.45+.55*r(1),w1=.6*r(2),w2=.6*r(3),v=Math.min(1,(w0*at(0,Math.floor(r(4)*14))+w1*at(1,Math.floor(r(5)*10))+w2*at(2,Math.floor(r(6)*6)))/(w0+w1+w2)*1.25),wv=.5+.5*Math.sin(u*TAU*3+F*.05+1.7*Math.sin(u*TAU*7-F*.09+ss));return .08+1.6*v*v*(.2+.8*wv*wv)}}
 return{st,lv,sd,ph,vr,lg,fn,am,key:st+lv+'.'+sd+'.'+ph+'.'+vr+'.'+lg+lk}}
 rings(G){let r=this.rg.get(G.m.id);if(!r){r=loops(this.base(G,G.m.b?'body':'ink'),this.eP*1.1);this.rg.set(G.m.id,r);if(this.rg.size>300)this.rg.delete(this.rg.keys().next().value)}return r}
 epath(id,R,Z,base,u){const k=id+Z.key+'|'+base.toFixed(2)+'|'+u;let p=this.ep.get(k);if(!p){p=edgePath(R,Z,this.ea*(.7+.1*Z.lv)*Z.am*u,this.eP*u,base*u);this.ep.set(k,p);if(this.ep.size>600)this.ep.delete(this.ep.keys().next().value)}return p}
 growZ(G,j,v,Z){return this.keep(G.m.id+'gz'+j+'|'+v+Z.key,G.w,G.h,x=>{const j0=this.j0,p=this.epath(G.m.id,this.rings(G),Z,this.r*v*(j0+1),1);x.drawImage(this.grow(G,j,v),0,0);x.fillStyle=x.strokeStyle='#000';x.fill(p);if(j>j0){x.lineJoin='miter';x.miterLimit=4;x.lineWidth=2*this.r*v*(j-j0);x.stroke(p)}})}
 tint(G,kind,j,v,c,tex,tc,Z){const z=Z&&kind==='line'&&j>=this.j0?Z:null;return this.keep(G.m.id+kind+j+v+c+(tex||'')+(tex?tc:'')+(z?'z'+z.key:''),G.w,G.h,x=>{const s=this.s,b=kind==='line'?(z?this.growZ(G,j,v,z):this.grow(G,j,v)):this.base(G,kind);x.drawImage(b,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,G.w,G.h);if(!tex)return;
   const own=tex==='own',T=own?this.im.own:tile(tex),k=Math.max(G.w,G.h)*s.texSize/100/(own?Math.max(T.width,T.height):TZ);let t=T;if(!own){t=new OffscreenCanvas(TZ,TZ);const z=t.getContext('2d');z.drawImage(T,0,0);z.globalCompositeOperation='source-in';z.fillStyle=tc===c?(s.colors.find(q=>q!==c)||'#ffffff'):tc;z.fillRect(0,0,TZ,TZ)}
   const l=new OffscreenCanvas(G.w,G.h),y=l.getContext('2d');y.drawImage(b,0,0);y.globalCompositeOperation='source-in';const p=y.createPattern(t,'repeat');p.setTransform(new DOMMatrix([k,0,0,k,0,0]));y.fillStyle=p;y.fillRect(0,0,G.w,G.h);x.globalCompositeOperation=own&&s.texTint?'multiply':'source-over';x.drawImage(l,0,0)})}
 dye(G,c){return this.keep(G.m.id+'dye'+c,G.w,G.h,x=>{const b=this.base(G,'ink');x.drawImage(b,0,0);x.fillStyle='#808080';x.globalCompositeOperation='saturation';x.fillRect(0,0,G.w,G.h);x.fillStyle='#808080';x.globalCompositeOperation='color-dodge';x.fillRect(0,0,G.w,G.h);x.fillStyle=c;x.globalCompositeOperation='multiply';x.fillRect(0,0,G.w,G.h);x.globalCompositeOperation='destination-in';x.drawImage(b,0,0)})}
 ring(G,c){return this.keep(G.m.id+'ring'+c,G.w,G.h,x=>{const b=this.base(G,G.m.b?'body':'ink'),r=this.rr,n=Math.max(14,Math.ceil(r*3));for(let i=0;i<n;i++)x.drawImage(b,Math.cos(TAU*i/n)*r,Math.sin(TAU*i/n)*r);x.globalCompositeOperation='destination-out';x.drawImage(b,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,G.w,G.h)})}
 play(t,I){const{A,t:s}=this.q.its[t.it];if(!A.mov||s.mplay==='still')return t;const{R,N}=this.q,n=song?.live?I:((I-R)%N+N)%N,f=movAt(A,s,s.mplay==='wave'?n-t.k*4:n),st=Math.ceil(A.frames.length/60);return{...t,fr:f-f%st}} // an echo that keeps playing; long clips use every few frames, so it stays quick
 stale(t,m,I){const q=this.q.its[t.it];return!!q.A.txt&&!q.t.tkeep&&(t.fr!==m.V[I]||t.it!==m.I[I])}
 /* one layer of an echo; when it fades, it first clears its own place, so newer echoes stay solid */
 lay(g,fn){const v=this.fa;if(v>=1){fn();return}g.globalAlpha=1;g.globalCompositeOperation='destination-out';fn();g.globalAlpha=v;g.globalCompositeOperation='lighter';fn();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 pat(a){return a&&(a!=='own'||this.im.own)?a:null}
 stamp(g,d,z,bt,I,head){const q0=this.q,q=q0.em[d.e],s=this.s,i=head?I:d.i;if(d.fr<0)return;const G=this.geo(d.it,d.fr);if(!G)return;const zm=this.zm,k=q.Z[i]*z/this.o*zm,a=q.A[i],C=Math.cos(a)*k,D=Math.sin(a)*k;if(k<=.01)return;g.setTransform(C,D,-D,C,this.W/2+(q.X[i]*this.W-this.W/2)*zm,this.H/2+(q.Y[i]*this.H-this.H/2)*zm);if(head&&q.path==='ripple'){const w=I/FPS;g.transform(1+.022*Math.sin(w*5.2),.012*Math.sin(w*3.7),.018*Math.sin(w*4.1+1),1+.026*Math.sin(w*4.6+2),0,0)}const x=-G.w/2,y=-G.h/2,t=q0.its[d.it].t,pal=this.own[d.it];
  const big=k>1.02||!!d.dye;
  const ink=t.cm==='own'?t.iink:s.ink;let c;if(head){const[A,ch]=this.fc[d.it];c=s.fmode==='still'?ink:A[ch((s.fmode==='beat'?q0.B[I]:s.fmode==='sec'?Math.floor(I/FPS):q0.E[I])+d.e)]}else c=d.c<0?ink:pal[(d.c+(s.cpulse?bt:0))%pal.length];
  const at=s.texMode==='beat'?bt:d.k,tc=s.texCs[this.tc(s.texPick==='beat'?bt:d.k)],tx=(head?s.texOn!=='echoes':d.t)&&s.texs.length?this.pat(s.texs[this.tx(at)]):null;
  if(G.m.rect&&!d.dye){if((head?s.omode!=='none':d.o)&&this.r>.2){const n=this.ln(d,head,I),L=s.lines,sh=s.lanim==='beat'?bt:s.lanim==='run'?Math.floor(I/10):0,w=G.m.w*G.f,h=G.m.h*G.f;g.lineJoin='round';for(let j=n-1;j>=0;j--){g.strokeStyle=L[(this.lo(d,head,I)+j+sh)%L.length];g.lineWidth=2*this.r*d.w*(j+1);this.lay(g,()=>g.strokeRect(-w/2,-h/2,w,h))}}
   this.lay(g,()=>{if(!head&&t.dye&&d.c>=0)g.drawImage(this.dye(G,c),x,y);else if(big)g.drawImage(G.m.c,-G.m.w*G.f/2,-G.m.h*G.f/2,G.m.w*G.f,G.m.h*G.f);else g.drawImage(this.base(G,'ink'),x,y)});return}
  if(big&&this.sharp(g,G,d,t,q0.its[d.it].A,c,ink,tx,tc,head,bt,I,k))return;
  if((head?s.omode!=='none':d.o)&&this.r>.2){const n=this.ln(d,head,I),L=s.lines,sh=s.lanim==='beat'?bt:s.lanim==='run'?Math.floor(I/10):0,lt=s.ltexs.length?this.pat(s.ltexs[this.lt(s.texMode==='beat'?bt:head?0:d.k)]):null,Z=this.edge(d,head,I,bt);
   for(let j=n-1;j>=0;j--){const still=n===1&&head&&s.lanim==='still';let lc=L[(still?0:this.lo(d,head,I)+j+sh)%L.length];if(n===1&&lc===c&&L.length>1)lc=L[(L.indexOf(lc)+1)%L.length];// an edge that follows the sound is new in every frame: drawn straight on the picture, not kept
    if(Z?.fn&&!lt&&j>=this.j0){const im=this.tint(G,'line',j,d.w,lc),p=this.epath(G.m.id,this.rings(G),Z,this.r*d.w*(this.j0+1),1);this.lay(g,()=>g.drawImage(im,x,y));g.save();g.translate(x,y);g.fillStyle=g.strokeStyle=lc;this.lay(g,()=>g.fill(p));if(j>this.j0){g.lineJoin='miter';g.miterLimit=4;g.lineWidth=2*this.r*d.w*(j-this.j0);this.lay(g,()=>g.stroke(p))}g.restore();continue}
    const im=this.tint(G,'line',j,d.w,lc,lt,tc,Z);this.lay(g,()=>g.drawImage(im,x,y))}}
  const put=im=>this.lay(g,()=>g.drawImage(im,x,y));
  if(G.m.full){put(!head&&(t.dye||d.dye)&&d.c>=0?this.dye(G,c):this.base(G,'ink'));return}
  if(G.m.b)put(this.tint(G,'body',0,1,s.paperC));put(this.tint(G,'ink',0,1,c,tx,tc))}
 sharp(g,G,d,t,A,c,ink,tx,tc,head,bt,I,k){if(k&&!d.dye&&!G.m.full){if(!curves(G.m,t,A,d.fr))return false;const s=this.s,Q=Math.min(Math.max(1,4096/Math.max(G.w,G.h)),Math.pow(1.12,Math.ceil(Math.log(Math.max(k,1.0001))/Math.log(1.12)))),o=s.lanim==='beat'?bt:s.lanim==='run'?Math.floor(I/10):0,key='v'+[G.m.id,Q,c,tx,tc,head?s.omode!=='none':!!d.o,d.w,this.lo(d,head,I)+(this.q.ln?'n'+this.ln(d,head,I):''),o%s.lines.length,head?1:0,this.edge(d,head,I,bt)?.key].join('|'),w=Math.ceil(G.w*Q),h=Math.ceil(G.h*Q),b=this.keep(key,w,h,x=>{x.translate(w/2,h/2);x.scale(Q,Q);this.sharp(x,G,d,t,A,c,ink,tx,tc,head,bt,I)});this.lay(g,()=>g.drawImage(b,-w/2/Q,-h/2/Q,w/Q,h/Q));return true}
  const m=G.m,s=this.s,v=curves(m,t,A,d.fr);if(m.full&&!d.dye||!v?.ink&&!v?.body){if(!m.full)return false;const x=G.w/2-this.pad,y=G.h/2-this.pad;if((head?s.omode!=='none':d.o)&&this.r>.2){const n=this.ln(d,head,I),L=s.lines,Z=this.edge(d,head,I,bt);for(let j=n-1;j>=0;j--)g.drawImage(this.tint(G,'line',j,d.w,L[(this.lo(d,head,I)+j)%L.length],null,null,Z),-G.w/2,-G.h/2)}
   if(!head&&(t.dye||d.dye)&&d.c>=0)g.drawImage(this.dye(G,c),-G.w/2,-G.h/2);else{g.drawImage(m.c,m.x,m.y,m.w,m.h,-x,-y,m.w*G.f,m.h*G.f)}return true}
  g.save();g.translate(this.pad-G.w/2,this.pad-G.h/2);g.scale(G.f,G.f);g.translate(-m.x,-m.y);g.scale(v.r,v.r);const u=1/(G.f*v.r),put=(q,f)=>{if(!q)return;g.save();g.scale(q.k,q.k);f(q.p,u/q.k);g.restore()},sh=v.body||v.ink;
  if((head?s.omode!=='none':d.o)&&this.r>.2){const n=this.ln(d,head,I),L=s.lines,o=s.lanim==='beat'?bt:s.lanim==='run'?Math.floor(I/10):0,Z=this.edge(d,head,I,bt),j0=this.j0,ep=Z&&v.src&&this.epath('v'+G.m.id,v.R||=loops(v.src,this.eP*1.1*u),Z,this.r*d.w*(j0+1),u);g.lineJoin='round';for(let j=n-1;j>=0;j--){const still=n===1&&head&&s.lanim==='still';let lc=L[(still?0:this.lo(d,head,I)+j+o)%L.length];if(n===1&&lc===c&&L.length>1)lc=L[(L.indexOf(lc)+1)%L.length];if(ep&&j>=j0){g.fillStyle=lc;g.fill(ep);if(j>j0){g.save();g.lineJoin='miter';g.miterLimit=4;g.strokeStyle=lc;g.lineWidth=2*this.r*d.w*(j-j0)*u;g.stroke(ep);g.restore()}}put(sh,(p,z)=>{g.strokeStyle=lc;g.lineWidth=2*this.r*d.w*(j+1)*z;g.stroke(p)})}}
  if(v.two){put(v.body,p=>{g.fillStyle=s.paperC;g.fill(p,'evenodd')});put(v.ink,p=>{g.fillStyle=c;g.fill(p,'evenodd')})}
  else{put(v.body,p=>{g.fillStyle=s.paperC;g.fill(p,'evenodd')});put(v.ink,(p,z)=>{g.fillStyle=c;g.fill(p,'evenodd');if(tx){const own=tx==='own',T=own?this.im.own:tile(tx),k=Math.max(G.w,G.h)*s.texSize/100/(own?Math.max(T.width,T.height):TZ);let q=T;if(!own){q=new OffscreenCanvas(TZ,TZ);const y=q.getContext('2d');y.drawImage(T,0,0);y.globalCompositeOperation='source-in';y.fillStyle=tc===c?(s.colors.find(a=>a!==c)||'#ffffff'):tc;y.fillRect(0,0,TZ,TZ)}const a=g.createPattern(q,'repeat');a.setTransform(new DOMMatrix([k*z,0,0,k*z,0,0]));if(own&&s.texTint)g.globalCompositeOperation='multiply';g.fillStyle=a;g.fill(p,'evenodd')}})}
  g.restore();return true}
 back(g,I){const{W,H,s,q}=this,A=this.im.bgA,b=A?A.frames[movAt(A,{gsp:100},((I-q.R)%q.N+q.N)%q.N)]:this.im.bg;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);if(s.bg==='clear')return;g.fillStyle=BG[s.bg]||(s.bg==='color'?s.bgcs[s.bgAnim==='still'?0:this.bc(s.bgAnim==='beat'?q.B[I]:s.bgAnim==='sec'?Math.floor(I/FPS):q.E[I])]:'#383838');g.fillRect(0,0,W,H);
  if(s.bg==='image'&&b){const k=Math.max(W/b.width,H/b.height);g.imageSmoothingQuality='high';g.drawImage(b,(W-b.width*k)/2,(H-b.height*k)/2,b.width*k,b.height*k);if(s.bgDim){g.fillStyle='rgba(0,0,0,'+s.bgDim/100+')';g.fillRect(0,0,W,H)}}}
 burst(g,I,bt){const q=this.q,a=q.da[I];if(a<0)return;const p=a/BURST,w=Math.min(1,(1-p)*2.2),pw=q.dir?clamp((q.dp0[I]-.3)/.65,0,1):1,cp=pw>.6?3:pw>.3?2:pw>.05?1:0;if(!cp)return;g.save();for(let e=0;e<q.em.length;e++){const m=q.em[e];for(let j=0;j<cp;j++){const r=clamp(p*1.5-j*.17,0,1);if(!r)continue;g.globalAlpha=w;const z=Math.max(0,I-a);this.stamp(g,{e,it:m.I[z],fr:m.V[z],i:I,k:j,c:j,dye:true,o:true,lo:j,w:1,t:false},1+(1-Math.pow(1-r,2.2))*(4.6-j*.75)*(q.dir?.12+.88*pw*pw:.5+.5*q.ds[I]),bt,I)}}g.restore()} // the drop: big copies fly out from the artwork
 flash(g,I){const{W,H,s,q}=this,a=q.da[I];if(a<0||s.bg==='clear')return;const fl=q.dir?clamp((q.dp0[I]-.4)/.55,0,1)**1.5:Math.min(1,q.ds[I]*1.1);if(!fl)return;g.globalAlpha=Math.pow(1-a/BURST,1.6)*fl;g.fillStyle=s.colors[0];g.fillRect(0,0,W,H);g.globalAlpha=1}
 layer(n){const o=this[n]||=new OffscreenCanvas(this.W,this.H),g=o.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;return[o,g]}
 draw(g,n){const{W,H,s,q}=this,I=Math.min(n+q.R,q.upto-1),K=Math.floor(I/q.gap),bt=q.B[I];const mi=q.mir?q.mir[I]:-1,MK=mi>=0?q.MS[mi]:null;if(!q.inf)this.zm=MK&&s.kzoom>100?s.kzoom/100:this.zm0;this.back(g,I);this.flash(g,I);const fx=!!MK||s.kal!=='none',ES=q.em;let G=g,lay;if(fx){[lay,G]=this.layer('fx');G.clearRect(0,0,W,H)}
  if(q.inf){const[acc,ag]=this.layer('acc');if(K<this.k){ag.clearRect(0,0,W,H);this.k=-1}while(this.k<K){this.k++;for(const m of ES){const t=m.st[this.k];if(t&&m===ES[0]&&this.k&&q.da[t.i]>=0&&q.da[t.i]<q.gap)ag.save(),ag.setTransform(1,0,0,1,0,0),ag.clearRect(0,0,W,H),ag.restore();if(t&&m.path!=='ripple')this.stamp(ag,t,1,t.b,t.i)}}G.setTransform(1,0,0,1,0,0);G.drawImage(acc,0,0);this.burst(G,I,bt);this.water(G,I,K)}
  else{const L=q.trail*q.gap,al=a=>Math.pow(1-a,s.fade/40);let b=G,buf;if(s.fade){[buf,b]=this.layer('buf');b.clearRect(0,0,W,H)}this.burst(G,I,bt);this.water(G,I,K); // the fade dims everything already drawn, so newer echoes stay solid
   const vK=al(clamp((I-K*q.gap)/L,0,1))||1,k0=Math.max(0,K-Math.max(1,Math.round(q.trail*q.vis[I]))+1);
   for(let k=k0;k<=K;k++){const a=clamp((I-k*q.gap)/L,0,1);if(s.fade){this.fa=Math.min(1,al(a)/vK);if(this.fa<.004)continue}
    for(const m of ES){const t=m.st[k];if(t&&m.path!=='ripple'&&!this.stale(t,m,I))this.stamp(b,this.play(t,I),s.tail<0?1+s.tail/100*a:1+s.tail/100*a*2.2,bt,I)}}this.fa=1;if(s.fade){G.setTransform(1,0,0,1,0,0);G.drawImage(buf,0,0)}}
  ES.forEach((m,e)=>this.stamp(G,{e,it:m.I[I],fr:m.V[I],k:0,w:1,lo:0},1,bt,I,true));if(fx){const al=MK&&!MK.cut&&s.kal==='none'?clamp((q.mage[I]+1)/14,0,1):1;if(al<1){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-al;g.drawImage(lay,0,0);g.globalAlpha=al}this.mirror(g,lay,n,MK,MK?q.mrot[I]:0,MK?q.maim[I]:0);g.globalAlpha=1}g.setTransform(1,0,0,1,0,0)}
 water(g,I,K){const{W,H,s,q}=this,n=q.inf?70:q.trail,L=n*q.gap,far=1+s.travel/100*4;for(const m of q.em){if(m.path!=='ripple')continue;for(let k=Math.max(0,K-n+1);k<=K;k++){const t=m.st[k];if(!t||k%4&&!t.r||t.fr<0||this.stale(t,m,I))continue;const a=(I-t.i)/L;if(a<=.01||a>=1)continue;const G=this.geo(t.it,t.fr);if(!G)continue;
   const zm=this.zm,z=(1+(far-1)*Math.pow(a,.8))*m.Z[t.i]/this.o*zm,w=I/FPS*5-a*9,A=.05*Math.sin(w*.6),sx=z*(1+.05*Math.sin(w)),sy=z*(1+.05*Math.sin(w+1.9)),it=q.its[t.it].t,pal=this.own[t.it],c=t.o?s.lines[t.lo%s.lines.length]:pal[((t.c<0?k>>1:t.c)+(s.cpulse?q.B[I]:0))%pal.length];g.setTransform(Math.cos(A)*sx,Math.sin(A)*sx,-Math.sin(A)*sy,Math.cos(A)*sy,W/2+(m.X[t.i]*W-W/2)*zm,H/2+(m.Y[t.i]*H-H/2)*zm);g.globalAlpha=Math.min(1,(1-a)*1.7);if(s.ring==='logo')g.drawImage(this.ring(G,c),-G.w/2,-G.h/2);else{const q=Math.max(G.m.w*G.f,G.m.h*G.f)/2;g.strokeStyle=c;g.lineWidth=this.rr*1.1;g.lineJoin='round';shapePath(g,s.ring,q);g.stroke()}}}g.globalAlpha=1;g.setTransform(1,0,0,1,0,0)}
 mirror(g,src,n,MK,ro=0,aim=0){ // the director's mirrors turn with the artwork, so there is always something in the slice
  const{W,H,s}=this,kal=MK?MK.kal:s.kal,cx=W/2,cy=H/2,N=MK?MK.seg||s.kseg:s.kseg,z=s.kzoom/100/this.zm,tu=s.kang*Math.PI/180+n/FPS*s.kspin/100*1.2+ro,at={kal:Math.PI/N*(.5+.38*Math.sin(n/FPS*.9)),h:Math.PI,v:-Math.PI/2,quad:-.75*Math.PI+.3*Math.sin(n/FPS*.7)}[kal],fol=MK&&at!==undefined,an=fol?at-aim:tu,R=Math.hypot(W,H),put=(k=z,r=0)=>{g.rotate(r);g.scale(k,k);g.drawImage(src,-cx,-cy)};g.setTransform(1,0,0,1,0,0);g.imageSmoothingQuality='high';
  const part=(x,y,w,h,fx,fy)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(cx,cy);g.scale(fx,fy);put(z,an);g.restore()};
  if(kal==='h'){part(0,0,cx+.5,H,1,1);part(cx,0,cx,H,-1,1)}else if(kal==='v'){part(0,0,W,cy+.5,1,1);part(0,cy,W,cy,1,-1)}
  else if(kal==='quad'){part(0,0,cx+.5,cy+.5,1,1);part(cx,0,cx,cy+.5,-1,1);part(0,cy,cx+.5,cy,1,-1);part(cx,cy,cx,cy,-1,-1)}
  else if(kal==='kal'){const a=Math.PI/N;for(let i=0;i<2*N;i++){g.save();g.translate(cx,cy);if(fol)g.rotate(tu);if(i%2){g.rotate((i+1)*a);g.scale(1,-1)}else g.rotate(i*a);g.beginPath();g.moveTo(0,0);g.lineTo(R*Math.cos(-.004),R*Math.sin(-.004));g.arc(0,0,R,-.004,a+.004);g.closePath();g.clip();put(z,an);g.restore()}}
  else if(kal==='ring'){for(let i=0;i<N;i++){g.save();g.translate(cx,cy);g.rotate(i*TAU/N+an);put(z*.8);g.restore()}}
  else if(kal==='tile'){const w=W/N,h=H/N;for(let j=0;j<N;j++)for(let i=0;i<N;i++){g.save();g.beginPath();g.rect(i*w,j*h,w+.5,h+.5);g.clip();g.translate((i+.5)*w,(j+.5)*h);g.scale(i%2?-1:1,j%2?-1:1);put(z/N,an);g.restore()}}
  else if(kal==='drop'){for(let i=0;i<N;i++){g.save();g.translate(cx,cy);g.scale(i%2?-1:1,1);put(z*Math.pow(.68,i),an*i);g.restore()}}}}

/* ================= preview ================= */
const cv=$('cv'),cx=cv.getContext('2d');let pos=0,playing=false,busy=false,t0=0,src=null,sound=false,shown=-1,drag=null;
function now(){if(sound&&src)return((AC.currentTime-t0)%(sim.N/FPS))*FPS;return((performance.now()/1000-t0)%(sim.N/FPS))*FPS}
function stopSound(){if(src){try{src.stop()}catch{}src=null}}
async function startSound(){stopSound();if(song?.live)return;if(dirty)build();if(!sim){t0=performance.now()/1000;return}if(sound&&song.buf){const a=ac();try{await a.resume()}catch{}if(!playing||!sound||!sim)return;stopSound();src=a.createBufferSource();src.buffer=song.buf;src.loop=true;src.loopStart=S.start;src.loopEnd=S.start+sim.N/FPS;src.connect(a.destination);src.start(0,S.start+pos/FPS);t0=a.currentTime-pos/FPS}else t0=performance.now()/1000-pos/FPS}
function setPlay(v){if(v===playing)return;playing=v;if(pq){pa=null;shown=-1}$('play').textContent=v?'Pause':'Play';if(v)startSound();else stopSound()}
function seek(n){if(!sim||sim.live)return;pos=clamp(n,0,sim.N-1);if(playing)startSound()}
function frame0(){if(song?.live)return;pos=0;if(playing)startSound()}
$('play').onclick=()=>setPlay(!playing);
$('snd').onclick=()=>{sound=!sound;$('snd').setAttribute('aria-pressed',sound);if(sound&&!playing)setPlay(true);else if(playing)startSound()};
addEventListener('keydown',e=>{const t=e.target;if(t.isContentEditable)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();doUndo()}else if(e.key===' '&&!/BUTTON|INPUT|SELECT|VIDEO/.test(t.tagName)){e.preventDefault();setPlay(!playing)}});
let mv=null;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const q=cv.getBoundingClientRect(),fx=(e.clientX-q.left)/q.width-S.ox,fy=(e.clientY-q.top)/q.height-S.oy;let pt=-1;if(S.npts>1){let b=.16;for(let i=0;i<S.npts;i++){const d=Math.hypot(S.pts[i].x-fx,S.pts[i].y-fy);if(d<b){b=d;pt=i}}}mv={x:e.clientX,y:e.clientY,ox:S.ox,oy:S.oy,pt,p0:pt>=0?S.pts[pt]:null,on:false}};
cv.onpointermove=e=>{if(!mv)return;const dx=e.clientX-mv.x,dy=e.clientY-mv.y;if(!mv.on&&Math.hypot(dx,dy)<5)return;mv.on=true;const r=cv.getBoundingClientRect();if(mv.pt>=0){set({pts:S.pts.map((p,i)=>i===mv.pt?{...p,x:clamp(mv.p0.x+dx/r.width,0,1),y:clamp(mv.p0.y+dy/r.height,0,1)}:p)},1);return}set({ox:clamp(mv.ox+dx/r.width,-.6,.6),oy:clamp(mv.oy+dy/r.height,-.6,.6)},1)};
cv.onpointerup=cv.onpointercancel=()=>{mv=null;gest=0};cv.ondblclick=()=>set({ox:0,oy:0});
function dots(){const h=$('dots'),n=S.npts>1&&tab==='move'&&!document.body.classList.contains('show')?S.npts:0;if(h.children.length!==n)h.replaceChildren(...Array.from({length:n},(_,i)=>{const q=document.createElement('span');q.textContent=i+1;return q}));if(!n)return;const a=$('view').getBoundingClientRect(),b=cv.getBoundingClientRect();[...h.children].forEach((q,i)=>{q.style.left=b.left-a.left+(S.pts[i].x+S.ox)*b.width+'px';q.style.top=b.top-a.top+(S.pts[i].y+S.oy)*b.height+'px'})}
/* ---------- starting points ---------- */
function ptsUI(){const h=$('ptl'),n=S.npts>1?S.npts:0,key=n+'|'+S.items.map(t=>t.id).join();$('ptbox').hidden=!n;if(h.dataset.k!==key){h.dataset.k=key;h.innerHTML=Array.from({length:n},(_,i)=>`<div class="pt"><b>${i+1}</b><label>Movement<select id="pm${i}" data-p="${i}" data-f="path"><option value="same">Same as above</option>${PATHS.map(p=>`<option value="${p[0]}">${p[1]}</option>`).join('')}</select></label><label>Artwork<select id="pa${i}" data-p="${i}" data-f="item"><option value="mix">Take turns</option>${S.items.map((t,j)=>`<option value="${j}">Number ${j+1}</option>`).join('')}</select></label></div>`).join('')}
 for(let i=0;i<n;i++){$('pm'+i).value=S.pts[i].path;$('pa'+i).value=S.items[+S.pts[i].item]?S.pts[i].item:'mix'}dots()}
$('ptl').onchange=e=>{const t=e.target,i=+t.dataset.p;set({pts:S.pts.map((p,j)=>j===i?{...p,[t.dataset.f]:t.value}:p)})};
const ARR={Corners:PT0,Row:[[.1,.5],[.3,.5],[.5,.5],[.7,.5],[.9,.5]],Column:[[.5,.1],[.5,.3],[.5,.5],[.5,.7],[.5,.9]],Ring:null};$('arr').innerHTML=Object.keys(ARR).map(k=>`<button type="button" data-a="${k}">${k}</button>`).join('');
$('arr').onclick=e=>{const k=e.target.closest('button')?.dataset.a;if(!k)return;const n=S.npts,at=i=>k==='Ring'?[.5+.3*Math.sin(TAU*i/n),.5-.3*Math.cos(TAU*i/n)]:k==='Row'?[(i+.5)/n,.5]:k==='Column'?[.5,(i+.5)/n]:PT0[n===4?i+1:i];set({ox:0,oy:0,pts:S.pts.map((p,i)=>i<n?{...p,x:at(i)[0],y:at(i)[1]}:p)})};
/* ---------- show mode: only the picture, for a projector or LED wall ---------- */
let nx=-1,lastB=0,lastT=0,bar=0,lock=null;const list2=()=>MY.length?MY:Object.entries(PRE).map(([name,look])=>({name,look}));
function goPreset(d,abs){const L=list2();nx=abs??((nx+d)%L.length+L.length)%L.length;if(!L[nx])return;S={...S,...structuredClone(L[nx].look)};dirty=true;sync();store();$('shn').textContent=L[nx].name}
function autoNext(){if(S.auto==='off'||!playing||!sim||!document.body.classList.contains('show'))return;const t=performance.now(),b=sim.B[Math.min(sim.upto-1,Math.floor(pos)+sim.R)]||0;if(b<lastB)lastB=b;if(S.auto[0]==='s'?t-lastT>+S.auto.slice(1)*1000:b-lastB>=+S.auto){lastB=b;lastT=t;goPreset(1)}}
async function show(v){document.body.classList.toggle('show',v);$('black').hidden=true;pa=null;lastT=performance.now();lastB=0;if(v){$('shn').textContent='';pokeBar();if(!playing)setPlay(true);try{await document.documentElement.requestFullscreen?.()}catch{}try{lock=await navigator.wakeLock?.request('screen')}catch{}}else{try{if(document.fullscreenElement)await document.exitFullscreen()}catch{}try{lock?.release()}catch{}}}
function pokeBar(){$('shb').classList.add('on');clearTimeout(bar);bar=setTimeout(()=>$('shb').classList.remove('on'),3500)}
for(const b of document.querySelectorAll('[data-show]'))b.onclick=()=>show(true);$('shx').onclick=()=>show(false);$('shp').onclick=()=>goPreset(-1);$('shq').onclick=()=>goPreset(1);$('shk').onclick=()=>$('black').hidden=!$('black').hidden;$('shf').onclick=shuffle;
addEventListener('pointerdown',()=>{if(document.body.classList.contains('show'))pokeBar()},true);document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('show'))show(false)});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.isContentEditable||e.ctrlKey||e.metaKey)return;const on=document.body.classList.contains('show');if(e.key==='Escape'&&on)show(false);else if(!on)return;else if(e.key==='ArrowRight'||e.key==='PageDown')goPreset(1);else if(e.key==='ArrowLeft'||e.key==='PageUp')goPreset(-1);else if(e.key==='b')$('shk').click();else if(/^[1-9]$/.test(e.key))goPreset(0,+e.key-1)});
$('win2').onclick=()=>{let w=null;try{w=window.open('','digipop','popup,width=960,height=540')}catch{}if(!w){$('winmsg').hidden=false;$('winmsg').textContent=self!==top?'A second window is not allowed inside Claude. Open DIGI POP on its own public page.':'The browser blocked the window. Allow pop-ups for this page and try again.';return}$('winmsg').hidden=true;w.document.title='DIGI POP screen';w.document.body.style.cssText='margin:0;background:#000;height:100vh;overflow:hidden;cursor:none';const v=w.document.createElement('video');v.muted=v.autoplay=v.playsInline=true;v.style.cssText='width:100%;height:100%;object-fit:contain';v.srcObject=cv.captureStream(60);w.document.body.replaceChildren(v);v.play().catch(()=>{});w.document.body.ondblclick=()=>w.document.documentElement.requestFullscreen().catch(()=>{})};
/* ---------- text box, tempo and live buttons ---------- */
async function addText(){if(S.items.length>=24){say('There is room for 24 pictures, clips and texts. Remove one first.');return}const id=uid();AS.set(id,txtAsset());const keep=S.items.filter(t=>!AS.get(t.id)?.sample);sel=id;set({items:[...keep,{...structuredClone(ITEM),id,kind:'text'}]});openTab('art');$('txt').focus();$('txt').select()}
$('addtxt').onclick=addText;
const typeOn=v=>{if(typing===v)return;typing=v;document.body.classList.toggle('typing',v);dirty=true;if(v)setTimeout(()=>$('txt').scrollIntoView({block:'center'}),250)};$('txt').addEventListener('focus',()=>typeOn(true));$('txt').addEventListener('blur',()=>typeOn(false));
if(self.visualViewport){const fit=()=>{document.documentElement.style.setProperty('--vh',visualViewport.height+'px');if(typing)scrollTo(0,0)};visualViewport.addEventListener('resize',fit);fit()}$('txt').oninput=()=>{const v=$('txt').value.slice(0,60000),p={txt:v};TS.lastIndex=0;if(TS.test(v)&&cur().tstep!=='time')Object.assign(p,{tstep:'time',tsplit:cur().tsplit==='all'?'line':cur().tsplit});TS.lastIndex=0;set(p,1)};$('txt').onblur=()=>gest=0;
$('filefont').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('fontmsg');try{const id=await addFont(f);m.hidden=true;db(q=>q.put(f,'ft:'+f.name)).catch(()=>{});set({font:id});for(const t of S.items)if(AS.get(t.id)?.txt)AS.get(t.id).ver++;dirty=true}catch{m.hidden=false;m.textContent=f.name+' could not be read. Use a TTF, OTF, WOFF or WOFF2 font.'}};$('fontup').onclick=()=>$('filefont').click();
/* ---------- lyrics from LRCLIB ---------- */
const lyrSong=()=>song&&!song.live&&SRC.song===song?song:null;let lyr=null,lyrJob=0,lyrKey='';
function lyrUI(){const s=lyrSong(),k=s?s.name:'';if(k!==lyrKey){lyrKey=k;lyr=null;$('lyq').value=s?LYRICS.guess(s.name,s.tag).q:'';$('lymsg').textContent=''}$('lyver').hidden=!(lyr?.R.length>1&&lyr.id===cur()?.id);$('lyvideo').hidden=!s}
function lyrUse(i){const r=lyr?.R[i],t=S.items.find(q=>q.id===lyr?.id);if(!r||!t)return;sel=t.id;$('txt').value=r.txt;set({txt:r.txt,tstep:'time',toff:0,tsplit:t.tsplit==='all'?'line':t.tsplit});
 const d=Math.round(Math.abs(r.off)),same=!lyr.dur||d<3;$('lymsg').textContent=(r.artist+', '+r.title+'. ')+(!r.timed?'This one has no times. Press “Tap the lines in time” below.':(r.words?'Every word has its time.':'Every line has its time, words inside a line are spread by their length.')+(same?'':' It was written for a version '+d+' s '+(r.off>0?'longer':'shorter')+' than your song, so check the times.')+' If they come too soon or too late, move “Words earlier or later”. For single words press “Adjust the times”.')}
/* a part of the song without a single word moves to the first line */
function lyrPart(){const s=lyrSong(),t=cur(),T=s&&t?.kind==='text'&&words(t);if(!T?.t)return;const A=T.t.filter((_,i)=>T.w[i].trim()).map(q=>q+t.toff),l=clipLen();if(!A.length||A[0]>=s.dur||A.some(q=>q>=S.start&&q<S.start+l-1))return;const a=Math.max(0,Math.min(A[0]-1,s.dur-l));part(a,a+l);frame0();$('lymsg').textContent+=' The part of the song now starts just before the first line.'}
async function lyrFind(){const q=$('lyq').value.trim(),m=$('lymsg'),b=$('lygo'),t=cur();if(!q){m.textContent='Write the artist and the title.';$('lyq').focus();return}if(t?.kind!=='text'||b.disabled)return;const job=++lyrJob,s=lyrSong(),id=t.id;b.disabled=true;m.textContent='Looking for the lyrics.';let hold=0;
 try{const R=await LYRICS.find(q,s&&LYRICS.guess(s.name,s.tag),s?.dur);if(job!==lyrJob||!S.items.some(z=>z.id===id))return;if(!R.length){m.textContent='No lyrics found for “'+q+'”. Try only the artist and the title, or paste the words and tap them in time.';return}
  lyr={R,id,dur:s?.dur};$('lysel').replaceChildren(...R.map((r,i)=>new Option(r.artist+', '+r.title+(r.dur?', '+mmss(r.dur):'')+(r.words?', word by word':r.timed?'':', no times'),i)));lyrUse(0);lyrPart();if(!s)m.textContent+=' Add the song too, in the Song tab.'}
 catch(e){hold=e.wait||0;m.textContent=e.message==='busy'?'The lyrics library is busy. Try again in '+hold+' seconds.':e.message==='blocked'?(self!==top?'Lyrics cannot be searched inside Claude. Open DIGI POP on its own public page, winstt.github.io/digi-pop, or paste the words here.':'The lyrics library did not answer. Check the connection, or paste the words here.'):'The lyrics library did not answer. Try again in a moment.'}
 finally{if(hold)setTimeout(()=>b.disabled=false,hold*1000);else b.disabled=false;sync()}}
$('lyf').onsubmit=e=>{e.preventDefault();lyrFind()};$('lysel').onchange=e=>lyrUse(+e.target.value);
$('lyvideo').onclick=async()=>{let t=S.items.find(q=>q.kind==='text');if(!t){await addText();$('txt').blur();t=cur();if(t?.kind!=='text')return;set({tkeep:false,...(S.items.length===1?{size:Math.max(S.size,82),travel:Math.min(S.travel,25)}:{})},1)}sel=t.id;
 const o=S.items.findIndex(q=>q.kind!=='text');if(o>=0&&S.npts===1)set({npts:2,pts:S.pts.map((p,i)=>i===0?{...p,x:.5,y:.36,item:String(o)}:i===1?{...p,x:.5,y:.8,path:'still',item:String(S.items.findIndex(q=>q.id===sel))}:p)});openTab('art');sync();$('lyf').scrollIntoView({block:'center'});lyrFind()};
let tp=null;$('taptime').onclick=()=>{if(!song||song.live)return;const t=cur();if(!tp){const L=t.txt.replace(TS,'').replace(WS,'').split(/\r?\n/).map(q=>q.trim()).filter(Boolean);tp={L,at:[],id:t.id};sound=true;$('snd').setAttribute('aria-pressed',true);part(0,song.dur);if(!playing)setPlay(true);frame0();$('tapinfo').textContent='Tap when you hear: '+L[0];$('taptime').textContent='Now';return}
 tp.at.push(S.start+pos/FPS);const n=tp.L[tp.at.length];if(n){$('tapinfo').textContent='Next: '+n;return}const x=tp.L.map((l,i)=>`[${String(Math.floor(tp.at[i]/60)).padStart(2,'0')}:${(tp.at[i]%60).toFixed(2).padStart(5,'0')}]${l}`).join('\n');sel=tp.id;tp=null;set({txt:x,tstep:'time'});$('taptime').textContent='Tap the lines in time';$('tapinfo').textContent='Done. The times are written in the text.'};
$('godrop').onclick=()=>{const d=[...(shape(song)?.drops||[])].sort((a,b)=>b.s-a.s)[0];if(!d)return;const l=Math.max(12,Math.min(clipLen(),30)),a=Math.max(0,d.n/FPS-l*.55);part(a,a+l);frame0()};
const dropsUI=()=>{const d=song?.live?null:shape(song)?.drops;$('godrop').hidden=!d?.length;$('dynmsg').textContent=!d?LV?.tap?'You play them yourself with the buttons.':'Live sound is judged as it plays.':d.length?(d.length>1?'Drops at ':'Drop at ')+d.slice(0,8).map(q=>mmss(q.n/FPS)).join(', ')+(d.length>8?' and more':'')+'.':'No drop found in this song.'};
const canTab=!!navigator.mediaDevices?.getDisplayMedia&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),iOS=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
$('listenbox').hidden=iOS;$('streamhow').textContent=canTab?'Open the player in a new tab and play a song. Then press Listen, choose that tab and tick the box that shares its sound.':'Play the song out loud on another device or speaker, then press Listen.';
$('golisten').onclick=()=>goLive(canTab?'tab':'mic');$('golisten0').onclick=()=>stopLive();
$('gomic').onclick=()=>goLive('mic');$('gotab').onclick=()=>goLive('tab');$('livein').onchange=()=>{if(LV)goLive('mic')};$('golive0').onclick=()=>stopLive();$('spgo').onclick=()=>speech(!SR);$('splang').onchange=()=>{if(SR){speech(false);setTimeout(()=>speech(true),400)}};
let clipKey='';
function fitCv(){const b=$('view'),cs=getComputedStyle(b),[a,c]=ratio(),aw=b.clientWidth-parseFloat(cs.paddingLeft)*2-4,ah=b.clientHeight-parseFloat(cs.paddingBottom)-4,pw=Math.min(aw,ah*a/c),sc=Math.max(50,pw)/a,d=Math.min(2,devicePixelRatio||1),W0=Math.min(sc*a*d,a>=c?1080*a/c:1080),W=Math.round(playing&&!song?.live?Math.min(W0,Math.max(W0*PQ[pq],360)):W0),H=Math.round(W*c/a);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}cv.style.width=sc*a+4+'px';cv.style.height=sc*c+4+'px';$('app').style.setProperty('--ar',a/c);dots();cv.className=S.bg==='clear'?'clear':'';return[W,H]}
const PQ=[1,.8,.62,.48,.36];let pq=0,pqL=0,pqA=[],pqS=null,pqUp=0;
function pace(t){const d=t-pqL;pqL=t;if(!playing||song?.live||document.hidden||d>1200){pqA=[];return}if(pqS!==S){pqS=S;pqA=[];pqUp=1;return}pqA.push(d);if(pqA.length<24)return;const m=pqA.sort((a,b)=>a-b)[12];pqA=[];
 if(m>27&&pq<PQ.length-1){pq=Math.min(PQ.length-1,pq+(m>70?2:1));pqUp=0;pa=null;shown=-1}else if(m<18.5&&pq&&pqUp){pq--;pa=null;shown=-1}}
function tick(t){requestAnimationFrame(tick);if(busy||!song)return;pace(t);if(song.live)feed();autoNext();
 if(dirty){build();if(!sim)shown=-1;const k=S.sound+S.start+'|'+sim?.N;if(sim&&!sim.live&&k!==clipKey){clipKey=k;if(playing&&!drag)startSound()}}
 if(!sim){if(shown!==-2){shown=-2;fitCv();cx.setTransform(1,0,0,1,0,0);cx.fillStyle=S.bg==='color'?S.bgcs[0]:BG[S.bg]||'#383838';cx.fillRect(0,0,cv.width,cv.height);if(!S.items.length){cx.fillStyle=S.bg==='white'||S.bg==='color'?'#2d297b':'#fff';cx.font=Math.round(cv.width/22)+'px Michroma,sans-serif';cx.textAlign='center';cx.fillText('Add an image or words',cv.width/2,cv.height/2)}drawTl()}return}
 if(!pa){const[W,H]=fitCv();pa=new Painter(W,H,sim.look,sim);shown=-1}
 if(sim.live){if(!playing)return;sim.run(song.N);if(!sim.upto)return;pos=sim.upto-1}else if(playing)pos=clamp(now(),0,sim.N-1);const n=Math.floor(pos);if(n===shown)return;shown=n;pa.draw(cx,n);drawTl()}
const ro=new ResizeObserver(()=>{pa=null;if(!sim)shown=-1;tl0k=''});ro.observe($('view'));ro.observe($('tl0'));

/* ---------- timeline: the whole song above, the chosen part enlarged below ---------- */
const T0=$('tl0'),T1=$('tl1'),BC=['#ff3098','#40ff5b','#2db6ee','#d7ce79'];let tl0k='',T0img=null,vw=null;
const view=()=>{if(drag&&vw)return vw;if(lyeItem())return vw=lyeView();const l=clipLen(),p=Math.max(.4,l*.14);return vw=[S.start-p,S.start+l+p]};
function prep(c){const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]}
function sections(g,w,y,h,X,bot){const R=dirOf(song);if(R){const T=n=>X(n/FPS),H=Math.min(6,h+3),y0=bot>y+h+6?y:y-3;for(const q of R.sec){const a=Math.max(0,T(q.a)),z=Math.min(w,T(q.e));if(z>a){g.fillStyle=WILD[q.fam%WILD.length];g.fillRect(a,y0,Math.max(1,z-a-1),H)}}
  for(const d of R.arr){if(d.from<d.n){const a=Math.max(0,T(d.from)),z=Math.min(w,T(d.n));if(z>a){g.fillStyle='#ffd400';g.beginPath();g.moveTo(a,y0+H);g.lineTo(z,y0+H);g.lineTo(z,y0);g.fill()}}const x=T(d.n),t=6+12*d.s;if(x>-6&&x<w+6){g.fillStyle='#fff';const v=bot>y+h+6?1:-1,b=v>0?y0:y0+H;g.beginPath();g.moveTo(x-4,b);g.lineTo(x+4,b);g.lineTo(x,b+v*t);g.fill()}}return}
 const D=song.D;if(!S.dyn||!D)return;const px=X(1)-X(0),st=Math.max(6,Math.round(3*FPS/px));let a=0;for(let n=0;n<song.N;n+=st){const x=X(n/FPS),x1=X((n+st)/FPS);if(x1<0||x>w)continue;const c=D.t[n]>.02?'#ffd400':D.c[n]>.5?'#8fdcff':'';if(c){g.fillStyle=c;g.fillRect(x,y,x1-x+.5,h)}}for(const d of D.drops){g.fillStyle='#ff9a3d';g.fillRect(X(d.n/FPS)-1.5,bot>y+h+6?y:0,3,bot>y+h+6?bot-y:bot)}}
const kept={};/* draws fn only when something in deps changed, else shows the last picture */
function still(c,deps,fn){const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1,o=kept[c.id]||={};deps.push(w,h,d);if(!o.im||deps.length!==o.d.length||deps.some((q,i)=>q!==o.d[i])){fn(...prep(c));o.d=deps;o.im||=document.createElement('canvas');o.im.width=c.width;o.im.height=c.height;if(c.width&&c.height)o.im.getContext('2d').drawImage(c,0,0)}
 const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);if(o.im.width&&o.im.height)g.drawImage(o.im,0,0);g.setTransform(d,0,0,d,0,0);return[g,w,h]}
let fontsIn=0;document.fonts?.addEventListener?.('loadingdone',()=>fontsIn++);
function drawTl(){if(!song)return;if(song.live){drawLive();return}drawWords();const l=clipLen(),now=S.start+pos/FPS,same=[song,sim,S.start,l,dirOf(song),song.D,S.dyn,fontsIn];$('t-n').textContent=mmt(now,1);
 {const[g,w,h]=still(T0,[...same,tl0k],(g,w,h)=>{if(w){const key=song.name+song.N+w+h;if(tl0k!==key){tl0k=key;const d=devicePixelRatio||1;T0img=new OffscreenCanvas(T0.width,T0.height);const q=T0img.getContext('2d');q.scale(d,d);q.fillStyle='#8f8cd0';for(let x=0;x<w;x+=3){let m=0;const a=Math.floor(x/w*song.N),z=Math.max(a+1,Math.floor((x+3)/w*song.N));for(let i=a;i<z&&i<song.N;i++)m=Math.max(m,song.E[0][i]*.6+song.E[1][i]*.3+song.E[2][i]*.2);const y=Math.max(1,Math.min(1,m)*(h-6));q.fillRect(x,(h-y)/2,2,y)}}
  g.drawImage(T0img,0,0,w,h);sections(g,w,h-3,3,t=>t/song.dur*w,h);const a=S.start/song.dur*w,z=Math.max(a+4,(S.start+l)/song.dur*w);g.fillStyle='rgba(255,48,152,.45)';g.fillRect(a,0,z-a,h);g.strokeStyle='#ff3098';g.lineWidth=2;g.strokeRect(a+1,1,z-a-2,h-2)}});g.fillStyle='#fff';g.fillRect(now/song.dur*w-1,0,2,h)}
 {const[v0,v1]=view(),GR=gridOf(song);const[G1,W1]=still(T1,[...same,v0,v1,GR,GR.beats],(g,w,h)=>{const k=w/(v1-v0),X=t=>(t-v0)*k,top=h<60?13:h<80?17:20,bot=h-(sim&&!sim.live&&sim.its.length>1?12:3),rows=3,rh=(bot-top)/rows,a=X(S.start),z=X(S.start+l);
  g.fillStyle='#1f1b5e';g.fillRect(0,top,w,bot-top);const bw=Math.max(2,Math.min(8,k/FPS*2-1));
  for(let x=0;x<w;x+=bw+1){const t=v0+x/k;if(t<0||t>=song.dur)continue;const i0=Math.floor(t*FPS),i1=Math.max(i0+1,Math.floor((v0+(x+bw+1)/k)*FPS));for(let b=0;b<rows;b++){let m=0;for(let i=i0;i<i1&&i<song.N;i++)m=Math.max(m,song.E[b][i]);const q=Math.max(1,Math.min(1,m)*(rh-3));g.fillStyle=BC[b];g.fillRect(x,top+rh*(b+1)-q,bw,q)}}
  sections(g,w,top,3,X,bot);
  g.fillStyle='#d7ce79';{const GB=gridOf(song);for(let i=Math.max(0,Math.floor(v0*FPS));i<Math.min(song.N,v1*FPS);i++)if(GB.beats[i]){const d=GB.down?.[i];g.fillStyle=d?'#ff3098':'#d7ce79';g.fillRect(X(i/FPS)-1,top-(d?8:5),2,d?8:5)}}
  const step=[.1,.25,.5,1,2,5,10,15,30,60,120,300].find(s=>s*k>=62)||600;g.font=(h<60?'8px':'10px')+' Michroma,sans-serif';g.textBaseline='top';g.fillStyle='#fff';for(let t=Math.max(0,Math.ceil(v0/step)*step);t<=Math.min(song.dur,v1);t+=step){const x=X(t);g.fillRect(x,top-8,1,8);g.fillText(step<1?mmt(t,step===.25?2:1):mmss(t),Math.min(w-34,x+4),1)}
  if(sim&&sim.its.length>1){let s=0;for(let n=1;n<=sim.N;n++)if(n===sim.N||sim.em[0].I[n+sim.R]!==sim.em[0].I[s+sim.R]){const q=sim.em[0].I[s+sim.R];g.fillStyle=WILD[q%WILD.length];const x0=X(S.start+s/FPS),x1=X(S.start+n/FPS);g.fillRect(x0,bot+2,x1-x0-1,10);s=n}}
  g.fillStyle='rgba(45,41,123,.8)';g.fillRect(0,top-8,a,h);g.fillRect(z,top-8,w-z,h);
  for(const[q,d] of[[a,-1],[z,1]]){g.fillStyle='#40ff5b';g.fillRect(d<0?q-12:q,top-8,12,bot-top+8);g.fillRect(q-1,0,2,h);g.fillStyle='#2d297b';const o=d<0?q-12:q;g.fillRect(o+3.5,top+(bot-top)/2-10,1.5,20);g.fillRect(o+7,top+(bot-top)/2-10,1.5,20)}});const h=T1.clientHeight,top=h<60?13:h<80?17:20,bot=h-(sim&&!sim.live&&sim.its.length>1?12:3);G1.fillStyle='#fff';G1.fillRect((now-v0)*W1/(v1-v0)-1,top-8,2,bot-top+8)}}
/* ---------- the words above the sound, to drag them earlier or later ---------- */
const TW=$('tlw');let lyE=null,lySel=-1,lyAt=0,lyPan=false,lyDrag=null,lyTxt='';
const lyeItem=()=>{if(!lyE||!song||song.live)return null;const t=S.items.find(q=>q.id===lyE);return t?.tstep==='time'&&words(t).t?t:null};
const lyeW=()=>{const w=T1.clientWidth;return Math.min(clipLen()+.8,Math.max(2.4,w/(w<500?88:115)))};
function lyeView(){const L=lyeW(),n=S.start+pos/FPS;if(playing&&!lyDrag)lyPan=false;if(!lyPan&&!lyDrag&&(n<lyAt||n>lyAt+L*.94))lyAt=n-L*.08;return[lyAt,lyAt+L]}
function lyeUI(){const t=cur(),ok=t?.kind==='text'&&t.tstep==='time'&&!!song&&!song.live&&!!words(t).t;$('lyadj').hidden=!ok;const on=!!lyeItem();if(lyE&&!on){lyE=null;lySel=-1}$('lyadj').setAttribute('aria-pressed',on);$('lyadj').textContent=on?'Done with the times':'Adjust the times';
 document.body.classList.toggle('lyed',on);$('lyctl').hidden=TW.hidden=!on;if(!on)return;const q=lyeItem(),W=q.tsplit==='word',m=$('lyhow'),n=W?'w':'l';if(m.dataset.n!==n){m.dataset.n=n;m.replaceChildren(...(W?[['word','Only this word'],['line','Its whole line']]:[['line','Only this line']]).concat([['rest','And all after it']]).map(o=>new Option(o[1],o[0])))}
 if(lySel>=words(q).w.length)lySel=-1;$('lyb').disabled=$('lyn').disabled=lySel<0;shown=-1}
function lyeOn(v){const t=cur();lySel=-1;lyPan=false;lyAt=-1e6;if(v){lyE=t.id;lyrPart();sound=true;$('snd').setAttribute('aria-pressed',true);if(playing)startSound();else setPlay(true)}else lyE=null;tl0k='';sync();if(v&&innerWidth>860)TW.focus({preventScroll:true})}
function lyeMove(dt,base,k,keep){const q=retime(base,k,dt,$('lyhow').value),t=S.items.find(z=>z.id===base.id);if(!t||q.txt===t.txt)return;const c=sel;sel=t.id;set({txt:q.txt},keep);if(S.items.some(z=>z.id===c))sel=c}
const lyeHear=back=>{const t=lyeItem();if(!t||lySel<0)return;const n=(words(t).t[lySel]+t.toff-S.start-back)*FPS;if(n+back*FPS>=0&&n<(sim?.N||0))seek(n)};
function drawWords(){const t=lyeItem();if(!t)return;const[g,w,h]=prep(TW),[v0,v1]=view(),k=w/(v1-v0),X=s=>(s-v0)*k,{w:Q,t:T,r}=words(t),now=S.start+pos/FPS,small=h<40;g.textBaseline='middle';
 for(let i=0;i<Q.length;i++){const s=T[i]+t.toff,x=X(s),z=X(i+1<T.length?T[i+1]+t.toff:s+1.5);if(z<0)continue;if(x>w)break;const on=i===lySel,q=Q[i].replace(/\n/g,' ').trim(),live=now>=s&&(i+1>=T.length||now<T[i+1]+t.toff),b=Math.max(5,(q?Math.min(z-x,t.tsplit==='word'?1.6*k:1e9):12)-2);
  g.fillStyle=on?'#ff3098':!q?'#6d6ab0':live?'#40ff5b':r[i][0]%2?'#8fdcff':'#ffffff';g.fillRect(x,on?0:3,b,on?h:h-6);g.fillStyle='#2d297b';g.fillRect(x,on?0:3,2,on?h:h-6);if(b<12)continue;
  g.save();g.beginPath();g.rect(x+2,0,b-3,h);g.clip();g.fillStyle=on?'#fff':'#2d297b';g.font=(small?'9px':'11px')+' Michroma,sans-serif';g.fillText(q||'–',x+6,h*.36);g.font=(small?'8px':'9px')+' Michroma,sans-serif';g.fillText(mmt(s,2),x+6,h*.72);g.restore()}
 g.fillStyle='rgba(31,27,94,.72)';const a=X(S.start),z=X(S.start+clipLen());if(a>0)g.fillRect(0,0,a,h);if(z<w)g.fillRect(z,0,w-z,h);g.fillStyle='#fff';g.fillRect(X(now)-1,0,2,h);
 const m=lySel>=0?(Q[lySel].replace(/\n/g,' ').trim()||'Empty')+', '+mmt(T[lySel]+t.toff,2):'Drag a word earlier or later';if(m!==lyTxt)$('lyinfo').textContent=lyTxt=m}
{const hit=e=>{const t=lyeItem();if(!t)return null;const b=TW.getBoundingClientRect(),[v0,v1]=view(),k=b.width/(v1-v0),x=e.clientX-b.left,{w:Q,t:T}=words(t);let i=-1;for(let n=0;n<T.length;n++)if((T[n]+t.toff-v0)*k<=x+4)i=n;if(i>=0){const s=(T[i]+t.toff-v0)*k,z=i+1<T.length?(T[i+1]+t.toff-v0)*k:s+1.5*k;if(x>s+Math.max(14,!Q[i].trim()?14:t.tsplit==='word'?Math.min(z-s,1.6*k):z-s))i=-1}return{t,i,x,k}};
 TW.onpointerdown=e=>{const q=hit(e);if(!q)return;TW.setPointerCapture(e.pointerId);if(q.i>=0)lySel=q.i;lyDrag={...q,x0:e.clientX,at:lyAt,far:false};lyeUI()};
 TW.onpointermove=e=>{const d=lyDrag;if(!d){const q=hit(e);TW.style.cursor=q?.i>=0?'ew-resize':'grab';return}const dx=e.clientX-d.x0;if(!d.far&&Math.abs(dx)<4)return;d.far=true;if(d.i<0){lyPan=true;if(playing)setPlay(false);lyAt=clamp(d.at-dx/d.k,S.start-1,Math.max(S.start-1,S.start+clipLen()+1-lyeW()));shown=-1;return}lyeMove(dx/d.k,d.t,d.i,1);if(!playing){lyeHear(-.02);shown=-1}};
 TW.onpointerup=TW.onpointercancel=()=>{const d=lyDrag;if(!d)return;lyDrag=null;gest=0;shown=-1;if(d.i>=0){if(playing)lyeHear(1);else{lyPan=true;lyeHear(-.02)}}else if(!d.far&&sim)seek((lyAt+d.x/d.k-S.start)*FPS)};
 TW.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key],t=lyeItem();if(!d||!t)return;e.preventDefault();lySel=clamp(lySel<0?words(t).t.findIndex(s=>s+t.toff>=S.start+pos/FPS):lySel+d,0,words(t).w.length-1);if(!playing)lyPan=false;lyeHear(playing?1:-.02);lyeUI()}}
for(const[i,d]of[['lyb',-.05],['lyn',.05]])$(i).onclick=()=>{const t=lyeItem();if(!t||lySel<0)return;lyeMove(d,t,lySel);lyeHear(playing?1:-.02)};
$('lyadj').onclick=()=>lyeOn(!lyeItem());$('lydone').onclick=()=>lyeOn(false);
function drawLive(){{const[g,w,h]=prep(T0);if(w){g.fillStyle='#40ff5b';g.fillRect(0,0,w*Math.min(1,song.E[1][Math.max(0,song.N-1)]),h)}}const[g,w,h]=prep(T1),n=song.N,m=FPS*8,top=12,rh=(h-top-4)/3;g.fillStyle='#1f1b5e';g.fillRect(0,top,w,h-top);for(let x=0;x<w;x+=4){const i=Math.floor(n-m+x/w*m);if(i<0)continue;for(let b=0;b<3;b++){const q=Math.max(1,Math.min(1,song.E[b][i])*(rh-3));g.fillStyle=BC[b];g.fillRect(x,top+rh*(b+1)-q,3,q)}}g.fillStyle='#fff';for(let i=Math.max(0,n-m);i<n;i++)if(song.beats[i])g.fillRect((i-n+m)/m*w,0,3,10);$('t-n').textContent=mmt(n/FPS,0);$('t-a').textContent='Live';$('t-b').textContent='Live';$('t-l').textContent=''}
function grab(c,e,zoom){const r=c.getBoundingClientRect(),[v0,v1]=zoom?view():[0,song.dur],x=e.clientX-r.left,k=r.width/(v1-v0),t=v0+x/k,a=(S.start-v0)*k,z=(S.start+clipLen()-v0)*k,ea=Math.abs(x-a+(zoom?6:0)),ez=Math.abs(x-z-(zoom?6:0)),near=zoom?16:z-a>24?6:-1;
 return{t,m:Math.min(ea,ez)<near?(ea<ez?'a':'z'):zoom?'seek':x>=a-4&&x<=z+4?'move':'jump'}}
for(const[c,zoom] of[[T0,false],[T1,true]]){
 c.onpointerdown=e=>{if(!song||!sim||song.live)return;const q=grab(c,e,zoom),l=clipLen();c.setPointerCapture(e.pointerId);view();drag={m:q.m,a:S.start,z:S.start+l,o:q.t};if(q.m==='jump'){const a=clamp(q.t-l/2,0,song.dur-l);part(a,a+l);drag={m:'move',a,z:a+l,o:q.t}}else if(q.m==='seek')seek((q.t-S.start)*FPS)};
 c.onpointermove=e=>{if(!song||song.live)return;const q=grab(c,e,zoom);if(!drag){c.style.cursor=q.m==='a'||q.m==='z'?'ew-resize':q.m==='move'?'grab':'pointer';return}
  if(drag.m==='seek'){seek((q.t-S.start)*FPS);return}if(drag.m==='a')part(Math.min(q.t,drag.z-.5),drag.z,1);else if(drag.m==='z')part(drag.a,Math.max(q.t,drag.a+.5),1);else{const l=drag.z-drag.a,a=clamp(drag.a+q.t-drag.o,0,song.dur-l);part(a,a+l,1)}if(!zoom)vw=null;pos=0};
 c.onpointerup=c.onpointercancel=()=>{if(!drag)return;const m=drag.m;drag=null;gest=0;shown=-1;if(m!=='seek')frame0()}}

/* ================= export ================= */
let dl=null,dlAsked=false;if(window.claude?.use){dlAsked=true;claude.use('downloads').then(d=>dl=d,()=>{})}
async function give(blob,filename){
 if(dlAsked){if(!dl)return'Saving is not available in this view yet. Wait a moment and try again, or open this page on claude.ai.';
  try{await dl.save({filename,data:blob});return'Saved '+filename}catch(e){return e?.code==='declined'?'Not saved. You can save it again any time.':e?.code==='rate_limited'?'Too many saves at once. Wait a few seconds and try again.':'This file could not be saved here ('+(e?.code||'unknown')+').'}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return'Saved '+filename}
const base=()=>((S.items.length>1?'mix':AS.get(S.items[0]?.id)?.name||'logo').replace(/\.[^.]+$/,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'logo')+'-digi-pop';
const note=t=>{$('prog').hidden=false;$('meter').hidden=$('stop').hidden=!busy;$('ptx').textContent=t};
$('png').onclick=async()=>{if(busy)return;if(dirty)build();if(!sim)return;const[W,H]=dims(S.res),c=new OffscreenCanvas(W,H);new Painter(W,H,S,sim).draw(c.getContext('2d'),Math.floor(pos));note(await give(await c.convertToBlob({type:'image/png'}),base()+'.png'))};
const mc=new MessageChannel();let wake=null;mc.port1.onmessage=()=>wake?.();const breathe=()=>new Promise(r=>{wake=r;mc.port2.postMessage(0)});
let cancel=false,file=null;
$('stop').onclick=()=>cancel=true;
$('render').onclick=async()=>{
 if(busy||!song)return;if(song.live){note(LV?.tap?'Press “Make a video of this” in Song first.':'Live sound cannot be rendered to a file. Switch back to a song first.');return}if(dirty)build();if(!sim)return;
 if(!window.VideoEncoder){note('This browser cannot make videos. Open the page in a current Chrome, Edge or Safari.');return}
 const was=playing;setPlay(false);busy=true;cancel=false;$("done").hidden=true;$('vid').removeAttribute('src');$('render').disabled=$('png').disabled=true;note('Preparing');
 let ve,ae,end='';
 try{
  const s={...S},q=sim,[W,H]=dims(s.res),fps=+s.fps,sec=q.N/FPS,F=Math.max(1,Math.floor(sec*fps));if(s.bg==='clear')s.bg='black';
  const rate=Math.round(W*H*fps*.16);let vc=null;
  for(const[codec,k] of[['avc1.640034','avc'],['avc1.640033','avc'],['avc1.64002a','avc'],['avc1.42002a','avc'],['vp09.00.51.08','vp9']]){const c={codec,width:W,height:H,bitrate:rate,framerate:fps,...(k==='avc'?{avc:{format:'avc'}}:{})};try{if((await VideoEncoder.isConfigSupported(c)).supported){vc={c,k};break}}catch{}}
  if(!vc)throw new Error('This browser cannot encode video at this size. Try 1080 px or 720 px.');
  const SR=48000,len=Math.floor(F/fps*SR),oc=new OfflineAudioContext(2,len,SR),bs=oc.createBufferSource(),gn=oc.createGain();if(song.buf)bs.buffer=song.buf;bs.connect(gn).connect(oc.destination);gn.gain.setValueAtTime(1,Math.max(0,len/SR-.08));gn.gain.linearRampToValueAtTime(0,len/SR);bs.start(0,s.start);const pcm=await oc.startRendering();
  let au=null;if(song.buf&&window.AudioEncoder)for(const[codec,k] of[['mp4a.40.2','aac'],['opus','opus']]){const c={codec,sampleRate:SR,numberOfChannels:2,bitrate:192000};try{if((await AudioEncoder.isConfigSupported(c)).supported){au={c,k};break}}catch{}}
  const tg=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target:tg,fastStart:'in-memory',video:{codec:vc.k,width:W,height:H,frameRate:fps},...(au?{audio:{codec:au.k,sampleRate:SR,numberOfChannels:2}}:{})});
  let err=null;ve=new VideoEncoder({output:(c,d)=>mux.addVideoChunk(c,d),error:e=>err=e});ve.configure(vc.c);
  if(au){ae=new AudioEncoder({output:(c,d)=>mux.addAudioChunk(c,d),error:e=>err=e});ae.configure(au.c);const A=pcm.getChannelData(0),B=pcm.getChannelData(1),Q=4800;
   for(let o=0;o<len;o+=Q){const n=Math.min(Q,len-o),d=new Float32Array(n*2);d.set(A.subarray(o,o+n));d.set(B.subarray(o,o+n),n);const a=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(o/SR*1e6),data:d});ae.encode(a);a.close()}await ae.flush()}
  const c=new OffscreenCanvas(W,H),g=c.getContext('2d'),pt=new Painter(W,H,s,q),bar=$('meter').firstChild;let tt=performance.now();
  for(let i=0;i<F;i++){if(cancel)break;if(err)throw err;pt.draw(g,Math.min(q.N-1,Math.round(i*FPS/fps)));const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(f,{keyFrame:i%(fps*2)===0});f.close();
   do await breathe();while(ve.encodeQueueSize>6&&!err&&!cancel);
   if(performance.now()-tt>150){tt=performance.now();bar.style.width=i/F*100+'%';$('ptx').textContent='Rendering '+Math.round(i/F*100)+'%, frame '+i+' of '+F;await new Promise(r=>setTimeout(r))}}
  if(cancel)end='Cancelled';else{await ve.flush();if(err)throw err;mux.finalize();file=new Blob([tg.buffer],{type:'video/mp4'});if($('vid').dataset.u)URL.revokeObjectURL($('vid').dataset.u);$('vid').src=$('vid').dataset.u=URL.createObjectURL(file);$("done").hidden=false;
   $('rtx').textContent=`${W} × ${H}, ${fps} fps, ${Math.round(sec*10)/10} seconds, ${(file.size/1e6).toFixed(1)} MB.`+(song.tap?' It has no sound. '+(()=>{const d=song.D.drops.find(q=>q.n/FPS>=s.start&&q.n/FPS<s.start+sec);return d?'The drop is at '+(d.n/FPS-s.start).toFixed(1)+' s. Put the drop of the song there.':'It starts exactly on a beat.'})():!au?' This browser could not add the song, so the video is silent.':au.k==='opus'?' The sound is in Opus format, which some players cannot play.':'')+(S.bg==='clear'?' Video has no transparency, so it was rendered on black.':'')}
 }catch(e){end='The render stopped: '+(e?.message||'unknown error')}
 for(const e of[ve,ae])if(e&&e.state!=='closed')try{e.close()}catch{}
 busy=false;$('render').disabled=$('png').disabled=false;$('meter').firstChild.style.width=0;if(end)note(end);else $('prog').hidden=true;if(was&&$("done").hidden)setPlay(true)};
$('save').onclick=async()=>{if(file)note(await give(file,base()+'.mp4'))};

/* ================= files, paste and drop ================= */
const db=m=>new Promise((ok,no)=>{const r=indexedDB.open('hyperreal',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=no;r.onsuccess=()=>{const t=r.result.transaction('f','readwrite'),q=m(t.objectStore('f'));t.oncomplete=()=>ok(q?.result);t.onerror=no}});
const isA=f=>f.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(f.name),isV=f=>f.type.startsWith('video/')||/\.(mp4|webm|mov|m4v)$/i.test(f.name);
let PJ=null;
async function pdfPage(pdf,n){const p=await pdf.getPage(n),b=p.getViewport({scale:1}),v=p.getViewport({scale:1400/Math.max(b.width,b.height)}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise;return c}
/* GIF: our own small reader, so it plays in every browser */
function readGif(u){let p=6;const u16=()=>(p+=2,u[p-2]|u[p-1]<<8),W=u16(),H=u16(),fl=u[p];p+=3;if(!W||!H||W*H>4e7)throw 0;const pal=z=>{const a=u.subarray(p,p+3*z);p+=3*z;return a},G=fl&128?pal(2<<(fl&7)):null,out=[];let gc={d:0,t:-1,ms:100};
 const skip=()=>{while(p<u.length&&u[p])p+=u[p]+1;p++};
 while(p<u.length){const b=u[p++];if(b===0x3b)break;if(b===0x21){const k=u[p++];if(k===0xf9){const f=u[p+1],ms=(u[p+2]|u[p+3]<<8)*10;gc={d:f>>2&7,t:f&1?u[p+4]:-1,ms:ms<20?100:ms}}skip();continue}if(b!==0x2c)break;
  const x=u16(),y=u16(),w=u16(),h=u16(),lf=u[p++],P=lf&128?pal(2<<(lf&7)):G,min=u[p++],q=p;skip();if(P&&w&&h&&min<12)out.push({x,y,w,h,il:lf&64,P,min,q,...gc});gc={d:0,t:-1,ms:100}}
 if(!out.length)throw 0;return{W,H,F:out}}
function gifPixels(u,f){const n=f.w*f.h,o=new Uint8Array(n),pre=new Uint16Array(4096),suf=new Uint8Array(4096),st=new Uint8Array(4097),clr=1<<f.min,eoi=clr+1;let p=f.q,left=u[p++],bits=0,nb=0,sz=f.min+1,next=eoi+1,old=-1,first=0,k=0;for(let i=0;i<clr;i++)suf[i]=i;
 while(k<n){while(nb<sz){if(!left){left=u[p++];if(!left)return o}if(p>=u.length)return o;bits|=u[p++]<<nb;nb+=8;left--}let c=bits&(1<<sz)-1;bits>>>=sz;nb-=sz;if(c===clr){sz=f.min+1;next=eoi+1;old=-1;continue}if(c===eoi)break;
  if(old<0){if(c>=clr)break;o[k++]=first=c;old=c;continue}const now=c;let m=0;if(c>next)break;if(c===next){st[m++]=first;c=old}while(c>=clr){st[m++]=suf[c];c=pre[c]}st[m++]=first=c;if(next<4096){pre[next]=old;suf[next++]=first;if(next===1<<sz&&sz<12)sz++}old=now;while(m&&k<n)o[k++]=st[--m]}return o}
async function motion(N,W,H,name,each){ // at most 240 frames, small enough for a phone
 const st=Math.ceil(N/240),M=Math.ceil(N/st),k=Math.min(1,640/Math.max(W,H),Math.sqrt(36e6/(M*W*H))),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k)),frames=[],at=[];let t=0;
 for(let i=0;i<N;i++){const[src,ms]=await each(i);t+=ms;if(i%st===0){const c=new OffscreenCanvas(w,h),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);frames.push(c);at.push(t)}else at[at.length-1]=t;src.close?.();if(i%12===11){wait('Reading the GIF '+Math.round(i/N*100)+'%');await new Promise(r=>setTimeout(r))}}wait('');
 const A={gif:true,mov:true,ok:true,name,frames,at,thumb:frames[0],cuts:{},masks:new Map(),ver:0,photo:false},F=frameOf(A,M>>1);let z=0;for(const a of F.A)z+=a<128;A.alpha=z>F.A.length*.03;A.auto=guess(F,A.alpha);return A}
async function openMoving(f,n){const u=new Uint8Array(await f.arrayBuffer()),tx=String.fromCharCode(...u.subarray(0,16));
 if(tx.startsWith('GIF8')){const{W,H,F}=readGif(u),c=new OffscreenCanvas(W,H),g=c.getContext('2d');let back=null;
  return motion(F.length,W,H,n,i=>{const f=F[i],l=F[i-1];if(l?.d===2)g.clearRect(l.x,l.y,l.w,l.h);else if(l?.d===3&&back){g.clearRect(0,0,W,H);g.drawImage(back,0,0)}if(f.d===3){back=new OffscreenCanvas(W,H);back.getContext('2d').drawImage(c,0,0)}
   const px=gifPixels(u,f),im=new ImageData(f.w,f.h),row=[];if(f.il)for(const[a,b]of[[0,8],[4,8],[2,4],[1,2]])for(let y=a;y<f.h;y+=b)row.push(y);for(let y=0,j=0;y<f.h;y++){let d=(f.il?row[y]:y)*f.w*4;for(let x=0;x<f.w;x++,j++,d+=4){const q=px[j];if(q===f.t)continue;im.data[d]=f.P[q*3];im.data[d+1]=f.P[q*3+1];im.data[d+2]=f.P[q*3+2];im.data[d+3]=255}}
   const t=new OffscreenCanvas(f.w,f.h);t.getContext('2d').putImageData(im,0,0);g.drawImage(t,f.x,f.y);return[c,f.ms]})}
 if(/WEBP/.test(tx)&&self.ImageDecoder){const d=new ImageDecoder({data:u,type:'image/webp'});try{await d.tracks.ready;const N=d.tracks.selectedTrack.frameCount;if(N<2)return null;const a=(await d.decode({frameIndex:0})).image,W=a.displayWidth,H=a.displayHeight;a.close();return await motion(N,W,H,n,async i=>{const{image}=await d.decode({frameIndex:i});return[image,(image.duration||1e5)/1000]})}finally{d.close()}}
 return null}
async function open(f){const n=f.name||'Picture';if(/\.(gif|webp)$/i.test(n)||/^image\/(gif|webp)$/.test(f.type)){const A=await openMoving(f,n);if(A)return A}if(isV(f)){return vidAsset(f,n)}
 if(/\.pdf$/i.test(n)||f.type==='application/pdf'){const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';await(PJ||=script(B+'pdf.min.js').then(()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=B+'pdf.worker.min.js'}).catch(e=>{PJ=null;throw e}));const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise,c=await pdfPage(pdf,1),A=picAsset(c,c.width,c.height,n);A.pdf=pdf;return A}
 let b=f;if(/\.svg$/i.test(n)||f.type==='image/svg+xml'){const d=new DOMParser().parseFromString(await f.text(),'image/svg+xml'),r=d.documentElement;if(r.localName!=='svg')throw 0;const vb=(r.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);let a=vb[2],c=vb[3];if(!(a>0&&c>0)){a=parseFloat(r.getAttribute('width'))||300;c=parseFloat(r.getAttribute('height'))||a;r.setAttribute('viewBox',`0 0 ${a} ${c}`)}const k=1400/Math.max(a,c);r.setAttribute('width',a*k);r.setAttribute('height',c*k);b=new Blob([new XMLSerializer().serializeToString(d)],{type:'image/svg+xml'})}
 const u=URL.createObjectURL(b),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}return picAsset(im,im.naturalWidth,im.naturalHeight,n)}
async function addArt(f){if(S.items.length>=24)throw new Error('full');const id=uid(),A=await open(f);AS.set(id,A);A.fresh=true;const keep=S.items.filter(t=>!AS.get(t.id)?.sample),it={...structuredClone(ITEM),cols:[...ITEM.cols],...A.auto,id,bw:!A.gif,mplay:A.gif?'wave':'still'};if(A.vid)it.vl=Math.min(5,Math.max(.5,Math.floor(A.dur*2)/2));
 sel=id;tell('');const o=S;set({items:[...keep,it]});if(A.vid){await clip(id);if(S.sound==='beat'&&A.ok){S={...S,sound:id};await pickSound(id)}}pages(A,id);db(s=>s.put(f,'it:'+id)).catch(()=>{})}
function pages(A,id){$('pdfp').innerHTML='';if(!(A.pdf?.numPages>1))return;$('pdfp').innerHTML='<div class="f"><label for="pg">PDF page</label><select id="pg"></select></div>';for(let i=1;i<=A.pdf.numPages;i++)$('pg').add(new Option(i,i));$('pg').onchange=async()=>{const c=await pdfPage(A.pdf,+$('pg').value),B=picAsset(c,c.width,c.height,A.name);B.pdf=A.pdf;AS.set(id,B);sel=id;set({...B.auto,cut:'none',paper:false,detail:0})}}
function keepSong(f){const id=f.name+'|'+f.size;if(HI.some(h=>h.id===id))return;HI=[...HI,{id,name:f.name,dur:0,at:Date.now()}].slice(0,30);try{localStorage.setItem('dp-history',JSON.stringify(HI))}catch{}db(q=>q.put(f,'sg:'+id)).catch(()=>{});histUI()}
async function take(files){say();{const a=files.filter(isA);if(a.length>1){files=files.filter(f=>!isA(f)||f===a[0]);a.slice(1).forEach(keepSong)}} // many songs: the first one plays, the others wait in the list
 for(const f of files){const a=isA(f);try{if(a){stopLive(true);await loadSong(f);remember(f,SRC.song);db(s=>s.put(f,'song')).catch(()=>{});undo.push(S);S={...S,sound:'song'};await pickSound('song')}else await addArt(f)}
 catch(e){wait('');say(e?.message==='full'?'There is room for 24 pictures and clips. Remove one first.':`${f.name||'This file'} could not be read. Use ${a?'an MP3, WAV or M4A song':isV(f)?'an MP4 (H.264) or WebM video':'a PNG, JPEG, GIF, SVG, PDF or MP4'}.`)}}}
$('file').onchange=$('filesong').onchange=e=>{take([...e.target.files]);e.target.value=''};
for(const[n,v] of[['focus','3px solid #2d297b'],['blur','']])$('file').addEventListener(n,()=>document.querySelectorAll('label[for=file]').forEach(l=>l.style.outline=v));
async function grabData(d){const fs=[...(d.files||[])];const html=d.getData('text/html');if(fs.length){const g=fs.length===1&&html&&new DOMParser().parseFromString(html,'text/html').querySelector('img')?.src;if(g&&/\.(gif|webp)([?#]|$)/i.test(g)&&/^https?:/.test(g))try{const q=await fetch(g),b=q.ok&&await q.blob();if(b&&/^image\/(gif|webp)$/.test(b.type)){take([new File([b],decodeURIComponent(g.split(/[?#]/)[0].split('/').pop()).slice(0,60),{type:b.type})]);return true}}catch{}take(fs);return true}const txt=d.getData('text/plain').trim();if(/^<(\?xml|svg)[\s\S]*<\/svg>\s*$/i.test(txt)){take([new File([txt],'pasted.svg',{type:'image/svg+xml'})]);return true}
 const u=(html&&new DOMParser().parseFromString(html,'text/html').querySelector('img')?.src)||d.getData('text/uri-list')||(/^(https?:|data:image)\S+$/.test(txt)?txt:'');if(!u)return false;
 if(/^https?:\/\/([a-z0-9-]+\.)*(spotify\.com|spotify\.link|music\.apple\.com)\//i.test(u)){openTab('song');const a=$('streamlink');a.href=u;a.hidden=false;$('streammsg').hidden=false;$('streammsg').textContent='A link carries the name of the song, not its sound. Open it, play it, come back and tap the beat.';$('streambox').scrollIntoView({block:'start'});return true}
 try{let b;if(u.startsWith('data:')){const[,m,c]=u.match(/^data:([^;,]+);base64,(.*)$/);b=new Blob([Uint8Array.from(atob(c),q=>q.charCodeAt(0))],{type:m})}else{const r=await fetch(u);if(!r.ok)throw 0;b=await r.blob()}if(!/^(image|video|audio)\//.test(b.type))throw 0;take([new File([b],decodeURIComponent(u.split(/[?#]/)[0].split('/').pop()||'').slice(0,60)||'picture',{type:b.type})])}
 catch{say('That page does not let other sites read its picture. Right click the picture, choose “Copy image”, and paste it here.')}return true}
addEventListener('paste',async e=>{const p=e.target.closest?.('#paste');if(!p&&/INPUT|TEXTAREA/.test(e.target.tagName))return;e.preventDefault();if(p)p.textContent='';if(!await grabData(e.clipboardData))say('There is no picture in the clipboard. Copy an image first, then paste it.')});
$('paste').addEventListener('input',()=>$('paste').textContent='');
let dep=0;addEventListener('dragenter',e=>{e.preventDefault();dep++;$('drop').hidden=false});addEventListener('dragleave',()=>{if(--dep<=0){dep=0;$('drop').hidden=true}});addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();dep=0;$('drop').hidden=true;grabData(e.dataTransfer)});

const hex=c=>/^#[0-9a-f]{6}$/i.test(c);
async function start(d){
 let sv=d?.S;if(!sv)try{sv=JSON.parse(localStorage.getItem('hyper-2'))}catch{}
 const same=(a,b)=>typeof a===typeof b&&Array.isArray(a)===Array.isArray(b),fix=(q,D)=>{const o={...D};if(q&&typeof q==='object')for(const k in D)if(same(q[k],D[k]))o[k]=q[k];for(const k of['colors','lines','texCs','bgcs','cols'])if(k in D){o[k]=o[k].filter(hex);if(!o[k].length)o[k]=[...D[k]]}return o};
 S=fix(sv,DEF);try{if(!localStorage.getItem('dp-simple')){for(const k of['bassTo','bassAmt','midTo','midAmt','highTo','highAmt','beat'])S[k]=DEF[k];localStorage.setItem('dp-simple','1');self.caches?.delete('dp-splitter').catch(()=>{})}}catch{}S.pts=cleanPts(S.pts);for(const k of['texs','ltexs'])S[k]=S[k].filter(t=>TEX.some(q=>q[0]===t));const want=S.items.filter(t=>t&&typeof t.id==='string').map(t=>({...fix(t,ITEM),...('mplay'in t?{}:{mplay:'new'}),...(t.tstep==='voice'?{tstep:'beat'}:{}),id:t.id}));S.items=[];
 try{const K=await Promise.race([db(s=>s.getAllKeys()),new Promise((_,n)=>setTimeout(n,1500))]);for(const k of K)if(String(k).startsWith('ft:'))try{await addFont(await db(s=>s.get(k)))}catch{}}catch{}histUI();let old,fs,fb,ft,files=[];try{[old,fs,fb,ft,...files]=await Promise.race([Promise.all(['art','song','bg','tex',...want.map(t=>'it:'+t.id)].map(k=>db(s=>s.get(k)))),new Promise((_,n)=>setTimeout(n,2500))])}catch{}
 if(fb)try{await setBg(fb)}catch{}if(ft)try{IM.own=await pic(ft)}catch{}thumb();
 const sample=async()=>{const im=new Image();im.src=SKULL;await im.decode();const A=picAsset(im,im.naturalWidth,im.naturalHeight,'Sample skull');A.sample=true;return A};
 for(const[i,t] of want.entries())try{if(t.kind==='text')AS.set(t.id,txtAsset());else if(t.kind==='shape')AS.set(t.id,shapeAsset(t.shp));else if(t.id==='sample')AS.set(t.id,await sample());else if(files[i])AS.set(t.id,await open(files[i]));else continue;S.items.push(t.mplay==='new'?{...t,mplay:AS.get(t.id).gif?'wave':'still'}:t)}catch{}
 const empty=Array.isArray(sv?.items)&&!sv.items.length;if(!S.items.length&&old&&!want.length&&!empty)try{const A=await open(old);AS.set('old',A);S.items=[{...ITEM,...A.auto,id:'old'}];db(s=>s.put(old,'it:old')).catch(()=>{})}catch{}
 if(!S.items.length&&!empty){const A=await sample();AS.set('sample',A);S.items=[{...ITEM,...A.auto,id:'sample'}]}
 myShow();sel=S.items[0]?.id;if(S.sound!=='beat'||fs)if(fs)try{await loadSong(fs);remember(fs,SRC.song)}catch{}
 await pickSound(S.sound,true);sync();prev();requestAnimationFrame(tick);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setPlay(true);
 for(const t of S.items){const A=AS.get(t.id);if(A.vid)clip(t.id);else if(t.cut==='face'||t.cut==='subject')cutNow(t.id)}
 db(s=>{const q=s.getAllKeys();q.onsuccess=()=>{for(const k of q.result)if(String(k).startsWith('it:')&&!S.items.some(t=>'it:'+t.id===k))s.delete(k)}}).catch(()=>{})}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));if(hot?.ready)hot.ready(start);else start(hot?.data);
}

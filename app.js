{
const $=i=>document.getElementById(i),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,FPS=60,INF=150,VFPS=12;
/* ================= settings ================= */
const PT0=[[.5,.5],[.22,.25],[.78,.25],[.22,.76],[.78,.76]],newPts=()=>PT0.map(([x,y])=>({x,y,path:'same',item:'mix'}));
const DEF={items:[],sm:'beat',pw:60,snap:60,div:'8',eco:true,snr:true,drp:true,snp:true,hb:false,npts:1,pts:newPts(),bsrc:'kick',bpm:0,sync:0,voiceTo:'none',voiceAmt:60,wKal:'always',wTex:'always',wLine:'always',wBg:'always',wEcho:'always',auto:'off',ring:'logo',shMove:true,shTrail:true,shPts:false,shCol:true,shTex:true,shLine:true,shKal:false,shBg:false,shWild:35,swap:'beat',swapN:4,swapRand:false,
 colors:['#2db6ee','#38ff92','#a5226e','#ee663b'],ink:'#000000',paperC:'#ffffff',between:true,cpulse:false,fmode:'still',
 omode:'random',every:6,ochance:35,lines:['#ffffff','#38ff92','#ee663b'],lpick:'random',lanim:'beat',lw:10,lnum:1,lvar:false,ltexs:[],seed:3,
 texs:[],texMode:'random',texOn:'echoes',texPart:100,texSize:40,texTint:false,texCs:['#000000'],texPick:'random',
 kal:'none',kseg:6,kang:0,kspin:0,kzoom:100,
 bg:'white',bgcs:['#ff3098','#ffd400','#00ce65'],bgAnim:'beat',bgDim:0,
 trail:44,gap:5,fade:0,tail:0,size:46,path:'zigzag',speed:40,travel:60,turn:false,ox:0,oy:0,
 bassTo:'size',bassAmt:45,midTo:'speed',midAmt:50,highTo:'shake',highAmt:25,beat:true,
 sound:'beat',start:0,len:15,shape:'1:1',res:'1080',fps:'60'};
const ITEM={kind:'file',shp:'heart',txt:'DIGI POP',font:'snow',tsplit:'word',tcase:true,tstep:'beat',tn:1,tfit:false,tkeep:true,cut:'none',thr:128,detail:0,blur:0,invert:false,solid:false,paper:false,cm:'shared',cols:['#ff3098','#ffd400','#00ce65'],iink:'#000000',vs:0,vl:5};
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
for(const k in PRE)PRE[k].div=PRE[k].gap<=3?'16':'8';
const PALS=[['#2db6ee','#38ff92','#a5226e','#ee663b'],['#ff3098','#00ce65','#d7ce79','#2d297b'],['#ff2e63','#ffd400','#00c2ff','#ffffff'],['#ff5fa2','#ffe600','#16c79a','#5b2bff'],['#e4002b','#ff8200','#ffc72c','#00843d'],
 ['#ff00a8','#00e5ff'],['#ffe600','#ff3b00','#0047ff'],['#ffffff','#9a9a9a','#4a4a4a']];
const WILD=['#2db6ee','#38ff92','#a5226e','#ee663b','#ff3098','#ffd400','#00ce65','#5b2bff','#ff2e2e','#00e5ff','#d7ce79','#2d297b'];
const TEX=[['leopard','Leopard'],['zebra','Zebra'],['tiger','Tiger'],['cow','Cow'],['giraffe','Giraffe'],['snake','Snake'],['dots','Dots'],['lines','Stripes'],['checks','Checks'],['own','My own']];
const TO=[['none','Nothing'],['size','Size punch'],['speed','Speed and band width'],['shake','Shake'],['spin','Rotation'],['hop','Jump']];
const TABS=[['art','Artwork','a'],['move','Movement','a'],['trail','Trail','a'],['col','Colours','b'],['tex','Patterns','b'],['line','Outline','b'],['kal','Mirror','c'],['bg','Background','c'],['song','Song and sync','d'],['out','Export','d'],['show','Show','d'],['shuf','Shuffle','e']];
const pc=v=>v+'%',WHEN=[['beat','On every beat'],['sec','Every second'],['echo','With every echo']];
const PATHS=[['zigzag','Zigzag'],['solitaire','Solitaire cascade'],['circle','Circle'],['ripple','Water, rings into space'],['heart','Heart'],['star','Star'],['triangle','Triangle'],['square','Square'],['eight','Figure eight'],['flower','Flower'],['bounce','Bounce off the edges'],['wave','Wave'],['orbit','Orbit'],['still','Stay in place']];
const WHO=[['always','Always'],['drums','While drums play'],['bass','While bass plays'],['voice','While someone sings or speaks'],['mel','While melody plays']],SRCB=['drums','bass','voice','mel'];
const SHAPES=[['heart','Heart'],['star','Star'],['circle','Circle'],['triangle','Triangle'],['square','Square'],['diamond','Diamond'],['flower','Flower'],['drop','Drop'],['bolt','Bolt'],['eight','Infinity']];
const POLY={triangle:[[0,-1],[.95,.75],[-.95,.75]],square:[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]],diamond:[[0,-1],[.72,0],[0,1],[-.72,0]],bolt:[[.2,-1],[-.6,.15],[-.05,.15],[-.25,1],[.62,-.25],[.08,-.25],[.45,-1]],star:Array.from({length:10},(_,i)=>{const a=Math.PI*i/5,q=i%2?.42:1;return[Math.sin(a)*q,-Math.cos(a)*q]})};
function shapeAt(k,t){t=((t%1)+1)%1;const a=TAU*t;if(POLY[k]){const p=POLY[k],n=p.length,i=Math.floor(t*n),f=t*n-i,q=p[(i+1)%n];return[p[i][0]+(q[0]-p[i][0])*f,p[i][1]+(q[1]-p[i][1])*f]}
 if(k==='heart'){const z=Math.sin(a);return[z*z*z,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16-.12]}if(k==='eight')return[Math.sin(a),Math.sin(2*a)*.48];if(k==='flower'){const q=.72+.28*Math.cos(6*a);return[q*Math.sin(a),-q*Math.cos(a)]}if(k==='drop'){const z=Math.sin(a/2);return[Math.sin(a)*z*.78,-Math.cos(a)]}return[Math.sin(a),-Math.cos(a)]}
function shapePath(g,k,w,h=w){g.beginPath();const n=POLY[k]?POLY[k].length:120;for(let i=0;i<n;i++){const[x,y]=shapeAt(k,i/n);g.lineTo(x*w,y*h)}g.closePath()}
function shapeAsset(k){const c=new OffscreenCanvas(1000,1000),g=c.getContext('2d');g.translate(500,500);shapePath(g,k,460);if(k==='eight'){g.lineWidth=110;g.scale(.88,.88);g.lineJoin='round';g.stroke()}else g.fill();return picAsset(c,1000,1000,SHAPES.find(q=>q[0]===k)?.[1]||'Shape')}
const FONTS=[['snow','Matyas Snow','400','DPSnow,DPMichroma,sans-serif',1,0],['helv','Helvetica','700','"Helvetica Neue",Helvetica,DPArimo,sans-serif',1,0],['futura','Futura Condensed','900','DPJost,sans-serif',.62,0],['micro','Microgramma','400','DPMichroma,sans-serif',1,.05],['coronet','Coronet, Velvet Underground cover','400','DPItalianno,cursive',1,.012],['hand','Handwriting, after Julia Warhola','700','DPCaveat,cursive',1,.02],['anton','Poster','400','DPAnton,sans-serif',1,0],['elite','Typewriter','400','DPElite,monospace',1,0],['doto','Dots','900','DPDoto,monospace',1,.02]];
const UI={
 'g-sm':[['sm','How it follows','s',[['beat','On the beat'],['hits','Every hit'],['flow','With the energy'],['free','Loose']]]],
 'g-feel':[['pw','How strong','r',0,100,5,pc],['snap','How hard it lands on the beat','r',0,100,5,v=>v<15?'Smooth':v+'%'],['eco','Echoes pulse too, as a wave through the trail','t'],['snr','Snares and claps tilt it','t'],['drp','Burst when the beat drops back in','t']],
 'g-snp':[['snp','Start and end on a beat, so the loop never trips','t']],
 'g-npts':[['npts','Starting points','r',1,5,1,v=>v]],
 'g-txt':[['font','Font','s',FONTS.map(f=>[f[0],f[1]])],['tsplit','Show','s',[['word','One word at a time'],['line','One line at a time'],['all','Everything at once']]],['tstep','Next one comes','s',[['beat','On the beat'],['voice','When the voice starts a word'],['sec','After seconds'],['time','At the times written in the text'],['live','From live speech']]],['tn','Every','r',1,16,1,v=>v],['tcase','Capital letters','t'],['tfit','Make every word the same width','t'],['tkeep','Earlier words stay in the echoes','t']],
 'g-beat':[['bsrc','It follows','s',[['kick','Kick and bass hits'],['grid','Steady tempo'],['voice','Voice'],['hat','Hi-hats and claps']]],['bpm','Tempo','r',0,200,1,v=>v?Math.round(v)+' BPM':'Automatic'+(song?.bpm?', '+Math.round(song.bpm)+' BPM':'')],['sync','Move the picture against the sound','r',-300,300,5,v=>v?(v>0?'+':'')+v+' ms':'Exact']],
 'g-when':[['wEcho','Echoes','s',WHO],['wTex','Patterns','s',WHO],['wLine','Outlines','s',WHO],['wKal','Mirror','s',WHO],['wBg','Background colour changes','s',WHO]],
 'g-auto':[['auto','Change my presets by themselves','s',[['off','Never'],['16','Every 16 beats'],['32','Every 32 beats'],['64','Every 64 beats'],['s30','Every 30 seconds'],['s60','Every minute']]]],
 'g-move':[['path','Path','s',[['zigzag','Zigzag'],['solitaire','Solitaire cascade'],['circle','Circle'],['ripple','Water, rings into space'],['heart','Heart'],['star','Star'],['triangle','Triangle'],['square','Square'],['eight','Figure eight'],['flower','Flower'],['bounce','Bounce off the edges'],['wave','Wave'],['orbit','Orbit'],['still','Stay in the centre']]],['turn','Turn with the circle','t'],['size','Artwork size','r',8,120,1,pc],['speed','Speed','r',0,100,1,v=>v],['travel','Travel','r',0,100,1,pc],['ring','Water rings are made from','s',[['logo','The artwork'],...SHAPES.filter(q=>q[0]!=='eight'&&q[0]!=='bolt')]]],
 'g-shuf':[['shMove','Movement','t'],['shTrail','Trail','t'],['shPts','Starting points','t'],['shCol','Colours','t'],['shTex','Patterns','t'],['shLine','Outline','t'],['shKal','Mirror','t'],['shBg','Background','t'],['shWild','How wild','r',0,100,5,pc]],
 'g-swap':[['swap','Next one comes','s',[['beat','After a number of beats'],['sec','After a number of seconds'],['echo','After a number of echoes']]],['swapN','How many','r',1,32,1,v=>v],['swapRand','Random order','t']],
 'g-vid':[['vs','Clip starts at','r',0,10,.1,v=>mmt(v)],['vl','Clip length','r',.5,30,.5,v=>v+' s']],
 'g-cut':[['cut','Cut out','s',[['none','Nothing, keep the whole picture'],['face','Just the face'],['subject','The person or object'],['plain','Remove a plain background']]]],
 'g-mask':[['thr','Threshold','r',1,254,1,v=>v],['detail','Detail in photos','r',0,100,1,pc],['blur','Smooth edges','r',0,20,1,v=>v],['invert','Swap black and white','t'],['solid','Fill holes inside','t'],['paper','Colour the light parts','t']],
 'g-icol':[['cm','Colours','s',[['shared','Same as the others'],['own','Its own colours'],['random','Random colours']]]],
 'g-col':[['between','Front colour between each colour','t'],['cpulse','Colours pulse on every beat','t']],
 'g-front':[['fmode','Change the front colour','s',[['still','Never'],['beat','Random on every beat'],['sec','Random every second'],['echo','Random with every echo']]]],
 'g-tex':[['texMode','Taking turns','s',[['random','Random for each echo'],['cycle','One after another'],['beat','All change on every beat']]],['texOn','Use them on','s',[['echoes','Echoes'],['front','Front shape'],['all','Everything']]],['texPart','How many echoes','r',0,100,1,pc],['texSize','Pattern size','r',8,150,1,pc]],
 'g-tex2':[['texPick','Pattern colour order','s',[['random','Random'],['cycle','One after another'],['beat','All change on every beat']]],['texTint','Mix my own pattern with the colours','t']],
 'g-ol1':[['omode','Which shapes','s',[['random','Random echoes'],['every','Every few echoes'],['all','All echoes'],['front','Only the front shape'],['none','None']]],['ochance','How many get one','r',0,100,1,pc],['every','Outline every','r',1,16,1,v=>v+(v>1?' echoes':' echo')],['lnum','Outlines around each shape','r',1,8,1,v=>v]],
 'g-ol2':[['lanim','Outline colours change','s',[['still','Never'],['beat','On every beat'],['run','All the time']]],['lpick','Colour order','s',[['random','Random'],['cycle','One after another']]],['lw','Thickness','r',0,40,1,v=>v],['lvar','Random thickness','t'],['seed','Random variation','r',1,99,1,v=>v]],
 'g-kal':[['kal','Mirror effect','s',[['none','None'],['kal','Kaleidoscope'],['h','Left and right'],['v','Top and bottom'],['quad','Four corners'],['ring','Flower, turned copies'],['tile','Mirrored tiles'],['drop','Endless centre']]],['kseg','How many parts','r',2,16,1,v=>v],['kzoom','Zoom','r',30,300,5,pc],['kang','Angle','r',0,360,1,v=>v+' deg'],['kspin','Spin','r',-100,100,5,v=>v]],
 'g-bg':[['bg','Background','s',[['white','White'],['black','Black'],['grey','Grey'],['color','My own colours'],['image','Image'],['clear','Transparent']]]],
 'g-bga':[['bgAnim','Change the colour','s',[['still','Never, use the first one'],...WHEN]]],
 'g-bg2':[['bgDim','Darken the image','r',0,90,1,pc]],
 'g-trail':[['trail','Number of echoes','r',2,INF,1,v=>v>=INF?'Never clears':v],['div','Echoes on every beat','s',[['1','1'],['2','2'],['3','3'],['4','4'],['6','6'],['8','8'],['16','16']]],['gap','Time between echoes','r',1,16,1,v=>v+(v>1?' frames':' frame')],['fade','Fade out','r',0,100,1,pc],['tail','Echo size at the end','r',-100,100,5,v=>v?(v>0?'+':'')+v+'%':'Same']],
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
const BANDS=[['bass','Bass, 30–150 Hz','--pink'],['mid','Mids, 150–2,500 Hz','--green'],['high','Highs, 2,500–12,000 Hz','--cy'],['voice','Voice, from the separate vocal track','--khaki']];
UI.snd=BANDS.flatMap(([b,l])=>[[b+'To',l,'s',TO],[b+'Amt','Amount','r',0,100,1,pc]]);
$('g-snd').innerHTML=BANDS.map(([b,l,c],i)=>`<div class="band" style="border-color:var(${c})">${UI.snd.slice(i*2,i*2+2).map(ctl).join('')}</div>`).join('');
UI.beat=[['beat','Outline and jump colour on every beat','t']];$('g-snd').insertAdjacentHTML('beforeend',ctl(UI.beat[0]));
const FIELDS=Object.values(UI).flat();
$('tabs').innerHTML=[...'abcde'].map(g=>`<div class="g-${g}" role="presentation">${TABS.filter(t=>t[2]===g).map(([k,l])=>`<button role="tab" id="tab-${k}" data-s="${k}" aria-controls="s-${k}">${l}</button>`).join('')}</div>`).join('');
let tab='art';function openTab(k){tab=k;$('panel').className='g-'+TABS.find(t=>t[0]===k)[2];for(const[q] of TABS){$('s-'+q).hidden=q!==k;$('tab-'+q).setAttribute('aria-selected',q===k);$('tab-'+q).tabIndex=q===k?0:-1}$('panel').scrollTop=0;pa=null;$('tab-'+k).scrollIntoView?.({block:'nearest',inline:'center'})}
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
 const opts=[['beat','Sample beat'],...(SRC.song?[['song',SRC.song.name]]:[]),...S.items.filter(t=>AS.get(t.id)?.vid).map(t=>[t.id,'Sound of '+AS.get(t.id).name])],key=JSON.stringify(opts);
 if($('sound').dataset.k!==key){$('sound').dataset.k=key;$('sound').replaceChildren(...opts.map(([v,l])=>new Option(l,v)))}
 for(const[id,,k,,,,f] of FIELDS){const e=$(id),v=val(id);if(v===undefined)continue;if(k==='t')e.checked=v;else e.value=v;if(k==='r')$(id+'-v').textContent=f(+v)}
 for(const k of['ink','paperC'])$(k).value=S[k];if(it)$('iink').value=it.iink;
 for(const h in LISTS)list(h);
 const show=(id,v)=>{const e=$(id);(e.closest('.f,.t')||e).hidden=!v};
 show('gap',S.sm!=='beat');show('div',S.sm==='beat');show('snap',S.sm==='beat');show('bsrc',S.sm!=='beat');$('g-feel').hidden=S.sm==='free';for(const b of $('sms').children)b.setAttribute('aria-pressed',b.dataset.m===S.sm);
 show('every',S.omode==='every');show('ochance',S.omode==='random');show('texPart',S.texOn!=='front');show('texTint',S.texs.includes('own'));show('turn',S.path==='circle'||S.path==='orbit');show('ring',S.path==='ripple'||S.npts>1&&S.pts.slice(0,S.npts).some(p=>p.path==='ripple'));

 const tx=it?.kind==='text';$('txtbox').hidden=!tx;$('shapebox').hidden=tx;if(tx&&document.activeElement!==$('txt'))$('txt').value=it.txt;show('tn',tx&&(it.tstep==='beat'||it.tstep==='voice'||it.tstep==='sec')&&it.tsplit!=='all');show('tstep',tx&&it.tsplit!=='all');$('tapbox').hidden=!(tx&&it.tstep==='time');$('sperow').hidden=!(tx&&it.tstep==='live');ptsUI();stemUI();$('bpmtap').textContent=S.bpm?'Tap the tempo ('+S.bpm+')':'Tap the tempo';
 for(const k of['kzoom','kang','kspin'])show(k,S.kal!=='none');show('kseg',['kal','ring','tile','drop'].includes(S.kal));
 $('bgcw').hidden=S.bg!=='color';show('bgDim',S.bg==='image');$('bgup').hidden=S.bg!=='image'&&!!IM.bg;if(S.bg!=='image')$('bgmsg').hidden=true;else if(!IM.bg){$('bgmsg').hidden=false;$('bgmsg').textContent='Upload a background image, or the background stays grey.'}
 $('swapbox').hidden=S.items.length<2;$('vidbox').hidden=!vid;show('cut',!vid||true);for(const o of $('cut').options)o.disabled=!!vid&&(o.value==='face'||o.value==='subject');
 $('icols').hidden=it?.cm!=='own';$('itall').hidden=S.items.length<2;
 const ix=S.items.indexOf(it);$('itl').disabled=ix<1;$('itr').disabled=ix<0||ix>=S.items.length-1;$('itembox').hidden=!it;$('itall0').hidden=!it;$('noart').hidden=!!it;
 $('itname').textContent=A?(S.items.length>1?ix+1+'. ':'')+A.name:'';$('hint').hidden=!(A?.photo&&it.cut==='none');$('hint').textContent='This looks like a photo. Cut out the face, or the person or object, for a clean shape.';
 for(const b of $('pres').children)b.setAttribute('aria-pressed',Object.entries(PRE[b.dataset.p]).every(([k,v])=>S[k]===v));
 for(const[h,k] of PATS)for(const b of $(h).children)b.setAttribute('aria-pressed',S[k].includes(b.dataset.t));
 $('fade').disabled=$('tail').disabled=S.trail>=INF;$('undo').disabled=!undo.length;strip();
 $('songpart').hidden=!!song?.live;$('livenow').hidden=!song?.live;if(song&&!song.live){const z=S.start+clipLen();if(document.activeElement!==$('from'))$('from').value=mmt(S.start,2);if(document.activeElement!==$('to'))$('to').value=mmt(z,2);$('t-a').textContent=mmt(S.start,2);$('t-b').textContent=mmt(z,2);$('t-l').textContent=mmt(clipLen())+' / '+mmss(song.dur);
  for(const b of $('lens').children)b.setAttribute('aria-pressed',b.dataset.s==='full'?clipLen()>song.dur-.05:Math.abs(clipLen()-b.dataset.s)<(S.snp?Math.min(2.4,b.dataset.s*.24):.01))}
}
const itOf=b=>S.items.find(q=>q.id===b.dataset.id);
function strip(){const e=$('strip'),key=S.items.map(t=>t.id+(AS.get(t.id)?.ok?1:0)+(t.kind==='text'?t.txt+t.font:'')).join();if(e.dataset.k!==key){e.dataset.k=key;e.innerHTML=S.items.map((t,i)=>`<button data-id="${t.id}" aria-label="Artwork ${i+1}"><canvas width="168" height="168"></canvas><span>${i+1}</span></button>`).join('');for(const b of e.children){const A=AS.get(b.dataset.id),c=A?.txt?maskOf(itOf(b),0)?.c:A?.thumb;if(c){const k=Math.min(150/c.width,150/c.height);const g=b.firstChild.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,168,168);g.drawImage(c,84-c.width*k/2,84-c.height*k/2,c.width*k,c.height*k)}}}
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
const MYK=Object.keys(DEF).filter(k=>!['items','sound','start','len','res','fps','bpm','hb','snp','sync','auto','shMove','shTrail','shPts','shCol','shTex','shLine','shKal','shBg','shWild'].includes(k));let MY=[],mine=null;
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
 if(S.shLine)Object.assign(o,{omode:any(w<.5?['random','random','every']:['random','every','all']),ochance:r(15,30+w*50),every:r(3,9),seed:r(1,99),lvar:on(w*.4),lnum:on(w*.6)?r(2,2+Math.round(w*3)):1,lw:r(7,12),lines:['#ffffff',...any(PALS).slice(0,r(0,1+Math.round(w*2)))],lanim:on(w)?any(['beat','run']):'still',ltexs:on(w*.2)?pats():[]});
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
function frameOf(A,f){if(!A.vid)return A.F;const c=A.frames[f%A.frames.length],k=Math.min(2,720/Math.max(c.width,c.height)),w=Math.round(c.width*k),h=Math.round(c.height*k);if(scr.width!==w||scr.height!==h){scr.width=w;scr.height=h}sx.imageSmoothingQuality='high';sx.globalCompositeOperation='copy';sx.drawImage(c,0,0,w,h);return gray(sx.getImageData(0,0,w,h))}
function alphaOf(A,F,s){if(s.cut==='none')return F.A;const c=s.cut==='plain'?(A.vid?plain(F):A.cuts.plain||=plain(F)):A.cuts[s.cut];if(!c)return F.A;const o=new Uint8ClampedArray(c.length);for(let i=0;i<o.length;i++)o[i]=F.A[i]*c[i]/255;return o}
/* ---------- text as artwork ---------- */
let MYF=[];const fontReady=new Map();
function useFont(k){if(!self.DPFONTS)return;const f=[...FONTS,...MYF].find(q=>q[0]===k)||FONTS[0];for(const[n,b,u] of DPFONTS)if(f[3].includes(n)){const id=n+u;if(fontReady.has(id))continue;fontReady.set(id,1);const F=new FontFace(n,Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,u?{unicodeRange:u}:{unicodeRange:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122'});document.fonts.add(F);F.load().then(()=>{for(const A of AS.values())if(A.txt)A.ver++;dirty=true;lastPrev='';$('strip').dataset.k='';sync();prev()},()=>{})}}
async function addFont(f){const n='My'+Math.random().toString(36).slice(2,8),F=new FontFace(n,await f.arrayBuffer());await F.load();document.fonts.add(F);const name=f.name.replace(/\.[^.]+$/,'').slice(0,40),id='my:'+name;MYF=[...MYF.filter(q=>q[0]!==id),[id,name+' (mine)','400',n+',sans-serif',1,0]];$('font').replaceChildren();return id}
const txtAsset=()=>({txt:true,ok:true,name:'Text',cuts:{},masks:new Map(),ver:0,said:[],auto:{}});
const TS=/\[(\d+):(\d+(?:[.:]\d+)?)\]/g,sec1=(m,x)=>+m*60+ +String(x).replace(':','.');
function words(t){const A=AS.get(t.id);if(t.tstep==='live')return{w:A?.said.length?A.said:[' '],t:null};const k=t.txt+t.tsplit+t.tcase;if(A?.wk===k)return A.wv;const up=q=>t.tcase?q.toUpperCase():q,W=[],T=[];let timed=false;
 const L=t.txt.split(/\r?\n/).map(l=>{const a=[...l.matchAll(TS)].map(m=>sec1(m[1],m[2]));if(a.length)timed=true;return{a,x:l.replace(TS,'').replace(/^\[[a-z]+:.*\]$/i,'').trim()}}).filter(l=>l.x||l.a.length);
 if(t.tsplit==='all'){W.push(up(L.map(l=>l.x).join('\n')))}
 else{const R=[];for(const l of L)for(const a of l.a.length?l.a:[null])R.push({a,x:l.x});if(timed)R.sort((p,q)=>(p.a??0)-(q.a??0));
  R.forEach((l,i)=>{if(t.tsplit==='line'){W.push(up(l.x));T.push(l.a??0)}else{const q=l.x.split(/\s+/).filter(Boolean),n=R[i+1]?.a??(l.a??0)+3,d=Math.min(.6,(n-(l.a??0))*.9/Math.max(1,q.length));if(!q.length){W.push('');T.push(l.a??0)}q.forEach((x,j)=>{W.push(up(x));T.push((l.a??0)+j*d)})}})}
 const v={w:W.length?W:[' '],t:timed&&t.tsplit!=='all'?T:null};if(A){A.wk=k;A.wv=v}return v}
const mcx=new OffscreenCanvas(4,4).getContext('2d');
function textMask(t,f){const{w}=words(t),F=[...FONTS,...MYF].find(q=>q[0]===t.font)||FONTS[0],P=260,X=F[4],css=`${F[2]} ${P}px ${F[3]}`;useFont(t.font);mcx.font=css;const str=w[f]??' ';if(!str.trim())return null;const wid=q=>Math.max(...q.split('\n').map(l=>mcx.measureText(l).width))*X;
 const L=str.split('\n'),W0=Math.max(8,wid(str)),k=Math.min(1,2000/W0),lh=P*1.04,w1=Math.ceil((W0+P*.5)*k),h1=Math.ceil((lh*(L.length-1)+P*1.5)*k),c=new OffscreenCanvas(w1,h1),g=c.getContext('2d',{willReadFrequently:true});
 g.scale(k,k);g.font=css;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.translate((W0+P*.5)/2,P*1.05);g.scale(X,1);L.forEach((l,i)=>{g.fillText(l,0,i*lh);if(F[5]){g.lineWidth=P*F[5];g.strokeText(l,0,i*lh)}});
 const d=g.getImageData(0,0,w1,h1).data;let x0=w1,y0=h1,x1=-1,y1=-1;for(let y=0,i=3;y<h1;y++)for(let x=0;x<w1;x++,i+=4)if(d[i]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null;
 const m={c,b:null,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};if(!t.tfit&&w.length>1){const big=Math.max(...w.slice(0,400).map(q=>q.trim()?wid(q):0));m.nm=Math.max(m.w,m.h,Math.min(big,P*7)*k)}return m}
const MK=['txt','font','tsplit','tcase','tfit','cut','thr','detail','blur','invert','solid','paper'];
function maskOf(s,f=0){const A=AS.get(s.id);if(!A?.ok)return null;if(f<0)return null;f=A.vid?f%A.frames.length:A.txt?(t=>t?f%t:0)(words(s).w.length):0;const key=MK.map(k=>s[k]).join()+(s.cut in A.cuts)+(A.ver||0);if(A.mkey!==key){A.mkey=key;A.masks.clear();A.mid=uid()}
 let m=A.masks.get(f);if(m!==undefined)return m;m=A.txt?textMask(s,f):mask(A,frameOf(A,f),s);if(m)m.id=A.mid+f;A.masks.set(f,m);if(A.masks.size>140)A.masks.delete(A.masks.keys().next().value);return m}
function mask(A,F,s){const{w,h}=F,n=w*h,al=alphaOf(A,F,s),L=tone(F,s.detail);let v=new Uint8ClampedArray(n);for(let i=0;i<n;i++){const l=s.invert?255-L[i]:L[i];v[i]=al[i]<8?255:255-(255-l)*al[i]/255}
 if(s.blur)v=box(box(v,w,h,s.blur),w,h,s.blur);const a=new Uint8ClampedArray(n);for(let i=0;i<n;i++)a[i]=Math.min(al[i]<250&&al[i]>7?al[i]:255,255*((s.thr-v[i])/24+.5));
 const fill=a=>{const o=new Uint8Array(n),q=new Int32Array(n);let t=0;const p=i=>{if(!o[i]&&a[i]<128){o[i]=1;q[t++]=i}};for(let x=0;x<w;x++){p(x);p(n-1-x)}for(let y=0;y<h;y++){p(y*w);p(y*w+w-1)}
  for(let k=0;k<t;k++){const i=q[k],x=i%w;if(x)p(i-1);if(x<w-1)p(i+1);if(i>=w)p(i-w);if(i<n-w)p(i+w)}const z=new Uint8ClampedArray(n);for(let i=0;i<n;i++)z[i]=o[i]?a[i]:255;return z};
 const body=s.paper?(A.alpha||s.cut!=='none'?al:fill(a)):null;if(s.solid)a.set(fill(a));
 let x0=w,y0=h,x1=-1,y1=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)if(a[i]>100||body&&body[i]>100){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const cvs=a=>{const c=new OffscreenCanvas(w,h),g=c.getContext('2d'),im=g.createImageData(w,h);for(let i=0;i<n;i++)im.data[i*4+3]=a[i];g.putImageData(im,0,0);return c};
 if(A.vid)return{c:cvs(a),b:body&&cvs(body),x:0,y:0,w,h};if(x1<0)return null;return{c:cvs(a),b:body&&cvs(body),x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}
let lastPrev='';function prev(){const t=cur();if(!t)return;const A=AS.get(t.id);if(!A?.ok)return;const m=maskOf(t,0),key=t.id+A.mkey;if(key===lastPrev)return;lastPrev=key;if(A.txt){say('');return}say(m?'':'Nothing is dark enough at this threshold. Raise it, or swap black and white.');
 const src=A.vid?A.frames[0]:A.raw;for(const[id,c] of[['pa',src],['pb',m?.c]]){const q=$(id).getContext('2d');q.fillStyle=id==='pa'&&A.alpha&&A.auto.invert?'#2d297b':'#fff';q.fillRect(0,0,320,240);if(c){const k=Math.min(300/c.width,220/c.height);q.imageSmoothingQuality='high';q.drawImage(c,160-c.width*k/2,120-c.height*k/2,c.width*k,c.height*k)}}}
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
async function cutRun(id){const t=S.items.find(q=>q.id===id),A=AS.get(id),m=t?.cut;if(!t||!A||A.vid||m==='none'||m==='plain'||A.cuts[m])return true;
 tell('');wait('Finding the '+(m==='face'?'face':'person or object'));$('cut').disabled=true;await new Promise(r=>setTimeout(r,60));let c=null,ok=true;
 try{await cutLib();c=m==='face'?await face(A):await subject(A)}catch(e){console.warn(e);ok=false}$('cut').disabled=false;wait('');
 if(c){A.cuts[m]=c;dirty=true;sync();prev();return true}tell(ok?'No face found in this picture. Try a larger, front-facing photo, or cut out the person or object.':'The cut-out tool could not run in this browser. Try removing a plain background instead.');if(S.items.find(q=>q.id===id)?.cut===m)quiet(id,{cut:'none'});return false}
async function pickCut(v){const t0=cur(),id=t0.id,A=AS.get(id);tell('');if(v==='none'){set({cut:v,...A.auto,paper:false,detail:0});return}
 set({cut:v});if(v!=='plain'&&!await cutNow(id))return;const t=S.items.find(q=>q.id===id);if(!t||t.cut!==v)return;const ph=A.photo&&v!=='plain',F=frameOf(A,0),o=otsu(tone(F,ph?35:0),alphaOf(A,F,t));quiet(id,{detail:ph?35:0,invert:false,paper:ph,thr:ph?o:Math.max(o,v==='plain'&&!A.photo&&!A.vid?200:o)})}

/* ---------- short clips from a video ---------- */
const seekTo=(v,t)=>new Promise((ok,no)=>{const k=setTimeout(()=>no(new Error('seek')),8000);v.onseeked=()=>{clearTimeout(k);ok()};v.currentTime=t});
async function vidAsset(f,name){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(f);await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=no;setTimeout(no,20000)});
 if(!isFinite(v.duration)){await seekTo(v,1e7);if(!isFinite(v.duration))v.dur=v.currentTime}if(!v.videoWidth)throw 0;return{vid:v,file:f,name,dur:v.dur||v.duration,cuts:{},masks:new Map(),ok:false,ver:0,frames:[]}}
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
pick('filebg','bgmsg',(c,f)=>{IM.bg=c;set({bg:'image'});db(s=>s.put(f,'bg')).catch(()=>{})});$('bgup').onclick=()=>$('filebg').click();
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
function tempo(F,N){ // steady tempo from the hits, then follow it from beat to beat
 const n=Math.min(N,FPS*90);let best=0,bl=30;let mu=0;for(let i=0;i<n;i++)mu+=F[i]/n;const ac=l=>{let a=0;for(let i=l;i<n;i++)a+=F[i]*F[i-l];return a/(n-l)-mu*mu};for(let l=19;l<=56;l++){const f=m=>{let b=0;for(let d=-(m>>1);d<=m>>1;d++)b=Math.max(b,ac(l*m+d));return b},a=(ac(l)*.8+.6*f(2)+1.5*f(4))*Math.exp(-.5*(Math.log2(l/29)/.75)**2);if(a>best){best=a;bl=l}}
 const top=l=>{const a=ac(l-1),b=ac(l),c=ac(l+1),q=a+c-2*b;return l+(q<0?clamp(.5*(a-c)/q,-.5,.5):0)};if(!(best>0))return 30;const bar=q=>{let b=0;const c=Math.round(q*4);for(let d=-2;d<=2;d++)b=Math.max(b,ac(c+d));return b};let p=top(bl);{let g=bar(p)*1.1,z=p;for(const m of[2/3,3/4]){const q=p*m;if(q>=19&&q<=56&&bar(q)>g){g=bar(q);z=q}}p=z} // a repeating bar tells 174 BPM from 116
 for(const m of[2,4,8,16]){if(p*m+4>n*.6)break;let b=-1,at=0;const w=Math.max(1,Math.round(m*.3));for(let d=-w;d<=w;d++){const l=Math.round(p*m)+d,a=ac(l);if(a>b){b=a;at=l}}if(Math.abs(at-p*m)<w+.5)p=top(at)/m}return p}
function gridOf(F,N,per,half){const g=new Uint8Array(N);if(!N)return g;let bp=0,bs=-1;for(let o=0;o<per;o++){let s=0;for(let x=o;x<Math.min(N,FPS*60);x+=per)s+=F[Math.round(x)]||0;if(s>bs){bs=s;bp=o}}if(half)bp=(bp+per/2)%per;
 const w=Math.max(1,Math.round(per*.07));let x=bp;while(x<N){const r=Math.round(x);let m=0,at=r;for(let d=-w;d<=w;d++){const v=(F[r+d]||0)*(1-Math.abs(d)/(w*2));if(v>m+.02){m=v;at=r+d}}if(m<.15)at=r;if(at<N)g[at]=1;x=x+per+(at-r)*.35}return g}
function hits(F,N,thr,gap){const o=new Uint8Array(N);let avg=0,last=-99;for(let n=1;n<N-1;n++){avg=avg*.97+F[n]*.03;if(F[n]>thr&&F[n]>avg*2.2&&F[n]>=F[n-1]&&F[n]>=F[n+1]&&n-last>gap){o[n]=1;last=n}}return o}
function busyOf(e,N,thr=.1){const o=new Uint8Array(N);let s=0,h=0;for(let n=0;n<N;n++){s+=((e[n]||0)-s)*.08;if(s>thr)h=36;else if(h)h--;o[n]=h?1:0}for(let n=N-1,k=0;n>=0;n--){if(o[n])k=8;else if(k){k--;o[n]=1}}return o}
async function analyse(buf,name,prog){
 const sr=buf.sampleRate,M=2048,N=Math.max(1,Math.floor(buf.duration*FPS)),a=buf.getChannelData(0),b2=buf.numberOfChannels>1?buf.getChannelData(1):null;
 const win=Float32Array.from({length:M},(_,i)=>.5-.5*Math.cos(TAU*i/M)),re=new Float32Array(M),im=new Float32Array(M),E=[0,1,2,3].map(()=>new Float32Array(N)),FL=[0,1,2].map(()=>new Float32Array(N)),bin=f=>clamp(Math.round(f*M/sr),1,M/2-1),ed=[30,150,2500,12000].map(bin),vo=[bin(250),bin(3400)],old=new Float32Array(M/2);ed[1]=Math.max(ed[1],ed[0]+2);
 let t0=performance.now();
 for(let n=0;n<N;n++){const o=Math.round(n*sr/FPS)-M/2;for(let i=0;i<M;i++){const x=a[o+i]||0,y=b2?b2[o+i]||0:x;re[i]=(x+y)*.5*win[i];im[i]=(x-y)*.5*win[i]}fft(re,im); // middle and sides in one go
  const S3=[0,0,0],fl=[0,0,0];let v=0;for(let k=ed[0];k<ed[3];k++){const j=M-k,mr=(re[k]+re[j])/2,mi=(im[k]-im[j])/2,sr2=(im[k]+im[j])/2,si=(re[j]-re[k])/2,m=Math.hypot(mr,mi),d=Math.hypot(sr2,si),q=k<ed[1]?0:k<ed[2]?1:2,t=Math.hypot(m,d);S3[q]+=t*(q===2?2:1);const l=Math.log1p(t*8),z=l-old[k];if(z>0)fl[q]+=z;old[k]=l;if(k>=vo[0]&&k<vo[1])v+=Math.max(0,m-d*1.2)}
  for(let q=0;q<3;q++){E[q][n]=Math.sqrt(S3[q]/(ed[q+1]-ed[q]));FL[q][n]=fl[q]/(ed[q+1]-ed[q])}E[3][n]=Math.sqrt(v/(vo[1]-vo[0]));
  if(n%64===0&&performance.now()-t0>40){prog?.(n/N);await new Promise(r=>setTimeout(r));t0=performance.now()}}
 const raw3=E[3].slice();for(const e of E){const q=Float32Array.from(e).sort(),lo=q[Math.floor(N*.15)],hi=q[Math.floor(N*.97)],d=hi-lo;let p=0;for(let n=0;n<N;n++){const v=d>1e-5?clamp((e[n]-lo)/d,0,1.1):0;e[n]=p=Math.max(v*v,p*.88)}}
 for(const f of FL){const q=Float32Array.from(f).sort(),hi=q[Math.floor(N*.985)]||1;for(let n=0;n<N;n++)f[n]=Math.min(1.2,f[n]/(hi||1))}
 const vf=new Float32Array(N);{const q=raw3.slice().sort(),hi=q[Math.floor(N*.97)]||1;for(let n=4;n<N;n++)vf[n]=Math.max(0,(raw3[n]-raw3[n-4])/hi)}
 const s={buf,name,N,E,FL,dur:buf.duration,B:{kick:hits(FL[0],N,.4,13),hat:hits(FL[2],N,.35,7),voice:hits(vf,N,.13,9)},stems:{}};const mix=new Float32Array(N);for(let n=0;n<N;n++)mix[n]=FL[0][n]+FL[1][n]*.5+FL[2][n]*.25;s.mix=mix;s.B.snare=hits(FL[1],N,.42,11);{const k=s.B.kick,e=E[0];let last=-99;const rise=n=>{let a=0,b=9;for(let d=0;d<6;d++){a=Math.max(a,e[n+d]||0);b=Math.min(b,e[Math.max(0,n-d-1)])}return a-b};for(let n=0;n<N;n++)if(k[n]&&rise(n)<.16)k[n]=0;for(let n=4;n<N;n++){if(k[n]){last=n;continue}if(e[n]-e[n-4]>.28&&e[n]>.35&&n-last>13){let near=false;for(let d=1;d<9;d++)if(k[n+d])near=true;if(!near){k[n]=1;last=n}}}}s.per=tempo(mix,N);s.bpm=3600/s.per;s.B.grid=gridOf(mix,N,s.per);marks(s);return s}
const hasVoice=s=>!!s?.stems?.voice,noVoice=s=>{let c=0;for(const v of s.stems.voice||[])c+=v>.15;return c<FPS*.5};
function marks(s){const N=s.N,dl=s.sx?.drums?.low;if(s.stems.bass)for(let n=0;n<N;n++)s.E[0][n]=Math.max(s.stems.bass[n],dl?dl[n]:0);const kb=new Float32Array(N);let h=0;for(let n=0;n<N;n++){if((s.B.kick[n]||s.B.hat[n]))h=1;kb[n]=h;h*=.985}if(!hasVoice(s)){s.E[3].fill(0);s.B.voice.fill(0)}s.on={drums:s.stems.drums?busyOf(s.stems.drums,N,.06):busyOf(kb,N,.45),bass:busyOf(s.stems.bass||s.E[0],N,.07),voice:hasVoice(s)?busyOf(s.E[3],N,.07):new Uint8Array(N),mel:busyOf(s.E[1],N,.1)}}
/* one separate track: loudness is measured against the whole song, so leftovers of other instruments stay silent */
function rmsOf(ch,sr,N,lo,hi){const o=new Float32Array(N),w=Math.round(sr/FPS);let hp=0,px=0,l1=0,l2=0;const k=lo?Math.exp(-TAU*lo/sr):0,m=hi?1-Math.exp(-TAU*hi/sr):0;for(let n=0;n<N;n++){let e=0;const a=Math.round(n*sr/FPS);for(let i=a;i<a+w;i++){let x=0;for(const c of ch)x+=c[i]||0;x/=ch.length;if(lo){hp=k*(hp+x-px);px=x;x=hp}if(hi){l1+=m*(x-l1);l2+=m*(l1-l2);x=l2}e+=x*x}o[n]=Math.sqrt(e/w)}return o}
function useStem(s,k,ch,sr,name){const N=s.N;if(!s.ref){const b=s.buf,c=[];for(let i=0;i<Math.min(2,b.numberOfChannels);i++)c.push(b.getChannelData(i));const q=rmsOf(c,b.sampleRate,N,0).sort();s.ref=q[Math.floor(N*.95)]||.1}
 const shape=(lo,hi)=>{const e=rmsOf(ch,sr,N,lo,hi),q=e.slice().sort(),top=q[Math.floor(N*.97)]||0,full=Math.max(top,s.ref*.12),gate=s.ref*.035,env=new Float32Array(N),on=new Float32Array(N),v=n=>clamp((e[n]-gate)/(full-gate),0,1.1);let p=0;for(let n=0;n<N;n++){env[n]=p=Math.max(v(n),p*.86);on[n]=n>3?Math.max(0,v(n)-v(n-4)):0}return{env,on}};
 const d={...shape(k==='voice'?120:0,0),name};if(k==='drums'){const l=shape(0,130);d.low=l.env;d.lowOn=l.on}applyStem(s,k,d)}
function applyStem(s,k,d){s.sx={...s.sx,[k]:d};s.stems[k]=d.env;s.stemName={...s.stemName,[k]:d.name};const N=s.N;if(k==='voice'){s.E[3]=d.env.slice();s.B.voice=hits(d.on,N,.12,9)}if(k==='mel')s.E[1]=d.env.slice();if(k==='drums'){s.B.kick=hits(d.lowOn||d.on,N,.28,11);s.mix=d.on.slice();s.per=tempo(s.mix,N);s.bpm=3600/s.per;s.gk=-1}}
function stemsDone(s){marks(s);s.gk=null;setBpm(s);if(song===s){dirty=true;tl0k='';sync();shown=-1}if(s.hid)db(q=>q.put(s.sx,'sx:'+s.hid)).catch(()=>{})}
/* ---------- split a song into four tracks in this browser (Demucs) ---------- */
let SW=null;function splitSong(){const s=song,m=$('stmsg'),say=t=>{m.hidden=!t;m.textContent=t};if(!s||s.live||SW)return;if(s.dur>900){say('Songs up to 15 minutes can be split here.');return}
 const stop=t=>{SW?.terminate();SW=null;$('split').textContent='Split the song into tracks';say(t)};let w;try{w=SW=new Worker('stems-worker.js?v=4')}catch{stop('This browser cannot split songs.');return}$('split').textContent='Stop splitting';say('Getting ready.');
 w.onerror=e=>{e.preventDefault?.();stop(self!==top?'Splitting does not work inside Claude. Open DIGI POP on its own public page.':'Splitting could not start. Check the connection and try again.')};
 w.onmessage=({data:d})=>{if(d.t==='get')say('Downloading the splitter, '+d.mb+' MB'+(d.all?' of '+d.all+' MB':'')+'. It stays in this browser for next time.');else if(d.t==='load')say('Starting the splitter.');else if(d.t==='run')say('Splitting, '+Math.round(d.p*100)+'%'+(d.left?', about '+(d.left>90?Math.round(d.left/60)+' min':Math.max(5,Math.round(d.left/5)*5)+' s')+' left':'')+(d.slow?'. This browser works without the graphics card, so it is slow.':'.'));
  else if(d.t==='err')stop(self!==top||d.m==='net'?(self!==top?'Splitting does not work inside Claude. Open DIGI POP on its own public page.':'The splitter could not be downloaded. Check the connection and try again.'):'Splitting stopped: '+d.m);
  else if(d.t==='done'){for(const[k,n] of[['drums','Drums'],['bass','Bass'],['mel','Melody and the rest'],['voice','Vocals']])useStem(s,k,d.tracks[k],44100,'split from the song');stemsDone(s);stop(noVoice(s)?'Done. Nobody sings in this song, so the voice stays still.':'Done. The voice, drums and bass are now exact.')}};
 (async()=>{let b=s.buf;if(b.sampleRate!==44100){const o=new OfflineAudioContext(2,Math.ceil(b.duration*44100),44100),q=o.createBufferSource();q.buffer=b;q.connect(o.destination);q.start();b=await o.startRendering()}const L=b.getChannelData(0).slice(),R=(b.numberOfChannels>1?b.getChannelData(1):b.getChannelData(0)).slice();w.postMessage({L,R},[L.buffer,R.buffer])})().catch(()=>stop('This song could not be prepared.'))}
function setBpm(s){if(!s||s.live)return;const key=S.bpm+'|'+S.hb;if(s.gk===key)return;s.gk=key;s.B.grid=gridOf(s.mix,s.N,S.bpm?3600/S.bpm:s.per,S.hb);feel(s)}
/* what the picture feels at every frame: where in the beat we are, the hits with their force, the energy, and the drops */
const feelOf=N=>({ph:new Float32Array(N),ke:new Float32Array(N),se:new Float32Array(N),kp:new Float32Array(N),lev:new Float32Array(N),dr:new Uint8Array(N),sh:[0,1,2,3].map(()=>new Float32Array(N))});
function feel(s){const N=s.N,M=s.M=feelOf(N),per=S.bpm?3600/S.bpm:s.per,at=[];for(let n=0;n<N;n++)if(s.B.grid[n])at.push(n);if(!at.length)at.push(0);
 for(let n=0,j=0;n<N;n++){while(j<at.length-1&&at[j+1]<=n)j++;const a=at[j];M.ph[n]=n<a?64-(a-n)/per:64+j+(j<at.length-1?(n-a)/(at[j+1]-a):(n-a)/per)}
 let k=0,v=0,p=0;for(let n=0;n<N;n++){const f=clamp(.45+.6*(s.FL[0][n]||0),.5,1.1);k=s.B.kick[n]?f:k*.885;v=s.B.snare[n]?clamp(.4+.6*s.FL[1][n],.5,1):v*.87;p=Math.max(p*.986,s.B.kick[n]?1:0,s.B.snare[n]?.7:0);M.ke[n]=k;M.se[n]=v;M.kp[n]=p}
 for(let b=0;b<4;b++){let a=s.E[b][0]||0;for(let n=0;n<N;n++){const e=s.E[b][n];a+=(e-a)*.035;M.sh[b][n]=clamp((e-a*.85)*1.7,0,1.1)}}
 let l=0;for(let n=0;n<N;n++){l+=(s.E[0][n]*.5+s.E[1][n]*.3+s.E[2][n]*.2-l)*.05;M.lev[n]=l}const q=M.lev.slice().sort(),lo=q[Math.floor(N*.03)]||0,hi=q[Math.floor(N*.95)]||1;for(let n=0;n<N;n++)M.lev[n]=clamp((M.lev[n]-lo*.8)/(hi-lo*.8+.02),0,1.1);
 const C=new Float64Array(N+1);for(let n=0;n<N;n++)C[n+1]=C[n]+s.E[0][n];const av=(a,b)=>{a=clamp(a,0,N);b=clamp(b,0,N);return b>a?(C[b]-C[a])/(b-a):0};let last=-999;for(let n=FPS*2;n<N-FPS;n++)if(s.B.kick[n]&&n-last>FPS*7){const b=av(n-FPS*2,n-6),a=av(n,n+FPS*2);if(a>.14&&b<a*.35&&av(n,n+30)>a*.6){M.dr[n]=1;last=n}}}
const beatSrc=()=>S.sm==='beat'?'grid':S.sm==='hits'&&S.bsrc==='grid'?'kick':S.bsrc;
/* ---------- separate tracks of one song (stems) ---------- */
const STEM=[['voice','Vocals',/vo[cx]|vocal|acap|sing|zpev|hlas|rap/i],['drums','Drums',/drum|beat|perc|bici|kick/i],['bass','Bass',/bass|basa/i],['mel','Melody and the rest',/other|mel|inst|synth|guitar|piano|keys|rest/i]];
async function addStems(files){const s=song;if(!s||s.live){$('stmsg').hidden=false;$('stmsg').textContent='Add the whole song first, then its separate tracks.';return}
 const ask=[];for(const f of files){let k=STEM.find(q=>q[2].test(f.name))?.[0];if(!k)k=STEM.find(q=>!s.stems[q[0]])?.[0];if(!k)continue;wait('Reading '+f.name);try{const b=await ac().decodeAudioData(await f.arrayBuffer()),c=[];for(let i=0;i<Math.min(2,b.numberOfChannels);i++)c.push(b.getChannelData(i));useStem(s,k,c,b.sampleRate,f.name);if(Math.abs(b.duration-s.dur)>2)ask.push(f.name)}catch{ask.push(f.name+' (could not be read)')}}
 wait('');stemsDone(s);$('stmsg').hidden=!ask.length;$('stmsg').textContent=ask.length?'Check these, they do not match the song: '+ask.join(', '):''}
function stemUI(){const s=song?.stems||{};$('stl').replaceChildren(...STEM.map(([k,l])=>{const li=document.createElement('li');li.className=s[k]?'has':'';li.textContent=l+': '+(s[k]?(k==='voice'&&noVoice(song)?'nobody sings in this song':song.stemName[k]):k==='voice'?'not known yet':'estimated from the song');return li}));$('novoice').hidden=hasVoice(song)||!([S.wKal,S.wTex,S.wLine,S.wBg,S.wEcho,S.bsrc].includes('voice')||S.voiceTo!=='none'||S.items.some(t=>t.kind==='text'&&t.tstep==='voice'))}

function sampleBeat(){const sr=44100,T=16,b=new AudioBuffer({length:sr*T,sampleRate:sr,numberOfChannels:1}),d=b.getChannelData(0),bt=.5;let seed=7;const rn=()=>((seed=seed*16807%2147483647)/1073741823-1);
 const add=(t,len,f)=>{const o=Math.round(t*sr);for(let i=0;i<len*sr&&o+i<d.length;i++)d[o+i]+=f(i/sr)};
 for(let k=0;k<T/bt;k++){const t=k*bt,bar=k>>2;add(t,.35,x=>Math.sin(TAU*(48*x+9*(1-Math.exp(-x*28))))*Math.exp(-x*9)*.75);
  if(k%2)add(t,.2,x=>rn()*Math.exp(-x*22)*.3);add(t+bt/2,.08,x=>rn()*Math.exp(-x*60)*.22);if(k%4===3)add(t+bt*.75,.05,x=>rn()*Math.exp(-x*70)*.2);
  const r=[55,55,65.4,49][bar%4];add(t+bt/2,.22,x=>Math.sin(TAU*r*x)*Math.exp(-x*7)*.35);
  if(bar%4>0||k%3===0)for(const[q,m] of[[0,4],[.5,[6,4.8,8,6][k%4]]])add(t+q*bt,.24,x=>(Math.sin(TAU*r*m*x)+.4*Math.sin(TAU*r*m*2*x))*Math.exp(-x*11)*.17)}
 for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*1.1)*.85;return b}
/* ---------- live sound ---------- */
const LN=FPS*60*30;let LV=null;
function liveSong(){return{live:true,name:'Live sound',N:0,dur:1800,E:[0,1,2,3].map(()=>new Float32Array(LN)),B:{kick:new Uint8Array(LN),hat:new Uint8Array(LN),voice:new Uint8Array(LN),grid:new Uint8Array(LN),snare:new Uint8Array(LN)},M:feelOf(LN),ph:64,fix:0,kv:0,sv:0,pv:0,lv:0,sa:[0,0,0,0],on:Object.fromEntries(SRCB.map(k=>[k,new Uint8Array(LN)])),stems:{},mix:new Float32Array(LN),bpm:0,per:30,t0:0,next:0,last:{kick:-99,hat:-99,voice:-99,snare:-99},hold:{},sm:{},env:[0,0,0,0],lo:[.02,.02,.02,.02],hi:[.12,.12,.12,.12],miss:0,fa:[.1,.1,.1],fh:[.3,.3,.3]}}
async function goLive(kind){const m=$('livemsg');m.hidden=true;try{let st;if(kind==='tab'){if(!navigator.mediaDevices?.getDisplayMedia)throw{name:'NoTab'};st=await navigator.mediaDevices.getDisplayMedia({video:true,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(!st.getAudioTracks().length){st.getTracks().forEach(t=>t.stop());throw{name:'NoSound'}}}
  else{if(!navigator.mediaDevices?.getUserMedia)throw{name:'NoMic'};const d=$('livein').value;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,...(d?{deviceId:{exact:d}}:{})}})}
  stopLive(true);const a=ac();await a.resume();const src=a.createMediaStreamSource(new MediaStream(st.getAudioTracks())),an=a.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=0;src.connect(an);LV={st,src,an,buf:new Float32Array(an.frequencyBinCount),old:new Float32Array(an.frequencyBinCount),back:song,snd:S.sound};stopSound();song=liveSong();song.t0=performance.now();st.getAudioTracks()[0].onended=()=>stopLive();
  dirty=true;pos=0;if(!playing)setPlay(true);sync();try{const L=(await navigator.mediaDevices.enumerateDevices()).filter(q=>q.kind==='audioinput'),v=$('livein').value;$('livein').replaceChildren(new Option('Default input',''),...L.filter(q=>q.deviceId&&q.deviceId!=='default').map(q=>new Option(q.label||'Input',q.deviceId)));$('livein').value=v}catch{}}
 catch(e){m.hidden=false;m.textContent=e?.name==='NoSound'?'No sound came with that tab. Choose a browser tab, and tick the box that shares its sound.':e?.name==='NoTab'?'This browser cannot listen to another tab. Use Chrome or Edge on a computer, or the microphone.':self!==top?'Live sound is not allowed inside Claude. Open DIGI POP on its own public page to use it.':'The sound input was not allowed. Allow the microphone for this page in the browser settings and try again.'}}
function stopLive(keep){if(!LV)return;LV.st.getTracks().forEach(t=>t.stop());LV.src.disconnect();song=LV.back;LV=null;speech(false);if(!keep){dirty=true;pos=0;sync();if(playing)startSound()}}
function feed(){const s=song,L=LV,to=Math.min(LN,Math.floor((performance.now()-s.t0)/1000*FPS));if(to<=s.N)return;L.an.getFloatFrequencyData(L.buf);const hz=AC.sampleRate/2048,E=[0,0,0,0],fl=[0,0,0],ed=[30,150,2500,12000].map(f=>Math.max(1,Math.round(f/hz)));ed[1]=Math.max(ed[1],ed[0]+2);
 for(let k=ed[0];k<ed[3];k++){const v=L.buf[k]<-110?0:10**(L.buf[k]/20),q=k<ed[1]?0:k<ed[2]?1:2,l=Math.log1p(v*400),z=l-L.old[k];L.old[k]=l;E[q]+=v;if(z>0)fl[q]+=z;const h=k*hz;}
 const w=[ed[1]-ed[0],ed[2]-ed[1],ed[3]-ed[2],3150/hz],n0=s.N,dn=to-n0;for(let q=0;q<4;q++){const v=Math.sqrt(E[q]/w[q]);s.hi[q]=Math.max(v,s.hi[q]*.9995**dn,.004);s.lo[q]=Math.min(v,s.lo[q]+(s.hi[q]-s.lo[q])*.0006*dn);const x=clamp((v-s.lo[q])/(s.hi[q]*.92-s.lo[q]+1e-6),0,1.1);s.env[q]=Math.max(x*x,s.env[q]*.88**dn)}
 const F=fl.map((v,q)=>{v/=w[q];s.fh[q]=Math.max(v,s.fh[q]*.9993**dn,.02);const o=Math.min(1.2,v/s.fh[q]),a=s.fa[q];s.fa[q]=a*.97+o*.03;return[o,a]});const i=to-1;
 for(let f=n0;f<to;f++){for(let q=0;q<4;q++)s.E[q][f]=s.env[q];s.mix[f]=0}s.mix[i]=F[0][0]+F[1][0]*.5+F[2][0]*.4;const loud=s.hi[0]>.006||s.hi[1]>.006;
 const hit=(k,v,a,th,g)=>{if(loud&&v>th&&v>a*2.2&&i-s.last[k]>g){s.last[k]=i;s.B[k][i]=1;return true}};const K=hit('kick',F[0][0],F[0][1],.45,13);hit('hat',F[2][0],F[2][1],.4,7);const quietFor=i-(s.pk??i),SN=hit('snare',F[1][0],F[1][1],.45,11);if(K)s.pk=i;
 if(Math.floor(to/120)!==Math.floor(n0/120)&&to>FPS*5){const a=Math.max(0,to-FPS*12);s.per=tempo(s.mix.subarray(a,to),to-a);s.bpm=3600/s.per}const P=S.bpm?3600/S.bpm:s.per;if(K){const z=s.ph-Math.round(s.ph);if(Math.abs(z)<.25){s.fix=-z*.5;s.miss=0}else if(++s.miss>6){s.fix=-z;s.miss=0}} // each kick pulls the beat into place
 const M=s.M;for(let f=n0;f<to;f++){const a=Math.floor(s.ph),c=clamp(s.fix,-.5/P,.5/P);s.fix-=c;s.ph+=1/P+c;if(Math.floor(s.ph)!==a&&loud)s.B.grid[f]=1;const z=f===i;s.kv=K&&z?clamp(.45+.6*F[0][0],.5,1.1):s.kv*.885;s.sv=SN&&z?clamp(.4+.6*F[1][0],.5,1):s.sv*.87;s.pv=Math.max(s.pv*.986,K&&z?1:0,SN&&z?.7:0);s.lv+=((loud?s.env[0]*.5+s.env[1]*.3+s.env[2]*.2:0)*1.5-s.lv)*.05;M.ph[f]=s.ph;M.ke[f]=s.kv;M.se[f]=s.sv;M.kp[f]=s.pv;M.lev[f]=clamp(s.lv,0,1.1);for(let b=0;b<3;b++){const e=s.env[b];s.sa[b]+=(e-s.sa[b])*.035;M.sh[b][f]=clamp((e-s.sa[b]*.85)*1.7,0,1.1)}}if(K&&quietFor>FPS*3)M.dr[i]=1
 s.env[3]=0;for(let f=n0;f<to;f++)s.E[3][f]=0;const act={drums:i-Math.max(s.last.kick,s.last.hat)<45?1:0,bass:s.env[0],voice:s.env[3],mel:s.env[1]};act.voice=0;for(const k of SRCB){s.sm[k]=(s.sm[k]||0)+(act[k]-(s.sm[k]||0))*Math.min(1,.08*dn);if(loud&&s.sm[k]>.14)s.hold[k]=i+36;s.on[k].fill((s.hold[k]||0)>=i?1:0,n0,to)}
 s.N=to;if(to>=LN){song=liveSong();song.t0=performance.now();dirty=true}}
/* ---------- words from live speech ---------- */
let SR=null;function speech(on){const m=$('spmsg');if(!on){const r=SR;SR=null;try{r?.stop()}catch{}m.textContent='Not listening.';$('spgo').setAttribute('aria-pressed',false);return}
 const C=window.SpeechRecognition||window.webkitSpeechRecognition;if(!C){m.textContent='This browser cannot turn speech into text. Use Chrome, Edge or Safari.';return}if(SR)return;const R=SR=new C();R.lang=$('splang').value;R.continuous=true;R.interimResults=true;$('spgo').setAttribute('aria-pressed',true);m.textContent='Listening.';
 R.onresult=e=>{let x='';for(let i=e.resultIndex;i<e.results.length;i++)x+=e.results[i][0].transcript+' ';x=x.trim();if(!x)return;m.textContent=x.slice(-120);for(const t of S.items)if(t.kind==='text'&&t.tstep==='live'){const A=AS.get(t.id),q=x.split(/\s+/),n=t.tsplit==='word'?1:t.tsplit==='line'?4:8,w=(t.tcase?x=>x.toUpperCase():x=>x)(q.slice(-n).join(' '));if(A.said[A.said.length-1]!==w){if(A.said.length>=20000)A.said.length=0;A.said.push(w);if(!song?.live)dirty=true}}};
 R.onerror=e=>{if(e.error==='no-speech'||e.error==='aborted')return;SR=null;$('spgo').setAttribute('aria-pressed',false);m.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?(self!==top?'Live speech is not allowed inside Claude. Open DIGI POP on its own public page.':'The microphone was not allowed for this page.'):'Speech to text stopped: '+e.error+'.'};R.onend=()=>{if(SR===R)try{R.start()}catch{}};try{R.start()}catch{}}
/* ---------- last songs ---------- */
let HI=[];try{HI=JSON.parse(localStorage.getItem('dp-history'))||[]}catch{}if(!Array.isArray(HI))HI=[];
function remember(f,s){const id=f.name+'|'+f.size;s.hid=id;db(q=>q.get('sx:'+id)).then(x=>{if(x&&!s.sx){for(const k of['drums','bass','mel','voice'])if(x[k]?.env?.length===s.N)applyStem(s,k,x[k]);if(s.sx)stemsDone(s)}}).catch(()=>{});HI=[{id,name:f.name,dur:s.dur,bpm:Math.round(s.bpm),at:Date.now()},...HI.filter(h=>h.id!==id)];const old=HI.splice(12);try{localStorage.setItem('dp-history',JSON.stringify(HI))}catch{}db(q=>{for(const h of old){q.delete('sg:'+h.id);q.delete('sx:'+h.id)}return q.put(f,'sg:'+id)}).catch(()=>{});histUI()}
function histUI(){$('histbox').hidden=!HI.length;$('hist').replaceChildren(...HI.map(h=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=String(h.name)+', '+mmss(+h.dur||0)+', '+(+h.bpm||0)+' BPM';b.onclick=async()=>{let f;try{f=await db(q=>q.get('sg:'+h.id))}catch{}if(f)take([f]);else{$('sn').textContent=h.name+' is no longer stored here. Upload it again.'}};li.append(b);return li}))}
let sndJob=0;
async function pickSound(id,keepPart){stopLive(true);const job=++sndJob;let s=SRC[id];const A=AS.get(id);
 if(!s&&id==='beat')s=SRC.beat=await analyse(sampleBeat(),'Sample beat');
 if(!s&&A?.vid){try{if(A.dur>900)throw new Error('long');wait('Reading the sound');s=await analyse(await ac().decodeAudioData(await A.file.arrayBuffer()),A.name,p=>wait('Finding frequencies '+Math.round(p*100)+'%'));SRC[id]=s;wait('')}catch(e){wait('');$('sn').textContent=e?.message==='long'?'The sound of videos over 15 minutes cannot be read here. Upload the song as an MP3.':'This video has no sound that can be read. Upload a song instead.';if(S.sound===id){S={...S,sound:song?song.id:'beat'};sync()}return}}
 if(!s){id='beat';s=SRC.beat||=await analyse(sampleBeat(),'Sample beat');S={...S,sound:'beat'}}
 if(job!==sndJob)return;s.id=id;song=s;s.gk=null;setBpm(s);$('sn').textContent=s.name+', '+mmss(s.dur);
 if(!keepPart){const t=S.items.find(q=>q.id===id);S={...S,start:t?Math.min(t.vs,Math.max(0,s.dur-.5)):0,len:t?t.vl:S.len};if(!t){const[a,b]=onBeat(S.start,Math.min(s.dur,S.start+S.len));S={...S,start:a,len:b-a}}}else if(S.start>s.dur-.5)S={...S,start:0};
 dirty=true;pos=0;tl0k='';sync();store();if(playing)startSound()}
async function loadSong(f){wait('Reading '+f.name);try{const b=await ac().decodeAudioData(await f.arrayBuffer());SRC.song=await analyse(b,f.name,p=>wait('Finding frequencies '+Math.round(p*100)+'%'))}finally{wait('')}}
const clipLen=()=>song.live?song.dur:Math.max(.2,Math.min(S.len,song.dur-S.start));
function onBeat(a,b){const s=song;if(!S.snp||S.sm==='free'||!s||s.live||b-a>s.dur-.1)return[a,b];const at=[];for(let n=0;n<s.N;n++)if(s.B.grid[n])at.push(n);if(at.length<5)return[a,b];const near=t=>{let j=0;for(let i=1;i<at.length;i++)if(Math.abs(at[i]-t)<Math.abs(at[j]-t))j=i;return j},per=S.bpm?3600/S.bpm:s.per,i=near(a*FPS);let n=(b-a)*FPS/per;n=n<3?Math.max(1,Math.round(n)):Math.max(4,Math.round(n/4)*4);let z=at[i]+n*per;while(z>s.N+1&&n>4){n-=4;z=at[i]+n*per}const e=at[i+n]??z;return[at[i]/FPS,Math.min(s.dur,Math.round(e)/FPS)]}
function part(a,b,keep,raw){a=clamp(a,0,Math.max(0,song.dur-.5));b=clamp(b,a+.5,Math.max(a+.5,song.dur));if(!raw)[a,b]=onBeat(a,b);set({start:Math.round(a*1e4)/1e4,len:Math.round((b-a)*1e4)/1e4},keep)}
const secs=t=>{const m=String(t).trim().replace(',','.').match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);return m?(+m[1]||0)*60+ +m[2]:NaN};
$('from').onchange=()=>{const v=secs($('from').value),e=S.start+clipLen();$('from').blur();if(isNaN(v))sync();else{part(v,v<e-.4?e:v+clipLen(),0,1);frame0()}};
$('to').onchange=()=>{const v=secs($('to').value);$('to').blur();if(isNaN(v)||v<=S.start)sync();else{part(S.start,v,0,1);frame0()}};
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
let typing=false;const typeLook=()=>({...S,items:[{...cur(),tsplit:'all',tstep:'beat'}],sm:'free',pw:0,npts:1,path:'still',travel:0,trail:2,gap:16,fade:0,tail:0,size:88,ox:0,oy:0,kal:'none',texs:[],ltexs:[],omode:'front',lnum:1,fmode:'still',bassTo:'none',midTo:'none',highTo:'none',voiceTo:'none',wLine:'always',wEcho:'always'});
function build(){const keep=S;if(typing&&cur()?.kind==='text')S=typeLook();try{build1()}finally{if(sim)sim.look=S;S=keep}}
function build1(){
 dirty=false;pa=null;sim=null;setBpm(song);const its=ready().map(t=>{const A=AS.get(t.id);let m=maskOf(t,0);if(!m&&A.txt)m={w:600,h:200,nm:600};return{t,A,m}}).filter(q=>q.m);if(!its.length)return;
 const live=!!song.live,inf=S.trail>=INF,ne=S.npts,trail=inf?INF:Math.max(2,Math.min(S.trail,Math.floor(240/ne))),N=live?LN:Math.max(1,Math.round(clipLen()*FPS)),SM=S.sm,gap=S.gap,per=S.bpm?3600/S.bpm:song.per||30,div=+S.div,avg=SM==='beat'?Math.max(2,per/div):SM==='hits'?gap*1.4:gap,R=inf||live?0:Math.min(FPS*60,Math.ceil((trail+1)*avg)),T=N+R+1,f32=()=>new Float32Array(T),o0=live?0:Math.round(S.start*FPS),lag=Math.round(S.sync*FPS/1000);
 const[W,H]=dims(1000),u=Math.min(W,H),tv=S.travel/100*(ne>1?.55:1),sp=S.speed/100,size=its.map(({m})=>{const k=S.size/100*u/(m.nm||Math.max(m.w,m.h));return[m.w*k/2,m.h*k/2]});
 const em=Array.from({length:ne},(_,e)=>{const q=S.pts[e],own=q.item!=='mix'&&its.findIndex(z=>z.t===S.items[+q.item]);return{X:f32(),Y:f32(),Z:f32(),A:f32(),I:new Uint8Array(T),V:new Int16Array(T),st:[],path:ne>1&&q.path!=='same'?q.path:S.path,cx:(ne>1?q.x:.5)+S.ox,cy:(ne>1?q.y:.5)+S.oy,fix:own>=0&&own!==false?own:-1,p:e*.21,card:null,nc:e,seed:11+e*97,no:-1}});
 const B=new Uint16Array(T),E=new Uint32Array(T),G=new Uint8Array(T),nextIt=chain(its.length,21,S.swapRand),BT=song.B[beatSrc()],VT=song.B.voice,P=f32(),sf=[],pw=S.pw/100,pq=1+S.snap/100*4.5;let beats=0,voices=0,hit=false,flip=0,bf=-1,pe=0,since=99,dist=0,vel=0,tick=-1,Dv=0,side=1,lastX=-99;
 const stride=k=>{const c=POLY[k]?POLY[k].length:2**clamp(Math.round(Math.log2(FPS/per/Math.max(.02,sp*.9))),1,5),m=POLY[k]?(S.speed>70?2:S.speed<22?.5:1):1;return S.speed?m/c/(k==='circle'||k==='orbit'||k in SHK?.6:1):0};em.forEach(m=>m.stride=stride(m.path));
 const step=i=>{const n=live?i:(((i-R)%N)+N)%N,f=clamp(o0+n-lag,0,Math.max(0,song.N-1)),F=song.M,e={none:0,size:0,speed:0,shake:0,spin:0,hop:0};
  for(let b=0;b<4;b++){const q=['bass','mid','high','voice'][b];e[S[q+'To']]+=(SM==='free'||S[q+'To']==='speed'?song.E[b][f]:F.sh[b][f]*(S[q+'To']==='size'?.45:S[q+'To']==='shake'?.35:.8))*S[q+'Amt']/100}
  let g=0;for(let b=0;b<4;b++)if(song.on[SRCB[b]][f])g|=1<<b;G[i]=g;const ph=F.ph[f],fl=Math.floor(ph),fr0=ph-fl,X=fl!==bf&&i-lastX>per*.4;if(X)lastX=i;bf=fl;const ea=1-Math.pow(1-fr0,pq),lift=X?1-pe+ea:Math.max(0,ea-pe);pe=ea;
  const BH=SM==='beat'?X:BT[f];if(BH){hit=true;beats++}if(VT[f])voices++;B[i]=beats;if(F.dr[f]&&S.drp&&SM!=='free')Dv=1;else Dv*=.965;if(song.B.snare[f])side=-side;
  let go=0;if(SM==='free')go=sp*(1+3.5*e.speed)/FPS*.9;else if(SM==='flow')go=sp*.9/FPS*(.08+3.2*F.lev[f]*F.lev[f])*(1+1.5*e.speed);else if(SM==='hits'){if(BT[f])vel+=S.bsrc==='kick'?F.ke[f]:1;if(song.B.snare[f])vel+=.45*F.se[f];const d=vel*.17;vel-=d;go=sp*.9*(d*.5+.06/FPS)*(1+e.speed)}
  P[i]=SM==='free'?0:pw*((SM==='beat'?(.12+.6*F.kp[f])*Math.exp(-fr0*5)-.07*F.kp[f]*Math.max(0,fr0-.8)*5:SM==='hits'?(BT===song.B.kick?F.ke[f]*.72:F.sh[S.bsrc==='hat'?2:3][f]*.6):F.sh[0][f]*.4+F.lev[f]*.35)+Dv*.45);
  since++;dist+=go;const tk=Math.floor(ph*div+1e-4),put0=i===0||(SM==='free'?i%gap===0:SM==='beat'?X||tk!==tick&&since>=2:since>=2&&(BH||dist>=Math.max(1e-4,sp*.9/FPS*gap*1.5))||since>=gap*5);if(put0){since=0;dist=0;tick=tk;sf.push(i)}E[i]=sf.length-1;
  const turn=Math.floor((S.swap==='beat'?Math.max(0,beats-1):S.swap==='sec'?i/FPS:sf.length-1)/S.swapN),J=put0&&hit&&S.beat;if(J)flip++;
  em.forEach((m,ei)=>{const ti=m.fix>=0?m.fix:nextIt(turn+ei)%its.length,A=its[ti].A,t=its[ti].t,[aw,ah]=size[ti];let fr=0;m.I[i]=ti;
   if(A.vid)fr=Math.floor(n/FPS*VFPS)%A.frames.length;else if(A.txt){const w=words(t);if(t.tstep==='live')fr=A.said.length?A.said.length-1:-1;else if(t.tsplit!=='all'){if(w.t&&t.tstep==='time'){const s=(o0+n-lag)/FPS;fr=-1;let a=0,b=w.t.length-1;while(a<=b){const c=a+b>>1;if(w.t[c]<=s){fr=c;a=c+1}else b=c-1}}else fr=Math.floor((t.tstep==='voice'?Math.max(0,voices-1):t.tstep==='sec'?i/FPS:Math.max(0,beats-1))/t.tn)%w.w.length}}m.V[i]=fr;
   const X0=m.cx*W,Y0=m.cy*H,rx=Math.max(0,W/2-aw)*tv,ry=Math.max(0,H/2-ah)*tv;const dP=SM==='beat'?lift*m.stride:go,dt=dP/.9;m.p+=dP;const p=m.p;let x=X0,y=Y0,a=0;
   if(m.path==='zigzag'){x+=rx*(.65*tri(p+.25)+.35*Math.sin(TAU*p));y+=ry*(.8*tri(p*.382+.1)+.2*Math.sin(TAU*p*2))}
   else if(m.path==='bounce'){const c=u*.9;x+=rx*tri(p*c/(W-2*aw+1)*.5+.1);y+=ry*tri(p*c/(H-2*ah+1)*.5+.32)}
   else if(m.path==='wave'){x+=rx*Math.sin(TAU*p*.3);y+=ry*.7*Math.sin(TAU*p*1.1)}
   else if(m.path==='circle'){const r=Math.max(u*.12*tv,Math.min(rx,ry));a=TAU*p*.6;x+=r*Math.sin(a);y-=r*Math.cos(a)}
   else if(m.path in SHK){const q=Math.max(u*.12*tv,Math.min(rx,ry)),[a1,b1]=shapeAt(m.path,p*.6);x+=q*a1;y+=q*b1}
   else if(m.path==='orbit'){const r=.75+.25*Math.sin(TAU*p*.23);a=TAU*p*.6;x+=rx*r*Math.cos(a);y+=ry*r*Math.sin(a)}
   else if(m.path==='ripple'){a=.02*Math.sin(TAU*p*.8)}
   else if(m.path==='solitaire'){const rnd=()=>(m.seed=m.seed*16807%2147483647)/2147483647,deal=()=>{const d=m.nc++%2?1:-1;m.card={x:X0-d*W*(.1+.3*rnd())*(ne>1?.3:1),y:Math.max(ah,Y0-H/2+ah)+rnd()*H*.15,vx:d*(160+rnd()*330)*(W/1000)*(.35+.65*tv),vy:-rnd()*200}};if(!m.card)deal();const c=m.card,d=dt*2.2;c.vy+=1500*(H/1000)*d;c.x+=c.vx*d;c.y+=c.vy*d;const fl=H*(1+S.oy)-ah;if(c.y>fl&&c.vy>0){c.y=fl;c.vy*=-.82}if(c.x<-aw*1.1||c.x>W+aw*1.1)deal();x=c.x;y=c.y}
   else{x+=u*.12*tv*Math.sin(TAU*p*.5);y+=u*.12*tv*Math.sin(TAU*p*.37)}
   if(e.shake){x+=Math.sin(i*2.4+ei)*Math.cos(i*.71)*e.shake*u*.07;y+=Math.sin(i*1.9+2+ei)*Math.cos(i*.53)*e.shake*u*.07}
   y-=e.hop*u*.22;m.X[i]=x/W;m.Y[i]=y/H;m.Z[i]=1+e.size*.5;m.A[i]=e.spin*.6*Math.sin(TAU*i/240)+(S.snr&&SM!=='free'?F.se[f]*side*.3*pw:0)+(S.turn&&(m.path==='circle'||m.path==='orbit')?a:m.path==='ripple'?a:0);
   if(put0){const k=m.st.length,h=k*5+ei,j=k+ei+flip*(S.between?2:1),ink=S.between&&k%2===0,on=J&&S.omode!=='none'&&S.omode!=='front'||S.omode==='all'||S.omode==='every'&&k%S.every===0||S.omode==='random'&&hash(h,1)*100<S.ochance||Dv>.35&&S.omode!=='none'&&S.omode!=='front';if(on)m.no++;
    m.st.push({i,k,e:ei,it:ti,fr,c:ink?-1:t.cm==='random'?Math.floor(hash(h,9)*WILD.length):S.between?j>>1:j,o:on,lo:S.lpick==='random'?Math.floor(hash(h,2)*97):m.no,w:S.lvar?[.45,1,1.9][Math.floor(hash(h,3)*3)]:1,t:S.texOn!=='front'&&hash(h,4)*100<S.texPart,b:beats,r:J})}});
  if(put0)hit=false};
 sim={N,R,B,E,G,P,sf,eco:S.eco&&SM!=='free',hard:SM==='hits',em,gap:avg,inf,trail,its,live,upto:0,step,run(to){to=Math.min(T,to);while(this.upto<to)step(this.upto++)}};if(live)sim.run(song.N);else{sim.run(T);if(pos>=N)pos=0}}
const BG={white:'#ffffff',black:'#000000',grey:'#383838'};
class Painter{ // keeps shapes already coloured at the output size
 constructor(W,H,s,q){Object.assign(this,{W,H,s,q,im:{...IM},sp:new Map(),px:0,acc:null,k:-1,g0:new Map()});this.u=Math.min(W,H);this.o=Math.max(1,Math.min(1.15*(1+(s.trail<INF?Math.max(0,s.tail):0)/100*1.1),2200/(s.size/100*this.u)));if(q.em.some(m=>m.path==='ripple'))this.o=Math.max(this.o,Math.min(2.2,1500/(s.size/100*this.u)));this.rr=Math.max(.006*this.u*this.o,s.lw/2000*this.u*this.o);
  this.r=s.lw/2000*this.u*(.4+s.size/75)*this.o/1.15*1.15;this.pad=Math.ceil(this.r*(s.lvar?1.9:1)*(s.lw?s.lnum:0))+3;if(q.em.some(m=>m.path==='ripple'))this.pad=Math.max(this.pad,Math.ceil(this.rr)+3);
  const L=s.trail>=INF?2:q.trail*q.em.length;this.max=clamp(L*3*(s.size/100*this.u*this.o)**2*.8,40e6,130e6);
  const C=(n,salt,r)=>chain(n,salt,r);this.tx=C(s.texs.length,31,s.texMode!=='cycle');this.tc=C(s.texCs.length,33,s.texPick==='random');this.lt=C(s.ltexs.length,35,true);this.bc=C(s.bgcs.length,37,false);
  this.own=q.its.map(({t})=>t.cm==='own'?t.cols:t.cm==='random'?WILD:s.colors);this.fc=this.own.map((c,i)=>{const a=[...new Set([...c,q.its[i].t.cm==='own'?q.its[i].t.iink:s.ink])];return[a,C(a.length,41+i,true)]})}
 keep(key,w,h,fn){let o=this.sp.get(key);if(o){this.sp.delete(key);this.sp.set(key,o);return o}o=new OffscreenCanvas(w,h);fn(o.getContext('2d'));this.sp.set(key,o);this.px+=w*h;while(this.px>this.max&&this.sp.size>6){const[k,v]=this.sp.entries().next().value;this.sp.delete(k);this.px-=v.width*v.height}return o}
 geo(it,fr){const m=maskOf(this.q.its[it].t,fr);if(!m)return null;let g=this.g0.get(m.id);if(!g){const f=this.s.size/100*this.u/(m.nm||Math.max(m.w,m.h))*this.o;g={m,f,w:Math.ceil(m.w*f)+2*this.pad,h:Math.ceil(m.h*f)+2*this.pad};this.g0.set(m.id,g);if(this.g0.size>400)this.g0.delete(this.g0.keys().next().value)}return g}
 base(G,kind){const{m,f,w,h}=G,P=this.pad;return this.keep(m.id+kind,w,h,x=>{x.imageSmoothingQuality='high';x.drawImage(kind==='body'?m.b:m.c,m.x,m.y,m.w,m.h,P,P,m.w*f,m.h*f)})}
 grow(G,j,v){const r=this.r*v;return this.keep(G.m.id+'grow'+j+'|'+v,G.w,G.h,x=>{const b=j?this.grow(G,j-1,v):this.base(G,G.m.b?'body':'ink'),n=Math.max(14,Math.ceil(r*3));for(const q of r>6?[r,r/2]:[r])for(let i=0;i<n;i++)x.drawImage(b,Math.cos(TAU*i/n)*q,Math.sin(TAU*i/n)*q);x.drawImage(b,0,0)})}
 tint(G,kind,j,v,c,tex,tc){return this.keep(G.m.id+kind+j+v+c+(tex||'')+(tex?tc:''),G.w,G.h,x=>{const s=this.s,b=kind==='line'?this.grow(G,j,v):this.base(G,kind);x.drawImage(b,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,G.w,G.h);if(!tex)return;
   const own=tex==='own',T=own?this.im.own:tile(tex),k=Math.max(G.w,G.h)*s.texSize/100/(own?Math.max(T.width,T.height):TZ);let t=T;if(!own){t=new OffscreenCanvas(TZ,TZ);const z=t.getContext('2d');z.drawImage(T,0,0);z.globalCompositeOperation='source-in';z.fillStyle=tc===c?(s.colors.find(q=>q!==c)||'#ffffff'):tc;z.fillRect(0,0,TZ,TZ)}
   const l=new OffscreenCanvas(G.w,G.h),y=l.getContext('2d');y.drawImage(b,0,0);y.globalCompositeOperation='source-in';const p=y.createPattern(t,'repeat');p.setTransform(new DOMMatrix([k,0,0,k,0,0]));y.fillStyle=p;y.fillRect(0,0,G.w,G.h);x.globalCompositeOperation=own&&s.texTint?'multiply':'source-over';x.drawImage(l,0,0)})}
 ring(G,c){return this.keep(G.m.id+'ring'+c,G.w,G.h,x=>{const b=this.base(G,G.m.b?'body':'ink'),r=this.rr,n=Math.max(14,Math.ceil(r*3));for(let i=0;i<n;i++)x.drawImage(b,Math.cos(TAU*i/n)*r,Math.sin(TAU*i/n)*r);x.globalCompositeOperation='destination-out';x.drawImage(b,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,G.w,G.h)})}
 stale(t,m,I){const q=this.q.its[t.it];return!!q.A.txt&&!q.t.tkeep&&(t.fr!==m.V[I]||t.it!==m.I[I])}
 gate(k,I){const w=this.s[k];return w==='always'||!!(this.q.G[I]>>SRCB.indexOf(w)&1)}
 pat(a){return a&&(a!=='own'||this.im.own)?a:null}
 stamp(g,d,z,bt,I,head){const q0=this.q,q=q0.em[d.e],s=this.s,i=head?I:d.i;if(d.fr<0||!head&&!this.gate('wEcho',i))return;const G=this.geo(d.it,d.fr);if(!G)return;const k=q.Z[i]*z/this.o,a=q.A[i],C=Math.cos(a)*k,D=Math.sin(a)*k;if(k<=.01)return;g.setTransform(C,D,-D,C,q.X[i]*this.W,q.Y[i]*this.H);if(head&&q.path==='ripple'){const w=I/FPS;g.transform(1+.022*Math.sin(w*5.2),.012*Math.sin(w*3.7),.018*Math.sin(w*4.1+1),1+.026*Math.sin(w*4.6+2),0,0)}const x=-G.w/2,y=-G.h/2,t=q0.its[d.it].t,pal=this.own[d.it];
  const ink=t.cm==='own'?t.iink:s.ink;let c;if(head){const[A,ch]=this.fc[d.it];c=s.fmode==='still'?ink:A[ch((s.fmode==='beat'?q0.B[I]:s.fmode==='sec'?Math.floor(I/FPS):q0.E[I])+d.e)]}else c=d.c<0?ink:pal[(d.c+(s.cpulse?bt:0))%pal.length];
  const at=s.texMode==='beat'?bt:d.k,tc=s.texCs[this.tc(s.texPick==='beat'?bt:d.k)],tx=(head?s.texOn!=='echoes':d.t)&&s.texs.length&&this.gate('wTex',i)?this.pat(s.texs[this.tx(at)]):null;
  if((head?s.omode!=='none':d.o)&&this.r>.2&&this.gate('wLine',i)){const n=s.lnum,L=s.lines,sh=s.lanim==='beat'?bt:s.lanim==='run'?Math.floor(I/10):0,lt=s.ltexs.length?this.pat(s.ltexs[this.lt(s.texMode==='beat'?bt:head?0:d.k)]):null;
   for(let j=n-1;j>=0;j--){const still=n===1&&head&&s.lanim==='still';let lc=L[(still?0:(head?0:d.lo)+j+sh)%L.length];if(n===1&&lc===c&&L.length>1)lc=L[(L.indexOf(lc)+1)%L.length];g.drawImage(this.tint(G,'line',j,d.w,lc,lt,tc),x,y)}}
  if(G.m.b)g.drawImage(this.tint(G,'body',0,1,s.paperC),x,y);g.drawImage(this.tint(G,'ink',0,1,c,tx,tc),x,y)}
 back(g,I){const{W,H,s,q}=this,b=this.im.bg;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);if(s.bg==='clear')return;g.fillStyle=BG[s.bg]||(s.bg==='color'?s.bgcs[s.bgAnim==='still'||!this.gate('wBg',I)?0:this.bc(s.bgAnim==='beat'?q.B[I]:s.bgAnim==='sec'?Math.floor(I/FPS):q.E[I])]:'#383838');g.fillRect(0,0,W,H);
  if(s.bg==='image'&&b){const k=Math.max(W/b.width,H/b.height);g.imageSmoothingQuality='high';g.drawImage(b,(W-b.width*k)/2,(H-b.height*k)/2,b.width*k,b.height*k);if(s.bgDim){g.fillStyle='rgba(0,0,0,'+s.bgDim/100+')';g.fillRect(0,0,W,H)}}}
 layer(n){const o=this[n]||=new OffscreenCanvas(this.W,this.H),g=o.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;return[o,g]}
 draw(g,n){const{W,H,s,q}=this,I=Math.min(n+q.R,q.upto-1),K=q.E[I],bt=q.B[I];this.back(g,I);const fx=s.kal!=='none'&&this.gate('wKal',I),ES=q.em;let G=g,lay;if(fx){[lay,G]=this.layer('fx');G.clearRect(0,0,W,H)}
  if(q.inf){const[acc,ag]=this.layer('acc');if(K<this.k){ag.clearRect(0,0,W,H);this.k=-1}while(this.k<K){this.k++;for(const m of ES){const t=m.st[this.k];if(t&&m.path!=='ripple')this.stamp(ag,t,1,t.b,t.i)}}G.setTransform(1,0,0,1,0,0);G.drawImage(acc,0,0);this.water(G,I,K)}
  else{const L=q.trail*q.gap,al=a=>Math.pow(1-a,s.fade/40);let b=G,buf,pv=0;if(s.fade){[buf,b]=this.layer('buf');b.clearRect(0,0,W,H)}this.water(G,I,K); // the fade dims everything already drawn, so newer echoes stay solid
   const ev=Math.max(1,Math.floor(q.trail/30)),k0=Math.max(0,K-q.trail+1);
   for(let k=k0;k<=K;k++){const a=clamp((I-q.sf[k])/L,0,1);if(s.fade&&(k-k0)%ev===0){const v=al(a);if(k>k0&&v>0){b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='destination-out';b.globalAlpha=clamp(1-pv/v,0,1);b.fillRect(0,0,W,H);b.globalCompositeOperation='source-over';b.globalAlpha=1}pv=v}
    for(const m of ES){const t=m.st[k];if(t&&m.path!=='ripple'&&!this.stale(t,m,I))this.stamp(b,t,(s.tail<0?1+s.tail/100*a:1+s.tail/100*a*2.2)*(q.eco?1+q.P[Math.max(0,I-(K-k))]*.6*(1-a*.6):1),bt,I)}}if(s.fade){G.setTransform(1,0,0,1,0,0);G.drawImage(buf,0,0)}}
  ES.forEach((m,e)=>this.stamp(G,{e,it:m.I[I],fr:m.V[I],k:0,w:1,lo:0},1+q.P[I],bt,I,true));if(fx)this.mirror(g,lay,n);g.setTransform(1,0,0,1,0,0)}
 water(g,I,K){const{W,H,s,q}=this,n=q.inf?70:q.trail,L=n*q.gap,far=1+s.travel/100*4;for(const m of q.em){if(m.path!=='ripple')continue;for(let k=Math.max(0,K-n+1);k<=K;k++){const t=m.st[k];if(!t||(t.r?0:q.hard||k%4)||t.fr<0||this.stale(t,m,I)||!this.gate('wEcho',t.i))continue;const a=(I-t.i)/L;if(a<=.01||a>=1)continue;const G=this.geo(t.it,t.fr);if(!G)continue;
   const z=(1+(far-1)*Math.pow(a,.8))*m.Z[t.i]*(1+q.P[t.i])/this.o,w=I/FPS*5-a*9,A=.05*Math.sin(w*.6),sx=z*(1+.05*Math.sin(w)),sy=z*(1+.05*Math.sin(w+1.9)),it=q.its[t.it].t,pal=this.own[t.it],c=t.o?s.lines[t.lo%s.lines.length]:pal[((t.c<0?k>>1:t.c)+(s.cpulse?q.B[I]:0))%pal.length];g.setTransform(Math.cos(A)*sx,Math.sin(A)*sx,-Math.sin(A)*sy,Math.cos(A)*sy,m.X[t.i]*W,m.Y[t.i]*H);g.globalAlpha=Math.min(1,(1-a)*1.7);if(s.ring==='logo')g.drawImage(this.ring(G,c),-G.w/2,-G.h/2);else{const q=Math.max(G.m.w*G.f,G.m.h*G.f)/2;g.strokeStyle=c;g.lineWidth=this.rr*1.1;g.lineJoin='round';shapePath(g,s.ring,q);g.stroke()}}}g.globalAlpha=1;g.setTransform(1,0,0,1,0,0)}
 mirror(g,src,n){const{W,H,s}=this,cx=W/2,cy=H/2,N=s.kseg,z=s.kzoom/100,an=s.kang*Math.PI/180+n/FPS*s.kspin/100*1.2,R=Math.hypot(W,H),put=(k=z,r=0)=>{g.rotate(r);g.scale(k,k);g.drawImage(src,-cx,-cy)};g.setTransform(1,0,0,1,0,0);g.imageSmoothingQuality='high';
  const part=(x,y,w,h,fx,fy)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(cx,cy);g.scale(fx,fy);put(z,an);g.restore()};
  if(s.kal==='h'){part(0,0,cx+.5,H,1,1);part(cx,0,cx,H,-1,1)}else if(s.kal==='v'){part(0,0,W,cy+.5,1,1);part(0,cy,W,cy,1,-1)}
  else if(s.kal==='quad'){part(0,0,cx+.5,cy+.5,1,1);part(cx,0,cx,cy+.5,-1,1);part(0,cy,cx+.5,cy,1,-1);part(cx,cy,cx,cy,-1,-1)}
  else if(s.kal==='kal'){const a=Math.PI/N;for(let i=0;i<2*N;i++){g.save();g.translate(cx,cy);if(i%2){g.rotate((i+1)*a);g.scale(1,-1)}else g.rotate(i*a);g.beginPath();g.moveTo(0,0);g.lineTo(R*Math.cos(-.004),R*Math.sin(-.004));g.arc(0,0,R,-.004,a+.004);g.closePath();g.clip();put(z,an);g.restore()}}
  else if(s.kal==='ring'){for(let i=0;i<N;i++){g.save();g.translate(cx,cy);g.rotate(i*TAU/N+an);put(z*.8);g.restore()}}
  else if(s.kal==='tile'){const w=W/N,h=H/N;for(let j=0;j<N;j++)for(let i=0;i<N;i++){g.save();g.beginPath();g.rect(i*w,j*h,w+.5,h+.5);g.clip();g.translate((i+.5)*w,(j+.5)*h);g.scale(i%2?-1:1,j%2?-1:1);put(z/N,an);g.restore()}}
  else if(s.kal==='drop'){for(let i=0;i<N;i++){g.save();g.translate(cx,cy);g.scale(i%2?-1:1,1);put(z*Math.pow(.68,i),an*i);g.restore()}}}}

/* ================= preview ================= */
const cv=$('cv'),cx=cv.getContext('2d');let pos=0,playing=false,busy=false,t0=0,src=null,sound=false,shown=-1,drag=null;
function now(){if(sound&&src){const L=sim.N/FPS,x=AC.currentTime-t0-clamp(AC.outputLatency||AC.baseLatency||0,0,.5);return Math.max(0,x)%L*FPS}return((performance.now()/1000-t0)%(sim.N/FPS))*FPS}
function stopSound(){if(src){try{src.stop()}catch{}src=null}}
async function startSound(){stopSound();if(song?.live)return;if(dirty)build();if(!sim){t0=performance.now()/1000;return}if(sound){const a=ac();try{await a.resume()}catch{}if(!playing||!sound||!sim)return;stopSound();src=a.createBufferSource();src.buffer=song.buf;src.loop=true;src.loopStart=S.start;src.loopEnd=S.start+sim.N/FPS;src.connect(a.destination);src.start(0,S.start+pos/FPS);t0=a.currentTime-pos/FPS}else t0=performance.now()/1000-pos/FPS}
function setPlay(v){if(v===playing)return;playing=v;$('play').textContent=v?'Pause':'Play';if(v)startSound();else stopSound()}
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
$('shl').innerHTML=SHAPES.map(([k,l])=>`<button type="button" data-k="${k}" aria-label="Add ${l}"><canvas width="96" height="60"></canvas>${l}</button>`).join('');for(const b of $('shl').children){const g=b.firstChild.getContext('2d');g.fillStyle=g.strokeStyle='#2d297b';g.translate(48,30);shapePath(g,b.dataset.k,23);if(b.dataset.k==='eight'){g.lineWidth=6;g.stroke()}else g.fill()}
$('shl').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(S.items.length>=24){say('There is room for 24 pictures, clips and texts. Remove one first.');return}const id=uid(),A=shapeAsset(k);AS.set(id,A);const keep=S.items.filter(t=>!AS.get(t.id)?.sample);sel=id;set({items:[...keep,{...structuredClone(ITEM),...A.auto,id,kind:'shape',shp:k}]})};
const typeOn=v=>{if(typing===v)return;typing=v;document.body.classList.toggle('typing',v);dirty=true;if(v)setTimeout(()=>$('txt').scrollIntoView({block:'center'}),250)};$('txt').addEventListener('focus',()=>typeOn(true));$('txt').addEventListener('blur',()=>typeOn(false));
if(self.visualViewport){const fit=()=>{document.documentElement.style.setProperty('--vh',visualViewport.height+'px');if(typing)scrollTo(0,0)};visualViewport.addEventListener('resize',fit);fit()}$('txt').oninput=()=>{const v=$('txt').value.slice(0,20000),p={txt:v};TS.lastIndex=0;if(TS.test(v)&&cur().tstep!=='time')Object.assign(p,{tstep:'time',tsplit:cur().tsplit==='all'?'line':cur().tsplit});TS.lastIndex=0;set(p,1)};$('txt').onblur=()=>gest=0;
$('filefont').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('fontmsg');try{const id=await addFont(f);m.hidden=true;db(q=>q.put(f,'ft:'+f.name)).catch(()=>{});set({font:id});for(const t of S.items)if(AS.get(t.id)?.txt)AS.get(t.id).ver++;dirty=true}catch{m.hidden=false;m.textContent=f.name+' could not be read. Use a TTF, OTF, WOFF or WOFF2 font.'}};$('fontup').onclick=()=>$('filefont').click();
let tp=null;$('taptime').onclick=()=>{if(!song||song.live)return;const t=cur();if(!tp){const L=t.txt.replace(TS,'').split(/\r?\n/).map(q=>q.trim()).filter(Boolean);tp={L,at:[],id:t.id};sound=true;$('snd').setAttribute('aria-pressed',true);part(0,song.dur);if(!playing)setPlay(true);frame0();$('tapinfo').textContent='Tap when you hear: '+L[0];$('taptime').textContent='Now';return}
 tp.at.push(S.start+pos/FPS);const n=tp.L[tp.at.length];if(n){$('tapinfo').textContent='Next: '+n;return}const x=tp.L.map((l,i)=>`[${String(Math.floor(tp.at[i]/60)).padStart(2,'0')}:${(tp.at[i]%60).toFixed(2).padStart(5,'0')}]${l}`).join('\n');sel=tp.id;tp=null;set({txt:x,tstep:'time'});$('taptime').textContent='Tap the lines in time';$('tapinfo').textContent='Done. The times are written in the text.'};
let taps=[];$('bpmtap').onclick=()=>{const t=performance.now();taps=taps.filter(q=>t-q<6000&&t-taps[taps.length-1]<2000);taps.push(t);if(taps.length>3){const b=Math.round(60000*(taps.length-1)/(t-taps[0]));if(b>=40&&b<=200){set({bpm:b,bsrc:'grid'},1);if(song?.live){song.ph=Math.round(song.ph);song.fix=0}}}else $('bpmtap').textContent='Keep tapping'};$('bpmauto').onclick=()=>{taps=[];set({bpm:0,hb:false})};
const times=k=>{const b=(S.bpm||song?.bpm||120)*k;if(b>=40&&b<=200)set({bpm:b})};$('bpmh').onclick=()=>times(.5);$('bpmd').onclick=()=>times(2);$('bpms').onclick=()=>{if(song?.live)song.ph+=.5;else set({hb:!S.hb})};
$('sms').innerHTML=[['beat','On the beat','One step on every beat. It turns and lands exactly on it.'],['hits','Every hit','Kicks push it, snares tilt it. No hit, no movement.'],['flow','With the energy','Floats in quiet parts, races in loud ones.'],['free','Loose','Moves by itself, the sound only adds to it.']].map(([k,a,b])=>`<button type="button" data-m="${k}"><b>${a}</b><span>${b}</span></button>`).join('');
$('sms').onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(m)set({sm:m})};
$('filestem').onchange=e=>{const f=[...e.target.files];e.target.value='';addStems(f)};$('split').onclick=()=>{if(SW){SW.terminate();SW=null;$('split').textContent='Split the song into tracks';$('stmsg').hidden=true}else splitSong()};$('stemup').onclick=()=>$('filestem').click();
$('gomic').onclick=()=>goLive('mic');$('gotab').onclick=()=>goLive('tab');$('livein').onchange=()=>{if(LV)goLive('mic')};$('golive0').onclick=()=>stopLive();$('spgo').onclick=()=>speech(!SR);$('splang').onchange=()=>{if(SR){speech(false);setTimeout(()=>speech(true),400)}};
let clipKey='';
function fitCv(){const b=$('view'),cs=getComputedStyle(b),[a,c]=ratio(),aw=b.clientWidth-parseFloat(cs.paddingLeft)*2-4,ah=b.clientHeight-parseFloat(cs.paddingBottom)-4,pw=Math.min(aw,ah*a/c),sc=Math.max(50,pw)/a,d=Math.min(2,devicePixelRatio||1),W=Math.round(Math.min(sc*a*d,a>=c?1080*a/c:1080)),H=Math.round(W*c/a);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}cv.style.width=sc*a+4+'px';cv.style.height=sc*c+4+'px';$('app').style.setProperty('--ar',a/c);dots();cv.className=S.bg==='clear'?'clear':'';return[W,H]}
function tick(){requestAnimationFrame(tick);if(busy||!song)return;if(song.live)feed();autoNext();
 if(dirty){build();if(!sim)shown=-1;const k=S.sound+S.start+'|'+sim?.N;if(sim&&!sim.live&&k!==clipKey){clipKey=k;if(playing&&!drag)startSound()}}
 if(!sim){if(shown!==-2){shown=-2;fitCv();cx.setTransform(1,0,0,1,0,0);cx.fillStyle=S.bg==='color'?S.bgcs[0]:BG[S.bg]||'#383838';cx.fillRect(0,0,cv.width,cv.height);if(!S.items.length){cx.fillStyle=S.bg==='white'||S.bg==='color'?'#2d297b':'#fff';cx.font=Math.round(cv.width/22)+'px Michroma,sans-serif';cx.textAlign='center';cx.fillText('Add an image, words or a shape',cv.width/2,cv.height/2)}drawTl()}return}
 if(!pa){const[W,H]=fitCv();pa=new Painter(W,H,sim.look,sim);shown=-1}
 if(sim.live){if(!playing)return;sim.run(song.N);if(!sim.upto)return;pos=sim.upto-1}else if(playing)pos=clamp(now(),0,sim.N-1);const n=Math.floor(pos);if(n===shown)return;shown=n;pa.draw(cx,n);drawTl();if(tab==='song'){const I=Math.min(n+sim.R,sim.upto-1),b=sim.B[I],e=I>0&&I-lampAt>=0&&b===lampB?Math.exp(-(I-lampAt)/7):1;if(b!==lampB||I<lampAt){lampB=b;lampAt=I}$('lamp').style.transform='scale('+(.45+.55*e)+')'}}
let lampB=-1,lampAt=0;
const ro=new ResizeObserver(()=>{pa=null;if(!sim)shown=-1;tl0k=''});ro.observe($('view'));ro.observe($('tl0'));

/* ---------- timeline: the whole song above, the chosen part enlarged below ---------- */
const T0=$('tl0'),T1=$('tl1'),BC=['#ff3098','#40ff5b','#2db6ee','#d7ce79'];let tl0k='',T0img=null,vw=null;
const view=()=>{if(drag&&vw)return vw;const l=clipLen(),p=Math.max(.4,l*.14);return vw=[S.start-p,S.start+l+p]};
function prep(c){const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]}
function drawTl(){if(!song)return;if(song.live){drawLive();return}const l=clipLen(),now=S.start+pos/FPS;$('t-n').textContent=mmt(now,1);
 {const[g,w,h]=prep(T0);if(w){const key=song.name+song.N+w+h;if(tl0k!==key){tl0k=key;const d=devicePixelRatio||1;T0img=new OffscreenCanvas(T0.width,T0.height);const q=T0img.getContext('2d');q.scale(d,d);q.fillStyle='#8f8cd0';for(let x=0;x<w;x+=3){let m=0;const a=Math.floor(x/w*song.N),z=Math.max(a+1,Math.floor((x+3)/w*song.N));for(let i=a;i<z&&i<song.N;i++)m=Math.max(m,song.E[0][i]*.6+song.E[1][i]*.3+song.E[2][i]*.2);const y=Math.max(1,Math.min(1,m)*(h-6));q.fillRect(x,(h-y)/2,2,y)}}
  g.drawImage(T0img,0,0,w,h);const a=S.start/song.dur*w,z=Math.max(a+4,(S.start+l)/song.dur*w);g.fillStyle='rgba(255,48,152,.45)';g.fillRect(a,0,z-a,h);g.strokeStyle='#ff3098';g.lineWidth=2;g.strokeRect(a+1,1,z-a-2,h-2);g.fillStyle='#fff';g.fillRect(now/song.dur*w-1,0,2,h)}}
 {const[g,w,h]=prep(T1),[v0,v1]=view(),k=w/(v1-v0),X=t=>(t-v0)*k,top=h<80?17:20,bot=h-(sim&&!sim.live&&sim.its.length>1?12:3),rows=hasVoice(song)?4:3,rh=(bot-top)/rows,a=X(S.start),z=X(S.start+l);
  g.fillStyle='#1f1b5e';g.fillRect(0,top,w,bot-top);const bw=Math.max(2,Math.min(8,k/FPS*2-1));
  for(let x=0;x<w;x+=bw+1){const t=v0+x/k;if(t<0||t>=song.dur)continue;const i0=Math.floor(t*FPS),i1=Math.max(i0+1,Math.floor((v0+(x+bw+1)/k)*FPS));for(let b=0;b<rows;b++){let m=0;for(let i=i0;i<i1&&i<song.N;i++)m=Math.max(m,song.E[b][i]);const q=Math.max(1,Math.min(1,m)*(rh-3));g.fillStyle=BC[b];g.fillRect(x,top+rh*(b+1)-q,bw,q)}}
  g.fillStyle='#d7ce79';for(let i=Math.max(0,Math.floor(v0*FPS));i<Math.min(song.N,v1*FPS);i++)if(song.B[beatSrc()][i])g.fillRect(X(i/FPS)-1,top-5,2,5);
  const step=[.1,.25,.5,1,2,5,10,15,30,60,120,300].find(s=>s*k>=62)||600;g.font='10px Michroma,sans-serif';g.textBaseline='top';g.fillStyle='#fff';for(let t=Math.max(0,Math.ceil(v0/step)*step);t<=Math.min(song.dur,v1);t+=step){const x=X(t);g.fillRect(x,top-8,1,8);g.fillText(step<1?mmt(t,step===.25?2:1):mmss(t),Math.min(w-34,x+4),1)}
  if(sim&&sim.its.length>1){let s=0;for(let n=1;n<=sim.N;n++)if(n===sim.N||sim.em[0].I[n+sim.R]!==sim.em[0].I[s+sim.R]){const q=sim.em[0].I[s+sim.R];g.fillStyle=WILD[q%WILD.length];const x0=X(S.start+s/FPS),x1=X(S.start+n/FPS);g.fillRect(x0,bot+2,x1-x0-1,10);s=n}}
  g.fillStyle='rgba(45,41,123,.8)';g.fillRect(0,top-8,a,h);g.fillRect(z,top-8,w-z,h);g.fillStyle='#fff';g.fillRect(X(now)-1,top-8,2,bot-top+8);
  for(const[q,d] of[[a,-1],[z,1]]){g.fillStyle='#40ff5b';g.fillRect(d<0?q-12:q,top-8,12,bot-top+8);g.fillRect(q-1,0,2,h);g.fillStyle='#2d297b';const o=d<0?q-12:q;g.fillRect(o+3.5,top+(bot-top)/2-10,1.5,20);g.fillRect(o+7,top+(bot-top)/2-10,1.5,20)}}}
function drawLive(){{const[g,w,h]=prep(T0);if(w){g.fillStyle='#40ff5b';g.fillRect(0,0,w*Math.min(1,song.E[1][Math.max(0,song.N-1)]),h)}}const[g,w,h]=prep(T1),n=song.N,m=FPS*8,top=12,rh=(h-top-4)/3;g.fillStyle='#1f1b5e';g.fillRect(0,top,w,h-top);for(let x=0;x<w;x+=4){const i=Math.floor(n-m+x/w*m);if(i<0)continue;for(let b=0;b<3;b++){const q=Math.max(1,Math.min(1,song.E[b][i])*(rh-3));g.fillStyle=BC[b];g.fillRect(x,top+rh*(b+1)-q,3,q)}}g.fillStyle='#fff';for(let i=Math.max(0,n-m);i<n;i++)if(song.B[beatSrc()][i])g.fillRect((i-n+m)/m*w,0,3,10);$('t-n').textContent=mmt(n/FPS,0);$('t-a').textContent='Live';$('t-b').textContent=song.bpm?Math.round(S.bpm||song.bpm)+' BPM':'Live';$('t-l').textContent=''}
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
 if(busy||!song)return;if(song.live){note('Live sound cannot be rendered to a file. Switch back to a song first.');return}if(dirty)build();if(!sim)return;
 if(!window.VideoEncoder){note('This browser cannot make videos. Open the page in a current Chrome, Edge or Safari.');return}
 const was=playing;setPlay(false);busy=true;cancel=false;$("done").hidden=true;$('vid').removeAttribute('src');$('render').disabled=$('png').disabled=true;note('Preparing');
 let ve,ae,end='';
 try{
  const s={...S},q=sim,[W,H]=dims(s.res),fps=+s.fps,sec=q.N/FPS,F=Math.max(1,Math.floor(sec*fps));if(s.bg==='clear')s.bg='black';
  const rate=Math.round(W*H*fps*.16);let vc=null;
  for(const[codec,k] of[['avc1.640034','avc'],['avc1.640033','avc'],['avc1.64002a','avc'],['avc1.42002a','avc'],['vp09.00.51.08','vp9']]){const c={codec,width:W,height:H,bitrate:rate,framerate:fps,...(k==='avc'?{avc:{format:'avc'}}:{})};try{if((await VideoEncoder.isConfigSupported(c)).supported){vc={c,k};break}}catch{}}
  if(!vc)throw new Error('This browser cannot encode video at this size. Try 1080 px or 720 px.');
  const SR=48000,len=Math.floor(F/fps*SR),oc=new OfflineAudioContext(2,len,SR),bs=oc.createBufferSource(),gn=oc.createGain();bs.buffer=song.buf;bs.connect(gn).connect(oc.destination);gn.gain.setValueAtTime(1,Math.max(0,len/SR-.08));gn.gain.linearRampToValueAtTime(0,len/SR);bs.start(0,s.start);const pcm=await oc.startRendering();
  let au=null;if(window.AudioEncoder)for(const[codec,k] of[['mp4a.40.2','aac'],['opus','opus']]){const c={codec,sampleRate:SR,numberOfChannels:2,bitrate:192000};try{if((await AudioEncoder.isConfigSupported(c)).supported){au={c,k};break}}catch{}}
  const tg=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target:tg,fastStart:'in-memory',video:{codec:vc.k,width:W,height:H,frameRate:fps},...(au?{audio:{codec:au.k,sampleRate:SR,numberOfChannels:2}}:{})});
  let err=null;ve=new VideoEncoder({output:(c,d)=>mux.addVideoChunk(c,d),error:e=>err=e});ve.configure(vc.c);
  if(au){ae=new AudioEncoder({output:(c,d)=>mux.addAudioChunk(c,d),error:e=>err=e});ae.configure(au.c);const A=pcm.getChannelData(0),B=pcm.getChannelData(1),Q=4800;
   for(let o=0;o<len;o+=Q){const n=Math.min(Q,len-o),d=new Float32Array(n*2);d.set(A.subarray(o,o+n));d.set(B.subarray(o,o+n),n);const a=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(o/SR*1e6),data:d});ae.encode(a);a.close()}await ae.flush()}
  const c=new OffscreenCanvas(W,H),g=c.getContext('2d'),pt=new Painter(W,H,s,q),bar=$('meter').firstChild;let tt=performance.now();
  for(let i=0;i<F;i++){if(cancel)break;if(err)throw err;pt.draw(g,Math.min(q.N-1,Math.round(i*FPS/fps)));const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(f,{keyFrame:i%(fps*2)===0});f.close();
   do await breathe();while(ve.encodeQueueSize>6&&!err&&!cancel);
   if(performance.now()-tt>150){tt=performance.now();bar.style.width=i/F*100+'%';$('ptx').textContent='Rendering '+Math.round(i/F*100)+'%, frame '+i+' of '+F;await new Promise(r=>setTimeout(r))}}
  if(cancel)end='Cancelled';else{await ve.flush();if(err)throw err;mux.finalize();file=new Blob([tg.buffer],{type:'video/mp4'});if($('vid').dataset.u)URL.revokeObjectURL($('vid').dataset.u);$('vid').src=$('vid').dataset.u=URL.createObjectURL(file);$("done").hidden=false;
   $('rtx').textContent=`${W} × ${H}, ${fps} fps, ${Math.round(sec*10)/10} seconds, ${(file.size/1e6).toFixed(1)} MB.`+(!au?' This browser could not add the song, so the video is silent.':au.k==='opus'?' The sound is in Opus format, which some players cannot play.':'')+(S.bg==='clear'?' Video has no transparency, so it was rendered on black.':'')}
 }catch(e){end='The render stopped: '+(e?.message||'unknown error')}
 for(const e of[ve,ae])if(e&&e.state!=='closed')try{e.close()}catch{}
 busy=false;$('render').disabled=$('png').disabled=false;$('meter').firstChild.style.width=0;if(end)note(end);else $('prog').hidden=true;if(was&&$("done").hidden)setPlay(true)};
$('save').onclick=async()=>{if(file)note(await give(file,base()+'.mp4'))};

/* ================= files, paste and drop ================= */
const db=m=>new Promise((ok,no)=>{const r=indexedDB.open('hyperreal',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=no;r.onsuccess=()=>{const t=r.result.transaction('f','readwrite'),q=m(t.objectStore('f'));t.oncomplete=()=>ok(q?.result);t.onerror=no}});
const isA=f=>f.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(f.name),isV=f=>f.type.startsWith('video/')||/\.(mp4|webm|mov|m4v)$/i.test(f.name);
let PJ=null;
async function pdfPage(pdf,n){const p=await pdf.getPage(n),b=p.getViewport({scale:1}),v=p.getViewport({scale:1400/Math.max(b.width,b.height)}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise;return c}
async function open(f){const n=f.name||'Picture';if(isV(f)){const A=await vidAsset(f,n);return A}
 if(/\.pdf$/i.test(n)||f.type==='application/pdf'){const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';await(PJ||=script(B+'pdf.min.js').then(()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=B+'pdf.worker.min.js'}).catch(e=>{PJ=null;throw e}));const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise,c=await pdfPage(pdf,1),A=picAsset(c,c.width,c.height,n);A.pdf=pdf;return A}
 let b=f;if(/\.svg$/i.test(n)||f.type==='image/svg+xml'){const d=new DOMParser().parseFromString(await f.text(),'image/svg+xml'),r=d.documentElement;if(r.localName!=='svg')throw 0;const vb=(r.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);let a=vb[2],c=vb[3];if(!(a>0&&c>0)){a=parseFloat(r.getAttribute('width'))||300;c=parseFloat(r.getAttribute('height'))||a;r.setAttribute('viewBox',`0 0 ${a} ${c}`)}const k=1400/Math.max(a,c);r.setAttribute('width',a*k);r.setAttribute('height',c*k);b=new Blob([new XMLSerializer().serializeToString(d)],{type:'image/svg+xml'})}
 const u=URL.createObjectURL(b),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}return picAsset(im,im.naturalWidth,im.naturalHeight,n)}
async function addArt(f){if(S.items.length>=24)throw new Error('full');const id=uid(),A=await open(f);AS.set(id,A);A.fresh=true;const keep=S.items.filter(t=>!AS.get(t.id)?.sample),it={...structuredClone(ITEM),cols:[...ITEM.cols],...A.auto,id};if(A.vid)it.vl=Math.min(5,Math.max(.5,Math.floor(A.dur*2)/2));
 sel=id;tell('');const o=S;set({items:[...keep,it]});if(A.vid){await clip(id);if(S.sound==='beat'&&A.ok){S={...S,sound:id};await pickSound(id)}}pages(A,id);db(s=>s.put(f,'it:'+id)).catch(()=>{})}
function pages(A,id){$('pdfp').innerHTML='';if(!(A.pdf?.numPages>1))return;$('pdfp').innerHTML='<div class="f"><label for="pg">PDF page</label><select id="pg"></select></div>';for(let i=1;i<=A.pdf.numPages;i++)$('pg').add(new Option(i,i));$('pg').onchange=async()=>{const c=await pdfPage(A.pdf,+$('pg').value),B=picAsset(c,c.width,c.height,A.name);B.pdf=A.pdf;AS.set(id,B);sel=id;set({...B.auto,cut:'none',paper:false,detail:0})}}
async function take(files){say();for(const f of files){const a=isA(f);try{if(a){stopLive(true);await loadSong(f);remember(f,SRC.song);db(s=>s.put(f,'song')).catch(()=>{});undo.push(S);S={...S,sound:'song'};await pickSound('song')}else await addArt(f)}
 catch(e){wait('');say(e?.message==='full'?'There is room for 24 pictures and clips. Remove one first.':`${f.name||'This file'} could not be read. Use ${a?'an MP3, WAV or M4A song':isV(f)?'an MP4 (H.264) or WebM video':'a PNG, JPEG, SVG, PDF or MP4'}.`)}}}
$('file').onchange=e=>{take([...e.target.files]);e.target.value=''};
for(const[n,v] of[['focus','3px solid #2d297b'],['blur','']])$('file').addEventListener(n,()=>document.querySelectorAll('label[for=file]').forEach(l=>l.style.outline=v));
async function grabData(d){const fs=[...(d.files||[])];if(fs.length){take(fs);return true}const html=d.getData('text/html'),txt=d.getData('text/plain').trim();if(/^<(\?xml|svg)[\s\S]*<\/svg>\s*$/i.test(txt)){take([new File([txt],'pasted.svg',{type:'image/svg+xml'})]);return true}
 const u=(html&&new DOMParser().parseFromString(html,'text/html').querySelector('img')?.src)||d.getData('text/uri-list')||(/^(https?:|data:image)\S+$/.test(txt)?txt:'');if(!u)return false;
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
 S=fix(sv,DEF);S.pts=cleanPts(S.pts);for(const k of['texs','ltexs'])S[k]=S[k].filter(t=>TEX.some(q=>q[0]===t));const want=S.items.filter(t=>t&&typeof t.id==='string').map(t=>({...fix(t,ITEM),id:t.id}));S.items=[];
 try{const K=await Promise.race([db(s=>s.getAllKeys()),new Promise((_,n)=>setTimeout(n,1500))]);for(const k of K)if(String(k).startsWith('ft:'))try{await addFont(await db(s=>s.get(k)))}catch{}}catch{}histUI();let old,fs,fb,ft,files=[];try{[old,fs,fb,ft,...files]=await Promise.race([Promise.all(['art','song','bg','tex',...want.map(t=>'it:'+t.id)].map(k=>db(s=>s.get(k)))),new Promise((_,n)=>setTimeout(n,2500))])}catch{}
 for(const[k,f] of[['bg',fb],['own',ft]])if(f)try{IM[k]=await pic(f)}catch{}thumb();
 const sample=async()=>{const im=new Image();im.src=SKULL;await im.decode();const A=picAsset(im,im.naturalWidth,im.naturalHeight,'Sample skull');A.sample=true;return A};
 for(const[i,t] of want.entries())try{if(t.kind==='text')AS.set(t.id,txtAsset());else if(t.kind==='shape')AS.set(t.id,shapeAsset(t.shp));else if(t.id==='sample')AS.set(t.id,await sample());else if(files[i])AS.set(t.id,await open(files[i]));else continue;S.items.push(t)}catch{}
 const empty=Array.isArray(sv?.items)&&!sv.items.length;if(!S.items.length&&old&&!want.length&&!empty)try{const A=await open(old);AS.set('old',A);S.items=[{...ITEM,...A.auto,id:'old'}];db(s=>s.put(old,'it:old')).catch(()=>{})}catch{}
 if(!S.items.length&&!empty){const A=await sample();AS.set('sample',A);S.items=[{...ITEM,...A.auto,id:'sample'}]}
 myShow();sel=S.items[0]?.id;if(S.sound!=='beat'||fs)if(fs)try{await loadSong(fs);remember(fs,SRC.song)}catch{}
 await pickSound(S.sound,true);sync();prev();requestAnimationFrame(tick);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setPlay(true);
 for(const t of S.items){const A=AS.get(t.id);if(A.vid)clip(t.id);else if(t.cut==='face'||t.cut==='subject')cutNow(t.id)}
 db(s=>{const q=s.getAllKeys();q.onsuccess=()=>{for(const k of q.result)if(String(k).startsWith('it:')&&!S.items.some(t=>'it:'+t.id===k))s.delete(k)}}).catch(()=>{})}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));if(hot?.ready)hot.ready(start);else start(hot?.data);
}

'use strict';

const {nodes,eras,books,pics}=lib;
const colors={c:'#795277',p:'#265b49',h:'#96612d',l:'#934b40',m:'#435d80'};
const categories={p:'哲学',c:'政治哲学',h:'历史',l:'文学',m:'音乐',x:'异地对读'};
const icons={
 c:'<path d="M12 3v17M6 21h12M8 18h8M3.5 6.2q4 0 8.5-2 4.5 2 8.5 2M5.25 6.3l-3.4 7h6.8l-3.4-7M18.75 6.3l-3.4 7h6.8l-3.4-7M1.9 13.3q3.35 5 6.7 0m6.8 0q3.35 5 6.7 0"/><circle cx="12" cy="3.7" r="1.2"/>',
 search:'<circle cx="10.4" cy="10.4" r="6.7"/><path d="m16 16 5 5"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
 book:'<path d="M2 4.5Q7 3 12 6v15Q7 18 2 19.5zM22 4.5Q17 3 12 6v15Q17 18 22 19.5z"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9a2.84 2.84 0 1 1 4.7 2.1Q12 12.5 12 14m0 3v.12"/>',
 p:'<path d="M3 21h18M5 18h14M6 15v-5m4 5v-5m4 5v-5m4 5v-5M2 7l10-5 10 5H2Z"/>',
 h:'<path d="M2.5 4h14a3 3 0 0 1 3 3v12m-14-1V7a3 3 0 0 0-3-3 2 2 0 0 0 0 4H5m.5 8H16a2.5 2.5 0 1 0 5 0h-5m-10.5 0a2.5 2.5 0 0 0 0 5h13M9 8h7M9 12h5"/>',
 l:'<path d="M3 21 17 7m-8 9-2-1C4 9 14 3 21 3Q20 14 13 16Z M13 11h5m-7-5v7"/>',
 m:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.3" transform="rotate(-22 6 18)"/><ellipse cx="18" cy="16" rx="3" ry="2.3" transform="rotate(-22 18 16)"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 next:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
 pointer:'<path d="m8 8 13 4-6 2 4 5-2 2-5-5-1 5L8 8Zm-4-4 1 1M9 1v2M2 9h2m8-4 2-2M5 13l-2 2"/>',
 path:'<path d="M3 18h3c7 0 5-12 12-12h3m-4-4 4 4-4 4M4 6h2c2 0 3 1 4 2m4 8c1 1 1 2 4 2h3m-4-4 4 4-4 4"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m-6 12h6v-6M9 21H3v-6"/>',
 ext:'<path d="M13 4h7v7m0-7L10 14M9 5H4v15h15v-5"/>',
 play:'<path d="M6 4Q6 2 8 3l13 8q1.5 1 0 2L8 21q-2 1-2-1Z" stroke="none" fill="currentColor"/>',
 pause:'<path stroke-width="4.4" d="M8 5v14M16 5v14"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3Zm12-1a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6"/>',
 repeat:'<path d="M3 11V8q0-3 3-3h14m-4-3 4 3-4 3M21 13v3q0 3-3 3H4m4-3-4 3 4 3"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 flower:'<path d="M4 19Q8 8 19 5M6 15Q0 9 8 5Q11 10 6 15m6-5Q16 0 22 3q-1 7-10 7m-5 5q7-5 12-1-3 6-12 1"/>'
};
const $=id=>document.getElementById(id);
const ic=n=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const two=n=>String(n).padStart(2,'0');
const uniqueId=Object.fromEntries(nodes.map((v,i)=>[v.k,i]));
const findNode=k=>nodes[uniqueId[k]];
const ref=(label,url)=>'<a href="'+esc(url)+'" target="_blank" rel="noreferrer noopener">'+esc(label)+ic('ext')+'</a>';
const fileData=code=>mediaFiles[code]||'';
const photo=(n,d)=>n.fig[d]?fileData(n.fig[d].key):'';
const img=(n,d,cls='',alt='',pos='')=>photo(n,d)?'<img class="'+cls+'" alt="'+esc(alt)+'" data-res="'+n.fig[d].key+'" draggable="false" '+(pos?'style="object-position:'+pos+'"':'')+'>':'';
function showPhotos(host){for(let photo of host.querySelectorAll('img[data-res]')){if(!photo.hasAttribute('src'))photo.src=fileData(photo.dataset.res)}}
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
const sizeFor=()=>document.documentElement.clientWidth;
const isTouch=()=>sizeFor()<=730;
const smooth=()=>motion.matches?'instant':'smooth';
const navKeys=['p','c','h','l','m'];
const civicList=[...nodes].sort((a,b)=>a.civic.order-b.civic.order);
const political=lib.politics;
const rawhash=decodeURI_safe(location.hash.slice(1).split('/')[0]);
function decodeURI_safe(s){try{return decodeURIComponent(s)}catch{return ''}}
let current=Object.hasOwn(uniqueId,rawhash)?uniqueId[rawhash]:3,mode='p',bookEra=0,activeArea='catalog';
const extraList=nodes.filter(n=>n.echo);
let isExtra=false;
let trail=null;
const board=$('board'),reader=$('reader'),library=$('library'),light=$('lightbox');
const get=()=>nodes[current];
const capDate=s=>/世纪|年代|年$/.test(s)?s:s+'年';
const axes=()=>sizeFor()<=460?1:sizeFor()<=855?2:sizeFor()>=1510?4:3;
const peopleLabel=n=>/派$/.test(n.name)?n.name:n.name;
const asList=(a,fn)=>a.map(fn).join('');
const compact=(s,max)=>s.length<=max?s:s.slice(0,max-1)+'…';
function shadeDown(){return 'background-color:'+colors[mode]}
for(const el of document.querySelectorAll('[data-ic]'))el.outerHTML=ic(el.dataset.ic);
function closeDlg(x){if(x===reader){audioStop();trail=null}if(x.open)x.close()}
for(const dlg of [reader,library,light]){
 dlg.querySelectorAll('[data-action="close"]').forEach(x=>x.onclick=()=>closeDlg(dlg));
 dlg.addEventListener('click',ev=>{if(ev.target===dlg||ev.target.id==='readerWall')closeDlg(dlg)});
 dlg.addEventListener('cancel',()=>{if(dlg===reader){audioStop();trail=null}});
}
function showDlg(el){if(!el.open)el.showModal()}
function searchScroll(element,container){if(!element)return;const rect=element.getBoundingClientRect(),rect2=container.getBoundingClientRect();if(rect.left<rect2.left||rect.right>rect2.right)container.scrollTo({left:container.scrollLeft+rect.x-rect2.x-(rect2.width-rect.width)/2,behavior:smooth()})}
function guilloche(base,rad,count,bump,twist=0){
 let line=[];
 for(let i=0;i<=360;i++){
  let ang=i*Math.PI/180,t=ang*count+twist,r=rad+Math.cos(t)*bump;
  line.push((i?'L':'M')+(base+r*Math.sin(ang)).toFixed(2)+' '+(base-r*Math.cos(ang)).toFixed(2))
 }
 return line.join('')+'Z'
}
function instrument(large=false){
 let art='<svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">';
 art+='<circle cx="80" cy="80" r="76" fill="currentColor" opacity=".034" stroke="none"/><g opacity=".45" stroke-width=".65"><circle cx="80" cy="80" r="75"/><circle cx="80" cy="80" r="70.5"/><circle cx="80" cy="80" r="67.5" stroke-dasharray="1 4"/>';
 if(large)art+='<path d="'+guilloche(80,65,60,5)+'"/><path d="'+guilloche(80,65,60,5,Math.PI)+'"/>';
 for(let i=0;i<24;i++)art+='<path d="M80 5v4" transform="rotate('+i*15+' 80 80)"/>';
 art+='</g><g fill="currentColor" stroke="none"><path d="M80 3l3 5-3 5-3-5Zm0 144 3 5-3 5-3-5ZM4 80l5-3 5 3-5 3zm142 0 5-3 5 3-5 3Z"/></g>';
 art+='<g stroke-width="1.7"><path d="M41 43h78M41 47h78M46 42v6m4-6v6m60-6v6m4-6v6"/>';
 for(let side of [-1,1]){
  art+='<g transform="translate(80 0) scale('+side+' 1)"><path fill="currentColor" fill-opacity=".12" d="M0 118C24 119 36 112 39 97C43 81 26 64 25 48C24 35 34 27 42 33C47 39 39 43 36 39C33 35 39 34 39 37C35 33 30 41 32 50C35 67 52 80 47 99Q39 124 0 125"/><path d="M27 48C29 67 48 84 43 98Q40 111 26 116M17 118Q43 112 31 89Q30 86 27 83M16 108c19-4 17-17 9-21-4-3-8 3-4 5 4 2 5-4 2-3" stroke-width="1.05"/><path d="M0 119Q23 119 28 107Q12 110 0 104" fill="currentColor" fill-opacity=".12"/></g>'
 }
 art+='<path d="M64 101h32m-35 3h38m-43 25h48m-45-3 4-4m38 4-4-4M62 113q18 6 36 0"/><path d="m80 113 4-3-4-3-4 3Z" fill="currentColor"/></g>';
 for(let i=-3;i<=3;i++)art+='<path d="M'+(80+i*6)+' 37v5M'+(80+i*6)+' 47L'+(80+i*4)+' 101" stroke-width="1.1"/><circle cx="'+(80+i*6)+'" cy="37" r="1.2"/>';
 return art+'<path d="M22 64q16 20 2 34Q8 83 22 64m116 0q-16 20-2 34 16-15 2-34" opacity=".26" stroke-dasharray="1 3"/></svg>'
}
function plant(d,idx,base,sz,edge,phone,still){
 const signX=(d==='p'||d==='l')?-1:1,signY=(d==='l'||d==='m')?1:-1;
 const x=base[0],y=base[1],w=Math.abs(x-edge[0]),h=Math.abs(y-edge[1]);
 if(w<8||h<10)return '';
 const c=colors[d],u=phone?Math.max(.64,Math.min(1.12,Math.min(h/160,w/108))):Math.max(.59,Math.min(1.25,Math.min(h/167,w/124)));
 const a=(i=0)=>(.04+idx*.076+i).toFixed(3)+'s';
 const curve=(m,n,j=.85)=>'<path '+(still?'':'class="path-grow" pathLength="1" style="--delay:'+a(n)+'"')+' d="'+m+'" fill="none" stroke="'+c+'" stroke-width="'+(j*u).toFixed(2)+'" stroke-linecap="round"/>';
 const r=z=>Math.round(z*100)/100;
 const xy=(q,v)=>r(q*w)+' '+r(v*h);
 function leaf(q,s,angle,len,t,alpha=.75,wide=1){
  let b=len*.27*wide;
  return '<g transform="translate('+xy(q,s)+') rotate('+angle+') scale('+r(u)+')"><g '+(still?'':'class="bloom" style="--delay:'+a(t)+'"')+'><path d="M0 0Q'+r(len*.32)+' '+r(-b)+' '+len+' -.7Q'+r(len*.5)+' '+r(b*1.02)+' 0 0" fill="'+c+'" fill-opacity="'+alpha+'" stroke="'+c+'" stroke-width=".55"/><path d="M0 0Q'+r(len*.44)+' '+r(-b*.26)+' '+r(len*.9)+' -.8" stroke="#f8f4e4" fill="none" stroke-width=".65" opacity=".7"/></g></g>';
 }
 function berry(q,s,t,R=2.4,fill='#b69253'){
  return '<g transform="translate('+xy(q,s)+')"><g '+(still?'':'class="bloom" style="--delay:'+a(t)+'"')+'><circle r="'+r(u*R)+'" fill="'+fill+'"/></g></g>'
 }
 let o='<g transform="translate('+x+' '+y+') scale('+signX+' '+signY+')">';
 let main='M0 0C'+xy(.59,.14)+' '+xy(.28,.92)+' '+xy(1,1);
 if(phone)main='M0 0C'+xy(.68,.16)+' '+xy(.48,.8)+' '+xy(1,1);
 o+=curve(main,0,phone?1.68:2.26);
 if(phone){
  o+=curve('M'+xy(.604,.56)+' Q'+xy(.69,.72)+' '+xy(.97,.58),.31,1.1);
  o+=curve('M'+xy(.69,.72)+' Q'+xy(.67,.79)+' '+xy(.5,.91),.36,1.1);
  o+=leaf(.69,.63,-24,31,.45)+leaf(.81,.635,12,24,.5,.48)+leaf(.54,.445,37,31,.32)+leaf(.68,.72,17,27,.57,.63);
  o+=leaf(.58,.5,104,25,.4,.58)+leaf(.595,.839,98,24,.63,.66)+leaf(.865,.923,70,19,.72,.52);
  o+=berry(.96,.586,.64,2.6)+berry(.5,.91,.7,2.4)+berry(1,1,.76,3.2,c)
 }else{
  o+=curve('M'+xy(.378,.354)+' C'+xy(.5,.528)+' '+xy(.73,.46)+' '+xy(1.09,.58),.19,1.3);
  o+=curve('M'+xy(.549,.463)+' Q'+xy(.665,.503)+' '+xy(.825,.647),.32,.87);
  o+=curve('M'+xy(.67,.494)+' Q'+xy(.84,.493)+' '+xy(.987,.409),.37,.86);
  o+=curve('M'+xy(.602,.802)+' C'+xy(.36,.55)+' '+xy(.46,.895)+' '+xy(.154,1.148),.26,1.15);
  o+=curve('M'+xy(.417,.806)+' Q'+xy(.385,.995)+' '+xy(.465,1.107),.44,.85);
  o+=curve('M'+xy(.52,.66)+' Q'+xy(.666,.85)+' '+xy(.953,.79),.41,.84);
  o+=curve('M'+xy(.705,.879)+' Q'+xy(.57,1.04)+' '+xy(.698,1.244),.43,1);
  o+=curve('M'+xy(.725,.903)+' Q'+xy(.844,.976)+' '+xy(.931,1.103),.52,.78);
  o+=leaf(.44,.44,4,32,.22,.47)+leaf(.58,.477,-39,30,.35,.78)+leaf(.69,.506,34,33,.43,.6)+leaf(.845,.518,2,30,.52,.7)+leaf(.94,.447,-53,19,.59,.62);
  o+=leaf(.413,.814,124,37,.42,.68)+leaf(.36,.917,97,32,.51,.69)+leaf(.242,1.074,113,25,.59,.73)+leaf(.163,1.139,148,19,.72,.5);
  o+=leaf(.409,.951,57,28,.59,.43)+leaf(.503,.66,101,35,.36,.6)+leaf(.604,.733,0,29,.44,.73)+leaf(.716,.797,-30,35,.54,.55);
  o+=leaf(.646,.997,116,29,.51,.64)+leaf(.654,1.094,68,33,.67,.83)+leaf(.67,1.175,118,25,.71,.54)+leaf(.842,.977,7,26,.61,.65);
  o+=berry(1.092,.581,.58)+berry(.822,.649,.53,2.9)+berry(.996,.404,.64,1.8)+berry(.465,1.106,.66,2)+berry(.953,.791,.63,2.6)+berry(.699,1.244,.79,2.2)+berry(.93,1.107,.76,2.3);
  o+='<g transform="translate('+xy(1,1)+')"><g '+(still?'':'class="bloom" style="--delay:'+a(.73)+'"')+'><circle r="6" fill="#f8f6ef" stroke="'+c+'" stroke-width="1.25"/><circle r="2.9" fill="'+c+'"/></g></g>'
 }
 return o+'</g>'
}
function draw(still=false){
 const b=board.getBoundingClientRect(),w=b.width,h=b.height,phone=w<=850;
 if(!w||!h)return;
 const civ=$('sprig-c');
 if(civ){
  civ.style.removeProperty('--c-bump');
  if(phone){
   const bottomLimit=h*.5-($('axis').querySelector('.medal')?.offsetHeight||76)*.5-59;
   const upper=['p','h'].map(k=>$('sprig-'+k));
   upper.forEach(el=>el.classList.remove('tight'));
   if(w>675){
    const limit=bottomLimit-civ.offsetHeight-14;
    for(const el of upper)if(el.offsetTop+el.offsetHeight>limit)el.classList.add('tight');
   }
   const upperEnd=Math.max(...upper.map(el=>el.offsetTop+el.offsetHeight));
   const shift=Math.min(bottomLimit-civ.offsetTop-civ.offsetHeight,upperEnd+16-civ.offsetTop);
   if(shift>0)civ.style.setProperty('--c-bump',shift+'px');
  }
 }
 let svg='';
 for(const [i,d] of navKeys.entries()){
  const el=$('sprig-'+d);if(!el)continue;
  if(d==='c'){svg+=civicVine(w,h,el,phone,still);continue}
  const left=d==='p'||d==='l',lower=d==='l'||d==='m';
  let x=left?el.offsetLeft+el.offsetWidth+16:el.offsetLeft-16,y=el.offsetTop;
  if(phone){
   x=left?el.offsetLeft+el.offsetWidth*.52:el.offsetLeft+el.offsetWidth*.48;
   if(!lower)x=w*(left?.165:.835);
   y=lower?el.offsetTop-7:el.offsetTop+el.offsetHeight+7
  }
  svg+=plant(d,i,[w*.5,h*.5+1],0,[x,y],phone,still);
 }
 $('tree').setAttribute('viewBox','0 0 '+w+' '+h);$('tree').innerHTML=svg
}
function chip(d,sub){return '<span class="rubric"><b>'+ic(d)+categories[d]+'</b>'+(sub?'<span class="stick"></span><span class="sub">'+esc(sub)+'</span>':'')+'</span>'}
function nodeTile(n,d,i,still){
 if(d==='c')return civicTile(n,still);
 let [date,title,kind,brief,txt]=n[d],picture='';
 if(d==='p'){title=n.ask;kind=n.topic}
 if(d==='h'||d==='l'){
  picture='<span class="visualMini '+(d==='h'?'land':'sitter')+'">'+img(n,d,'photo')+'</span>';
  if(d==='h')kind=date;
 }
 if(d==='m')picture='<span class="visualMini music-mini">'+instrument()+'<span class="play-seal">'+ic('play')+'</span></span>';
 const tip=categories[d]+' · '+title+(d==='m'?'，打开并播放':'，展开阅读');
 let brief0=brief;
 if(d!=='p'){
  let first=brief.split(/(?<=。|！|？)/u)[0];if(first.length>=18&&first.length<=58)brief0=first;else if(brief.length>=51)brief0=date
 }
 return '<button id="sprig-'+d+'" type="button" class="sprig '+(still?'':'fresh')+'" style="--delay:'+(i*.095+.31)+'s" data-d="'+d+'" aria-label="'+esc(tip)+'" aria-haspopup="dialog">'+picture+'<span class="entry">'+chip(d,kind)+'<span class="tit">'+esc(title)+'<span class="go">'+ic('next')+'</span></span><span class="brief">'+esc(brief0)+'</span></span></button>'
}
function branches(still){
 $('branches').innerHTML=asList(navKeys,(d,i)=>nodeTile(get(),d,i,still));
 showPhotos($('branches'));
 $('branches').querySelectorAll('button').forEach(el=>{el.onclick=()=>readNode(el.dataset.d)});
 draw(still)
}
let player=null,volume=.45,looping=true,unmuted=.45;
let keepReading=false;
function onTurnPage(n,d){
 if(!player)return;
 if(player._key!==n.k||!keepReading){audioStop();return}
 if(mode==='m'&&$('playerBox'))$('carryMusic').replaceChildren($('playerBox'),player._local);
 $('audioDock').hidden=d==='m';
}
$('dockToggle').onclick=()=>$('toggle')?.click();
$('dockStop').onclick=()=>{audioStop()};
$('dockInfo').onclick=()=>{if(player)readNode('m')};
const localMusic=new Map(),pickedTracks=new Map();
const clockText=s=>(Number.isFinite(s)?Math.floor(s/60)+':'+two(Math.floor(s%60)):'0:00');
function music(n){
 if(player&&player._key===n.k&&$('carryMusic').firstChild){
  $('audioDock').hidden=true;
  $('visual').replaceChildren($('carryMusic').firstChild);
  $('article').firstChild.appendChild(player._local);
  return
 }
 const list=n.tracks.slice();
 const home=localMusic.get(n.k);
 if(home)list.push(home);
 if(!list.length){$('visual').textContent='尚未装订音频';return}
 let i=pickedTracks.get(n.k)??0;if(!list[i])i=0;
 const active=list[i];
 const source=active.link?'<p>'+ref(active.ed,active.link)+'</p>':'';
 const tabs=list.length>1?'<div class="choice-list" aria-label="选择伴听音乐">'+asList(list,(t,j)=>'<button data-variant="'+j+'" aria-pressed="'+(i===j)+'">'+esc(t.short||t.kind)+'</button>')+'</div>':'';
 let bars=asList([4,9,13,6,15,9,14,8,16,13,9,6,13,8,4],(b,j)=>'<i style="--b:'+b+'px;--t:-'+((j*.42)%1).toFixed(2)+'s"></i>');
 $('visual').innerHTML='<div class="player" id="playerBox"><div class="disc">'+instrument(true)+'</div><div class="kind">'+esc(active.kind)+'</div><h3>'+esc(active.title)+'</h3><p class="desc">'+esc(active.note)+'</p>'+tabs+
 '<div class="ctrl"><button class="round" id="toggle" aria-label="播放">'+ic('play')+'</button><button id="muter" aria-label="静音">'+ic('volume')+'</button><input type="range" id="vol" min="0" max="100" step="1" value="'+Math.round(volume*100)+'" aria-label="音乐音量"><button id="repeat" aria-pressed="'+looping+'" aria-label="循环播放">'+ic('repeat')+'循环</button></div>'+
 '<div class="seek"><output id="elapsed">0:00</output><input type="range" aria-label="播放进度" id="seek" min="0" max="1000" value="0" step="1"><output id="duration">0:00</output></div>'+
 '<div class="bars" aria-hidden="true">'+bars+'</div><div id="soundHint" role="status"></div></div>';
 const playerEl=$('playerBox');
 const keep=document.createElement('label');keep.className='keep-playing';
 keep.innerHTML='<input id="holdMusic" type="checkbox">读同一节点的其他分支时继续播放';
 const check=keep.firstChild;check.checked=keepReading;
 check.onchange=()=>{keepReading=check.checked};
 playerEl.appendChild(keep);
 if(active.link){
  const p=document.createElement('div');p.className='file-link';p.innerHTML=source;playerEl.appendChild(p)
 }
 const a=new Audio();a.preload='auto';a.loop=looping;a.volume=0;
 player=a;a._key=n.k;
 $('audioDock').hidden=true;
 $('dockInfo').querySelector('span').textContent=active.title;
 const media=active.src||fileData(active.id);
 // Local files already support seeking. On HTTP, read only the selected clip
 // into a blob so duration and scrubbing also work without byte-range support.
 if(active.src||location.protocol==='file:')a.src=media;
 let loading;
 async function loadClip(){
  a._request=new AbortController();
  const response=await fetch(media,{signal:a._request.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const clip=await response.blob();
  if(player===a){
   a._clipUrl=URL.createObjectURL(clip);
   a.src=a._clipUrl;
  }
 }
 function render(){
  if(player!==a)return;
  const playing=!a.paused&&!a.ended;
  playerEl.classList.toggle('playing',playing);
  $('dockToggle').innerHTML=ic(playing?'pause':'play');
  $('dockToggle').setAttribute('aria-label',playing?'暂停音乐':'继续播放音乐');
  $('toggle').innerHTML=ic(playing?'pause':'play');$('toggle').setAttribute('aria-label',playing?'暂停':'播放');
  $('muter').innerHTML=ic(!volume?'mute':'volume');$('muter').setAttribute('aria-label',!volume?'打开声音':'静音');
  $('vol').value=Math.round(volume*100);
  $('vol').setAttribute('aria-valuetext',Math.round(volume*100)+'%');
  $('repeat').setAttribute('aria-pressed',a.loop)
 }
 function sync(){
  if(player!==a)return;const dur=a.duration;
  $('elapsed').textContent=clockText(a.currentTime);$('duration').textContent=clockText(dur);
  if(!Number.isFinite(dur)||dur<=0)return;
  $('seek').value=Math.round(a.currentTime*1000/dur);
  $('seek').setAttribute('aria-valuetext',clockText(a.currentTime)+' / '+clockText(dur))
 }
 async function play(){
  try{
   if(!media)throw Error('empty');
   if(!a.src){
    $('soundHint').textContent='正在加载伴听…';
    await (loading??=loadClip());
    if(player!==a)return;
   }
   $('soundHint').textContent='';a.volume=0;
   await a.play();if(player===a){fade(a,volume,640);render()}
  }catch(e){
   if(player!==a||e.name==='AbortError')return;
   loading=null;
   $('soundHint').textContent=!a.src?'音频加载失败，请检查网络后按播放键重试。':e.name==='NotAllowedError'?'请按播放键开启声音。':'浏览器无法解码这段音频，请改选另一首或本机文件。';render()
  }
 }
 for(const ev of ['play','pause','playing','ended'])a.addEventListener(ev,render);
 for(const ev of ['loadedmetadata','durationchange','timeupdate','seeked'])a.addEventListener(ev,sync);
 $('seek').oninput=ev=>{if(isFinite(a.duration))a.currentTime=ev.target.value*a.duration/1000;sync()};
 $('toggle').onclick=()=>{if(a.paused||a.ended)play();else{clearInterval(a._timer);a.pause();render()}};
 $('muter').onclick=()=>{if(volume){unmuted=volume;volume=0}else volume=unmuted||.45;clearInterval(a._timer);a.volume=volume;render()};
 $('vol').oninput=ev=>{clearInterval(a._timer);volume=Number(ev.target.value)/100;if(volume)unmuted=volume;a.volume=volume;render()};
 $('repeat').onclick=()=>{looping=!a.loop;a.loop=looping;render()};
 document.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>{if(+b.dataset.variant===i)return;pickedTracks.set(n.k,+b.dataset.variant);audioStop();music(n)});
 const related=document.createElement('details');related.className='custom';related.innerHTML='<summary>用自己的录音伴读</summary><p>可为这一枝选择本机音频。仅本次打开期间有效，文件留在你的设备上。</p><input type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac" hidden id="pickSong"><button class="readmore" id="chooseFile">'+ic('plus')+'选择音频</button>'+(home?'<button id="removeFile" class="readmore">移除本机音频</button>':'');
 $('article').querySelector('.custom')?.remove();$('article').firstChild.appendChild(related);
 a._local=related;
 $('chooseFile').onclick=()=>$('pickSong').click();
 const addSong=$('pickSong');addSong.onchange=()=>{
  const f=addSong.files[0];if(!f||player!==a)return;
  if(home)URL.revokeObjectURL(home.src);
  localMusic.set(n.k,{src:URL.createObjectURL(f),id:'local',kind:'本机音频',title:f.name,note:'仅此节点使用，关闭网页后失效。'});
  pickedTracks.set(n.k,n.tracks.length);audioStop();music(n)
 };
 if(home)$('removeFile').onclick=()=>{audioStop();URL.revokeObjectURL(home.src);localMusic.delete(n.k);pickedTracks.delete(n.k);music(n)};
 render();play()
}
function fade(a,target,ms,callback){
 clearInterval(a._timer);
 const start=performance.now(),v=a.volume;
 const step=()=>{
  let k=Math.min(1,(performance.now()-start)/ms);if(document.hidden)k=1;
  a.volume=Math.min(1,Math.max(0,v+(target-v)*(.5-.5*Math.cos(Math.PI*k))));
  if(k>=1){clearInterval(a._timer);if(callback)callback()}
 };
 a._timer=setInterval(step,25);step()
}
function audioStop(){
 $('audioDock').hidden=true;$('carryMusic').replaceChildren();
 const a=player;if(!a)return;player=null;
 a._request?.abort();
 const end=()=>{
  clearInterval(a._timer);a.pause();a.removeAttribute('src');a.load();
  if(a._clipUrl)URL.revokeObjectURL(a._clipUrl);
 };
 if(a.paused||!a.volume||document.hidden)end();else fade(a,0,260,end)
}
window.addEventListener('pagehide',()=>{if(player){clearInterval(player._timer);player.pause()}})
function credit(n,d,full=false){
 const obj=n.fig[d];if(!obj)return '';
 const photoData=pics[obj.key];let by=photoData.artist;
 const licence=photoData.lic==='Public domain'?'公有领域':photoData.lic==='No restrictions'?'未发现版权限制':photoData.lic==='Copyrighted free use'?'自由使用许可':photoData.lic;
 const rules=/^https?:\/\//.test(photoData.terms)?ref(licence,photoData.terms):esc(licence);
 return '<figcaption>'+esc(obj.cap)+'<span class="credit">'+esc(full?by:compact(by,65))+' · '+rules+' · '+ref(full?photoData.file:'图源',photoData.via)+'</span></figcaption>'
}
let currentArt;
function seeFull(){
 const n=get(),art=currentArt;if(!n.fig[art])return;
 $('artwork').innerHTML=img(n,art,'',n.fig[art].cap)+credit(n,art,true);showPhotos($('artwork'));showDlg(light);
 $('artwork').querySelector('img').onclick=()=>closeDlg(light)
}
function seeImage(n,d){
 const scene=d==='h';
 if(isExtra)d='x';
 reader.classList.toggle('has-scene',scene);
 if(scene)$('readerWall').style.setProperty('--image','url("'+photo(n,d)+'")');
 else $('readerWall').style.removeProperty('--image');
 $('visual').className=d==='m'?'soundscape':'';
 if(d==='m'){music(n);return}
 if(!n.fig[d]){$('visual').textContent='图版待装订';return}
 const choices=n.portraits?.[d];
 const tabs=choices?'<div id="figures" aria-label="切换人物像">'+asList(choices,([art,name])=>'<button data-portrait="'+art+'" aria-pressed="'+(art===d)+'">'+esc(name)+'</button>')+'</div>':'';
 $('visual').innerHTML='<figure class="picture'+(choices?' many':'')+'"><button class="zoom" aria-label="放大图版并查看完整图注"><span class="enlarge round">'+ic('expand')+'</span></button>'+tabs+'</figure>';
 const figure=$('visual').querySelector('figure');
 function switchArt(which){
  currentArt=which;
  figure.querySelector('img')?.remove();
  figure.querySelector('figcaption')?.remove();
  figure.querySelector('.zoom').insertAdjacentHTML('afterbegin',img(n,which,'',n.fig[which].cap));
  figure.insertAdjacentHTML('beforeend',credit(n,which));
  for(const a of figure.querySelectorAll('[data-portrait]'))a.setAttribute('aria-pressed',a.dataset.portrait===which);
  showPhotos(figure)
 }
 for(const btn of figure.querySelectorAll('[data-portrait]'))btn.onclick=()=>switchArt(btn.dataset.portrait);
 switchArt(d);
 $('visual').querySelector('.zoom').onclick=seeFull
}
const skChap=ch=>ch==='补'?'此题为扩展阅读':('主题参照希尔贝克、伊耶《西方哲学史》英文版第'+ch.replaceAll(',','、')+'章');
function readBody(n,d){
 if(isExtra)return extraBody(n);
 if(d==='c')return civicBody(n);
 const [when,title,tag,summary,more]=n[d],e=eras[n.e];
 const pair=findNode(n.link[0]);
 const title0=d==='p'?n.thinker:title;
 let pre=d==='p'?capDate(n.year)+' · '+e[1]:when;
 let head='<div class="pre">'+esc(pre)+'<em>'+esc(tag)+'</em></div><h2 id="reading-title">'+esc(title0)+'</h2>';
 if(d==='p')head+='<h3>'+esc(n.ask)+'</h3>';
 let body='<p class="lead">'+esc(summary)+'</p><p>'+esc(more)+'</p>';
 if(d==='m')body+='<section class="listen"><b>'+ic('m')+'听这一段</b><p>'+esc(n.listen)+'</p></section>';
 if(d==='p'){
  body+='<p class="work">'+ic('book')+'<span>'+esc(n.book)+'</span></p>';
  if(n.more)body+='<details class="follow"><summary>再问一步</summary><h3>'+esc(n.more[0])+'</h3><p>'+esc(n.more[1])+'</p></details>';
  if(n.science){
   const [chapter,ask,text,source,url]=n.science;
   body+='<details class="parallel"><summary>'+esc(ask)+'</summary><p>'+esc(text)+'</p><p class="source-small">对读希尔贝克、伊耶英文版第'+esc(chapter)+'章<br>'+ref(source,url)+'</p></details>'
  }
 }else body+='<button class="work to-thought" id="ideaJump">'+ic('p')+'<span>回到'+esc(n.name)+'的提问<br>'+esc(n.ask)+'</span>'+ic('next')+'</button>';
 if(d==='p')body+=civicIntro(n);
 if(n.echo?.d===d)body+='<button id="altPlace" class="inlink"><b>'+ic('flower')+'异地对读 · '+esc(n.echo.area)+ic('next')+'</b><span>'+esc(n.echo.title)+'</span></button>';
 let foot='<button class="inlink" id="through"><b>'+ic('path')+'循着问题去读 · '+esc(pair.name)+ic('next')+'</b><span>'+esc(n.link[1])+'</span></button>';
 let reading='<details class="sources"><summary>原典、资料与延伸阅读</summary><p>'+esc(n.book)+'。'+esc(skChap(n.chap))+'。</p><ul class="refs">'+asList(n.refs,([t,url])=>'<li>'+ref(t,url)+'</li>')+'</ul><button id="bookroute" class="readmore">'+ic('book')+'对照本时期的八部读本'+ic('next')+'</button></details>';
 return '<div>'+head+body+foot+reading+'</div>'
}
function readNode(d){
 const n=get();
 if(d==='x'&&!n.echo||d!=='x'&&!navKeys.includes(d))return;
 isExtra=d==='x';
 if(isExtra)d=n.echo.d;
 onTurnPage(n,d);
 mode=d;reader.setAttribute('data-d',d);
 $('modes').innerHTML=asList(navKeys,key=>'<button data-d="'+key+'" aria-pressed="'+(key===mode)+'">'+ic(key)+categories[key]+'</button>');
 $('modes').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{if(btn.dataset.d!==mode||isExtra){readNode(btn.dataset.d);$('modes').querySelector('[aria-pressed=true]').focus({preventScroll:true})}});
 $('article').innerHTML=readBody(n,d);
 bindCivic(n,d);
 if(trail&&trail.sequence.steps[trail.at][1]===(isExtra?'x':mode)){
  const advice=document.createElement('div');
  advice.className='trail-tip';
  advice.innerHTML='<b>'+ic('path')+esc(trail.sequence.title)+' · '+two(trail.at+1)+'</b>'+esc(trail.sequence.steps[trail.at][2]);
  $('article').firstChild.prepend(advice)
 }
 reader.setAttribute('aria-labelledby','reading-title');
 if($('through'))$('through').onclick=()=>{closeDlg(reader);goTo(uniqueId[n.link[0]])};
 if($('ideaJump'))$('ideaJump').onclick=()=>readNode('p');
 if($('altPlace'))$('altPlace').onclick=()=>readNode(isExtra?mode:'x');
 if($('bookroute'))$('bookroute').onclick=()=>openLibrary('books',n.e);
 if($('extraShelf'))$('extraShelf').onclick=()=>openLibrary('places');
 const all=isExtra?extraList:mode==='c'?civicList:nodes,idx=all.indexOf(n);
 const label=a=>isExtra?compact(a?.echo.area||'',7):mode==='c'?a?.civic.short:a?.name;
 $('rPrev').disabled=idx===0;$('rNext').disabled=idx===all.length-1;
 $('rPrev').innerHTML=ic('left')+esc(label(all[idx-1])||'起点');
 $('rNext').innerHTML=esc(label(all[idx+1])||'终点')+ic('right');
 $('rPos').innerHTML=two(idx+1)+' / '+all.length+'<span>'+(isExtra?'异地对读':mode==='c'?'政治哲学':esc(eras[n.e][1]))+'</span>';
 if(trail)routeFooter();
 showDlg(reader);seeImage(n,d);
 $('sheet').scrollTop=0;$('article').scrollTop=0;$('visual').scrollTop=0;
}
function readStep(sign){
 if(trail){followRoute(trail.id,trail.at+sign);return}
 if(mode==='c'&&!isExtra){const target=civicList[civicList.indexOf(get())+sign];if(target)switchToCivic(target.k);return}
 if(isExtra){
  let target=extraList[extraList.indexOf(get())+sign];
  if(target){goTo(uniqueId[target.k]);readNode('x')}
  return
 }
 const n=current+sign;
 if(n<0||n>=nodes.length)return;goTo(n);readNode(mode)
}
$('rPrev').onclick=()=>readStep(-1);$('rNext').onclick=()=>readStep(1);
$('rPos').onclick=()=>openLibrary(trail?'routes':isExtra?'places':mode==='c'?'civic':'catalog');
reader.addEventListener('close',()=>{if(reader.open)return;audioStop();$('readerWall').style.removeProperty('--image');$('visual').replaceChildren();$('article').replaceChildren()});
light.addEventListener('close',()=>{$('artwork').replaceChildren()});
const bKeys='ppllhhmm';
const overviewText='从希尔贝克与肯尼的哲学史出发，沿着各时期的历史与作品往外读。分期依据公开目录和出版说明，节点文字为独立编写。各个节点附有可核读的原典或专题入口。';
function periodPicker(v){
 return '<div class="choices" aria-label="按时代选择">'+asList(eras,(a,i)=>'<button data-era="'+i+'" aria-pressed="'+(i===v)+'">'+a[1]+'</button>')+'</div>'
}
function showBooks(e){
 bookEra=e;const era=eras[e];
 const content='<p class="guide-intro">'+overviewText+' <button class="readmore" data-books-c>跳到政治哲学书目'+ic('next')+'</button></p>'+periodPicker(e)+'<h3 class="era-title"><small>'+esc(era[1])+'</small>'+esc(era[3])+'</h3><p class="guide-intro">'+esc(era[4])+'</p>';
 $('shelves').innerHTML=content+asList(books,([title,author,summary,links],i)=>{
  const chapter=i===0?'英文版第'+era[5]+'章，按主题对读':era[5+i];
  return '<section data-d="'+bKeys[i]+'" class="bk"><h3>'+ic(bKeys[i])+'《'+esc(title)+'》</h3><span class="who">'+esc(author)+'</span><p>'+esc(summary)+'</p><div class="route">'+esc(chapter)+'</div><div class="book-links">'+asList(links,r=>ref(...r))+'</div></section>'
 })+'<p class="guide-intro" style="margin-top:24px">版本之间可能存在分卷、译名和年代差异。章次用于定位主题。个别人物和作品来自补充材料，未必在所列章节中出现。外部资料需联网查看。</p>'+civicBooks(e);
 $('shelves').querySelector('[data-books-c]').onclick=()=>$('civicShelf').scrollIntoView({block:'start'});
 $('shelves').querySelector('[data-to-civic]').onclick=()=>openLibrary('civic',-1);
 for(const btn of $('shelves').querySelectorAll('[data-era]'))btn.onclick=()=>{showBooks(+btn.dataset.era);$('shelves').scrollTop=0}
}
function indexList(){
 return periodPicker(get().e)+asList(eras,(era,i)=>{
  return '<section id="chap-'+i+'"><h3 class="era-title"><small>'+two(i+1)+' / '+esc(era[2])+'</small>'+esc(era[1])+' · '+esc(era[3])+'</h3>'+asList(nodes.filter(n=>n.e===i),n=>'<button class="map-row" data-jump="'+n.k+'" '+(get()===n?'aria-current="step"':'')+'>'+tinyFace(n,'p')+'<time>'+esc(n.year)+'</time><b>'+esc(n.name)+'</b><span>'+esc(n.topic)+'</span>'+ic('right')+'</button>')+'</section>'
 })
}
function scrollHere(i){
 const shelves=$('shelves'),target=$('chap-'+i);
 shelves.scrollTop=target.getBoundingClientRect().top-shelves.getBoundingClientRect().top+shelves.scrollTop-9;
}
function helpList(){
 return '<p class="guide-intro">把时间轴当作一份可以交叉翻阅的读书笔记。从古希腊的自然研究，一路读到21世纪初的气候正义与政治秩序。主轴按西方哲学问题的提出或发表时间排序，支线连接政治哲学、世界历史、世界文学和西方音乐。</p>'+
  '<p class="guide-intro">'+ref('图版与伴听来源','sources.html')+'</p>'+
 [['p','点年代，枝叶从主轴展开','点击时间轴上的人名、年代或圆点。中心人物像可以重看枝叶生长。点任意一枝读全文，点大图可放大。上方切换时代，底部的关联问题会跨越年代。','年距经过压缩。节点等距排列，彼此间隔不代表实际年数。横轴数字省略“年”，带“前”的为公元前。作品的取材、创作与出版时间另标。'],
 ['c','政治哲学可以单独连续读','点紫色的天平进入政治哲学，或从目录里的“政治哲学”按专门的年代顺序阅读。页脚左右箭头沿政治著作和问题的次序移动。上方标签仍指向同一主轴节点的历史、文学和音乐。','政治哲学与主轴人物有时不同，分别标注作品和争议的年代。新目录顶部可直接比较福山与亨廷顿。带第二张人物像的章节，展开反问还会切换到另一张图。'],
 ['h','把历史放回思想的处境','人物所处的制度、战争、技术与日常生活，能帮助理解一个问题为什么会出现。遇到后来的事件，正文会说明它和著作的先后。一幅后世的历史画反映了画家的理解。','图版来自维基共享资源。点图可放大并查看作者、来源与许可。部分头像为后世摹绘，佚名作者用手稿等相关文物代替。图片沿用原版文件，版面缩放与取景不改变原件。'],
 ['l','沿着关系读，留意箭头的方向','直接影响可以是作家读过某部哲学著作，也可以是哲学家从一出悲剧、一首诗得到启发。标有“对读”的案例是用一个问题照看另一件作品，不据此认定作者之间有过交往。','点击“书目”可按时期查看八部读本和政治哲学的补充书目。节点里的“原典、资料与延伸阅读”列出核读材料，部分外部链接只开放摘要或目录。'],
 ['m','点开音乐才会发声','第一次打开页面保持安静。点音乐后，播放器显示实际曲目、来源和音量。你可以暂停、拖动进度、关闭循环或换成本机音频。勾选“读同一节点的其他分支时继续播放”，可以边听边读同一位思想家的历史与作品。换到下一站或关闭阅读，音乐会淡出。','公版谱例按老谱用合成音色演奏，保留的声部和简化处见播放器。对照曲用于比较，原创段落用于听取风格。另有音程、音阶与和声等听辨练习。本机录音仅在本次打开期间有效。'],
 ['path','在目录里换一种读法','“问题路线”把几段相关的阅读按提问串起来。选中其中一节后，用页脚箭头接着读。点中间的进度，可以换路线或回到七十个节点的目录。','“异地对读”收录世界其他地区的处境和作品。它们依附在思想节点旁，具体的事件或作品年代另标，不能据此推断影响关系。'],
 ['flower','在键盘上漫游','用 ← 和 → 顺着时间阅读。点“查找”或按 / 可输入人名、作品、事件或概念。按 Esc 返回上一层。小屏幕可以左右滑动时代栏与时间轴。','图版和音乐按需加载。网页地址末尾的编号对应当前思想节点，便于收藏。']].map(([d,t,a,b])=>'<section class="guide-section" data-d="'+d+'"><h3>'+ic(d)+t+'</h3><p>'+a+'</p><p><small>'+b+'</small></p></section>').join('')
}
function choose(k,d){
 closeDlg(library);
 if(reader.open)closeDlg(reader);
 trail=null;
 goTo(uniqueId[k]);if(d)readNode(d)
}
function setupJump(){
 $('shelves').querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{
  const keys=activeArea==='search'?$('q').value.trim().split(/\s+/).map(matchText).filter(Boolean):[];
  choose(b.dataset.jump,b.dataset.d);
  if(!keys.length||!reader.open)return;
  const n=get(),key=keys[keys.length-1];
  if(mode==='c'&&!isExtra){
   const ask=$('article').querySelector('.challenge');
   const named=sitterTerms(key);
   const who=Array.from($('visual').querySelectorAll('[data-portrait]')).find(b=>{const label=matchText(b.textContent);return label.length>=2&&named.some(s=>s.length>=2&&(s.includes(label)||label.includes(s)))});
   if(who?.dataset.portrait==='c1'){who.click();return}
   if(ask&&(who?.dataset.portrait==='c0'||(!matchText([n.c[1],n.c[2],n.civic.ask].join(' ')).includes(key)&&matchText(ask.textContent).includes(key)))){
    ask.open=true;requestAnimationFrame(()=>ask.scrollIntoView({block:'nearest'}))
   }
  }
  if(mode==='p'&&!isExtra){
   const portrait=Array.from($('visual').querySelectorAll('[data-portrait]')).find(b=>{const v=matchText(b.textContent);return v.length>=2&&(v.includes(key)||key.includes(v))});
   portrait?.click();
   if(!matchText([n.thinker,...n.p,n.ask].join(' ')).includes(key)){
    const target=Array.from($('article').querySelectorAll('details')).find(d=>matchText(d.textContent).includes(key));
    if(target){target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'nearest'}))}
   }
  }
 });
}
function marked(s,q){
 s=String(s);
 const i=s.toLowerCase().indexOf(q.toLowerCase());
 if(i<0||!q)return esc(s);
 return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))
}
const names={A3:'Parmenides',A4:'Socrates Sophists',B2:'Marcus Aurelius Epictetus Seneca Stoics',C3:'Héloïse',D4:'Erasmus',H2:'William James',H3:'Nietzsche',I1:'Gottlob Frege Russell',I6:'Max Horkheimer',K4:'Martha Nussbaum',K6:'Peter Singer'};
const otherNames={thucydides:'修昔底德',aurelius:'马可奥勒留',polybius:'波利比乌斯',anselm:'安瑟尔谟',ockham:'奥卡姆',lascasas:'拉斯卡萨斯',smith:'斯密',madison:'麦迪逊',burke:'伯克',benjamin:'本雅明',berlin:'伯林',lipset:'利普塞特',nozick:'诺齐克',huntington:'亨廷顿',hegel:'黑格尔',said:'萨义德',nussbaum:'努斯鲍姆',schmitt:'施米特',ostrom:'奥斯特罗姆',fukuyama:'福山'};
const sitterTerms=key=>[key,...Object.entries(otherNames).filter(([alias])=>key.endsWith(alias)).map(([,name])=>name)];
const matchText=t=>String(t).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('拉摩','拉莫').replaceAll('亨庭顿','亨廷顿').replaceAll('弗兰西斯','弗朗西斯').replaceAll('诺奇克','诺齐克').replace(/[\s，。·－—／：《》「」•‧()（）?!？!.,\u2018\u2019'":-]/gu,'');
function doSearch(){
 const q=$('q').value.trim();let results=[];
 if(!q){
  $('shelves').innerHTML='<p class="guide-intro">可以检索五条线索的正文和标题。点击结果直接打开相应分支。</p><div class="choices">'+['福山','亨廷顿','政治哲学','柏拉图','黑格尔','自由','《神曲》','战争','爵士','贝多芬','萨义德','气候'].map(t=>'<button data-word="'+t+'">'+t+'</button>').join('')+'</div>';
  $('shelves').querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{$('q').value=b.dataset.word;doSearch()});
  $('resultCount').textContent='';return
 }
 const terms=q.trim().split(/\s+/).map(matchText).filter(Boolean);
 if(terms.length)for(let n of nodes)for(let d of n.x?[...navKeys,'x']:navKeys){
   const a=n[d],t=d==='p'?n.thinker+' · '+n.topic:d==='c'?n.civic.short+' · '+n.civic.ask:a[1];
   const sub=d==='p'?[n.name,n.ask,n.book,names[n.k],n.more?.join(' '),n.science?.slice(1,3).join(' ')].filter(Boolean).join(' '):d==='c'?['政治哲学',a[1],a[0],a[2],n.civic.work].join(' '):a[0]+' '+a[2];
   const head=matchText(t),strings=[t,...a,sub,n.fig[d]?.cap||'',n.alt[d]||'',d==='p'?Object.values(n.fig).map(r=>r.label||'').join(' '):'',d==='m'?n.tracks.map(t=>t.title).join(' ')+' '+n.listen:''];
   if(d==='c')strings.push(...n.civic.debate,...n.civic.across);
   const hay=matchText(strings.join(' '));
   if(!terms.every(q=>hay.includes(q)))continue;
   let score=terms.reduce((v,s)=>v+(head.includes(s)?8:matchText(sub).includes(s)?3:1),0);
   if(d==='c'&&terms.some(s=>s===matchText(n.civic.short)||s===matchText(n.c[1])))score+=3;
   if(d==='p'&&terms.some(s=>s===matchText(n.name)||s===matchText(n.thinker)))score+=6;
   if(d==='p'&&terms.some(s=>s.length>=2&&matchText(n.thinker).endsWith(s)))score+=2;
   if(d==='c'&&terms.some(s=>s.length>=2&&matchText(n.civic.debate[0]).includes(s)))score+=2;
   let match=strings.slice(1).find(s=>s&&s!==t&&s.toLowerCase().includes(q.toLowerCase()))||a[3];
   let pos=match.toLowerCase().indexOf(q.toLowerCase())-14;
   if(pos>0)match='…'+match.slice(pos);
   results.push({d,n,t,score,s:compact(match,57)})
 }
 results.sort((a,b)=>b.score-a.score);
 $('resultCount').textContent=results.length+' 条';
 $('shelves').innerHTML=asList(results,({n,t,s,d})=>'<button class="hit" data-jump="'+n.k+'" data-d="'+d+'">'+ic(d==='x'?'flower':d)+'<span><small>'+(d==='c'?esc(topicDate(n))+' · 主轴 '+esc(n.name):esc(n.year)+' · '+esc(n.name))+' · '+categories[d]+'</small><b>'+marked(t,q)+'</b><small>'+marked(s,q)+'</small></span>'+ic('next')+'</button>')||'<p class="guide-intro">没有匹配的条目。可试试姓氏、作品里的两个字或一个年代。</p>';
 if(terms.some(x=>/福山|亨廷顿|亨庭顿|huntington|fukuyama|文明冲突|历史终结/.test(x))){
  $('shelves').insertAdjacentHTML('afterbegin','<button id="searchPair"><span>'+ic('c')+'专题对读 · 福山与亨廷顿</span>'+ic('next')+'</button>');
  $('searchPair').onclick=()=>openLibrary('civic',-1);
  const pair=matchText(q);
  if(!results.length&&/福山|fukuyama/.test(pair)&&/亨廷顿|huntington/.test(pair)){
    $('shelves').querySelector('.guide-intro')?.remove();$('resultCount').textContent='1 个专题';
  }
 }
 $('shelves').scrollTop=0;setupJump()
}
function openLibrary(area,e=get().e){
 activeArea=area;$('libTitle').textContent=({search:'查找',catalog:'阅读目录',places:'阅读目录',routes:'阅读目录',civic:'阅读目录',guide:'如何读这部历史',books:'书目与导读'})[area];
 setIndexTools(area);
 library.querySelector('.libFind').hidden=area!=='search';showDlg(library);
 if(area==='catalog'){
  $('shelves').innerHTML=indexList();setupJump();showPhotos($('shelves'));
  $('shelves').querySelectorAll('[data-era]').forEach(b=>b.onclick=()=>scrollHere(+b.dataset.era));
 }else if(area==='civic')showCivic(e);
 else if(area==='places')showPlaces();
 else if(area==='routes')showRoutes();
 else if(area==='books')showBooks(e);
 else if(area==='guide')$('shelves').innerHTML=helpList();
 else{$('q').value='';doSearch();$('q').focus({preventScroll:true})}
 $('shelves').scrollTop=0;
 if(area==='catalog'&&e)scrollHere(e);
 if(area==='civic'&&e!==-1&&mode==='c'&&reader.open)$('shelves').querySelector('.c-entry[aria-current]')?.scrollIntoView({block:'center'});
 if(area==='places'&&isExtra&&reader.open)$('shelves').querySelector('[aria-current]')?.scrollIntoView({block:'center'});
 if(area==='routes'&&trail)$('shelves').querySelector('[aria-current]')?.scrollIntoView({block:'center'})
}
$('q').addEventListener('input',doSearch);
$('q').addEventListener('keydown',ev=>{
 if(ev.key!=='Enter'||ev.isComposing)return;
 ev.preventDefault();
 const pair=matchText($('q').value);
 const both=/福山|fukuyama/.test(pair)&&/亨廷顿|huntington/.test(pair);
 (both?$('searchPair'):$('shelves').querySelector('.hit')||$('searchPair'))?.click()
});
for(let name of ['guide','catalog','search','books'])$(name).onclick=()=>openLibrary(name);
$('counter').onclick=()=>openLibrary('catalog');library.addEventListener('close',()=>{if(!library.open)$('shelves').replaceChildren()});
function extraBody(n){
 const e=n.echo;
 return '<div><div class="pre">'+esc(e.when)+'<em>异地对读 · '+esc(e.area)+'</em></div>'+
 '<h2 id="reading-title">'+esc(e.title)+'</h2><p class="lead">'+esc(e.story)+'</p><p>'+esc(e.why)+'</p>'+
 '<p class="source-small">'+ref(e.source,e.url)+'</p>'+
 '<button class="work to-thought" id="ideaJump">'+ic('p')+'<span>回到'+esc(n.name)+'的提问<br>'+esc(n.ask)+'</span>'+ic('next')+'</button>'+
 '<button id="altPlace" class="inlink"><b>'+ic(mode)+'对照原来的'+categories[mode]+'分支'+ic('next')+'</b><span>'+esc(n[mode][1])+'</span></button>'+
 '<button id="extraShelf" class="readmore">'+ic('list')+'查看全部异地对读'+ic('next')+'</button></div>'
}
function setIndexTools(area){
 const wrap=$('libTabs');
 const parts=[['catalog','时间轴',nodes.length],['civic','政治哲学',civicList.length],['routes','问题路线',lib.routes.length],['places','异地对读',extraList.length]];
 wrap.hidden=!parts.some(e=>e[0]===area);
 if(wrap.hidden){wrap.replaceChildren();return}
 wrap.innerHTML=asList(parts,([a,title,n])=>'<button type="button" data-part="'+a+'" aria-pressed="'+(a===area)+'">'+title+'<small>'+n+'</small></button>');
 for(let el of wrap.querySelectorAll('button'))el.onclick=()=>{openLibrary(el.dataset.part);wrap.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}
}
function showPlaces(){
 $('shelves').innerHTML='<p class="guide-intro">从一个思想问题走向另一处历史现场。按主轴顺序排列，每则另标当地事件或作品的年代。</p>'+
 asList(extraList,n=>{const e=n.echo;
  return '<button class="map-row place" data-d="x" data-jump="'+n.k+'" '+(n===get()?'aria-current="page"':'')+'>'+img(n,'x')+'<div><time>'+esc(e.when)+' · '+esc(e.area)+'</time><b>'+esc(e.title)+'</b><span>'+esc(n.name)+'　'+esc(n.ask)+'</span></div>'+ic('right')+'</button>'
 });
 setupJump();showPhotos($('shelves'))
}
function showRoutes(){
 $('shelves').innerHTML='<p class="guide-intro">从一个问题出发。在任意一节开始，点页脚箭头就能沿问题继续读。</p>'+
 asList(lib.routes,(route,id)=>{
  const list=asList(route.steps,([key,d,tip],j)=>{
   const n=findNode(key),label=d==='p'?n.topic:d==='c'?n.civic.ask:n[d][1],icon=d==='x'?'flower':d;
   return '<button class="step" data-path="'+id+'" data-step="'+j+'" data-d="'+(d==='x'?n.echo.d:d)+'" '+(trail?.id===id&&trail?.at===j?'aria-current="step"':'')+'><small>'+two(j+1)+'</small>'+ic(icon)+'<span><strong>'+esc(d==='c'?n.civic.short:n.name)+'　'+esc(label)+'</strong><span>'+esc(tip)+'</span></span>'+ic('right')+'</button>'
  });
  return '<details class="route-chapter" '+((trail?.id??0)===id?'open':'')+'><summary><span>'+two(id+1)+'</span>'+esc(route.q)+'</summary><div>'+list+'</div></details>'
 });
 for(let b of $('shelves').querySelectorAll('[data-path]'))b.onclick=()=>{closeDlg(library);followRoute(+b.dataset.path,+b.dataset.step)}
}
function followRoute(id,at){
 const sequence=lib.routes[id];
 if(!sequence?.steps[at])return;
 const [key,d]=sequence.steps[at];
 trail={sequence,id,at};
 goTo(uniqueId[key]);readNode(d)
}
function routeFooter(){
 const {at,sequence}=trail;
 const pos=(j,k)=>{
  if(j<0||j>=sequence.steps.length)return k;
  const [id,d]=sequence.steps[j],n=findNode(id);
  const title=d==='x'?n.echo.area:d==='p'?n.name:d==='c'?n.civic.short+' · 政治':n.name+' · '+categories[d];
  return esc(compact(title,11))
 };
 $('rPrev').disabled=!at;$('rNext').disabled=at===sequence.steps.length-1;
 $('rPrev').innerHTML=ic('left')+pos(at-1,'起点');
 $('rNext').innerHTML=pos(at+1,'终点')+ic('right');
 $('rPos').innerHTML=two(at+1)+' / '+sequence.steps.length+'<span>'+esc(sequence.title)+'</span>'
}
// 政治哲学的年份单列。时间轴始终按原来的哲学锚点显示。
function tinyFace(n,d){const html=img(n,d);return n.k==='K6a'?'<span class="fig-spot">'+html+'</span>':html}
const civicBands=[[-800,'古希腊'],[-322,'希腊化与罗马'],[600,'中世纪'],[1350,'文艺复兴'],[1625,'理性与经验'],[1700,'启蒙时代'],[1789,'革命与思辨'],[1850,'工业与社会'],[1905,'两次大战'],[1948,'战后重构'],[1978,'全球议题']];
const specialKeys=political.special;
const topicDate=n=>n.c[0].split('，')[0].replace('约前4世纪上半叶','前4世纪上半叶');
function civicTile(n,still){
 const a=n.civic;
 const hint='政治哲学 · '+a.short+'，'+a.ask+' 展开阅读';
 return '<button type="button" id="sprig-c" data-d="c" aria-label="'+esc(hint)+'" aria-haspopup="dialog" class="sprig central '+(still?'':'fresh')+'" style="--delay:.48s">'+
  '<span class="entry"><span class="rubric"><b>'+ic('c')+'政治哲学</b><span class="stick"></span><span class="sub">'+esc(a.short)+'</span></span>'+
  '<span class="tit">'+esc(a.ask)+'<span class="go">'+ic('next')+'</span></span></span></button>'
}
function civicVine(w,h,el,phone,still){
 // 从主轴顶端生出左右对称的细枝，日期仍在前景。
 const top=el.offsetTop+el.offsetHeight+5,x=w/2;
 const md=$('axis').querySelector('.medal')?.offsetHeight||90;
 const end=h*.5-md*.5-40,dist=Math.max(7,end-top);
 const k=phone?Math.min(.75,dist/62):Math.min(1.28,Math.max(.54,dist/108));
 const col=colors.c;
 const anim=(name,t)=>(still?'':'class="'+name+'" style="--delay:'+t+'s" '+(name==='path-grow'?'pathLength="1"':''));
 let html='<g data-growth="c" transform="translate('+x+' '+top+')" stroke-linecap="round"><path '+anim('path-grow',.13)+' d="M0 '+(h*.5-top)+' V0" fill="none" stroke="'+col+'" stroke-width="1.55"/>';
 const fern=(sx,y,sz,angle,delay,fade)=>'<g transform="translate(0 '+y+') scale('+sx+' 1) rotate(-'+angle+') scale('+sz+')"><g '+anim('bloom',delay)+'><path d="M0 0Q10 -8 24 -.5Q14 7.5 0 0" fill="'+col+'" fill-opacity="'+fade+'" stroke="'+col+'" stroke-width=".65"/><path d="M0 0Q10 -1.5 22 -.5" fill="none" stroke="#fcf6e7" stroke-width=".65"/></g></g>';
 for(const sx of [-1,1]){
  if(dist>24)html+=fern(sx,dist*.59,.98*k,35,.51,.76);
  if(dist>46)html+=fern(sx,dist*.36,.79*k,51,.61,.61)+fern(sx,dist*.79,.67*k,19,.43,.48);
  if(dist>75)html+='<g transform="translate(0 '+dist*.68+') scale('+sx*k+' '+k+')"><path '+anim('path-grow',.31)+' d="M0 0 Q29 -19 26 -36" stroke="'+col+'" fill="none" stroke-width=".85"/><g transform="translate(26 -36)"><g '+anim('bloom',.68)+'><circle r="2.25" fill="#b69253"/></g></g></g>';
 }
 return html+'<g '+anim('bloom',.73)+'><circle r="4.3" stroke="'+col+'" stroke-width="1.15" fill="#fbf8ed"/><circle r="1.9" fill="'+col+'"/></g></g>'
}
function civicIntro(n){
 return '<button class="inlink civic-entry" data-civic-entry><b>'+ic('c')+'政治哲学 · '+esc(n.civic.short)+ic('next')+'</b><span>'+esc(n.civic.ask)+'</span></button>'
}
function civicBody(n){
 const a=n.civic,[date,name,tag,lead,note]=n.c;
 const pair=findNode(a.jump[0]);
 const special=specialKeys.includes(n.k);
 const head='<div class="pre">'+esc(date)+'<em>'+esc(tag)+'</em></div><h2 id="reading-title">'+esc(a.ask)+'</h2>'+
 '<h3 class="civic-by">'+esc(name)+'</h3><p class="lead">'+esc(lead)+'</p><p>'+esc(note)+'</p>'+
 '<p class="work">'+ic('book')+'<span>'+esc(a.work)+'</span></p>';
 const debate='<details class="challenge"><summary>'+esc(a.debate[0])+'</summary><p>'+esc(a.debate[1])+'</p></details>';
 const bridge='<details class="across" open><summary>沿着'+esc(n.name)+'这一节读下去</summary><div>'+
  asList(['p','h','l','m'],(d,i)=>'<button data-cross="'+d+'" data-d="'+d+'">'+ic(d)+'<span><b>'+esc(d==='p'?n.ask:n[d][1])+'</b><small>'+esc(i?a.across[i-1]:'哲学主轴 · '+capDate(n.year)+' · '+n.name)+'</small></span>'+ic(d==='m'?'play':'right')+'</button>')+'</div></details>';
 const read='<button class="inlink" id="civicJump"><b>'+ic('c')+'对读 · '+esc(pair.civic.short)+ic('next')+'</b><span>'+esc(a.jump[1])+'</span></button>';
 const source='<details class="sources"><summary>原典、资料与延伸阅读</summary><ul class="refs">'+asList(a.refs,([t,url])=>'<li>'+ref(t,url)+'</li>')+'</ul><button id="politicalBooks" class="readmore">'+ic('book')+'政治哲学书目与分期导读'+ic('next')+'</button></details>';
 return '<div class="civic-body">'+head+debate+(special?specialShortcuts(n):'')+read+bridge+source+'</div>'
}
function specialShortcuts(n){
 const list=asList(specialKeys,k=>{
  const s=findNode(k);
  return '<button data-compare="'+k+'" '+(k===n.k?'aria-current="step" disabled':'')+'><time>'+esc(s.year)+'</time>'+esc(s.name)+'</button>'
 });
 return '<section class="dialogue"><h4>'+ic('path')+'福山与亨廷顿</h4><div>'+list+'</div><button class="compare-launch" data-view-compare>比较这两组问题'+ic('right')+'</button></section>'
}
function bindCivic(n,d){
 const article=$('article');
 const connect=(sel,fn)=>article.querySelectorAll(sel).forEach(b=>b.onclick=()=>fn(b));
 connect('[data-civic-entry]',()=>readNode('c'));
 connect('[data-cross]',b=>readNode(b.dataset.cross));
 connect('[data-view-compare]',()=>openLibrary('civic',-1));
 connect('[data-compare]',b=>switchToCivic(b.dataset.compare));
 connect('#civicJump',()=>switchToCivic(n.civic.jump[0]));
 connect('#politicalBooks',()=>{openLibrary('books',n.e);document.getElementById('civicShelf')?.scrollIntoView({block:'start'})});
 const debate=article.querySelector('.challenge');
 if(debate&&n.portraits?.c)debate.addEventListener('toggle',()=>{
  if(!debate.isConnected||get()!==n||mode!=='c')return;
  $('visual').querySelector(debate.open?'[data-portrait=c0]':'[data-portrait=c]')?.click();
 })
}
function switchToCivic(k){
 trail=null;goTo(uniqueId[k]);readNode('c')
}
function civicBooks(e){
 return '<section id="civicShelf" data-d="c"><h3 class="era-title">'+ic('c')+' 政治哲学 · '+esc(eras[e][1])+'</h3><p class="guide-intro">'+esc(political.study[e])+'</p>'+
 '<div class="c-book-list">'+asList(political.books,([title,by,body,link])=>'<section class="bk" data-d="c"><h3>'+ic('book')+esc(title)+'</h3><span class="who">'+esc(by)+'</span><p>'+esc(body)+'</p><div class="book-links">'+ref(...link)+'</div></section>')+'</div>'+
 '<p class="guide-intro c-source">以上三项是政治哲学的补充读本。分期提示为本年谱的对读建议。各节末尾单列原典、版本资料和研究论文。</p><button class="readmore" data-to-civic>'+ic('c')+'按政治哲学年序阅读'+ic('next')+'</button></section>'
}
function showCivic(era){
 const chapter=political.routesStart;
 const lanes=[['制度怎样建立，又怎样衰败？','J5a','K6a'],['制度会趋同，文明会冲突吗？','K2a','K3a']];
 const views=asList(lanes,([q,k,s])=>'<section><h4>'+esc(q)+'</h4><div class="c-pair">'+asList([k,s],id=>{
  const n=findNode(id);
  return '<button data-jump="'+id+'" data-d="c">'+tinyFace(n,'c')+'<span><small>'+n.year+' · '+n.name+'</small><b>'+esc(n.c[2])+'</b></span>'+ic('right')+'</button>'
 })+'</div></section>');
 const note='<details class="c-lineage"><summary>他们属于同一学派吗？</summary>'+
  '<p>沿着政治发展这条线，可以读出明确的师承。福山在2011年的演讲中回忆，他一开始想重写亨廷顿1968年的《变化社会中的政治秩序》。老师问组织能否承受急剧扩大的政治参与，学生把法治与民主问责也列入了衡量秩序的尺度。</p>'+
  '<p>谈到冷战结束后的世界，两人却给出不同判断。亨廷顿在1993年文章开头直接提到“历史的终结”，认为这种解释遗漏了文化认同的作用。两国即使同样实行选举，也可能因群体认同而敌对。究竟该用一场战争检验哪一个命题？</p>'+
  '<div class="c-evidence">'+asList(political.compare,([caption,link],j)=>ref(['福山谈师承','1989 年原文','1993 年原文'][j],link))+'</div></details>';
 const table='<div class="c-special"><h3>'+ic('c')+'福山与亨廷顿</h3><p>亨廷顿是福山的老师。两人都追问政治秩序为何衰败。面对冷战的终结，福山问哪种制度最具正当性，亨廷顿问未来的冲突会沿哪些文化边界展开。</p>'+note+views+
 '<div class="c-foot"><button data-run="'+chapter+'">'+ic('path')+'沿专题读完 '+lib.routes[chapter].steps.length+' 节'+ic('next')+'</button><button data-run="'+(chapter+1)+'">从黑格尔读到福山'+ic('next')+'</button></div></div>';
 const list=asList(civicBands,([start,title],i)=>{
  const topics=civicList.filter(n=>n.civic.order>=start&&n.civic.order<(civicBands[i+1]?.[0]||9999));
  if(!topics.length)return '';
  return '<section id="c-band-'+i+'"><h3 class="era-title"><small>'+two(i+1)+'</small>'+esc(title)+'</h3>'+asList(topics,n=>{
   const a=n.civic;
   return '<button class="map-row c-entry" data-jump="'+n.k+'" data-d="c" '+(get()===n?'aria-current="step"':'')+'>'+tinyFace(n,'c')+
    '<span class="c-person"><time>'+esc(topicDate(n))+'</time><b>'+esc(a.short)+'</b></span><span class="c-title"><b>'+esc(a.ask)+'</b><small>'+esc(n.c[2])+'　·　主轴 '+esc(n.name)+'</small></span>'+ic('right')+'</button>'
  })+'</section>'
 });
 $('shelves').innerHTML=table+'<p class="guide-intro c-about">以下按政治著作、演说或争论的年代排列。涉及多个年份时，以本节重点讨论的年代为准。古代年代多为约数。点开后用左右键可连续读政治哲学。</p>'+
 '<div class="choices c-picker">'+asList(civicBands,([start,name],i)=>'<button data-band="'+i+'">'+esc(name)+'</button>')+'</div>'+list;
 setupJump();showPhotos($('shelves'));
 for(const x of $('shelves').querySelectorAll('[data-run]'))x.onclick=()=>{closeDlg(library);followRoute(+x.dataset.run,0)};
 for(const x of $('shelves').querySelectorAll('[data-band]'))x.onclick=()=>$('c-band-'+x.dataset.band)?.scrollIntoView({block:'start'})
}
function ruler(delta=0){
 const max=axes(),w=board.clientWidth;
 const pad=w<=460?51:w<=855?67:Math.round(w*.066);
 const gap=(w-2*pad)/(max*2+.7);
 $('axis').style.setProperty('--gap',gap+'px');
 let a='';
 for(let off=-max;off<=max;off++){
  let index=current+off;if(!nodes[index])continue;
  let n=nodes[index],sel=!off;
  let face=sel?'<span class="medal">'+tinyFace(n,'p')+'</span>':'<span class="pearl"></span>';
  a+='<button class="knot" data-id="'+index+'" data-person="'+n.k+'" style="left:calc(50% + '+(off*gap)+'px)" '+(sel?'aria-current="step"':'')+' aria-label="'+esc(n.year+'，'+n.name+'，'+n.topic+(sel?'。重放枝叶展开':''))+'">'+face+'<time>'+esc(n.year)+'</time><span class="person '+(n.name.length>5?'long-name':'')+'"><span>'+esc(n.name)+'</span></span></button>'
 }
 $('knots').innerHTML='<div style="position:absolute;inset:0;--slide:'+Math.sign(delta)*Math.min(gap,80)+'px;" class="'+(delta?'arrive':'')+'">'+a+'</div>';
 showPhotos($('knots'));$('prev').disabled=current===0;$('next').disabled=current===nodes.length-1;
 const leftGap=Math.floor(Math.max(0,max-current)),rightGap=Math.floor(Math.max(0,max+current-nodes.length+1));
 $('ruler').style.left=leftGap?Math.max(0,w/2-gap*current-51)+'px':'0';
 $('ruler').style.right=rightGap?Math.max(0,w/2-gap*(nodes.length-current-1)-51)+'px':'0';
 $('ruler').style.setProperty('--pad',pad+'px')
}
function goTo(i,initial=false){
 if(!Number.isInteger(i)||!nodes[i])return;
 const last=current,focusTick=document.activeElement?.matches('.knot')&&!reader.open;
 current=i;
 const n=get(),era=eras[n.e];
 if(!initial){
  try{history.replaceState(null,'','#'+n.k)}catch{}
 }
 for(const x of $('eras').children){
  if(+x.dataset.e===n.e)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current')
 }
 searchScroll($('eras').children[n.e],$('eras'));
 board.dataset.cover=n.k;ruler(i-last);branches(reader.open||motion.matches);
 if(focusTick)$('knots').querySelector('[aria-current]')?.focus({preventScroll:true});
 $('say').textContent=era[1]+'，'+n.year+'，'+n.thinker+'。'+n.ask;
 $('counter').innerHTML='<b>'+two(i+1)+'</b> <em>/</em> '+nodes.length;
 const pair=findNode(n.link[0]);
 $('thread').innerHTML=ic('path')+'<b>关联阅读</b><span>'+esc(n.link[1])+'</span>'+ic('next');
 $('thread').setAttribute('aria-label','跳到'+pair.name+'。'+n.link[1]);
 $('thread').onclick=()=>goTo(uniqueId[n.link[0]]);
 document.title=n.name+' · '+n.topic+'｜SAPIENTIA'
}
$('home').onclick=()=>goTo(0);
$('eras').innerHTML=asList(eras,(a,i)=>'<button class="era" data-e="'+i+'"><strong>'+esc(a[1])+'</strong><time>'+esc(a[2])+'</time></button>');
$('eras').querySelectorAll('button').forEach(btn=>btn.onclick=()=>goTo(nodes.findIndex(n=>n.e===+btn.dataset.e)));
$('prev').onclick=()=>goTo(current-1);
$('next').onclick=()=>goTo(current+1);
$('knots').onclick=ev=>{const b=ev.target.closest('.knot');if(b)goTo(+b.dataset.id)};
$('ruler').onclick=ev=>{
 const bb=board.getBoundingClientRect(),gap=parseFloat($('axis').style.getPropertyValue('--gap'));
 const idx=current+Math.round((ev.clientX-bb.x-bb.width/2)/gap);
 goTo(Math.min(nodes.length-1,Math.max(0,idx)))
};
let pointer=null,avoidClick=0;
$('axis').addEventListener('pointerdown',ev=>{
 if(ev.button!==0||ev.target.closest('.dir'))return;
 pointer=[ev.clientX,ev.clientY,ev.pointerId]
});
document.addEventListener('pointerup',ev=>{
 if(!pointer||pointer[2]!==ev.pointerId)return;
 const dx=ev.clientX-pointer[0],dy=ev.clientY-pointer[1];pointer=null;
 if(Math.abs(dx)>44&&Math.abs(dx)>1.5*Math.abs(dy)){
  avoidClick=performance.now()+350;let step=Math.min(axes(),Math.max(1,Math.round(Math.abs(dx)/155)));
  goTo(Math.min(nodes.length-1,Math.max(0,current-Math.sign(dx)*step)))
 }
});
document.addEventListener('pointercancel',()=>pointer=null);
$('axis').addEventListener('click',ev=>{if(ev.detail!==0&&performance.now()<avoidClick){ev.preventDefault();ev.stopPropagation()}},true);
window.addEventListener('keydown',ev=>{
 if(ev.defaultPrevented||ev.altKey||ev.metaKey||ev.isComposing||ev.target.matches('input,textarea,select,[contenteditable]')||library.open||light.open)return;
 if((ev.key==='/'||ev.ctrlKey&&ev.key.toLowerCase()==='k')&&!reader.open){ev.preventDefault();openLibrary('search');return}
 if(ev.ctrlKey||ev.shiftKey)return;
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
  ev.preventDefault();const sign=ev.key==='ArrowLeft'?-1:1;
  if(reader.open)readStep(sign);else goTo(current+sign)
 }else if(!reader.open&&(ev.key==='Home'||ev.key==='End')){ev.preventDefault();goTo(ev.key==='Home'?0:nodes.length-1)}
});
let resizeId,initialSize='';
function relayout(){
 const dims=[board.clientWidth,board.clientHeight].join('/');
 if(initialSize===dims)return;
 initialSize=dims;cancelAnimationFrame(resizeId);resizeId=requestAnimationFrame(()=>{ruler();draw(true);searchScroll($('eras').children[get().e],$('eras'))})
}
window.addEventListener('resize',relayout);
window.addEventListener('hashchange',()=>{let k=decodeURI_safe(location.hash.slice(1));if(Object.hasOwn(uniqueId,k)&&get().k!==k){if(reader.open)closeDlg(reader);if(library.open)closeDlg(library);if(light.open)closeDlg(light);goTo(uniqueId[k])}});
goTo(current,true);initialSize=[board.clientWidth,board.clientHeight].join('/');
if(document.fonts)document.fonts.ready.then(()=>{if(!motion.matches)setTimeout(()=>draw(true),1790);else draw(true)});

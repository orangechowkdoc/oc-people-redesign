'use strict';
// All people, gatherings and editorial used below are sample material for the home study.
const arrows={
  next:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  enter:'<path d="M5 19 19 5M6 5h13v13"/>',
  lift:'<path d="M4 16 12 8l8 8"/>',
  drop:'<path d="M4 8l8 8 8-8"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3.6q0-1.4 1.4-.6l13 8q1.3.9 0 1.8l-13 8Q6 21.6 6 20.2Z"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="3.2"/>',
  book:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
  tick:'<path d="m4 13 5 5L20 6"/>',
  grid:'<g fill="currentColor" stroke="none"><circle cx="6" cy="6" r="2.25"/><circle cx="18" cy="6" r="2.25"/><circle cx="6" cy="18" r="2.25"/><circle cx="18" cy="18" r="2.25"/></g>',
  home:'<path stroke-width="1.6" d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M7 10V7h3m4 0h3v3m0 4v3h-3m-4 0H7v-3"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>',
  pulse:'<path d="M3 12c0-7 9-7 9 0s9 7 9 0-9-7-9 0-9 7-9 0z"/><circle cx="3" cy="12" r="1" fill="currentColor"/><circle cx="21" cy="12" r="1" fill="currentColor"/>',
  you:'<circle cx="12" cy="12" r="8.75"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>'
};
function icon(name,size=20){
 return `<svg width="${size}" height="${size}" stroke-width="1.45" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">${arrows[name]}</svg>`;
}
const today=[
 {city:'jaipur',date:'12 dec',time:'4 pm',title:'the sound of a woodshop',story:'bring a sketch of something you’ve never made. we’ll spend the afternoon with the tools that might make it possible.',where:'the workshop, civil lines',type:'real talk'},
 {city:'mumbai',date:'19 dec',time:'9 am',title:'signs of the city',story:'an early walk through fort, tracing the people behind hand-painted signs. bring a pencil and a pocketful of paper.',where:'fort',type:'a walk'},
 {city:'delhi',date:'10 jan',time:'3 pm',title:'before the first print',story:'a printmaker opens the drawers where the first proofs live. we’ll pull another colour over one of them together.',where:'a print studio, shahpur jat',type:'real talk'}
];
const picks=[
 ['record','a long <b>afternoon.</b>','a studio playlist from jaipur.','play a little','play'],
 ['chair','the chair before <b>the chair.</b>','a real talk, on the shelf.','read the story','story'],
 ['room','in the <b>woodshop.</b>','jaipur · 12 dec, 4 pm','the gathering','meet0'],
 ['mark','the ink on <b>Dev’s hands.</b>','our people · a printmaker in delhi','meet Dev','people']
];
const labels={music:'a long afternoon.',story:'the chair before the chair.',people:'the ink on Dev’s hands.'};
const getTitle=i=>picks[i][1].replace(/<[^>]+>/g,'');
const media=new Audio();
media.preload='none';media.src='studio.mp3';
const studyViews=[];
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let pausedByUser=false, currentState='everyday', sampleAudioError=false;
const storeKey='oc.home.study.1.1.private.';
let saved;
function fetchSaves(){
 try {return new Set(JSON.parse(localStorage.getItem(storeKey+currentState)||'[]'))}catch(e){return new Set()}
}
saved=fetchSaves();
const statusLine=()=>sampleAudioError?'try again':media.paused?'play a little':'pause';
const playLabel=()=>icon(media.paused?'play':'pause',17)+statusLine();
function playTrack(){
 if(!media.paused){media.pause();return}
 sampleAudioError=false;media.play().catch(()=>{sampleAudioError=true;syncMusic()});
}
function syncMusic(){studyViews.forEach(v=>v.sound())}
['play','pause','ended','playing','timeupdate'].forEach(ev=>media.addEventListener(ev,syncMusic));
function clock(t){return Math.floor(t/60)+':'+('0'+Math.floor(t%60)).slice(-2)}
function setState(state){
 currentState=state;
 saved=fetchSaves();
 if(state==='first')media.pause();
 studyViews.forEach(v=>v.change(state));
}
function setPause(v){
 pausedByUser=v;
 document.documentElement.toggleAttribute('data-still',v);
 studyViews.forEach(el=>el.pause(v));
}
const fallbackPhoto=(name,lit)=>'still/'+name+(lit?'':'-quiet')+'.jpg';
const homeAction=(k,cls,label)=>`<button class="${cls}" data-go="${k}">${label}</button>`;
function homeStudy(root,type){
 const $=s=>root.querySelector(s), many=s=>[...root.querySelectorAll(s)];
 const act=homeAction;
 const name='Aanya';
 let stack=[],spot=0, state=currentState, opener=null,dragStart=null,previousDown=false;
 const nav=`<nav class="home-nav" aria-label="main">${['home','pulse','you'].map(s=>`<button data-go="${s}" ${s==='home'?'aria-current="page"':''}>${icon(s,24)}${s}</button>`).join('')}</nav>`;
 const row=(dest,title,desc)=>act(dest,'toc',title+'<span>'+desc+'</span>'+icon('next',16));
 const art=`<div class="art"><button data-go="object" aria-label="explore"><img alt="" hidden><canvas width="2" height="2" aria-hidden="true"></canvas></button></div>`;
 const partA=`${art}<div class="copy"><div class="text" aria-live="polite"></div>
 <div class="change"><button class="arrow" data-go="prev" aria-label="previous feature">${icon('back',22)}</button>
 <button class="arow read" data-go="feature"></button><button class="arrow" data-go="next" aria-label="next feature">${icon('next',22)}</button></div>
 <div class="bar" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>`;
 const partB=`<div class="copy"><h1 class="moment">the chair before<br>the <b>chair.</b></h1>
 ${act('story','arow','a real talk on the shelf '+icon('enter',16))}</div>
 ${art}<div class="rail">${act('gatherings','miniline','<span><em>gatherings</em><b>jaipur, mumbai &amp; delhi</b></span>'+icon('next',21))}</div>`;
 const partC=`${art}<div class="intro"><h1 class="moment"></h1></div>
 <div class="index-rows">${row('shelf','the shelf','a studio playlist')}${row('gatherings','gatherings','jaipur, mumbai, delhi')}${row('story','real talks','the chair before the chair')}${row('people','our people','Dev, printmaker')}</div>`;
 const top=type==='a'?['shelf','the shelf '+icon('enter',15)]:type==='b'?['explore','explore '+icon('grid',15)]:['saved','saved '+icon('book',16)];
 root.classList.add(type);
 root.innerHTML=`<div class="floor"><div class="wall">
 <header class="head"><span class="mark-word">orange chowk</span>${act(top[0],'more',top[1])}</header>
 <main class="main">${({a:partA,b:partB,c:partC})[type]}</main>
 <div class="dock"><div class="docktop"></div>${nav}</div></div></div>
 <div class="curtain" hidden><button data-go="dismiss" class="shade" aria-label="close"></button><section class="sheet" role="dialog" aria-modal="true" tabindex="-1"><div class="sheet-head"></div><div class="page"></div></section></div>`;
 const drawing=motionAt($('.art'),type==='a'?'record':type==='b'?'chair':'courtyard',fallbackPhoto);
 function showPick(i,animate=true){
   if(type!=='a')return;
   if(spot===0&&i!==spot&&!media.paused)media.pause();
   spot=(i+picks.length)%picks.length;root.dataset.feature=spot;
   const [shape,title,line,button]=picks[spot];
   const description=spot===0&&state==='first'?'a playlist from jaipur · for members':line;
   $('.text').innerHTML=`<h1 class="moment">${title}</h1><p class="sub">${description}</p>`;
   if(animate&& !motionPreference.matches &&!pausedByUser) $('.text').animate?.([{opacity:.42,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
   $('.read').innerHTML=spot===0&&state!=='first'?playLabel():((spot===0?'view playlist':button)+' '+icon('enter',16));
   $('.art button').setAttribute('aria-label',spot===0&&state!=='first'?statusLine():spot===0?'view playlist':button);
   many('.bar i').forEach((el,j)=>el.classList.toggle('lit',j===spot));
   drawing.shape(shape,state!=='pass');
 }
 function change(next){
   dismiss(true); state=next;
   root.dataset.state=state;
   const pass=state==='pass';
   if(type==='a'){
     $('.more').dataset.go=pass?'explore':'shelf';
     $('.more').innerHTML=pass?'explore '+icon('grid',15):'the shelf '+icon('enter',15);
   }
   $('.dock').classList.toggle('hot',pass);
   const peek=state==='first'?'start here <i>·</i> rooms, stories &amp; people':'gatherings <i>·</i> real talks <i>·</i> our people';
   $('.docktop').innerHTML=pass?
     act('pass','now','<span class="grip"></span><small>jaipur · today, 4 pm</small><span class="arow">show my pass '+icon('enter',16)+'</span>'):
     type==='a'?act('explore','pull',`<span class="grip"></span><span class="peek">${peek} ${icon('lift',14)}</span>`):'';
   if(type==='c'){
     $('.intro h1').innerHTML=state==='first'?'welcome to <b>orange chowk.</b>':`welcome home, <b>${name}.</b>`;
     $('.art button').setAttribute('aria-label','explore the chowk');
   }else if(type==='b')$('.art button').setAttribute('aria-label','read the chair before the chair');
   if(type==='a')showPick(spot,false);
   else drawing.shape(type==='b'?'chair':'courtyard',!pass);
 }
 function sound(){
   drawing.playing(!media.paused);
   if(type==='a'&&spot===0&&state!=='first'){
     if($('.read').dataset.paused!==statusLine()||$('.read').textContent!==statusLine()){
       $('.read').innerHTML=playLabel();$('.read').dataset.paused=statusLine();
       $('.art button').setAttribute('aria-label',statusLine());
     }
   }
   if($('.listen')){
     const lbl=sampleAudioError?'try again':media.paused?'play':'pause';
     if($('.listen').textContent!==lbl) $('.listen').innerHTML=icon(media.paused?'play':'pause',17)+lbl;
     $('.timing').textContent=clock(media.currentTime)+' / 0:40';
     $('.audio-track').value=media.currentTime;
   }
 }
 const menu=(target,title,note='')=>act(target,'menu',`<span>${title}${note?'<small>'+note+'</small>':''}</span>${icon('next',18)}`);
 const more=(target,text)=>act(target,'way',text+' '+icon('next',16));
 const h=t=>`<h2 class="moment">${t}</h2>`;
 const p=t=>`<p class="sub">${t}</p>`;
 const sample=`<p class="meta sample">sample content · home study</p>`;
 const privateSave=key=>`<button class="act private" data-go="save-${key}" aria-pressed="${saved.has(key)}">${saveText(key)}</button>`;
 function saveText(key){return saved.has(key)?icon('tick',18)+'saved to you':icon('book',18)+'save for later'}
 const books=()=>menu('music','a long afternoon.',state==='first'?'a studio playlist · for members':'a studio playlist · jaipur')+menu('story','the chair before the chair.','a real talk · furniture')+menu('people','the ink on Dev’s hands.','our people · printmaking');
 function content(key){
   if(key.startsWith('meet')){
     const room=today[+key.slice(-1)];
     return h(room.title+'.')+p(room.type+' · '+room.city+'<br>'+room.date+' · '+room.time+' · '+room.where)+p(room.story)+
       ((state==='pass'&&key==='meet0')?act('pass','act','show my pass '+icon('enter',16)):more('gatherings','other gatherings'))+sample;
   }
   switch(key){
     case 'explore':return h(state==='first'?'a place for <b>creatives.</b>':'around the <b>chowk.</b>')+
     (state==='first'?p('join a conversation in a studio, or take a story home with you from here.'):'')+
     menu('shelf','the shelf','what we’re reading and listening to')+menu('gatherings','gatherings','jaipur, mumbai and delhi')+menu('story','real talks','the chair before the chair.')+menu('people','our people','Dev, a printmaker')+sample;
     case 'shelf':return h('the <b>shelf.</b>')+books()+more('explore','around the chowk')+sample;
     case 'music':return h('a long <b>afternoon.</b>')+p('a playlist from a studio in jaipur. for the hours between a late lunch and the first light coming on across the street.')+
       (state==='first'?p('the playlist is for members. the stories on the shelf are open to everyone.')+more('story','read a real talk'):`<div class="listen-block"><h3>light through linen</h3><div class="controls">${act('play','arow listen','')}<span class="timing meta"></span></div><input class="audio-track" type="range" aria-label="playback position" min="0" max="40" step=".1"></div>${privateSave(key)}`)+sample;
     case 'story':return h('the chair before <b>the chair.</b>')+p('from a real talk on making furniture.')+
       '<article><p>the chair in the photograph has four legs. the one that came into the room had three.</p><p>it was the first attempt. under the seat, a pencil line marked where the fourth leg should have gone. next to it, another line. and another.</p><p>someone turned the chair over. for the next twenty minutes, all of us were looking at the underside.</p><p>when did you last get to see that part of someone’s work?</p></article>'+
       privateSave(key)+more('shelf','more from the shelf')+sample;
     case 'people':return h('the ink on <b>Dev’s hands.</b>')+p('our people · printmaking · delhi')+
       '<article><p>Dev saves the sheets that sit under a print. over a week, a border, half a bird and a red circle land on the same page.</p><p>on friday he pins it to the wall. on monday he starts carving from it.</p></article>'+privateSave(key)+more('meet2','a print studio in delhi')+sample;
     case 'gatherings':return h('in the <b>coming weeks.</b>')+today.map((r,i)=>menu('meet'+i,r.title,r.city+' · '+r.date+' · '+r.time)).join('')+more('shelf','visit the shelf')+sample;
     case 'pass':return '<div class="pass-wrap">'+h('show this at the door.')+'<p>Aanya · the sound of a woodshop</p><p class="sub">12 dec · 4 pm · jaipur</p>'+passMark+'<p>the workshop, civil lines</p><p class="meta">sample pass · no entry</p></div>';
     case 'you':return h('Aanya.')+p('furniture designer · jaipur')+(state==='pass'?menu('pass','your seat','the sound of a woodshop · today'):'')+menu('saved','saved from the shelf',saved.size?'only you can see these':'save something to come back to')+more('home','back home')+sample;
     case 'pulse':return h('from <b>orange chowk.</b>')+(state==='pass'?menu('pass','your pass is ready.','today · the workshop, jaipur'):'')+menu('story','a letter from the room','the chair before the chair.')+menu('gatherings','a walk in mumbai','19 dec · signs of the city')+sample;
     case 'saved':return h('saved for <b>later.</b>')+(saved.size?[...saved].filter(k=>Object.hasOwn(labels,k)).map(k=>menu(k,labels[k])).join(''):p('save a story or a playlist on the shelf. it’ll be here when you come back.'))+more('shelf','open the shelf')+sample;
   }
 }

 const panel=$('.sheet'), layer=$('.curtain'), surface=$('.floor');
 function paint(current=stack.at(-1),preview=false){
   let {key,pos}=current;
   // A quick return or pass must never inherit a partially open drawer.
   for(const move of [...(panel.getAnimations?.()||[]),...($('.page').getAnimations?.()||[])])move.cancel();
   panel.className='sheet '+key;
   const ret=stack.length>1;
   $('.sheet-head').innerHTML=act(ret?'back':'dismiss','exit arow',icon(ret?'back':'drop',18)+(ret?'back':'close'))+'<span class="grip"></span>';
   $('.page').innerHTML=content(key);
   panel.setAttribute('aria-label',$('.page h2')?.textContent||'orange chowk');
   $('.page').scrollTop=pos;
   sound();
   if(!preview)$('.exit').focus({preventScroll:true});
 }
 function open(key,replace=false,offset=null){
   if(!stack.length){
     opener=document.activeElement;layer.hidden=false;surface.inert=true;
     drawing.park(true);
   }else stack.at(-1).pos=$('.page').scrollTop;
   let dup=stack.findIndex(x=>x.key===key);
   if(dup!==-1)stack=stack.slice(0,dup+1);
   else {if(replace)stack.pop();stack.push({key,pos:0})}
   paint();
   if((key!=='pass'||offset!==null)&&!pausedByUser&&!motionPreference.matches){
     if(stack.length===1)panel.animate?.([{transform:'translateY('+(offset??Math.max(0,panel.offsetHeight-$('.dock').offsetHeight))+'px)'},{transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'});
     else $('.page').animate?.([{opacity:.4},{opacity:1}],{duration:180});
   }
 }
 function dismiss(silent=false){
   if(!stack.length)return;
   if(stack.at(-1).key==='music')media.pause();
   stack=[];layer.hidden=true;surface.inert=false;drawing.park(false);
   if(!silent&&opener?.isConnected)opener.focus({preventScroll:true});
 }
 function back(){
   if(stack.length<2)dismiss();
   else {if(stack.at(-1).key==='music')media.pause();stack.pop();paint()}
 }
 function activate(key){
   switch(key){
    case 'next':showPick(spot+1);break;
    case 'prev':showPick(spot-1);break;
    case 'play':playTrack();break;
    case 'object':case 'feature':
      if(type==='b'){open('story');return}
      if(type==='c'){open('explore');return}
      if(spot===0 && state==='first')open('music');else activate(picks[spot][4]);
      break;
    case 'dismiss':dismiss();break;
    case 'back':back();break;
    case 'home':if(stack.length)dismiss();else if(type==='a')showPick(0);else open('explore');break;
    default:
      if(key.startsWith('save-')){
        let what=key.slice(5), target=$('.private');
        if(saved.has(what))saved.delete(what);else saved.add(what);
        try{localStorage.setItem(storeKey+state,JSON.stringify([...saved]))}catch{}
        target.setAttribute('aria-pressed',saved.has(what));
        target.innerHTML=saveText(what);
        if(!pausedByUser&&!motionPreference.matches){
          target.querySelector('svg').animate?.([{transform:'scale(.35)'},{transform:'scale(1.15)',offset:.7},{transform:'none'}],{duration:260});
        }
      }else open(key);
   }
 }
 let blocked=0;
 root.addEventListener('click',e=>{
   const btn=e.target.closest('[data-go]');
   if(!btn||e.detail&&performance.now()<blocked&&btn.closest('.art,.pull,.now,.sheet-head'))return;
   activate(btn.dataset.go);
 });
 root.addEventListener('input',e=>{
   if(e.target.matches('.audio-track') && Number.isFinite(media.duration))media.currentTime=+e.target.value;
 });
 root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&stack.length){e.preventDefault();back()}
   else if(!stack.length&&type==='a'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPick(spot+(e.key==='ArrowRight'?1:-1))}
   if(stack.length&&e.key==='Tab'){
     const order=many('.sheet button,.sheet input');const item=e.shiftKey?0:order.length-1;
     if(order[item]===document.activeElement){e.preventDefault();order.at(e.shiftKey?-1:0).focus()}
   }
 });
 const artArea=$('.art');
 root.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button>0)return;
    let handle=e.target.closest('.pull,.now,.sheet-head,.art');
    if(!handle)return;
    const what=handle.matches('.art')?'art':handle.matches('.sheet-head')?'close':'open';
    dragStart={id:e.pointerId,x:e.clientX,y:e.clientY,what,handle};
    previousDown=false;
 });
 root.addEventListener('pointermove',e=>{
    const g=dragStart;
    if(g&&e.pointerId===g.id){
      const dx=e.clientX-g.x,dy=e.clientY-g.y;
      if(!previousDown&&Math.hypot(dx,dy)>8){previousDown=true;if(g.handle.hasPointerCapture?.(e.pointerId)===false&&e.isTrusted)g.handle.setPointerCapture?.(e.pointerId)}
      if(!previousDown)return;
      if(g.what==='art')drawing.lean(dx/98,dy/160);
      else if(g.what==='close')panel.style.transform=pausedByUser||motionPreference.matches?'':'translateY('+Math.max(0,dy)+'px)';
      else if(!pausedByUser&&!motionPreference.matches&&dy<0){
        // Let the actual drawer follow the finger. Keep the grabber active until release.
        if(!g.preview){
          g.preview=true;
          layer.classList.add('dragging');layer.hidden=false;
          paint({key:g.handle.dataset.go,pos:0},true);
          g.travel=Math.max(0,panel.offsetHeight-$('.dock').offsetHeight);
        }
        g.offset=Math.max(0,g.travel+dy);
        panel.style.transform='translateY('+g.offset+'px)';
        $('.shade').style.opacity=String(Math.min(1,-dy/Math.max(1,g.travel)));
      }
    }else if(e.pointerType==='mouse'&&e.target.closest('.art')){
      const box=artArea.getBoundingClientRect();
      drawing.lean((e.clientX-box.x)/box.width-.5,(e.clientY-box.y)/box.height-.5);
    }
 });
 artArea.addEventListener('pointerleave',()=>{if(!dragStart)drawing.lean(0,0)});
 function release(e){
    const g=dragStart;
    if(!g||e.pointerId!==g.id)return;
    dragStart=null;
    if(!previousDown)return;
    drawing.lean(0,0);
    blocked=performance.now()+300;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    panel.style.transform='';
    if(g.preview){
      layer.classList.remove('dragging');layer.hidden=true;$('.shade').style.opacity='';
    }
    if(e.type==='pointercancel')return;
    if(g.what==='art'&&Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)){
       if(type==='a')showPick(spot-Math.sign(dx));
       else drawing.lean(0,0);
    }
    if(g.what==='close'&&dy>45)dismiss();
    if(g.what==='open'&&dy< -30)open(g.handle.dataset.go,false,g.offset??null);
 }
 root.addEventListener('pointerup',release);
 root.addEventListener('pointercancel',release);
 change(currentState);
 return {change,sound,pause:paused=>drawing.pause(paused),active:()=>!!stack.length,back};
}
function startStudies(){
 const query=new URLSearchParams(location.search);
 currentState=['first','pass','everyday'].includes(query.get('state'))?query.get('state'):'everyday';saved=fetchSaves();
 for(let root of document.querySelectorAll('.phone'))studyViews.push(homeStudy(root,root.dataset.option));
 const bar=document.querySelector('.toolbar');
 if(bar){
    let pick=['a','b','c'].includes(query.get('view'))?query.get('view'):'a';
    const choose=()=>{
      document.body.dataset.view=pick;
      for(let b of bar.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',b.dataset.pick===pick);
      for(let b of bar.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',b.dataset.face===currentState);
      bar.querySelector('select').value=currentState;
      bar.querySelector('[data-motion]').innerHTML=icon(pausedByUser?'play':'pause',17);
      bar.querySelector('[data-motion]').setAttribute('aria-label',pausedByUser?'resume motion':'pause motion');
      window.dispatchEvent(new Event('resize'));
    };
    bar.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.pick){if(b.dataset.pick!==pick)media.pause();pick=b.dataset.pick;}
      if(b.dataset.face)setState(b.dataset.face);
      if(b.hasAttribute('data-motion'))setPause(!pausedByUser);
      choose();
    });
    bar.querySelector('select').addEventListener('change',e=>{setState(e.target.value);choose()});
    choose();
 }
 window.addEventListener('keydown',e=>{
    if(e.code==='Space'&&e.target===document.body){e.preventDefault();if(bar)bar.querySelector('[data-motion]').click();else setPause(!pausedByUser)}
 });
}
startStudies();

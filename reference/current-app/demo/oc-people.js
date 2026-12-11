/* oc-people.js · the people side's shared kit (design, 4-5 dec). made from the design lab's redesign 4
   (branch design-lab, design-lab/redesign/index.html) so every people-side page uses ONE engine:
   - the dust: one material, many shapes (SH), morphs between them (morphTo), touch warms it
   - the card: a quiet lit border; the light's road from the two top corners into the action; the rim loads; the light rises
     to the shape above; the shape answers with warmth (the light rule in design-lab/TASTE_NOTES.md)
   - actions: slide (your dot in a dotted pill) and tap (a word in a dotted pill); "your pass ↑" slides the card up
   the page owns the words and the logic. it sets two hooks:
     OCPeople.render(view)   draw a view (words, card meta, the action)
     OCPeople.commit(view)   do the action (sample: change local data · real: POST to the app) -> Promise of the next view
   the page's markup must carry the ids: ph dust fx mark words h1 p1 dim veil card pass meta status act nav.
   nothing here knows about Aanya, Khoj or a date. */
var OCPeople={render:function(){},commit:function(v){return Promise.resolve(v)}};
var $=function(id){return document.getElementById(id)};
/* ---------- the dust: one material, many shapes ---------- */
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var DPR=Math.min(2,window.devicePixelRatio||1);
/* the phone's real size (LAYOUT v2, 6 dec): nothing is drawn in a scaled 390 x 844 frame any more. the canvases are the
   screen; shapes keep their own design coordinates and are placed by offsets the page's layout solver sets:
   VW, VH   the screen in css px
   OFF[s]   where shape s's design origin sits on screen ([x, y]); the page sets one per screen from the solver
   CX, CY   where the card's design frame (its top edge at y 620, width CW) sits on screen
   so a shape is drawn at one size on every phone, and the page decides where. */
var VW=390,VH=844,CX=0,CY=0,CW=390,OFF={},OC=[0,0];
var cv=document.getElementById('dust'),x=cv.getContext('2d');
var fv=document.getElementById('fx'),fx=fv.getContext('2d');
function offOf(s){return OFF[s]||OFF._||[0,0]}
OCPeople.size=function(w,h){VW=w;VH=h;cv.width=w*DPR;cv.height=h*DPR;fv.width=w*DPR;fv.height=h*DPR;
  cv.style.width=fv.style.width=w+'px';cv.style.height=fv.style.height=h+'px';x.setTransform(DPR,0,0,DPR,0,0);fx.setTransform(DPR,0,0,DPR,0,0);
  if(typeof BLOOM!='undefined')BLOOM=[smallCv(4),smallCv(9)]};
OCPeople.card=function(cx,cy,cw){CX=cx;CY=cy;if(cw!=CW){CW=cw;buildEdges()}else if(typeof EDGE!='undefined')buildEdges()};
OCPeople.size(390,844);
function rnd(i,k){var v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)}
function gau(i,k){var u=Math.max(1e-6,rnd(i,k)),v=rnd(i,k+1);return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)}
var WEAK=(navigator.hardwareConcurrency||4)<=4,N=WEAK?1100:1600,P=[];
for(var i=0;i<N;i++){var a=rnd(i,9)*6.2832,star=rnd(i,13)<.05;
  P.push({u:rnd(i,1),w:rnd(i,2),g:gau(i,3),g2:gau(i,5),dx:Math.cos(a),dy:Math.sin(a),
    s:star?1.25:.55+rnd(i,7)*.5,al:star?1:.35+rnd(i,8)*.55,star:star,ox:0,oy:0,h:0,px:195,py:300})}
var CREAM='255,246,238',VERM='255,90,31',AMB='255,154,74';
/* light (5 dec): the same app on warm paper. the dust turns to ink, the light to vermilion; nothing adds light on paper,
   so the glow is laid on (source-over) instead of added ('lighter'). OCPeople.theme('light'|'dark') switches it live. */
var SHD={x:195,y:300,r:110},LIGHT=false,YOU='#FF5A1F',INK='255,246,238',DUSTA=1;
function ADD(){return LIGHT?'source-over':'lighter'}
OCPeople.theme=function(m){LIGHT=m=='light';document.documentElement.setAttribute('data-theme',LIGHT?'light':'dark');
  CREAM=LIGHT?'30,25,22':'255,246,238';VERM=LIGHT?'229,72,15':'255,90,31';AMB=LIGHT?'184,58,10':'255,154,74';
  YOU=LIGHT?'#E5480F':'#FF5A1F';INK=LIGHT?'22,18,15':CREAM;DUSTA=LIGHT?1.55:1;
  if(typeof bloomClear=='function')bloomClear();if(OCPeople.onTheme)OCPeople.onTheme(LIGHT)};
function ad(a,b){var d=(a-b)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;return d}
/* smootherstep (no jerk at either end) and time-based approach (same feel at 60 or 120 Hz) */
function ease(a){a=Math.min(1,Math.max(0,a));return a*a*a*(a*(a*6-15)+10)}
function apr(dt,tau){return RM?1:1-Math.exp(-dt/tau)}
/* warmth h (0..1): cream -> vermilion edge -> warm amber core */
function warmRGB(h){var a,b,q,c0=LIGHT?[30,25,22]:[255,246,238],c1=LIGHT?[170,40,8]:[255,96,38],c2=LIGHT?[246,120,50]:[255,186,128];if(h<.4){a=c0;b=c1;q=h/.4}else{a=c1;b=c2;q=(h-.4)/.6}
  return (a[0]+(b[0]-a[0])*q|0)+','+(a[1]+(b[1]-a[1])*q|0)+','+(a[2]+(b[2]-a[2])*q|0)}

/* each shape: where particle p sits at time t; returns [x,y,brightness,hot,inwardX,inwardY] */
var SH={
  home:function(p,t,st){var cx=195,cy=300,R=104,th=p.u*6.2832;
    var wob=3*Math.sin(3*th+t*.25)+2*Math.sin(5*th-t*.18)+1.4*Math.sin(9*th+t*.4);
    var r=R+p.g*4.2+wob;if(p.w<.12)r+=Math.abs(p.g2)*15;           // loose dust outside the rim
    var band=Math.exp(-Math.pow(ad(th,t*.3),2)/.22);                // a brighter band travels round
    var X=cx+Math.cos(th)*r,Y=cy+Math.sin(th)*r;
    var hot=st.joined&&p.w>.12&&p.w<.2&&Math.abs(ad(th,1.5708))<1.1;  // after you join: warmth near your place
    return [X,Y,.42+.8*band,hot,(cx-X)/r,(cy-Y)/r]},
  gathering:function(p,t){var cx=195,top=118,bot=372,w=120,rad=w/2,arcY=top+rad;
    if(p.u<.52){var L1=bot-arcY,L2=Math.PI*rad,s=(p.u/.52)*(2*L1+L2),X,Y;
      if(s<L1){X=cx-rad;Y=bot-s}else if(s<L1+L2){var a=Math.PI+(s-L1)/rad;X=cx+Math.cos(a)*rad;Y=arcY+Math.sin(a)*rad}else{X=cx+rad;Y=arcY+(s-L1-L2)}
      return [X+p.g*1.8,Y+p.g2*1.8,.85,false,0,0]}
    if(p.u<.92){var f=(p.w+t*.018)%1,y=top+34+f*(bot-top-34);         // light falling through the door, slowly
      return [cx+p.g2*.3*w*(.42+f*.55),y,.12+f*.7,false,0,0]}
    var a2=p.w*6.2832;return [cx+Math.cos(a2)*46+p.g*1.2,bot-14+Math.sin(a2)*7,.95,false,0,0]},   // the seats on the floor
  person:function(p,t,st){var m=st.m,R=68,mid=195,cy=296,A=154,B=236;
    var one=p.u<.5,c=one?A+(mid-A)*m:B+(mid-B)*m,o=one?B+(mid-B)*m:A+(mid-A)*m,th=((p.u*2)%1)*6.2832;
    var r=R+p.g*3+1.6*Math.sin(4*th+t*.3)+(p.w<.08?Math.abs(p.g2)*10:0);
    var X=c+Math.cos(th)*r,Y=cy+Math.sin(th)*r,d=Math.hypot(X-o,Y-cy);
    var hot=(d<R-2&&m<.95)||(m>=.95&&p.w<.16);
    return [X,Y,hot?1:.55+.35*Math.exp(-Math.pow(ad(th,t*.28+(one?0:3)),2)/.3),hot,(c-X)/r,(cy-Y)/r]},
  /* you: rings round your dot, one for each kind of time you've spent with us; each turns slowly, the next one the other way */
  you:function(p,t){var cx=195,cy=300,n=Math.min(6,Math.floor(Math.sqrt(p.u)*7)),R=22+n*16,dir=n%2?-1:1,th=p.w*6.2832+dir*t*(.05+.012*(6-n));
    var r=R+p.g*1.6+1.2*Math.sin(3*th+t*.3+n),X=cx+Math.cos(th)*r,Y=cy+Math.sin(th)*r;
    return [X,Y,.5+.25*Math.exp(-Math.pow(ad(th,t*.22*dir+n),2)/.4)-.02*n,false,(cx-X)/r,(cy-Y)/r]}
};
function youAt(k,st){if(k=='you')return [195,300];   /* design coordinates; frame() adds the screen's offset */if(k=='home')return st.joined?[195,404]:[195,436];if(k=='gathering')return [195,392];var m=st.m;return [154+(195-154)*m-22+12*m,296]}
function otherAt(st){var m=st.m;return [236+(195-236)*m+22-12*m,296]}

var cur='home',prev=null,k=1,T0=0,st={joined:false,m:0},stPrev={joined:false,m:0};
var MORPH=2400,merge=null,you=[195,436],other=[236,296];
function morphTo(n){if(n==cur)return;prev=cur;stPrev={joined:st.joined,m:st.m};cur=n;st={joined:false,m:0};k=RM?1:0;T0=performance.now()}

/* touch on the ring: dust near the finger leans in a little and warms, then cools back to cream slowly */
var touch={x:195,y:300,tx:195,ty:300,on:0,to:0,has:false};
function tpos(e){var r=cv.getBoundingClientRect();touch.tx=e.clientX-r.left;touch.ty=e.clientY-r.top;
  if(!touch.has){touch.x=touch.tx;touch.y=touch.ty;touch.has=true}touch.to=touch.ty<CY+600?1:0}
var PH=document.getElementById('ph');
PH.addEventListener('pointermove',tpos);PH.addEventListener('pointerdown',tpos);
PH.addEventListener('pointerleave',function(){touch.to=0;touch.has=false});
PH.addEventListener('pointerup',function(e){if(e.pointerType!='mouse'){touch.to=0;touch.has=false}});

/* ---------- the card's dust: orange only, kept, never invented ----------
   home: a line along the card's inner edge (6 px in), drifting slowly along it, brighter at the two top corners.
   a dot has one of five states: 0 on the edge (or gathered round an action, by p.ge), 2 rising, 3 up in the shape above,
   4 falling back to its place on the edge. */
function makeEdge(L,R,T,B,r){var out=[],pts=[],i,a;                           // a rounded rect's left, top and right sides, 1 px apart, bottom-left round to bottom-right
  for(i=B;i>T+r;i--)pts.push([L,i]);for(a=Math.PI;a<1.5*Math.PI;a+=1/r)pts.push([L+r+Math.cos(a)*r,T+r+Math.sin(a)*r]);
  for(i=L+r;i<R-r;i++)pts.push([i,T]);for(a=1.5*Math.PI;a<2*Math.PI;a+=1/r)pts.push([R-r+Math.cos(a)*r,T+r+Math.sin(a)*r]);
  for(i=T+r;i<=B;i++)pts.push([R,i]);
  for(i=0;i<pts.length;i++){var p0=pts[Math.max(0,i-2)],p1=pts[Math.min(pts.length-1,i+2)],tx=p1[0]-p0[0],ty=p1[1]-p0[1],l=Math.hypot(tx,ty)||1;
    out.push([pts[i][0],pts[i][1],ty/l,-tx/l])}return out}                       // x, y, inward normal
var EDGE,EL,CORNER1,CORNER2,BB=1330,BEDGE,BL,BC1,BC2,cardOff=0,passPr=0;
/* the card's edges in its own design frame (top at 620, width CW), down to just past the screen's bottom */
function buildEdges(){var bot=Math.max(700,VH-CY+2);EDGE=makeEdge(14,CW-14,626,bot,40);EL=EDGE.length;CORNER1=(bot-666)+31;CORNER2=EL-(bot-666)-31;
  BEDGE=makeEdge(8.5,CW-8.5,620.5,BB,45.5);BL=BEDGE.length;BC1=(BB-666)+36;BC2=BL-(BB-666)-36}
buildEdges();
/* the card's border (as in redesign 3, back by Raghu's ask): a hairline of light on the card's own edge, barely there,
   brighter at the two top corners where the dust is brightest, drifting slowly with it, and lit near your dot as you slide */
/* built long enough to stay whole when the card slides up for the pass; it is drawn shifted by the card's offset */
function border(t,c1,c2){fx.lineCap='round';
  var o1=c1-CORNER1,o2=c2-CORNER2;                                               // follow the dust's lit places
  for(var pass=0;pass<2;pass++){fx.lineWidth=pass?3.2:1;
    for(var i=2;i<BL;i+=2){var e=BEDGE[i],a=i-(BC1+o1),b=i-(BC2+o2),lx=e[0]-lamp.x,ly=e[1]-lamp.y;
      if(e[1]+cardOff>VH-CY+6&&BEDGE[i-2][1]+cardOff>VH-CY+6)continue;
      var lit=.07+(.5*Math.exp(-a*a/4200)+.38*Math.exp(-b*b/5600))+.7*lamp.v*Math.exp(-(lx*lx+ly*ly)/9000);
      if(pass&&lit<.14)continue;
      fx.strokeStyle='rgba('+warmRGB(Math.min(1,.42+lit*.6))+','+(pass?lit*.16:Math.min(1,lit))+')';
      fx.beginPath();fx.moveTo(BEDGE[i-2][0],BEDGE[i-2][1]);fx.lineTo(e[0],e[1]);fx.stroke()}}}
/* the card's light (5 dec, Raghu, from three references): no dust and no motes on the card. light is a line: a hot
   hairline core with a soft bleed into the dark. quiet at rest; it glows only when something happens, so the glow means
   something. touching an action sends a current from the two lit corners along the top edge to the middle, widening and
   warming as it runs; it pours into the action's rim, which lights; while it loads the hottest part of that rim circles
   slowly; then it lets go. the bleed is drawn small and scaled up (a soft blur for free, no live blur filter), so older
   phones stay smooth; only the hairline core is drawn sharp. */
function smallCv(div){var c=document.createElement('canvas');c.width=Math.ceil(VW/div);c.height=Math.ceil(VH/div);var g=c.getContext('2d');g.scale(1/div,1/div);g.lineCap='round';g.lineJoin='round';return {c:c,g:g,div:div}}
var BLOOM=[smallCv(4),smallCv(9)];                                                   // a near bleed and a far one
function glowLine(pts,I,amp,oy){if(amp<.004)return;oy=oy||0;
  fx.globalCompositeOperation=ADD();fx.lineCap='round';fx.lineWidth=LIGHT?1.3:1.1;
  for(var i=1;i<pts.length;i++){var q=Math.min(1,I[i]*amp);if(q<.02)continue;var x0=pts[i-1][0],y0=pts[i-1][1]+oy,x1=pts[i][0],y1=pts[i][1]+oy;
    fx.strokeStyle=LIGHT?'rgba('+(229-Math.round(24*q))+','+(72-Math.round(16*q))+',15,'+Math.min(1,q*1.15)+')':'rgba(255,'+(170+Math.round(66*q))+','+(110+Math.round(104*q))+','+Math.min(1,q*1.1)+')';     // the core: amber, near cream where it is hottest
    fx.beginPath();fx.moveTo(x0,y0);fx.lineTo(x1,y1);fx.stroke();
    var n=BLOOM[0].g;n.strokeStyle=LIGHT?'rgba(240,96,30,'+(q*.22)+')':'rgba(255,118,48,'+(q*.3)+')';n.lineWidth=6;n.beginPath();n.moveTo(x0,y0);n.lineTo(x1,y1);n.stroke();
    var f=BLOOM[1].g;f.strokeStyle=LIGHT?'rgba(255,130,60,'+(q*.16)+')':'rgba(255,84,26,'+(q*.24)+')';f.lineWidth=14;f.beginPath();f.moveTo(x0,y0);f.lineTo(x1,y1);f.stroke()}
  fx.globalCompositeOperation='source-over'}
function bloomClear(){for(var b=0;b<2;b++){var B=BLOOM[b];B.g.setTransform(1,0,0,1,0,0);B.g.clearRect(0,0,B.c.width,B.c.height);
  B.g.setTransform(1/B.div,0,0,1/B.div,CX/B.div,CY/B.div);B.g.globalCompositeOperation='lighter'}}   // the bleed is drawn in the card's frame
function bloomDraw(){fx.save();fx.setTransform(DPR,0,0,DPR,0,0);fx.globalCompositeOperation=ADD();fx.imageSmoothingEnabled=true;fx.imageSmoothingQuality='high';
  fx.globalAlpha=1;fx.drawImage(BLOOM[1].c,0,0,VW,VH);fx.drawImage(BLOOM[0].c,0,0,VW,VH);fx.restore()}
/* the light's road (Raghu): from each top corner it runs down the card's side, turns, and travels straight in to the
   action, pouring into its end. built each frame from where the action is, so it follows the slide as it shrinks */
var flow={u:0,ut:0,a:0,at:0,rim:0,rt:0,sp:0,spt:0,load:0,lt:0,spin:0};   // u: how far the light has run along its road (past 1 its tail pours in)
function flowTo(o){for(var k2 in o)flow[k2]=o[k2]}
function actGeom(){var tr=document.getElementById('track')||document.getElementById('tap');if(!tr)return null;
  var pr=PH.getBoundingClientRect(),r=tr.getBoundingClientRect();
  return {el:tr,X0:r.left-pr.left-CX,Y0:r.top-pr.top-CY,Wd:r.width,Hd:r.height}}   // in the card's frame
function road(side,g){var pts=[],by=g.Y0+g.Hd/2,i,e,tx=g.X0;
  for(i=BC1+12;i>0;i-=3){e=BEDGE[i];if(e[1]>=by-14)break;pts.push([side?CW-e[0]:e[0],e[1]])}   // down the side
  for(var a=Math.PI;a>=Math.PI/2-.01;a-=.2){var x0=8.5+14+Math.cos(a)*14,y0=by-14+Math.sin(a)*14;pts.push([side?CW-x0:x0,y0])}   // the turn
  for(var xx=8.5+17;xx<=tx;xx+=3)pts.push([side?CW-xx:xx,by]);                                   // and in to the action
  return pts}
function streams(g){if(flow.a<.004||!g)return;
  for(var side=0;side<2;side++){var pts=road(side,g),n=pts.length-1,h=flow.u*n,tail=n*.5,I=[];
    for(var i=0;i<=n;i++){var d=i-h,v=0;
      if(d<=0&&d>=-tail)v=Math.pow(1+d/tail,1.7)+.45*Math.exp(-d*d/24);   // brightest at the head, a long soft tail behind it
      else if(d>0)v=.9*Math.exp(-d*d/10);
      I.push(v)}
    glowLine(pts,I,flow.a,cardOff)}}
/* the light that follows your dot along the edge while you slide */
var lamp={x:65,y:713,v:0,to:0};

/* the action's outline: a fine line of dots round the pill (it follows the slide's pill as it shrinks to a circle).
   behind your dot the line is lit orange; at rest a slow wave of light runs along the slide, once every 4 s, to say "this way".
   where the light pours in, the rim lights from its two ends round to the middle; while it loads the hottest part circles */
var pill={hot:0,to:0};                                                                // a word button's outline brightens while you hover or touch it
var RIMPTS=[];                                                                       // the rim's points this frame (the light rises from here)
function trackDots(t,g){if(!g)return;var tr=g.el,isTap=tr.id=='tap';
  pill.hot+=(pill.to-pill.hot)*.12;
  var A=document.getElementById('act'),op=parseFloat(getComputedStyle(A).opacity);if(op<.02)return;
  var X0=g.X0,Y0=g.Y0,Wd=g.Wd,Hd=g.Hd,R=Hd/2;
  var straight=Math.max(0,Wd-2*R),per=2*straight+2*Math.PI*R,n=Math.max(24,Math.round(per/4.2)),idle=!isTap&&lamp.v<.05&&!busy;
  op*=parseFloat(getComputedStyle(tr).opacity);
  var wave=X0-60+((t*1000)%4000)/4000*(Wd+120),pts=[],I=[],head=(flow.spin%1)*per,aR=straight+Math.PI*R/2,aL=2*straight+1.5*Math.PI*R,reach=flow.sp*per*.52;
  RIMPTS=pts;
  for(var i=0;i<=n;i++){var s=i/n*per,px,py;
    if(s<straight){px=X0+R+s;py=Y0}else if(s<straight+Math.PI*R){var a=-Math.PI/2+(s-straight)/R;px=X0+Wd-R+Math.cos(a)*R;py=Y0+R+Math.sin(a)*R}
    else if(s<2*straight+Math.PI*R){px=X0+Wd-R-(s-straight-Math.PI*R);py=Y0+Hd}else{var a2=Math.PI/2+(s-2*straight-Math.PI*R)/R;px=X0+R+Math.cos(a2)*R;py=Y0+R+Math.sin(a2)*R}
    var dR=Math.abs(s-aR),dL=Math.abs(s-aL);dR=Math.min(dR,per-dR);dL=Math.min(dL,per-dL);var d=Math.min(dR,dL),m=clamp01((reach-d)/12);
    var back=((head-s)%per+per)%per;pts.push([px,py]);I.push(m*(.45-.25*flow.load)+.35*m*Math.exp(-(reach-d)*(reach-d)/60)*(1-flow.load)+.75*flow.load*Math.exp(-back/(per*.3)));
    if(i==n)break;
    var lit=lamp.v*(px<lamp.x+6?1:Math.exp(-(px-lamp.x-6)*(px-lamp.x-6)/300)),wv=idle?.5*Math.exp(-(px-wave)*(px-wave)/700):0;
    if(isTap)lit=0;var hv=isTap?pill.hot*.34:0,al=(.16+wv+lit*.7+hv)*op*(1-.8*flow.rim*m);
    fx.fillStyle='rgba('+(LIGHT?(lit>.15?'229,72,15':hv>.08?'232,110,60':wv>.08?'150,110,90':'22,18,15'):(lit>.15?'255,120,60':hv>.08?'255,190,150':wv>.08?'255,214,186':'255,240,230'))+','+Math.min(1,al)+')';fx.fillRect(px-.6,py-.6,1.2,1.2)}
  glowLine(pts,I,flow.rim*op)}

/* the light goes up (Raghu): when it lets go of the action it rises from the rim to the ring above, scattered.
   two versions to compare (top bar): "dust" rises as fine specks, "glow" as soft lights that melt into the ring.
   as they arrive the ring takes them in: it pulses and glows, then settles. */
var RISE='dust',RS=[];                                                              // locked by Raghu, 5 dec: the light rises as dust
function glowSprite(c){var g=document.createElement('canvas');g.width=g.height=48;var q=g.getContext('2d'),r=q.createRadialGradient(24,24,0,24,24,24);
  r.addColorStop(0,'rgba(255,226,200,1)');r.addColorStop(.14,'rgba('+c+',.9)');r.addColorStop(.4,'rgba('+c+',.25)');r.addColorStop(.72,'rgba('+c+',.05)');r.addColorStop(1,'rgba('+c+',0)');
  q.fillStyle=r;q.fillRect(0,0,48,48);return g}
var SPR=[glowSprite('255,170,110'),glowSprite('255,120,60'),glowSprite('255,90,31')];
function pickTarget(){var best=0,bd=1e9;for(var n=0;n<9;n++){var j=(Math.random()*N)|0,dx=P[j].px-you[0],dy=P[j].py-you[1],d=dx*dx+dy*dy;if(d<bd){bd=d;best=j}}return best}   // the light lands near your dot
function liftOff(now){var src=RIMPTS.length?RIMPTS:[[CW/2,713]],M=RISE=='glow'?46:150;RS=[];
  for(var i=0;i<M;i++){var s=src[(Math.random()*src.length)|0];
    RS.push({sx:s[0]+CX+(Math.random()-.5)*3,sy:s[1]+CY+(Math.random()-.5)*3,j:pickTarget(),t0:now+Math.random()*700*QUICK,d:(2000+Math.random()*1100)*QUICK*1.2,
      sw:(Math.random()-.5)*46,ph:Math.random()*6.28,ci:(Math.random()*3)|0,sz:RISE=='glow'?10+Math.random()*10:.9+Math.random()*.9,a:.55+Math.random()*.4})}}
var pulse={t0:-1};
function risers(now){if(!RS.length)return;var alive=0,arrived=0;fx.globalCompositeOperation=ADD();
  for(var i=0;i<RS.length;i++){var r=RS[i],q=(now-r.t0)/r.d;if(q<0){alive++;continue}var T=P[r.j];
    if(q>=1){arrived++;var fq=(now-r.t0-r.d)/(1400*QUICK*1.2);if(fq>=1)continue;alive++;                     // it has arrived: it melts into the ring
      var al=r.a*(1-fq)*(1-passPr);if(RISE=='glow'){var z=r.sz*.5*(1-fq*.5);fx.globalAlpha=al*.7;fx.drawImage(SPR[r.ci],T.px-z/2,T.py-z/2,z,z)}
      else{fx.globalAlpha=al;fx.fillStyle=LIGHT?'rgb('+(229-Math.round(60*fq))+','+(72-Math.round(30*fq))+','+(15+Math.round(10*fq))+')':'rgb(255,'+(150+Math.round(90*fq))+','+(90+Math.round(140*fq))+')';fx.fillRect(T.px-r.sz/2,T.py-r.sz/2,r.sz,r.sz)}continue}
    alive++;var e=ease(q),X=r.sx+(T.px-r.sx)*e+Math.sin(q*Math.PI)*r.sw+Math.sin(q*7+r.ph)*3*(1-q),Y=r.sy+(T.py-r.sy)*e;
    var al2=r.a*Math.min(1,q*5)*(1-passPr);
    if(RISE=='glow'){var z2=r.sz*(1-.5*q);fx.globalAlpha=al2*.85;fx.drawImage(SPR[r.ci],X-z2/2,Y-z2/2,z2,z2)}
    else{fx.globalAlpha=al2;fx.fillStyle=LIGHT?'rgb('+(229-r.ci*20)+','+(72+r.ci*14)+',15)':'rgb(255,'+(110+r.ci*30)+','+(50+r.ci*25)+')';fx.fillRect(X-r.sz/2,Y-r.sz/2,r.sz,r.sz)}}
  fx.globalAlpha=1;fx.globalCompositeOperation='source-over';
  if(pulse.t0<0&&arrived>RS.length*.45)pulse.t0=now;                                         // enough has arrived: the ring answers
  if(!alive)RS=[]}
/* the ring's answer (Raghu): the same warmth the ring shows when you touch it, no halo. it starts at your dot, where the
   light arrives, and runs round the ring both ways as a soft band, then cools the way a touch cools */
function ringWave(now){if(pulse.t0<0)return null;var t=(now-pulse.t0)/1000;if(t>3.4){pulse.t0=-1;return null}
  return {front:t*210,env:t<1.7?1:Math.max(0,1-(t-1.7)/1.2)}}

function cardDust(t,now,dt){fx.setTransform(DPR,0,0,DPR,0,0);fx.clearRect(0,0,VW,VH);fx.translate(CX,CY);   // the card's light is drawn in the card's frame
  lamp.v+=(lamp.to-lamp.v)*apr(dt,lamp.to>lamp.v?.18:.6);
  var fq=busy?QUICK:1;   // during the moment the light runs on the moment's clock
  flow.u+=(flow.ut-flow.u)*apr(dt,(flow.ut>flow.u?1.0:.6)*fq);flow.a+=(flow.at-flow.a)*apr(dt,(flow.at>flow.a?.4:.35)*fq);
  flow.sp+=(flow.spt-flow.sp)*apr(dt,.45*fq);flow.rim+=(flow.rt-flow.rim)*apr(dt,(flow.rt>flow.rim?.35:.6)*fq);flow.load+=(flow.lt-flow.load)*apr(dt,.7*fq);
  if(!RM)flow.spin+=dt/(2.8*fq);                                                                  // one slow turn every 2.8 s
  var c1=CORNER1+22*Math.sin(t*.09),c2=CORNER2+26*Math.sin(t*.07+2);
  fx.save();fx.translate(0,cardOff);border(t,c1,c2);fx.restore();
  var g=actGeom();bloomClear();streams(g);trackDots(t,g);bloomDraw();fx.setTransform(DPR,0,0,DPR,0,0);risers(now)}   // the rising light travels in screen space

var last=0;
function frame(now){var t=now/1000,dt=Math.min(.05,last?(now-last)/1000:.016);last=now;x.clearRect(0,0,VW,VH);
  var oT=offOf(cur),oA=prev?offOf(prev):oT,oe=apr(dt,.3);OC[0]+=(oT[0]-OC[0])*oe;OC[1]+=(oT[1]-OC[1])*oe;   // the current shape's place eases when the layout re-solves (card opens, keyboard)
  if(k<1){k=Math.min(1,(now-T0)/MORPH)}
  var mv=ease((k-.2)/.6),spread=Math.sin(Math.PI*k)*12;   // thin -> soft -> move -> settle
  if(merge){var q=Math.min(1,(now-merge.t0)/merge.d);st.m=merge.from+(merge.to-merge.from)*ease(q);var ms=Math.sin(Math.PI*q)*12;if(q>=1)merge=null}else var ms=0;
  touch.x+=(touch.tx-touch.x)*apr(dt,.1);touch.y+=(touch.ty-touch.y)*apr(dt,.1);
  touch.on+=(touch.to-touch.on)*apr(dt,touch.to>touch.on?.22:1.1);
  var aIn=apr(dt,.32),hIn=apr(dt,.16),hOut=apr(dt,1.8),rw=RM?null:ringWave(now);
  /* light (5 dec, Raghu's stipple refs): on paper a shape is drawn by how dense the dots are, not by glow. light comes
     from above, so each shape is sparse and pale on its top side and dense and dark on its lower side */
  var sx=0,sy=0,sr=0,cx0=SHD.x,cy0=SHD.y,r0=SHD.r;
  for(var i=0;i<N;i++){var p=P[i],B=SH[cur](p,t,st),X=B[0]+OC[0],Y=B[1]+OC[1],br=B[2],hot=B[3];
    if(k<1&&prev){var A=SH[prev](p,t,stPrev),AX=A[0]+oA[0],AY=A[1]+oA[1];X=AX+(X-AX)*mv;Y=AY+(Y-AY)*mv;br=A[2]+(br-A[2])*mv;hot=mv>.5?hot:A[3];
      X+=p.dx*Math.abs(p.g)*spread;Y+=p.dy*Math.abs(p.g)*spread}
    if(ms){X+=B[4]*Math.abs(p.g)*ms;Y+=B[5]*Math.abs(p.g)*ms}                       // fibres grow inward while the rings merge
    var tf=0,lx=0,ly=0;
    if(touch.on>.002&&!RM){var ddx=touch.x-X,ddy=touch.y-Y;tf=touch.on*Math.exp(-(ddx*ddx+ddy*ddy)/3200);lx=(ddx*.2-ddy*.06)*tf;ly=(ddy*.2+ddx*.06)*tf}
    if(rw){var wx=X-you[0],wy=Y-you[1],wd=Math.sqrt(wx*wx+wy*wy)-rw.front,wv=rw.env*.85*Math.exp(-wd*wd/7200);if(wv>tf)tf=wv}   // the arrival warms it like a touch
    p.ox+=(lx-p.ox)*aIn;p.oy+=(ly-p.oy)*aIn;p.h+=(tf-p.h)*(tf>p.h?hIn:hOut);
    var px=X+p.ox,py=Y+p.oy,h=p.h,shd=1;p.px=px;p.py=py;
    if(LIGHT){var ux=(px-cx0)/r0,uy=(py-cy0)/r0;sx+=px;sy+=py;sr+=Math.sqrt(ux*ux+uy*uy)*r0;
      shd=Math.min(1,Math.max(.12,.5+.62*(uy*.93+ux*.28)));shd=.3+.85*shd*shd}
    var al=Math.min(1,p.al*br*(1+h*.9)*DUSTA*shd);
    x.fillStyle='rgba('+(hot?(p.w<.08?AMB:VERM):h>.01?warmRGB(Math.min(1,h*1.25)):CREAM)+','+al+')';
    var ps=LIGHT?p.s*(.85+.55*shd):p.s;if(LIGHT||p.star){x.beginPath();x.arc(px,py,ps,0,6.2832);x.fill()}else x.fillRect(px-ps/2,py-ps/2,ps,ps)}
  if(LIGHT){SHD.x+=(sx/N-SHD.x)*.2;SHD.y+=(sy/N-SHD.y)*.2;SHD.r+=(Math.max(30,sr/N)-SHD.r)*.2}
  var Y2=youAt(cur,st),ya=apr(dt,.35);Y2=[Y2[0]+OC[0],Y2[1]+OC[1]];you[0]+=(Y2[0]-you[0])*ya;you[1]+=(Y2[1]-you[1])*ya;
  x.fillStyle=YOU;x.beginPath();x.arc(you[0],you[1],3,0,6.2832);x.fill();              // you: a dot
  if(cur=='person'||(prev=='person'&&k<1)){var O=otherAt(st);O=[O[0]+OC[0],O[1]+OC[1]];other[0]+=(O[0]-other[0])*ya;other[1]+=(O[1]-other[1])*ya;
    x.fillStyle='rgba('+INK+','+(cur=='person'?.95*Math.min(1,k*2):.95*(1-k))+')';x.beginPath();x.arc(other[0],other[1],2.6,0,6.2832);x.fill()}
  cardDust(t,now,dt);
  if(!document.hidden)requestAnimationFrame(frame)}
requestAnimationFrame(frame);document.addEventListener('visibilitychange',function(){if(!document.hidden){last=0;requestAnimationFrame(frame)}});

/* a word button: dust comes round the word while you hover or touch it; pressing it (when it does something) loads and rises */
/* the dust makes a pill just outside the button's own pill: 9 px away while you hover, closing to 5 px and turning faster while it loads */
function btnShape(b,gap){var pr=PH.getBoundingClientRect(),r=b.getBoundingClientRect(),w=r.width,h=r.height;
  return {x:r.left-pr.left+w/2,y:r.top-pr.top+h/2,hw:Math.max(0,w/2-h/2),r:h/2+gap}}
function tapBtn(b,s,acts){
  function near(){pill.to=1;if(busy)return;flowTo({ut:.3,at:.45,rt:.3,spt:.3})}   // a touch stirs the light: it sets off down the sides, the rim's ends warm
  function away(){pill.to=0;if(!busy)flowTo({ut:0,at:0,rt:0,spt:0})}
  b.addEventListener('pointerenter',near);b.addEventListener('focus',near);b.addEventListener('pointerleave',away);b.addEventListener('blur',away);
  b.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse')near()});
  b.addEventListener('click',function(){if(acts)moment(s,'tap')})}

/* the slide: your dot follows the finger 1:1 from where you grabbed it, resists softly past the ends, and on release a
   critically damped spring carries your release speed home or to the end. the edge's light follows your dot. */
function slide(th,s){var W=(th.parentNode.clientWidth||318)-58,pos=0,vel=0,target=0,drag=false,grab=0,hist=[],raf=0,done=false;
  function rub(o){return o*80*.55/(80+.55*Math.abs(o))}
  function draw(){var v=pos<0?rub(pos):pos>W?W+rub(pos-W):pos;th.style.transform='translateX('+v+'px)';
    th.setAttribute('aria-valuenow',Math.round(Math.max(0,Math.min(1,v/W))*100));$('lbl').style.opacity=Math.max(0,1-v/W*1.5);
    lamp.x=65+v;lamp.y=713;lamp.to=drag||Math.abs(vel)>5?.35+.65*Math.max(0,Math.min(1,v/W)):0}
  function step(now){var dt=Math.min(.032,(now-(step.l||now))/1000)||.016;step.l=now;
    var om=2*Math.PI/.38;for(var n=0;n<4;n++){var h=dt/4,a=-om*om*(pos-target)-2*om*vel;vel+=a*h;pos+=vel*h}
    draw();if(Math.abs(pos-target)<.3&&Math.abs(vel)<4){pos=target;vel=0;draw();raf=0;step.l=0;if(target==W&&!done){done=true;moment(s,'slide')}return}
    raf=requestAnimationFrame(step)}
  function go(t){target=t;if(RM){pos=t;vel=0;draw();if(t==W&&!done){done=true;moment(s,'slide')}return}if(!raf)raf=requestAnimationFrame(step)}
  th.addEventListener('pointerdown',function(e){if(done)return;drag=true;if(raf){cancelAnimationFrame(raf);raf=0;step.l=0}vel=0;
    var sc=1;grab=e.clientX*sc-pos;hist=[[performance.now(),pos]];th.setPointerCapture(e.pointerId);draw()});
  th.addEventListener('pointermove',function(e){if(!drag)return;var sc=1;pos=e.clientX*sc-grab;
    hist.push([performance.now(),pos]);if(hist.length>6)hist.shift();draw()});
  function end(){if(!drag)return;drag=false;var a=hist[0],b=hist[hist.length-1],v=(b[0]-a[0])>0?(b[1]-a[1])/((b[0]-a[0])/1000):0;
    vel=v;var proj=pos+(v/1000)*.99/(1-.99);go(proj>W*.8?W:0)}
  th.addEventListener('pointerup',end);th.addEventListener('pointercancel',end);
  th.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key=='ArrowRight')go(W)})}

/* ---------- your pass: the card slides up (sample pass) ----------
   the card follows the finger 1:1 from where you grabbed it, resists past the ends, and on release a soft critically
   damped spring takes your speed to open or closed. a tap on "your pass ↑" or the grip opens or closes it. */
function qr(){var M=25,c=8,o='',inF=function(a,b){return (a<7&&b<7)||(a>M-8&&b<7)||(a<7&&b>M-8)};
  for(var a=0;a<M;a++)for(var b=0;b<M;b++){var on;
    if(inF(a,b)){var fa=a<7?a:a-(M-7),fb=b<7?b:b-(M-7),ring=fa==0||fa==6||fb==0||fb==6,core=fa>1&&fa<5&&fb>1&&fb<5;on=ring||core}
    else if((a==7||a==M-8)&&b<8||(b==7||b==M-8)&&a<8)on=false;else on=rnd(a*31+b,41)<.5;
    if(on)o+='<circle cx="'+(a*c+c/2)+'" cy="'+(b*c+c/2)+'" r="2.7"/>'}
  return '<svg width="200" height="200" viewBox="0 0 200 200" aria-label="sample pass code" fill="rgba('+INK+',.92)">'+o+'</svg>'}
/* #pass is filled by the page from its data */
var cardBase=0;   /* the card's rest offset: 0 = full card, 120 = the slim bar (only the three places) */
var OPEN=-470,sheet={pos:0,vel:0,target:0,raf:0,drag:false,on:false,l:0,grab:0,hist:[],moved:0};
function rubber(o){return o*80*.55/(80+.55*Math.abs(o))}
function clamp01(v){return Math.max(0,Math.min(1,v))}
function sheetDraw(){var v=sheet.pos,y=v>0?rubber(v):v<OPEN?OPEN+rubber(v-OPEN):v,pr=clamp01(y/OPEN);cardOff=y+cardBase;passPr=pr;
  $('card').style.transform='translateY('+(y+cardBase)+'px)';$('veil').style.opacity=pr*.97;
  $('words').style.opacity=pr>0?1-clamp01(pr/.45):'';                                    // the words behind step back first, so nothing reads through the pass
  $('pass').style.opacity=clamp01((pr-.3)/.55);$('pass').setAttribute('aria-hidden',pr<.5);
  var fade=1-clamp01(pr/.25);$('act').style.opacity=fade;$('nav').style.opacity=fade;$('act').style.pointerEvents=pr>.5?'none':''}
function sheetStep(now){var dt=Math.min(.032,(now-(sheet.l||now))/1000)||.016;sheet.l=now;
  var om=2*Math.PI/.55;for(var n=0;n<4;n++){var h=dt/4,a=-om*om*(sheet.pos-sheet.target)-2*om*sheet.vel;sheet.vel+=a*h;sheet.pos+=sheet.vel*h}
  sheetDraw();if(Math.abs(sheet.pos-sheet.target)<.3&&Math.abs(sheet.vel)<4){sheet.pos=sheet.target;sheet.vel=0;sheetDraw();sheet.raf=0;sheet.l=0;return}
  sheet.raf=requestAnimationFrame(sheetStep)}
function sheetGo(t){if(!sheet.on)return;sheet.target=t;if(RM){sheet.pos=t;sheet.vel=0;sheetDraw();return}if(!sheet.raf)sheet.raf=requestAnimationFrame(sheetStep)}
function setBase(to){var from=cardBase,t0=performance.now(),d=RM?0:(setBase.d||900);setBase.d=0;if(setBase.r)cancelAnimationFrame(setBase.r);
  (function f(now){var q=d?Math.min(1,(now-t0)/d):1;cardBase=from+(to-from)*ease(q);sheetDraw();if(q<1)setBase.r=requestAnimationFrame(f)})(t0)}
/* the nudge: a card that opens lifts a few px and settles once, so people know it opens (a kick on the same spring) */
function nudge(){if(!sheet.on||sheet.target||sheet.drag||busy||RM)return;sheet.vel=-280;if(!sheet.raf)sheet.raf=requestAnimationFrame(sheetStep)}
function setPass(on){sheet.on=on;if(sheet.raf)cancelAnimationFrame(sheet.raf);sheet.raf=0;sheet.l=0;sheet.pos=sheet.target=sheet.vel=0;sheetDraw()}
(function(){var C=$('card');
  C.addEventListener('pointerdown',function(e){if(!sheet.on||busy||e.target.closest('a'))return;sheet.drag=true;sheet.moved=0;
    if(sheet.raf){cancelAnimationFrame(sheet.raf);sheet.raf=0;sheet.l=0}sheet.vel=0;
    var sc=1;sheet.grab=e.clientY*sc-sheet.pos;sheet.hist=[[performance.now(),sheet.pos]];C.setPointerCapture(e.pointerId)});
  C.addEventListener('pointermove',function(e){if(!sheet.drag)return;var sc=1,p=e.clientY*sc-sheet.grab;
    sheet.moved=Math.max(sheet.moved,Math.abs(p-sheet.hist[0][1]));sheet.pos=p;sheet.hist.push([performance.now(),p]);if(sheet.hist.length>6)sheet.hist.shift();sheetDraw()});
  function end(){if(!sheet.drag)return;sheet.drag=false;
    if(sheet.moved<6){sheetGo(sheet.target?0:OPEN);return}                                   // a tap opens or closes
    var a=sheet.hist[0],b=sheet.hist[sheet.hist.length-1],v=(b[0]-a[0])>0?(b[1]-a[1])/((b[0]-a[0])/1000):0;
    /* a flick decides by its direction; a slow let-go by where the projection lands (a third of the way is enough to open) */
    sheet.vel=v;var proj=sheet.pos+(v/1000)*.99/(1-.99);sheetGo(v<-250?OPEN:v>250?0:proj<OPEN*(sheet.target?.67:.33)?OPEN:0)}
  C.addEventListener('pointerup',end);C.addEventListener('pointercancel',end);
  document.addEventListener('keydown',function(e){if(e.key=='Escape'&&sheet.target)sheetGo(0)})})();
/* the moment (light rule): the screen goes quiet, light runs from the card's two top corners down its sides and in to the
   action, pours into its two ends, the rim loads (one turn in 2.8 s), the light lets go and rises to the shape, the shape
   answers with warmth, the result settles (~8 s). the write to the app starts at once; the screen waits for the light. */
var busy=false,timers=[];
var QUICK=.5;   /* the moment's length: 1 = the old ~8 s, .5 = ~4 s */
function later(f,ms){timers.push(setTimeout(f,ms*QUICK))}
function moment(v,kind){if(busy)return;busy=true;var w=$('words'),next=OCPeople.commit(v);
  if(RM){next.then(function(n){if(n.joined)st.joined=true;OCPeople.render(n);busy=false});return}
  $('dim').classList.add('on');$('meta').style.opacity=0;lamp.to=0;
  if(kind=='slide'){$('track').classList.add('circle');var th=$('thumb');th.style.transition='transform '+(.75*QUICK*1.1)+'s cubic-bezier(.65,0,.35,1)';th.style.transform='translateX(0)';$('lbl').style.opacity=0}
  else $('tap').style.color='rgba('+INK+',.45)';
  flowTo({ut:1.5,at:1,rt:0,spt:0,lt:0});
  later(function(){flowTo({rt:1,spt:1})},1050);
  later(function(){flowTo({at:0,lt:1})},2100);
  later(function(){$('status').textContent=v.action.working;$('status').classList.add('on')},700);
  later(function(){liftOff(performance.now());flowTo({rt:0,lt:0,spt:0,ut:0});$('act').style.opacity=0;$('dim').classList.remove('on')},4200);
  later(function(){next.then(function(n){if(n.joined)st.joined=true})},6300);
  later(function(){$('status').classList.remove('on');w.classList.add('fade')},6600);
  later(function(){next.then(function(n){OCPeople.render(n);$('act').style.opacity=1;w.classList.remove('fade')})},7200);
  later(function(){busy=false},8000)}
function momentReset(){timers.forEach(clearTimeout);timers=[];busy=false;flowTo({ut:0,at:0,rt:0,spt:0,lt:0});RS=[];$('dim').classList.remove('on');$('status').classList.remove('on');$('act').style.opacity=1}

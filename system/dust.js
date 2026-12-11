/* orange chowk · redesign 5 · the dust (lightweight 2d engine for screen studies)
   every dot is a creative; dot 0 is you. forms are drawn in css pixels around a box.
   - morphs carry particles on from where they are now (a change of mind never jumps)
   - duration follows intent: 'fn' 320 ms, 'explore' 1200 ms, 'ceremony' 2800 ms
   - reduced motion: forms land at once, no drift; pauses when the page is hidden
   - the canvas never holds a control. this is a study engine, not the final renderer. */
(function(){
'use strict';
const DUR={fn:320,explore:1200,ceremony:2800};
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function rng(seed){let s=seed>>>0;return()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296)}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;      // soft in and out for formations
const easeOut=t=>1-Math.pow(1-t,4);

function Dust(canvas,opt={}){
  const ctx=canvas.getContext('2d');
  const N=opt.n||1500, R=rng(opt.seed||7);
  const P=[]; // x,y,fx,fy,tx,ty,t0,dur,delay,size,alpha,phase
  let W=0,H=0,dpr=1,box={cx:0,cy:0,r:120},raf=0,running=true,name='none',ripples=[],youGlow=1,youOn=true;
  const ink=opt.ink||'242,238,229', you=opt.you||'255,90,31';
  for(let i=0;i<N;i++){const s=R();P.push({x:0,y:0,fx:0,fy:0,tx:0,ty:0,t0:0,dur:1,dl:0,
    size:i===0?0:(.55+Math.pow(s,6)*1.5), a:.28+R()*.55, ph:R()*6.283, sp:.4+R()*.8, sx:R(), sy:R(), k:R(), j:R()})}

  function resize(){
    dpr=Math.min(2,devicePixelRatio||1);W=canvas.clientWidth;H=canvas.clientHeight;
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();addEventListener('resize',()=>{resize();if(name!=='none')form(name,{intent:'fn',keep:true})});

  /* ---- forms: each returns a target for particle i (0 = you) ---- */
  const F={
    // the community at rest: scattered across the whole screen, thinner at the edges
    field(i,p){if(i===0)return[box.cx,box.cy];const m=1.15;return[ (p.sx*m-(m-1)/2)*W, (p.sy*m-(m-1)/2)*H ]},
    // the square before it gathers: people standing loosely on a paved ground, a faint grid, not a night sky
    plaza(i,p){const {cx,cy}=box; if(i===0)return[cx,cy]; const C=Math.ceil(Math.sqrt(N)), cell=Math.max(W,H)*1.02/C,
      col=i%C, row=Math.floor(i/C), jit=cell*.14;
      return[cx-C*cell/2+(col+.5)*cell+(p.k-.5)*jit*2, cy-C*cell/2+(row+.5)*cell+(p.j-.5)*jit*2]},
    // the chowk in plan: a square of double walls, an entrance in the middle of each side, paths to the centre
    chowk(i,p){const {cx,cy,r}=box; if(i===0)return[cx,cy];
      const k=p.k, j=p.j, gap=.17;
      if(k<.58){ // walls: two parallel lines, broken at each entrance
        const side=Math.floor(j*4), u=(j*4)%1; let t=u*2-1; if(Math.abs(t)<gap)t=t<0?-gap:gap;
        const inner=p.sx<.45, d=inner?.86:1, jit=(p.sy-.5)*.012*r;
        let x=t*r*d, y=-r*d+jit; return rot(side,x,y,cx,cy)}
      if(k<.78){ // the four paths through the entrances, out into the city
        const side=Math.floor(j*4), u=(j*4)%1, y=-(.12+u*1.05)*r, x=(p.sx-.5)*.035*r; return rot(side,x,y,cx,cy)}
      // the courtyard floor: sparse, a little denser near the centre
      const a=p.sx*6.283, d=Math.pow(p.sy,.8)*.78*r; return[cx+Math.cos(a)*d, cy+Math.sin(a)*d]},
    // a room: a ring of people, you take a place in it
    room(i,p){const {cx,cy,r}=box; if(i===0)return[cx+Math.cos(-1.5708)*r*.82,cy+Math.sin(-1.5708)*r*.82];
      const a=p.j*6.283, w=p.k<.82?(.82+(p.sx-.5)*.07):(.25+p.sx*.45); return[cx+Math.cos(a)*r*w, cy+Math.sin(a)*r*w]},
    // the ground of the chowk seen from where you stand: rows that open towards you
    horizon(i,p){const y0=box.cy, depth=box.r; if(i===0)return[W/2,y0+depth*.42];
      const row=Math.floor(p.k*14), z=row/13, y=y0+Math.pow(z,1.8)*depth, spread=.35+z*1.1, x=W/2+(p.j-.5)*W*spread;
      return[x,y+(p.sy-.5)*2]},
    // a threshold
    arch(i,p){const {cx,cy,r}=box; if(i===0)return[cx,cy+r*1.12];
      const w=r*.62, k=p.k, j=p.j;
      if(k<.7){const L=Math.PI*w+2*1.4*r, s=j*L; let x,y;
        if(s<1.4*r){x=-w;y=r*.7-s}else if(s<1.4*r+Math.PI*w){const a=Math.PI+(s-1.4*r)/w;x=Math.cos(a)*w;y=-r*.7+Math.sin(a)*w}else{x=w;y=-r*.7+(s-1.4*r-Math.PI*w)}
        const jit=(p.sx-.5)*.03*r; return[cx+x+jit,cy+y]}
      return[cx+(p.sx-.5)*w*1.6, cy-r*.5+p.sy*r*1.2]},
    // gather: everyone drawn loosely towards the centre (a pause, a breath)
    gather(i,p){const {cx,cy,r}=box; if(i===0)return[cx,cy]; const a=p.sx*6.283, d=Math.pow(p.sy,.55)*r*1.35; return[cx+Math.cos(a)*d, cy+Math.sin(a)*d]}
  };
  function rot(side,x,y,cx,cy){const c=[1,0,-1,0][side],s=[0,1,0,-1][side];return[cx+x*c-y*s, cy+x*s+y*c]}

  function form(n,o={}){
    if(!F[n])return; const now=performance.now(), dur=RM.matches?0:(DUR[o.intent]??o.dur??DUR.explore);
    const stagger=RM.matches?0:(o.stagger??.35);
    if(o.box)box=Object.assign({},box,o.box);
    name=n;
    P.forEach((p,i)=>{const t=F[n](i,p); p.fx=p.x; p.fy=p.y; p.tx=t[0]; p.ty=t[1]; p.t0=now; p.dur=Math.max(1,dur*(1-stagger));
      p.dl=dur*stagger*(o.from==='centre'?Math.hypot(t[0]-box.cx,t[1]-box.cy)/(box.r*1.6):p.k); if(!o.keep&&o.place){p.x=p.fx=t[0];p.y=p.fy=t[1]}});
    kick(); return new Promise(res=>setTimeout(res,dur));
  }
  function place(n,o={}){form(n,Object.assign({},o,{place:true,intent:'fn'}))}

  // a touch moves the nearby group; it settles back gently
  function ripple(x,y,power=1){if(RM.matches)return;ripples.push({x,y,t0:performance.now(),power});kick()}

  function draw(now){
    raf=0; ctx.clearRect(0,0,W,H);
    const drift=RM.matches?0:1; let moving=false;
    ripples=ripples.filter(r=>now-r.t0<1600);
    ctx.fillStyle=`rgb(${ink})`;
    for(let i=1;i<N;i++){const p=P[i];
      let t=(now-p.t0-p.dl)/p.dur; if(t<1)moving=true; t=Math.max(0,Math.min(1,t)); const e=ease(t);
      p.x=p.fx+(p.tx-p.fx)*e; p.y=p.fy+(p.ty-p.fy)*e;
      let x=p.x+Math.sin(now*.0004*p.sp+p.ph)*1.1*drift, y=p.y+Math.cos(now*.00033*p.sp+p.ph)*1.1*drift;
      for(const r of ripples){const dx=x-r.x,dy=y-r.y,d=Math.hypot(dx,dy)+.01,age=(now-r.t0)/1600,front=age*160;
        const f=Math.max(0,1-Math.abs(d-front)/40)*(1-age)*14*r.power; x+=dx/d*f; y+=dy/d*f; moving=true}
      ctx.globalAlpha=p.a; const s=p.size; ctx.fillRect(x-s/2,y-s/2,s,s);
    }
    ctx.globalAlpha=1;
    // you: a warm point with a soft light, always on top
    const y0=P[0]; let t=(now-y0.t0-y0.dl)/y0.dur; if(t<1)moving=true; t=Math.max(0,Math.min(1,t)); const e=easeOut(t);
    y0.x=y0.fx+(y0.tx-y0.fx)*e; y0.y=y0.fy+(y0.ty-y0.fy)*e;
    if(youOn){const breath=RM.matches?1:1+.06*Math.sin(now*.0018);
      const g=ctx.createRadialGradient(y0.x,y0.y,0,y0.x,y0.y,26*breath*youGlow);
      g.addColorStop(0,`rgba(${you},.42)`);g.addColorStop(.35,`rgba(${you},.12)`);g.addColorStop(1,`rgba(${you},0)`);
      ctx.fillStyle=g;ctx.fillRect(y0.x-30,y0.y-30,60,60);
      ctx.fillStyle=`rgb(${you})`;ctx.beginPath();ctx.arc(y0.x,y0.y,4.2,0,6.283);ctx.fill()}
    if(running&&(drift||moving))kick();
  }
  function kick(){if(!raf&&running&&!document.hidden)raf=requestAnimationFrame(draw)}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
  RM.addEventListener?.('change',kick);

  return{form,place,ripple,kick,
    setBox(b){box=Object.assign({},box,b)},
    you(){return{x:P[0].x,y:P[0].y}},
    showYou(v){youOn=v;kick()},
    // put your dot exactly somewhere (e.g. where a full stop sat in the text)
    youAt(x,y){const p=P[0];p.x=p.fx=p.tx=x;p.y=p.fy=p.ty=y;p.t0=performance.now();p.dl=0;p.dur=1;kick()},
    glow(v){youGlow=v;kick()},
    get reduced(){return RM.matches}};
}
window.Dust=Dust;
})();

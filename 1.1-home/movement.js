// A tiny controller for home. No layout, copy, controls or data live in the canvas.
function motionAt(node,when,photo) {
  const canvas=node.querySelector('canvas'), fallback=node.querySelector('img');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const limit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const shapes=['courtyard','room','mark','record','chair'];
  const weight=k=>shapes.map(s=>+(k===s));
  let form=when, point=true, active=true, visible=true, still=false, level=0, field, cost=0, count=0;
  let goal=weight(form), start=goal.slice(), at=goal.slice(), change=1;
  let spin=0,time=0,last=0,request=0, view=0, aim=0, drag=0, lift=0, yAim=0, play=false, sound=0;
  let failed=false,ready=false,dirty=true, af=0;
  function flat(){
    canvas.hidden=true; failed=true;
    fallback.hidden=false; fallback.src=photo(form,point);
  }
  function load(q) {
    level=q; cost=0;count=0;
    const short=(navigator.hardwareConcurrency||6)<4 || (navigator.deviceMemory||6)<4;
    if(short && level<1)level=1;
    let n=[23800,12800,6500][level], size=[728,532,410][level];
    if(matchMedia('(min-width:1010px)').matches && document.querySelectorAll('.phone').length>1) {
       n=[18900,11500,6500][level];size=[612,504,400][level];
    }
    canvas.height=canvas.width=size;
    field=homeField(canvas,n,[1.73,2.02,2.2][level]);
  }
  function draw(now){
    request=0;if(failed||!visible||!active||document.hidden||!node.clientWidth)return;
    if((reduce.matches||still)&&!dirty)return;
    const interval=level===2?64:level===1?44:32;
    if(last&&now-last<interval&&!dirty){startDrawing();return}
    const delta=Math.min(.10,(now-(last||now))/1000);last=now;
    const fixed=reduce.matches||still;
    try{
      if(!field)load(level);
      if(fixed){change=1;aim=0;drag=0;view=0;lift=0;sound=0}
      else{
        time+=delta;
        change=limit(change+delta/1.20);
        view+=(aim+drag-view)*(1-Math.exp(-delta*7.2));
        lift+=(yAim-lift)*(1-Math.exp(-delta*6.2));
        sound+=((play?1:0)-sound)*(1-Math.exp(-delta*5));
        spin+=delta*(.062+sound*.87);
      }
      let u=change<.5?4*change**3:1-(-2*change+2)**3/2;
      at=start.map((s,i)=>s+(goal[i]-s)*u);
      const t0=performance.now();
      field.render(time,at,view,lift,null,1,spin,sound,point);
      if(!ready){ready=true;canvas.hidden=false;fallback.hidden=true;}
      dirty=false;
      cost+=performance.now()-t0;count++;
      if(count>=24){
        if(cost/count>15&&level<2) load(level+1);
        else {cost=0;count=0}
      }
      if(!fixed)startDrawing();
    }catch(e){flat()}
  }
  function startDrawing(){if(!request&&!failed&&active&&visible&&!document.hidden)request=requestAnimationFrame(draw)}
  function wake(){dirty=true;last=0;startDrawing()}
  if(typeof IntersectionObserver!=='undefined'){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake()}).observe(node);
  }
  document.addEventListener('visibilitychange',wake);
  if(reduce.addEventListener)reduce.addEventListener('change',wake);
  window.addEventListener('resize',wake);
  canvas.addEventListener('contextlost',flat);
  wake();
  return {
    shape(k,lit=true){
      point=lit;
      if(k!==form){start=at.slice();goal=weight(k);form=k;change=0;drag=0;}
      if(failed){flat();return}wake();
    },
    playing(on){play=on;wake()},
    park(on){active=!on;if(active)wake()},
    pause(on){still=on;wake()},
    lean(x,y){aim=x*.29;yAim=y*.09;startDrawing()},
    turn(shift){drag+=shift;startDrawing()}
  };
}

// home study, adapted from the uploaded orange chowk dust studies 01.
'use strict';
/* Bent ash, split back, rush envelope. Centimetres, y up, positive z forward.
   Each sample is independent so even the smallest budget retains every part. */
function homeChair(N) {
  const {PI,sin,cos,atan2,hypot,abs,pow,sqrt,floor,max,min}=Math, TAU=2*PI;
  const cloud=new Float32Array(4*N);
  let seed=71549;
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const fuzz=()=>(rand()+rand()+rand()-1.5);
  const yaw=.557, C=cos(yaw), S=sin(yaw);
  for(let i=0;i<N;i++){
    const pick=rand(),side=rand()<.5?-1:1, t=rand(), a=rand()*TAU;
    let x=0,y=0,z=0,l=1;
    // Round or oval section following an upright. Collar highlights at the joints.
    function post(x0,z0,dx,dz,radius,depth,bright){
      const aa=rand()<.27?yaw+(rand()<.5?0:PI)+fuzz()*.083:a;
      const u=cos(aa)*radius,v=sin(aa)*depth;
      x=x0+u;z=z0+v;y-=u*dx+v*dz;
      l=bright*(.39+.30*abs(cos(aa-yaw))**6+.56*max(0,-u/radius)+.45*max(0,cos(aa-yaw))**12);
    }
    // Main bentwood arm. Its oval section rolls from vertical to flatter near the hands.
    if(pick<.238){
      const u=(rand()<.038?1:t)*2.18, h=cos(u), w=sin(u)*side;
      const aa=rand()<.30?(rand()<.5?-1:1)*PI/2+fuzz()*.11:a;
      const cap=u===2.18?sqrt(rand()):1;
      const b=(1.66-.38*h)*cos(aa)*cap, rise=(2.31+.85*h)*sin(aa)*cap;
      x=(28.5+b)*w; z=-(27+b)*h; y=65.2+10.6*h+rise;
      l=.43+.88*max(0,sin(aa))+.34*max(0,-w*cos(aa))+.37*abs(sin(aa))**8;
    } else if(pick<.394){
      // The front posts curve out to catch the arms.
      y=60*t;
      const k=t*t*t*t;
      post(side*(25.3-5*t+4.4*k),22.3-7*t,(side*(-5+17.6*t**3))/60,-7/60,1.05+.90*t,1.0+.95*t,.88+.30*t);
    } else if(pick<.539){
      // Swept rear legs continue above the seat, touching the hoop at the shoulder.
      y=72.6*t;
      const j=t-.53;
      post(side*(19.4+10.2*j*j), -17.9-36*min(0,j)**2+1.3*j,side*20.4*j/72.6,(1.3-72*min(0,j))/72.6,1.06+.76*sin(t*2.5),1.12+1.1*sin(t*2.5),.77+.27*t);
    } else if(pick<.633){
      // A forked splat, rising from the middle of the seat.
      y=42+t*33;
      const j=max(0,t-.32), spread=1.55+17.8*j*j*(1.45-j);
      post(side*spread, -21.65-3.4*t-1.9*sin(PI*t),side*17.8*j*(2.9-3*j)/33,(-3.4-1.9*PI*cos(PI*t))/33,1.50+.48*sin(t*3.3),1.05,.97);
    } else if(pick<.733){
      // Lower stretchers on all four sides.
      const front=side>0, long=rand()<.5;
      const p=long?17.4:front?19:15.8, r=long?1.12:1.31;
      const aa=rand()<.22?(rand()<.5?-1:1)*PI/2+fuzz()*.09:a;
      y=p+r*sin(aa);
      const frontX=25.3-5*p/60, frontZ=22.3-7*p/60;
      const rearX=19.4+10.2*(p/72.6-.53)**2, rearZ=-17.9-36*(p/72.6-.53)**2;
      if(long){
        x=side*(frontX*t+rearX*(1-t))+r*cos(aa);
        z=frontZ*t+rearZ*(1-t);
      } else {
        x=(2*t-1)*(front?frontX:rearX);
        z=(front?frontZ:rearZ)+r*cos(aa);
      }
      l=(long||front?.72:.56)*(.51+.82*max(0,sin(aa)));
    } else if(pick<.858){
      // Rounded seat rail.
      const aa=rand()<.25?(rand()<.5?-1:1)*1.57+fuzz()*.12:a;
      const u=TAU*t, c=cos(u), s=sin(u);
      const b=1.6*cos(aa), offset=1/Math.pow(c**10+s**10,.1);
      x=c*(22.9+b)*offset; z=s*(21.3+b)*offset; y=41.65+2.35*sin(aa);
      l=(.54+.62*max(0,sin(aa))+.27*abs(sin(aa))**9)*(.85+.24*s);
    } else {
      // Envelope of woven strands. Four mitred wedges alternate the direction of the rush.
      const horizontal=rand()<.5, edge=rand()<.125;
      let u=2*t-1,v=rand();
      if(!edge){
        const strand=floor((u+1)*42);
        u=(strand+rand()*.48)/42-1;
        v=sqrt(v);
      }
      const r=v;
      const across=edge?(u>0?1:-1)*v:u*v, along=side*v;
      x=(horizontal?across:along)*22.5; z=(horizontal?along:across)*21.1;
      y=43.82-1.45*(1-r*r)+.09*sin(u*126+t)*cos(r*54);
      l=edge?1.29:((horizontal?.82:.54)+.21*cos(88*u)**2);
    }
    const haze=.055+.22*rand()**5+2.25*rand()**38;
    x+=haze*fuzz();y+=haze*fuzz();z+=haze*fuzz();
    const scale=.0208, k=4*i;
    cloud[k]=(x*C+z*S)*scale;
    cloud[k+1]=(y-35.8)*scale;
    cloud[k+2]=(z*C-x*S)*scale;
    cloud[k+3]=l*1.07;
  }
  return cloud;
}

function homeField(canvas, N, scale=1) {
 const ctx=canvas.getContext('2d',{alpha:false});
 const S=canvas.width, V=S*.403, mid=S/2;
 const {cos,sin,sqrt,pow,abs,floor,max,min,exp,PI}=Math,twopi=PI*2;
 let seed=9213243;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const noise=()=>rand()+rand()+rand()-1.5, sat=x=>min(1,max(0,x)),ease=x=>(x=sat(x),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;
 const rgba=ctx.createImageData(S,S),raw=rgba.data, field=new Float32Array(S*S);
 const LUT=new Uint8Array(4096*3);
 for(let k=0;k<4096;k++) {
    const f = k*.0038;
    LUT[3*k]=Math.round(248*(1-exp(-f*1.17)));
    LUT[3*k+1]=Math.round(247*(1-exp(-f*1.01)));
    LUT[3*k+2]=Math.round(242*(1-exp(-f*.80)));
 }
 for(let i=3;i<raw.length;i+=4)raw[i]=255;
 // persistent target coordinates for each particle
 const pts=new Float32Array(N*16);
 let anchor=0,best=Infinity;
 for(let i=0;i<N;i++) {
    let j=i*16, a=twopi*rand(),u=rand(),v=rand(),r=rand(),q=rand(),side=floor(a/(PI*.5)), s=side*PI/2,
        X=0,Y=0,Z=0,L=1,m=rand(),sideFrac=(a-s)*2/PI;
    let sideSign=sideFrac>.5?1:-1, k=abs(sideFrac-.5)*2;
    let y,z,x;
    // four sets of six stepped terraces. continuous edges with passageways.
    let row=floor(u*6),b=.354+row*.083;
    if(m<.59){
       z=b+(m<.29?-.002:.076*v);
       x=sideSign*(.071+k*(b-.066));
       y=-.19+row*.044+(m>.46?-.041*r:0);
       if(m>.46)z=b-.003;
       L=m<.29?.95:m<.46?.49:.28;
    }else if(m<.76){
       // stairs into the centre, tramlines
       let t=floor(v*17);x=sideSign*k*.071;
       y=-.196+t*.016;z=.298+t*.033;
       if(m<.700){ x=sideSign*(.065+.007*r);z+=q*.033;}
       L=m<.700?1.1:.42;
    }else if(m<.955) {
       // a gate on each of the four axes
       let rad=.128+.024*floor(q*3), h=.26, w=(r-.5)*.1;
       z=.817+(m>.88?w:(r<.5?-.05:.05));
       if(v<.56) { x=sideSign*cos(k*PI*.5)*rad;y=h+sin(k*PI*.5)*rad;}
       else {x=sideSign*rad; y=.058+.207*k;}
       L=m<.88?1.36:.57;
    }else{
       z=.852;x=sideSign*(.164+k*.687);y=.083+v*.024;L=.77;
    }
    let fuzz=.0028+.009*(r**8)+.17*(q**32);
    x+=noise()*fuzz;y+=noise()*fuzz;z+=noise()*fuzz;
    X=x*cos(s)+z*sin(s);Y=y;Z=-x*sin(s)+z*cos(s);
    pts[j]=X;pts[j+1]=Y;pts[j+2]=Z;pts[j+3]=L*(.85+.30*sin(a*7+z*18))*(1-q**28*.67);
    // wrap a room in folded filaments, leaving the centre free
    let t = a+.06*noise(), strip=rand()<.77?floor(rand()*74)/73:rand(), phase=strip*twopi,
        major=.824+.050*cos(t*3+.23)+.038*sin(t*5),
        w=phase+t*3.0+.83*sin(t*2-.43);
    let rayon=.137+.055*cos(t*3.0+.57)+.042*sin(t*2.0);
    let shift=(.003+.027*r**5+.165*q**17);
    let rr=major+rayon*(.78*cos(w)+.43*cos(2*w-t*3.0))+noise()*shift;
    if(m<.083) rr=major*.77+cos(t*4+v*.77)*.032+noise()*.005;
    pts[j+4]=rr*cos(t);
    pts[j+5]=.10*sin(t*3.0+.4)+rayon*(1.30*sin(w)+.45*sin(2*w))+.022*cos(t*9)+noise()*shift;
    pts[j+6]=rr*sin(t);
    pts[j+7]=(.74+.53*pow(abs(cos(phase*2+t)),4))*(m<.083?.62:1)*(1-.56*q**7);
    // choose a point within the folds, close to the viewer, to carry the orange light.
    const error=(t-.902)**2+(rr-.813)**2+pts[j+5]**2*.28+q**11*.1;
    if(error<best){anchor=i;best=error}
    pts[j+8]=a;pts[j+9]=u;pts[j+10]=v;pts[j+11]=r;pts[j+12]=q;
    pts[j+13]=(.28+2.0*pow(rand(),3))*(rand()<.024?2.35:1);
    pts[j+14]=rand();pts[j+15]=rand();
 }
 function splat(x,y,weight,rad) {
    let ix=floor(x),iy=floor(y),dx=x-ix,dy=y-iy,offset=iy*S+ix;
    if(ix<=1||iy<=1||ix>S-4||iy>S-4)return;
    if(rad<.78){
      field[offset]+=weight*(1-dx)*(1-dy);
      field[offset+1]+=weight*dx*(1-dy);
      field[offset+S]+=weight*(1-dx)*dy;
      field[offset+S+1]+=weight*dx*dy;
      return;
    }
    let radius=min(32,rad*1.95+.75)|0;
    if(ix<=radius||iy<=radius||ix>=S-1-radius||iy>=S-1-radius)return;
    let f=1/((radius+.36)*(radius+.36)),amt=weight*(1.60*f+.033);
    for(let p=-radius;p<=radius;p++){
      const c=1-(p-dy)*(p-dy)*f;
      let st=offset+p*S;
      for(let q=-radius;q<=radius;q++){
        let d=c-(q-dx)*(q-dx)*f;
        if(d>0)field[st+q]+=amt*d*d*d;
      }
    }
 }
 const density=1.64*pow(S/1050,1.55)*pow(41000/N,.70)*scale;
 const g=[], drift=[];
 for(let i=0;i<Math.min(N/6,4600);i++)g.push([rand()*2-1,rand()*2-1,rand(),rand()*twopi,rand()**4]);
 for(let i=0;i<65;i++)drift.push([rand()*2-1,rand()*2-1,rand(),rand()*twopi]);
 
 // A shared set of motes moves between the room, the courtyard and the two editorial objects.
 const disc=new Float32Array(N*4);
 let chair;
 for(let i=0;i<N;i++){
    const j=i*4, a=twopi*rand(), side=rand(), row=rand(), w=rand(), e=rand();
    let radius, depth=0, light;
    if(side<.077){
       radius=.982+noise()*.002;
       depth=-.022*e;
       light=1.6;
    }else if(side<.168){
       radius=[.22,.244,.294,.309,.331,.958][(row*6)|0]+noise()*.002;
       light=.47+1.13*w;
    }else if(side<.202){
       radius=.218*sqrt(row); light=.85*w;
    }else{
       // Record grooves in five bands. A little dust escapes the pressed edge.
       const band=Math.floor(row*5), strand=Math.floor(w*10), speck=rand()**26;
       radius=.364+.119*band+strand*.0107+noise()*(.0028+.13*speck);
       depth=.001*noise()+.007+.064*speck*noise();
       light=(.6+.55*e)*(1-.77*speck);
    }
    disc[j]=radius*cos(a);disc[j+1]=radius*sin(a);disc[j+2]=depth;disc[j+3]=light;
 }
 function render(t,weights,view=0,lift=0,touch=null,opening=1,spin=0,playing=0,orange=true) {
    const [one,two,three,record,seat]=weights;
    if(seat>.00001 && !chair)chair=homeChair(N);
    const sr=sin(spin),cr=cos(spin),tilt=.66+.039*sin(t*.57)+lift+.105*view,
          er=cos(tilt),fr=sin(tilt),az=-.302+.032*sin(.67*t)+.18*view,
          pr=cos(az),qr=sin(az),cs=cos(view+.17*sin(.41*t)),ss=sin(view+.17*sin(.41*t)),
          ps=cos(.28+lift),qs=sin(.28+lift),glint=.87+.17*sin(spin*.4)+.09*view;
    
    let yaw=.53+.155*sin(t*.45-.7)+view, pitch=.73+.081*cos(t*.56)+lift;
    const c=cos(yaw),h=sin(yaw),d=cos(pitch),e=sin(pitch);
    const a2=.26*sin(t*.34-.95)+view,ct=cos(a2),st=sin(a2),
          angle2=.997+.19*cos(t*.83+.13)+lift,ca=cos(angle2),sa=sin(angle2);
    const a3=.056*sin(t*.9)-.026+view*.6,c3=cos(a3),s3=sin(a3),zz=.34*cos(t*.72)+lift;
    const wind=2*(1-(one*one+two*two+three*three+seat*seat+record*record));
    field.fill(0);
    for (const [x,y,z,a,w] of g){
       let fx=x+.02*sin(t*.38+a)+.04*view*z,
           fy=y+.015*sin(t*.49+a+z*5)-.035*lift;
       let amt=pow(sat(1-fx*fx-fy*fy),.83)*(.18+w)*(.37+.24*cos(a+t*.94));
       splat(mid+mid*fx,mid+mid*fy,density*amt*1.94,(.23+.73*z**4)*S/1080);
    }
    // combine the same group into three shapes in world space. a small delay moves through each shape.
    const phase=t*.55;
    let wlight=.99+.18*sin(t*.74);
    let ux=0,uy=one*.19*d,uz=one*(-.19*e);
    let U=V*ux*4.7/(4.7-uz),W=V*uy*4.7/(4.7-uz);

    for(let i=0;i<N;i++){
       let j=i*16;
       const a=pts[j+8], u=pts[j+9],v=pts[j+10],r=pts[j+11],q=pts[j+12],f=pts[j+14],g=pts[j+15];
       let X=0,Y=0,Z=0,L=0;
       let offset=(q-.5)*.48+sin(a*2.0+1.0)*.216;
       let w1=one+offset*one*(1-one), w2=two+offset*two*(three-one+record+seat),w3=three+offset*three*(1-three-2*one-2*two);
       if(one>.00001){
          let x=pts[j],z=pts[j+2],y=pts[j+1];
          let now=x*c+z*h,right=z*c-x*h;
          let drift=sat((.89-opening)*1.8+q**13*.12);
          X+=w1*(now+.008*sin(y*14+phase+q*4)+drift*(r-.52));
          Y+=w1*(right*e-y*d+.028+.008*cos(a*4.0+phase*1.3+q*4.5)-drift*(g-.4));
          Z+=w1*(right*d+y*e);
          L+=w1*pts[j+3]*(.96+.35*cos(2.0*a+t+u*1.4));
       }
       if(two>.00001){
          let x=pts[j+4],z=pts[j+6],y=pts[j+5],
              rad=.972+.034*sin(phase+3.0*a)+.035*sin(2*a+1.9*phase+v);
          let tx=x*ct+z*st,tz=z*ct-x*st;
          let ripple=0;
          if(touch){
             const dx=tx-touch.x,dy=tz*sa-y*ca-touch.y;
             let R=sqrt(dx*dx+dy*dy),B=R-touch.age*.69;
             ripple=(1.0-ease(abs(B)*3.21))*cos(B*9)*.12*touch.power;
             rad+=ripple;
             y+=ripple*1.4;
          }
          y+=.062*sin(a*3.0-1.68*phase+u)+.038*cos(a*4.0+phase*2);
          X+=w2*tx*rad;Y+=w2*(tz*sa-y*ca)*rad;Z+=w2*(tz*ca+y*sa);
          if(i===anchor){
             const f=V*4.7/(4.7-uz-two*(tz*ca+y*sa));
             U=f*two*tx*rad;W=f*(uy+two*(tz*sa-y*ca)*rad);
          }
          L+=w2*1.32*pts[j+7]*(.77+.28*cos(a*4.0+phase*1.9)+.44*ripple);
       }
       if(three>.00001){
          let n=6, fold=floor(a*n/twopi),ch=a*n/twopi-fold;
          let angle=fold*twopi/n+.047*sin(t*.65),tj=ch*twopi,tk=u*2-1;
          let tx,ty,tz;
            // a folded, open six-petal knot
            let beta=.245+.43*cos(tj+.31)+.12*sin(tj*2.0-.7)+.10*tk*cos(tj-1.4);
            let rad=.564+.362*sin(tj)+.070*sin(2*tj+.46)+tk*.078*sin(tj*2.0+.30);
            let fil=sin(u*118)*.004;
            tx=cos(beta)*(rad+fil);ty=sin(beta)*(rad+fil);
            tz=.16*sin(2*tj-.75+tk*.72)+.105*tk;
          let fuzz=.0035+.014*r**5+.10*q**13;
          let xx=tx*cos(angle)-ty*sin(angle)+(v-.5)*fuzz*2,
              yy=ty*cos(angle)+tx*sin(angle)+(f-.5)*fuzz*2;
          let wob=.019*sin(phase*3+xx*4.36+yy*3.45+u*3);
          tz+=wob;xx+=wob*.48;
          X+=w3*(xx*c3-tz*s3);
          Y+=w3*(yy*cos(zz)+tz*sin(zz));
          Z+=w3*(tz*cos(zz)+xx*s3-yy*sin(zz));
          L+=w3*(.42+.45*(.5+.5*cos(tk*20*PI))**4+.66*abs(tk)**12)*(.97+.41*sin(tj*2+angle*2+t))*(1-q**18*.66);
       }
       
       if(record>.00001){
          let k=i*4,x=disc[k],y=disc[k+1],z=disc[k+2],r2=x*x+y*y;
          let dx=x*cr-y*sr,dy=x*sr+y*cr;
          let pulse=playing*.015*sin(9.8*t-r2*16+u*.12);
          let fy=dy*er-(z+pulse)*fr,fz=dy*fr+(z+pulse)*er;
          const rw=record+offset*record*(seat-one-two-three);
          X+=rw*(dx*pr-fy*qr); Y+=rw*(dx*qr+fy*pr-.073); Z+=rw*fz;
          // Narrow reflections travel across the grooves as the pressing turns.
          let spec=abs((dx*glint+dy*.54)/sqrt(.0001+r2))/sqrt(glint*glint+.2916);
          let bright=.284+1.56*spec**12+.73*(1-spec)**5;
          if(r2<.122)bright=.89;
          if(r2>.92)bright=.74+bright*.47;
          L+=rw*disc[k+3]*bright*(1+.16*playing);
       }
       if(seat>.00001){
          let k=i*4,x=chair[k],y=chair[k+1],z=chair[k+2];
          let w=seat-offset*seat*(1-seat),xx=x*cs+z*ss,zz=z*cs-x*ss;
          X+=w*xx;Y+=w*(zz*qs-y*ps+.008*sin(phase+v));Z+=w*(zz*ps+y*qs);
          L+=w*chair[k+3]*(.94+.21*cos(a+phase));
       }
       if(wind>.001){
          let osc=wind*(.065+.21*f+.15*r**3),p=a*3+q*.75+t*1.5;
          X+=osc*cos(p)+.34*wind*Y;
          Y+=osc*sin(p)-.34*wind*X;
          Z+=wind*.58*sin(a*2+t+u*3);
       }
       const cam=4.7/(4.7-Z);
       let px=mid+X*V*cam, py=mid+Y*V*cam;
       let blur=abs(Z-.21),dim=.925+.295*Z;
       let sz=(.375+.49*f**6+.66*blur*blur+.9*(g**60))*S/1080*cam;
       let lum=L*pts[j+13]*dim*density*(.80+.21*cos(u*8+q*7+t*1.65))*wlight;
       if(i%71===1){sz*=1.7;lum*=2.9}
       if(abs(mid-px)>S*.416||abs(mid-py)>S*.416)lum*=sat((S*.493-max(abs(mid-px),abs(mid-py)))/S*13);
       splat(px,py,lum,sz);
       if(g>.983&&r>.48)splat(px,py,lum*1.23,sz*3.95);
    }
    // a small set of out-of-focus motes, with no full-screen blur
    for (const [x,y,z,a] of drift) {
       let fx=x+.051*sin(t*.41+a),fy=y-.075*cos(t*.51+a);
       splat(mid+mid*fx,mid+mid*fy,2.95*density*sat(.89-fx*fx-fy*fy)*(.93+.58*sin(t*.63+a)),(.7+8.6*z**3)*S/1080);
    }
    for(let i=0,j=0;i<field.length;i++,j+=4){
       let l=min(4095,(field[i]*263)|0)*3,b=0;
       raw[j]=LUT[l];raw[j+1]=LUT[l+1];raw[j+2]=LUT[l+2];
    }
    ctx.putImageData(rgba,0,0);
    if(!orange)return;
    let xu=mid+U+.08*V*seat, yu=mid+W-.073*V*record+.058*V*seat;
    const glow=(radius,gradient)=>{
       let gr=ctx.createRadialGradient(xu,yu,0,xu,yu,radius);for(let [p,col] of gradient)gr.addColorStop(p,col);
       ctx.fillStyle=gr;ctx.fillRect(xu-radius,yu-radius,radius*2,radius*2);
    };
    glow(S*.083,[[0,'#ff5a1fbd'],[.21,'#ff5a1f50'],[.56,'#ff5a1f16'],[1,'#ff5a1f00']]);
    glow(S*.012*(1+.055*cos(t*2.18)),[[0,'#ff7745'],[.67,'#ff5a1f'],[.86,'#ff5a1f'],[1,'#ff5a1f00']]);
 }
 return {render};
}

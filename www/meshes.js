/* Galaxy Hero: Space War, 3D models, built from simple shapes in code.
   Vertex = position 3, normal 3, colour 3, material 1.
   Materials: 0 paint, 1 hull livery, 2 accent livery, 3 lamp, 4 glass, 5 blinking beacon, 6 rock, 7 engine glow */
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255].map(v=>v*v)};
const M4={
  id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
  mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
  t:(x,y,z=0)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),
  s:(x,y=x,z=x)=>new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]),
  rx(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},
  ry(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},
  rz(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])},
  of(...m){return m.reduce((a,b)=>M4.mul(a,b))}
};
class Mesh{
  constructor(){this.v=[];this.m=M4.id()}
  at(...m){this.m=m.length?M4.of(...m):M4.id();return this}
  vert(p,n,c,k){const m=this.m,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],z=m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14];
    // normal through the inverse scale (columns are scaled axes)
    const l=i=>m[i]*m[i]+m[i+1]*m[i+1]+m[i+2]*m[i+2],a=n[0]/l(0),b=n[1]/l(4),d=n[2]/l(8);let u=m[0]*a+m[4]*b+m[8]*d,v=m[1]*a+m[5]*b+m[9]*d,w=m[2]*a+m[6]*b+m[10]*d;const q=Math.hypot(u,v,w)||1;
    this.v.push(x,y,z,u/q,v/q,w/q,c[0],c[1],c[2],k)}
  quad(a,b,c,d,na,nb,nc,nd,col,k){this.vert(a,na,col,k);this.vert(b,nb,col,k);this.vert(c,nc,col,k);this.vert(a,na,col,k);this.vert(c,nc,col,k);this.vert(d,nd,col,k)}
  /* spin a profile [[x,r],...] round the x axis */
  lathe(pr,seg,col,k=0){const N=pr.length,ns=pr.map((p,i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(N-1,i+1)];const dx=b[0]-a[0],dr=b[1]-a[1],l=Math.hypot(dx,dr)||1;return[-dr/l,dx/l].map(v=>pr[0][0]>pr[N-1][0]?-v:v)});
    for(let i=0;i<N-1;i++)for(let j=0;j<seg;j++){const a=j/seg*TAU,b=(j+1)/seg*TAU,P=(q,t)=>[q[0],q[1]*Math.cos(t),q[1]*Math.sin(t)],Q=(n,t)=>[n[0],n[1]*Math.cos(t),n[1]*Math.sin(t)];
      this.quad(P(pr[i],a),P(pr[i+1],a),P(pr[i+1],b),P(pr[i],b),Q(ns[i],a),Q(ns[i+1],a),Q(ns[i+1],b),Q(ns[i],b),col,k)}return this}
  ball(col,k=0,seg=18){const p=[];for(let i=0;i<=seg/2;i++){const a=i/(seg/2)*Math.PI;p.push([-Math.cos(a),Math.sin(a)])}return this.lathe(p,seg,col,k)}
  pill(len,r,col,k=0,seg=12){const p=[];for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;p.push([-len/2-Math.cos(a)*r,Math.sin(a)*r])}for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;p.push([len/2+Math.sin(a)*r,Math.cos(a)*r])}return this.lathe(p,seg,col,k)}
  tube(R,r,col,k=0,s1=40,s2=10,a0=0,a1=TAU){for(let i=0;i<s1;i++)for(let j=0;j<s2;j++){const P=(i,j)=>{const a=lerp(a0,a1,i/s1),b=j/s2*TAU;return[[Math.cos(a)*(R+r*Math.cos(b)),Math.sin(a)*(R+r*Math.cos(b)),r*Math.sin(b)],[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)]]};
      const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);this.quad(a[0],b[0],c[0],d[0],a[1],b[1],c[1],d[1],col,k)}return this}
  /* flat outline [[x,y],...] given thickness along z, edges pinched for a soft bevel */
  slab(pts,h,col,k=0,pinch=.78){let cx=0,cy=0;pts.forEach(p=>{cx+=p[0]/pts.length;cy+=p[1]/pts.length});const top=pts.map(p=>[lerp(cx,p[0],pinch),lerp(cy,p[1],pinch)]),n=pts.length;
    for(const s of[1,-1]){for(let i=1;i<n-1;i++)for(const q of[0,i,i+1])this.vert([top[q][0],top[q][1],h*s],[0,0,s],col,k);
      for(let i=0;i<n;i++){const j=(i+1)%n,a=pts[i],b=pts[j],e=[b[1]-a[1],a[0]-b[0]],l=Math.hypot(...e)||1,sg=(e[0]*(a[0]-cx)+e[1]*(a[1]-cy))>0?1:-1,N=[e[0]/l*sg*.7,e[1]/l*sg*.7,.7*s];
        this.quad([...a,0],[...b,0],[...top[j],h*s],[...top[i],h*s],N,N,N,N,col,k)}}return this}
  box(x,y,z,col,k=0){const s=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(const n of s){const u=n[0]?[0,1,0]:[1,0,0],w=n[2]?[0,1,0]:[0,0,1];const P=(a,b)=>[(n[0]+u[0]*a+w[0]*b)*x,(n[1]+u[1]*a+w[1]*b)*y,(n[2]+u[2]*a+w[2]*b)*z];this.quad(P(-1,-1),P(1,-1),P(1,1),P(-1,1),n,n,n,n,col,k)}return this}
}
function rock(seed,seg=9){ // lumpy boulder with flat faces
  const m=new Mesh();const t=(1+Math.sqrt(5))/2;let vs=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(v=>{const l=Math.hypot(...v);return v.map(x=>x/l)});
  let fs=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
  for(let k=0;k<2;k++){const mid={},nf=[];const md=(a,b)=>{const q=a<b?a+'_'+b:b+'_'+a;if(mid[q]==null){const v=vs[a].map((x,i)=>x+vs[b][i]),l=Math.hypot(...v);vs.push(v.map(x=>x/l));mid[q]=vs.length-1}return mid[q]};for(const[a,b,c]of fs){const x=md(a,b),y=md(b,c),z=md(c,a);nf.push([a,x,z],[b,y,x],[c,z,y],[x,y,z])}fs=nf}
  const bumps=[];let r=seed*9301+49297;const rnd=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<9;i++){const a=rnd()*TAU,z=rnd()*2-1,q=Math.sqrt(1-z*z);bumps.push([Math.cos(a)*q,Math.sin(a)*q,z,rnd()*.8-.46,2.5+rnd()*5])}
  vs=vs.map(v=>{let h=1;for(const b of bumps){const d=1-(v[0]*b[0]+v[1]*b[1]+v[2]*b[2]);h+=b[3]*Math.exp(-d*b[4])}return[v[0]*h*1.12,v[1]*h*.9,v[2]*h]});
  const A=hex('#8d7b70'),B=hex('#4e4340');
  for(const f of fs){const[a,b,c]=f.map(i=>vs[i]),u=b.map((x,i)=>x-a[i]),w=c.map((x,i)=>x-a[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n);n=n.map(x=>x/l);if(n[0]*a[0]+n[1]*a[1]+n[2]*a[2]<0)n=n.map(x=>-x);const sh=rnd(),col=A.map((x,i)=>lerp(B[i],x,sh));for(const p of[a,b,c])m.vert(p,n,col,6)}
  return m;
}
function buildMeshes(){
  const W=hex('#f4f1ea'),D=hex('#39404c'),DD=hex('#1b2028'),G=hex('#aab3bf'),O=hex('#ff6a2b'),VIS=hex('#e8902c'),LAMP=hex('#ffe9b0'),R=hex('#ff3b30');
  const out={};
  /* rescue shuttle, nose along +x, top along +z */
  let m=new Mesh();
  m.at(M4.s(1,1,.86)).lathe([[.86,0],[.845,.07],[.79,.15],[.68,.225],[.52,.285],[.30,.325],[.02,.34],[-.28,.33],[-.52,.285],[-.64,.22],[-.66,0]],28,W,1);
  m.at(M4.s(1,1,.86)).lathe([[.875,0],[.862,.075],[.80,.158],[.755,.186]],28,W,2);
  m.at(M4.s(1,1,.86)).lathe([[.06,.340],[.055,.352],[-.10,.352],[-.105,.340]],28,W,2);
  m.at(M4.s(1,1,.86)).lathe([[-.155,.338],[-.16,.349],[-.195,.349],[-.20,.336]],28,W,2);
  m.at(M4.t(.36,0,.165),M4.s(.255,.185,.17)).ball(DD,4,24);
  m.at(M4.t(.36,0,.155),M4.s(.285,.212,.13)).ball(D,0,24);
  for(const s of[1,-1]){
    m.at().slab([[.10,.26*s],[-.02,.30*s],[-.36,.80*s],[-.56,.84*s],[-.58,.70*s],[-.50,.26*s]],.045,W,1);
    m.at(M4.t(0,0,0)).slab([[-.26,.665*s],[-.36,.815*s],[-.575,.855*s],[-.595,.70*s]],.056,W,2,.86);
    m.at(M4.t(-.46,.36*s,.03)).lathe([[.26,0],[.25,.06],[.18,.115],[.02,.135],[-.18,.128],[-.24,.105],[-.24,.085],[-.17,.07],[-.17,0]],18,G,0);
    m.at(M4.t(-.46,.36*s,.03)).lathe([[-.05,.134],[-.055,.145],[-.10,.145],[-.105,.132]],18,W,2);
    m.at(M4.t(-.645,.36*s,.03),M4.s(.02,.082,.082)).ball(LAMP,7,14);
    m.at(M4.t(-.38,.80*s,.05),M4.s(.045)).ball(s>0?hex('#36ff9a'):R,5,10);
    for(const x of[.0,.13])m.at(M4.t(-x*1.2+.08,.24*s,.205),M4.s(.034,.034,.02)).ball(LAMP,3,10);
  }
  m.at(M4.t(-.36,0,.26),M4.rx(Math.PI/2)).slab([[.20,0],[-.10,.25],[-.27,.27],[-.24,0]],.035,W,2);
  m.at(M4.t(-.02,0,.30),M4.s(.055,.055,.05)).ball(R,5,12);
  out.ship=m;
  /* astronaut body, facing the viewer (+z), feet along -y */
  m=new Mesh();
  m.at(M4.t(0,.34,0),M4.s(.33,.31,.31)).ball(W,0,22);
  m.at(M4.t(0,.35,.12),M4.s(.255,.205,.215)).ball(VIS,4,22);
  m.at(M4.t(0,-.12,0),M4.rz(Math.PI/2),M4.s(1,1,.8)).pill(.22,.235,W,0,16);
  m.at(M4.t(0,-.10,-.22)).box(.20,.23,.10,G,0);
  m.at(M4.t(0,-.08,.185)).box(.095,.065,.02,D,0);
  m.at(M4.t(-.045,-.075,.21),M4.s(.022)).ball(R,5,8);m.at(M4.t(.04,-.075,.21),M4.s(.022)).ball(hex('#36ff9a'),3,8);
  m.at(M4.t(0,.02,0),M4.rx(Math.PI/2),M4.s(1,1,1)).tube(.205,.034,O,0,20,8);
  m.at(M4.t(.25,.56,-.04),M4.s(.045)).ball(R,5,10);
  out.astro=m;
  m=new Mesh();m.at(M4.t(0,-.16,0),M4.rz(Math.PI/2)).pill(.20,.092,W,0,12);m.at(M4.t(0,-.19,0),M4.rz(Math.PI/2)).lathe([[-.025,.095],[-.02,.103],[.02,.103],[.025,.095]],12,O,0);m.at(M4.t(0,-.33,.015),M4.s(.098)).ball(G,0,12);out.limb=m;
  /* the Haven: a ring station you fly home through */
  m=new Mesh();
  m.at().tube(1.12,.105,W,0,64,12);m.at().tube(1.12,.118,O,0,10,12,.12,.5);m.at().tube(1.12,.118,O,0,10,12,.12+Math.PI,.5+Math.PI);
  m.at(M4.t(0,0,.10)).tube(1.03,.022,LAMP,3,64,6);
  for(let i=0;i<8;i++){const a=i/8*TAU+.2,T=(...x)=>m.at(M4.rz(a),M4.t(1.27,0,0),...x);
    T().slab([[-.10,-.20],[.14,-.15],[.14,.15],[-.10,.20]],.13,i%2?G:W,0,.84);
    if(i%2)T(M4.t(.02,0,.135)).box(.055,.09,.012,LAMP,3);
    else{T(M4.t(.36,0,0)).box(.24,.018,.018,D,0);T(M4.t(.52,.0,0)).slab([[-.17,-.24],[.17,-.24],[.17,.24],[-.17,.24]],.016,hex('#23406e'),4,.97);T(M4.t(.52,0,.02)).box(.012,.24,.01,G,0)}
  }
  for(let i=0;i<4;i++){const a=i/4*TAU+.59;m.at(M4.rz(a),M4.t(1.12,0,.15),M4.s(.05)).ball(hex('#5dffc0'),5,10)}
  out.gate=m;
  out.rock0=rock(3);out.rock1=rock(17);out.rock2=rock(40);
  m=new Mesh();m.at().slab([[-.5,-.3],[.4,-.42],[.55,.1],[.0,.45],[-.45,.25]],.07,W,1);out.shard=m;
  /* ---- the enemy fleet: nose along +x ---- */
  const EYE=hex('#ff3b4e'),GOLD0=hex('#ffc42e'),Z=M4.ry(-Math.PI/2),barrel=(x,y,z,l,r,k=0)=>m.at(M4.t(x,y,z)).lathe([[l,0],[l,r*.8],[l*.86,r],[l*.8,r*.72],[.05,r*.72],[0,r*1.15],[-.12,r*1.1],[-.14,0]],12,G,k);
  m=new Mesh(); // dart: fast fighter
  m.at(M4.s(1,1,.8)).lathe([[.66,0],[.52,.07],[.22,.16],[-.18,.18],[-.44,.12],[-.50,0]],16,W,1);
  for(const s of[1,-1]){m.at().slab([[.10,.10*s],[.46,.62*s],[.26,.68*s],[-.40,.40*s],[-.36,.08*s]],.045,W,1);m.at().slab([[.46,.62*s],[.30,.50*s],[.06,.50*s],[.24,.69*s]],.058,W,2,.9)}
  m.at(M4.t(.24,0,.12),M4.s(.17,.085,.06)).ball(EYE,3,12);m.at(M4.t(-.50,0,0),M4.s(.04,.10,.09)).ball(W,7,10);out.dart=m;
  m=new Mesh(); // drone: small swarmer
  m.at().slab([[.42,0],[.02,.30],[-.34,.40],[-.16,0],[-.34,-.40],[.02,-.30]],.09,W,1,.6);m.at(M4.t(.02,0,.09),M4.s(.12,.12,.08)).ball(EYE,3,10);out.drone=m;
  m=new Mesh(); // spinner: ring gunship
  m.at(Z).lathe([[.17,0],[.16,.20],[.09,.44],[0,.62],[-.09,.44],[-.16,0]],28,W,1);m.at(M4.t(0,0,.02)).tube(.60,.045,W,2,30,8);
  m.at(M4.t(0,0,.15),M4.s(.21,.21,.13)).ball(W,7,16);for(let i=0;i<5;i++){const a=i/5*TAU;m.at(M4.rz(a),M4.t(.62,0,0)).box(.10,.075,.06,W,2);m.at(M4.rz(a),M4.t(.66,0,0)).lathe([[.20,0],[.20,.05],[.0,.06]],10,G,0)}out.spinner=m;
  m=new Mesh(); // brute: heavy gun platform
  m.at().slab([[.62,.20],[.62,-.20],[.12,-.58],[-.58,-.52],[-.72,0],[-.58,.52],[.12,.58]],.20,W,1);m.at(M4.t(0,0,.14)).slab([[.36,.12],[.36,-.12],[0,-.34],[-.46,-.30],[-.46,.30],[0,.34]],.12,W,2,.8);
  for(const s of[1,-1]){barrel(.05,.66*s,.03,.72,.12);m.at().slab([[.16,.50*s],[.10,.86*s],[-.50,.80*s],[-.46,.44*s]],.15,W,1);m.at(M4.t(-.62,.34*s,0),M4.s(.05,.13,.11)).ball(W,7,12)}
  m.at(M4.t(.30,0,.23),M4.s(.13,.07,.05)).ball(EYE,3,10);out.brute=m;
  m=new Mesh(); // stinger: living missile
  m.at().lathe([[.92,0],[.50,.05],[.10,.13],[-.34,.15],[-.50,.09],[-.52,0]],14,W,1);m.at().lathe([[.94,0],[.74,.034],[.60,.045]],12,EYE,3);
  for(let i=0;i<3;i++)m.at(M4.rx(i/3*TAU+.5)).slab([[.06,.08],[-.40,.50],[-.62,.50],[-.42,.08]],.03,W,2);m.at(M4.t(-.52,0,0),M4.s(.05,.10,.10)).ball(W,7,10);out.stinger=m;
  m=new Mesh(); // lancer: beam ship
  m.at(M4.s(1,1,.8)).lathe([[.16,0],[.10,.20],[-.30,.26],[-.70,.16],[-.76,0]],18,W,1);for(const s of[1,-1]){m.at().slab([[-.44,.10*s],[-.12,.46*s],[.92,.32*s],[.96,.20*s],[.05,.16*s]],.09,W,1);m.at(M4.t(0,0,.02)).slab([[.40,.38*s],[.92,.32*s],[.96,.20*s],[.46,.24*s]],.10,W,2,.85);m.at().slab([[-.40,.20*s],[-.66,.58*s],[-.84,.56*s],[-.70,.14*s]],.04,W,2)}
  m.at(M4.t(.28,0,.02),M4.s(.12)).ball(W,7,14);out.lancer=m;
  m=new Mesh(); // mine
  m.at(M4.s(.30)).ball(W,1,16);for(let i=0;i<12;i++){const z=1-2*(i+.5)/12,a=i*2.4,q=Math.sqrt(1-z*z);m.at(M4.rz(a),M4.ry(-Math.asin(z)),M4.t(.27,0,0)).lathe([[.20,0],[.0,.065]],8,W,2)}m.at(M4.t(0,0,.24),M4.s(.13,.13,.10)).ball(EYE,5,12);out.mine=m;
  m=new Mesh(); // prison cage
  m.at().tube(.66,.05,W,1,30,8);m.at(M4.rx(Math.PI/2)).tube(.66,.045,W,1,30,8);m.at(M4.ry(Math.PI/2)).tube(.66,.045,W,1,30,8);for(let i=0;i<4;i++)m.at(M4.rz(i*Math.PI/2),M4.t(.66,0,0)).box(.10,.13,.12,W,2);out.cage=m;
  m=new Mesh();m.at(Z).lathe([[.20,0],[.18,.22],[0,.34],[-.06,.34]],20,W,1);m.at(M4.t(0,0,.12),M4.s(.16,.16,.12)).ball(W,2,14);barrel(.08,.11,.10,.62,.075);barrel(.08,-.11,.10,.62,.075);out.turret=m;
  m=new Mesh();m.at().ball(W,7,26);out.core=m;
  m=new Mesh(); // the Warden
  m.at(M4.t(0,0,.05)).tube(.78,.20,W,1,40,10);m.at(M4.t(0,0,.20)).tube(.78,.06,W,2,40,8);
  for(const s of[1,-1]){m.at(M4.t(0,0,-.08)).slab([[.95,.55*s],[.55,2.05*s],[-.20,2.75*s],[-.95,2.55*s],[-1.25,.50*s]],.26,W,1);m.at(M4.t(0,0,.12)).slab([[.62,.95*s],[.36,1.95*s],[-.20,2.42*s],[-.55,2.30*s],[-.40,1.00*s]],.16,W,2,.88);
    m.at(M4.t(0,0,0)).slab([[.40,.70*s],[1.75,.46*s],[1.95,.66*s],[1.60,1.02*s],[.30,1.30*s]],.24,W,1);m.at(M4.t(0,0,.10)).slab([[1.20,.64*s],[1.82,.58*s],[1.90,.68*s],[1.30,.92*s]],.18,W,2,.8);
    m.at().slab([[-.60,2.30*s],[.10,3.10*s],[-.30,3.25*s],[-1.05,2.60*s]],.12,W,1);for(let i=0;i<5;i++)m.at(M4.t(.60-i*.05,(.95+i*.27)*s,.20),M4.s(.05,.05,.04)).ball(EYE,3,8);
    for(const y of[.85,1.55])m.at(M4.t(-1.12,y*s,-.02),M4.s(.08,.24,.18)).ball(W,7,14);m.at(M4.rz(0),M4.t(-.55,1.30*s,.16),M4.rx(Math.PI/2)).slab([[.30,0],[-.30,.55],[-.60,.55],[-.40,0]],.06,W,1)}
  m.at(M4.t(-.95,0,0)).slab([[.30,.50],[.30,-.50],[-.40,-.36],[-.55,0],[-.40,.36]],.30,W,1);out.warden=m;
  m=new Mesh(); // the Serpent
  m.at(M4.s(1,1,.85)).lathe([[.72,.0],[.70,.18],[.44,.42],[.05,.62],[-.42,.58],[-.62,.36],[-.64,0]],22,W,1);m.at(M4.s(1,1,.87)).lathe([[-.10,.615],[-.12,.65],[-.34,.63],[-.36,.58]],22,W,2);
  for(const s of[1,-1]){m.at(M4.t(.34,.30*s,.30),M4.rz(-.4*s),M4.s(.17,.09,.08)).ball(EYE,3,12);m.at().slab([[-.10,.40*s],[-.55,1.10*s],[-1.05,1.30*s],[-.66,.70*s],[-.50,.30*s]],.09,W,2)}m.at(M4.t(-.30,0,.40),M4.rx(Math.PI/2)).slab([[.40,0],[-.40,.50],[-.75,.46],[-.40,0]],.05,W,2);out.shead=m;
  m=new Mesh();m.at().slab([[0,.06],[.60,.10],[1.06,.42],[.70,.62],[0,.50]],.14,W,1);m.at(M4.t(0,0,.02)).slab([[.62,.12],[1.10,.44],[.80,.42],[.60,.30]],.10,W,2,.9);out.jaw=m;
  m=new Mesh();m.at(M4.s(1,1,.85)).lathe([[.40,0],[.40,.30],[.24,.50],[-.20,.48],[-.36,.32],[-.36,0]],20,W,1);m.at(M4.s(1,1,.87)).lathe([[.10,.505],[.08,.54],[-.06,.54],[-.08,.50]],20,W,2);m.at(M4.t(-.38,0,0),M4.ry(Math.PI/2)).tube(.24,.07,W,7,20,8);
  for(const s of[1,-1])m.at().slab([[.18,.40*s],[-.30,.94*s],[-.42,.86*s],[-.18,.36*s]],.06,W,2);m.at(M4.t(0,0,.34),M4.rx(Math.PI/2)).slab([[.22,0],[-.26,.34],[-.36,.28],[-.20,0]],.04,W,2);out.sseg=m;
  m=new Mesh();m.at(M4.s(1,1,.85)).lathe([[.40,0],[.38,.30],[0,.24],[-.80,.05],[-.84,0]],16,W,1);for(let i=0;i<4;i++)m.at(M4.rx(i*Math.PI/2+.78)).slab([[-.40,.08],[-.80,.52],[-1.20,.60],[-.86,.04]],.04,W,2);out.stail=m;
  m=new Mesh(); // the Overseer
  m.at().tube(2.05,.20,W,1,72,12);m.at(M4.t(0,0,.16)).tube(2.05,.05,W,2,72,8);for(let i=0;i<6;i++){const a=i/6*TAU;m.at(M4.rz(a),M4.t(2.05,0,0)).slab([[-.30,-.44],[.38,-.28],[.38,.28],[-.30,.44]],.30,W,1,.84);m.at(M4.rz(a),M4.t(2.10,0,.30),M4.s(.15,.15,.10)).ball(W,7,12);m.at(M4.rz(a+TAU/12),M4.t(1.42,0,0)).box(.50,.06,.06,W,2)}out.ering=m;
  m=new Mesh();m.at(M4.s(1,1,.8)).ball(W,1,36);m.at(M4.t(0,0,.60)).tube(.62,.12,W,2,40,10);m.at(M4.t(0,0,.66),M4.s(.58,.58,.22)).ball(DD,4,28);m.at(M4.t(0,0,.80),M4.s(.33,.33,.12)).ball(W,7,24);out.eye=m;
  m=new Mesh();m.at().slab([[0,0],[.64,-.38],[.74,0],[.64,.38]],.07,W,1,.9);out.blade=m;
  m=new Mesh();m.at().slab([[.34,0],[0,.16],[-.30,.05],[-.30,-.05],[0,-.16]],.05,G,0,.5);m.at(M4.t(.02,0,.05),M4.s(.07)).ball(W,7,8);out.sat=m;
  m=new Mesh();m.at().lathe([[.30,0],[.18,.07],[-.20,.075],[-.24,0]],10,W,1);m.at().lathe([[.31,0],[.20,.075],[.14,.08]],10,O,0);for(let i=0;i<4;i++)m.at(M4.rx(i*Math.PI/2)).slab([[-.10,.06],[-.26,.17],[-.30,.17],[-.24,.05]],.015,O,0);out.rocket=m;

  /* ---- friends, places and the battleship ---- */
  const MI=hex('#5dffc0'),NAVY=hex('#23406e'),rs=q=>{let r=q*9301+49297;return()=>(r=(r*9301+49297)%233280)/233280};
  m=new Mesh(); // the Haven: a hospital ship
  m.at(M4.s(1,1,.8)).lathe([[1.62,0],[1.58,.13],[1.40,.31],[1.02,.43],[-1.02,.43],[-1.30,.31],[-1.34,0]],26,W,0);
  for(const x of[.86,-.10,-.92])m.at(M4.t(x,0,0),M4.s(1,1,.8)).lathe([[.06,.425],[.055,.452],[-.055,.452],[-.06,.425]],26,O,0);
  m.at(M4.t(1.20,0,.20),M4.s(.24,.22,.15)).ball(DD,4,20);
  m.at(M4.t(.38,0,.345)).box(.24,.075,.02,MI,3);m.at(M4.t(.38,0,.345)).box(.075,.24,.02,MI,3);
  for(const s of[1,-1]){for(const x of[.52,-.48]){m.at(M4.t(x,.74*s,-.02)).pill(.52,.235,G,0,14);m.at(M4.t(x,.74*s,-.02)).lathe([[.05,.236],[.045,.254],[-.045,.254],[-.05,.236]],16,O,0);m.at(M4.t(x,.50*s,0)).box(.10,.16,.07,D,0);m.at(M4.t(x+.30,.74*s,.20),M4.s(.045,.045,.03)).ball(LAMP,3,8)}
    m.at(M4.t(-1.36,.24*s,0)).lathe([[.24,.10],[.10,.17],[-.14,.19],[-.16,.12],[-.10,0]],16,G,0);m.at(M4.t(-1.50,.24*s,0),M4.s(.03,.13,.13)).ball(LAMP,7,12);
    m.at().slab([[-.86,.36*s],[-1.16,1.02*s],[-1.44,1.06*s],[-1.36,.34*s]],.05,O,0);m.at(M4.t(-1.30,1.03*s,.06),M4.s(.05)).ball(s>0?hex('#36ff9a'):R,5,8);
    for(let i=0;i<5;i++)m.at(M4.t(.62-i*.24,.27*s,.27),M4.s(.045,.035,.02)).ball(LAMP,3,8)}
  out.haven=m;
  m=new Mesh(); // the station: a long curved deck, x to the right, y up
  m.at().tube(8.6,.52,W,0,56,12,Math.PI/2-.68,Math.PI/2+.68);m.at(M4.t(0,0,.30)).tube(8.6,.30,G,0,56,8,Math.PI/2-.68,Math.PI/2+.68);
  for(let i=0;i<15;i++){const a=Math.PI/2+(i-7)*.092,T=(...x)=>m.at(M4.rz(a),M4.t(8.6,0,0),...x),c=i%3===0?O:W;T(M4.t(0,0,.44)).box(.46,.12,.10,c,0);if(i%2){T(M4.t(.60,0,.10)).box(.20,.20,.22,D,0);T(M4.t(.74,0,.34),M4.s(.07,.07,.05)).ball(MI,5,8)}else{T(M4.t(.18,0,.62)).box(.16,.03,.02,LAMP,3);T(M4.t(-.16,0,.62)).box(.10,.03,.02,LAMP,3)}
    if(i===2||i===12){T(M4.t(1.05,0,0)).box(.42,.05,.05,G,0);T(M4.t(1.36,0,.05)).slab([[-.10,-.52],[.24,-.52],[.24,.52],[-.10,.52]],.03,NAVY,4,.97)}}
  m.at(M4.t(0,8.95,.20)).box(.62,.34,.34,W,0);m.at(M4.t(0,9.10,.30),M4.rz(Math.PI/2)).lathe([[1.05,.14],[1.05,.24],[.86,.27],[.80,.19],[.10,.24],[0,.36],[-.20,.36]],18,G,0);m.at(M4.t(0,10.08,.30),M4.s(.15,.06,.15)).ball(hex('#9af0ff'),7,12);
  for(const s of[1,-1])m.at(M4.t(.46*s,9.14,.30)).box(.09,.30,.20,O,0);
  out.station=m;
  m=new Mesh(); // lifeboat
  m.at(Z).lathe([[.34,0],[.31,.36],[.14,.66],[-.10,.72],[-.24,.60],[-.26,0]],26,W,0);m.at(M4.t(0,0,.08)).tube(.72,.115,O,0,36,10);m.at(M4.t(0,0,.33),M4.s(.30,.30,.10)).ball(MI,3,18);
  for(let i=0;i<4;i++){const a=i/4*TAU+.78;m.at(M4.rz(a),M4.t(.72,0,.16)).box(.09,.13,.07,W,0);m.at(M4.rz(a),M4.t(.90,0,0),M4.s(.08,.11,.11)).ball(LAMP,7,10)}out.pod=m;
  m=new Mesh();m.at().pill(.34,.20,W,0,14);m.at().lathe([[.15,.21],[.15,.235],[-.15,.235],[-.15,.21]],16,hex('#9af0ff'),7);for(const s of[1,-1])m.at(M4.t(.27*s,0,0)).lathe([[.06,.17],[.05,.25],[-.05,.25],[-.06,.17]],14,O,0);out.cell=m;
  m=new Mesh();m.at().tube(1.0,.055,GOLD0,3,44,8);for(let i=0;i<6;i++)m.at(M4.rz(i/6*TAU),M4.t(1.03,0,0)).box(.10,.17,.13,W,0);out.hoop=m;
  m=new Mesh();m.at().slab([[-.34,-.40],[.34,-.40],[.50,0],[.34,.40],[-.34,.40],[-.50,0]],.30,W,1);m.at(M4.t(0,0,.30),M4.s(.19,.19,.14)).ball(W,7,14);m.at(M4.t(0,0,.10)).tube(.40,.06,W,2,20,8);out.pylon=m;
  m=new Mesh();m.at().box(.52,.44,.40,GOLD0,0);for(const x of[-.36,0,.36])m.at(M4.t(x,0,0)).box(.05,.465,.425,D,0);m.at(M4.t(0,0,.41)).box(.17,.05,.02,MI,3);m.at(M4.t(0,0,.41)).box(.05,.17,.02,MI,3);out.crate=m;
  m=new Mesh();m.at(Z).lathe([[.30,0],[.26,.34],[.10,.62],[0,.70],[-.20,.72],[-.20,0]],24,W,1);m.at(M4.t(0,0,.16),M4.s(.40,.40,.28)).ball(W,7,20);m.at(M4.t(0,0,.10)).tube(.62,.09,W,2,30,8);for(let i=0;i<4;i++)m.at(M4.rz(i/4*TAU+.78),M4.t(.70,0,.05)).box(.18,.09,.12,W,1);out.gen=m;
  const plate=(m,q,out0,n,hw)=>{const r=rs(q),D2=hex('#232a34'),G2=hex('#6d7683');m.at().slab(out0,.55,W,1,.93);
    for(let y=-2.8;y<=2.9;y+=.95+r()*.3)m.at(M4.t(0,y,.55)).box(hw+.1,.022,.012,DD,0);for(const x of[-1.75,-.85,.85,1.75])m.at(M4.t(x,0,.55)).box(.018,2.8,.012,DD,0);
    for(let i=0;i<n;i++){const x=(r()*2-1)*hw,y=(r()*2-1)*2.7,sx=.10+r()*.34,sy=.10+r()*.42,h=.06+r()*.26,k=r();m.at(M4.t(x,y,.55)).box(sx+.045,sy+.045,.02,DD,0);m.at(M4.t(x,y,.55)).box(sx,sy,h,k<.5?W:k<.78?D2:G2,k<.5?1:0);if(k>.9)m.at(M4.t(x,y,.55+h)).box(sx*.7,.03,.012,LAMP,3);else if(k<.22)m.at(M4.t(x,y,.55+h)).box(sx*.55,sy*.55,.06,D2,0)}
    for(let i=0;i<5;i++){const x=(r()*2-1)*hw,y=(r()*2-1)*2.6;m.at(M4.t(x,y,.8),M4.ry(-Math.PI/2)).lathe([[.55,.02],[.5,.035],[0,.05]],8,G2,0)}
    for(const s of[1,-1]){m.at(M4.t(s*2.08,0,.50)).box(.13,3.0,.24,D2,0);m.at(M4.t(s*2.62,0,.50)).box(.30,2.55,.10,W,1);for(let i=0;i<4;i++)m.at(M4.t(s*2.62,-2.0+i*1.33,.60)).slab([[-.22,-.30],[0,-.10],[.22,-.30],[.22,-.08],[0,.12],[-.22,-.08]],.03,W,2,1);
      for(let i=0;i<9;i++)m.at(M4.t(s*2.96,-2.2+i*.55,.40),M4.s(.05,.05,.04)).ball(EYE,3,6);for(let i=0;i<8;i++)m.at(M4.t(s*2.08,-2.7+i*.77,.75),M4.s(.045,.09,.02)).ball(LAMP,3,6)}
    m.at(M4.t(0,0,.52)).box(.12,3.1,.12,D2,0)};
  const HU=[[-2.6,-3.45],[2.6,-3.45],[3.1,-2.7],[3.1,2.7],[2.6,3.45],[-2.6,3.45],[-3.1,2.7],[-3.1,-2.7]];
  m=new Mesh();plate(m,3,HU,46,2.3);out.deckA=m;
  m=new Mesh();plate(m,11,HU,30,2.3);m.at(M4.t(0,0,.56)).box(1.35,1.75,.05,DD,0);for(const s of[1,-1]){m.at(M4.t(s*1.45,0,.62)).box(.12,1.85,.16,W,2);for(let i=0;i<6;i++)m.at(M4.t(s*1.20,-1.4+i*.56,.64)).box(.03,.14,.02,LAMP,3)}for(let i=0;i<4;i++)m.at(M4.t(0,-1.2+i*.8,.62),M4.rz(.785)).box(.16,.03,.01,EYE,3);out.deckB=m;
  m=new Mesh();plate(m,19,[[-2.2,-2.4],[2.2,-2.4],[3.1,-1.5],[3.1,2.7],[2.6,3.45],[-2.6,3.45],[-3.1,2.7],[-3.1,-1.5]],30,2.0);for(const x of[-1.7,-.56,.56,1.7]){m.at(M4.t(x,-2.5,.10),M4.rz(-Math.PI/2)).lathe([[-.70,.34],[.10,.46],[.72,.50],[.76,.40],[.60,.30],[.55,0]],18,W,1);m.at(M4.t(x,-3.08,.10),M4.s(.36,.05,.36)).ball(W,7,14)}out.deckS=m;
  m=new Mesh();plate(m,29,[[-2.6,-3.45],[2.6,-3.45],[3.1,-2.7],[2.9,.2],[1.7,2.6],[.5,4.4],[-.5,4.4],[-1.7,2.6],[-2.9,.2],[-3.1,-2.7]],26,1.6);for(const s of[1,-1])m.at(M4.t(0,0,.42)).slab([[1.6*s,2.6],[2.7*s,.3],[3.5*s,1.2],[2.5*s,3.4]],.30,W,2);m.at(M4.t(0,-.2,.55)).tube(1.25,.20,W,2,40,8);out.deckN=m;
  for(const k in out)out[k]=new Float32Array(out[k].v);
  return out;
}

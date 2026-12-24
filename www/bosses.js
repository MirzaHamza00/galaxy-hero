/* Galaxy Hero: Space War, three more bosses (Hive Queen, Twin Blades, Colossus) and what each kind of planet does in a boss fight. */
function buildBosses(out){
  const W=hex('#f4f1ea'),D=hex('#39404c'),DD=hex('#14171e'),G=hex('#aab3bf'),ST=hex('#4a5160'),EYE=hex('#ff5a4a'),BN=hex('#d8d2c4');
  let m=new Mesh(); // the Hive Queen, head along +x
  m.at(M4.s(1.42,1.18,.70)).ball(W,1,34);m.at(M4.t(-1.45,0,-.04),M4.s(1.15,.92,.60)).ball(W,1,30);
  for(let i=0;i<4;i++)m.at(M4.t(-1.0-i*.36,0,0),M4.s(1,1,.66)).lathe([[.07,.90-i*.14],[.05,.97-i*.145],[-.05,.97-i*.145],[-.07,.88-i*.14]],28,W,2);
  m.at(M4.t(1.38,0,.10),M4.s(.56,.60,.44)).ball(W,2,24);for(const s of[1,-1]){
    for(const[x,y,r]of[[1.66,.20,.13],[1.50,.40,.10],[1.80,.07,.07]])m.at(M4.t(x,y*s,.38),M4.s(r,r,r*.7)).ball(EYE,3,12);
    m.at(M4.t(0,0,.05)).slab([[1.62,.16*s],[1.90,.46*s],[2.42,.52*s],[2.62,.14*s],[2.36,.26*s],[2.02,.18*s]],.12,BN,0,.86);
    m.at(M4.t(0,0,.40)).slab([[.95,.20*s],[.62,.86*s],[-.35,.95*s],[-.70,.55*s],[.10,.30*s]],.13,W,2,.86);
    for(const[x,q]of[[.75,.55],[.05,.05],[-.65,-.45]]){m.bar(x,1.0*s,x+q,1.75*s,-.05,.085,.085,W,1);m.at(M4.t(x+q,1.75*s,-.05),M4.s(.13)).ball(ST,0,10);m.bar(x+q,1.75*s,x+q*2.3+.10,2.55*s,-.12,.055,.055,W,2);m.at(M4.t(x+q*2.3+.12,2.62*s,-.12),M4.rz(s*1.2)).lathe([[.26,0],[0,.06],[-.05,0]],8,BN,0)}}
  m.at(M4.t(.12,0,.62)).tube(.46,.10,W,2,34,8);m.at(M4.t(.12,0,.60),M4.s(.42,.42,.17)).ball(W,7,22);out.hive=m;
  m=new Mesh();m.at(M4.s(.44,.44,.36)).ball(W,1,20);m.at(M4.t(0,0,.10),M4.s(.33,.33,.31)).ball(W,7,18);for(let i=0;i<5;i++)m.at(M4.rz(i/5*TAU),M4.t(.34,0,.06)).slab([[-.10,-.13],[.16,-.05],[.16,.05],[-.10,.13]],.16,W,2,.8);out.hegg=m;
  m=new Mesh(); // one of the Twin Blades
  m.at().slab([[1.10,.06],[.62,.30],[.05,.40],[-.35,.92],[-.95,1.25],[-1.18,1.12],[-.78,.62],[-.82,.18],[-.66,-.22],[-.40,-.46],[.18,-.36],[.78,-.12]],.17,W,1,.86);
  m.at(M4.t(0,0,.10)).slab([[-.18,.62],[-.42,.94],[-.95,1.21],[-1.12,1.11],[-.70,.70]],.13,W,2,.86);m.at(M4.t(0,0,.10)).slab([[1.04,.05],[.60,.22],[.20,.14],[.52,-.06]],.13,W,2,.86);
  m.at(M4.t(-.05,.02,.17),M4.s(.30,.20,.14)).ball(DD,4,18);m.at(M4.t(-.36,-.06,.18),M4.s(.13,.13,.08)).ball(W,7,14);m.at(M4.t(-.78,-.02,.02)).box(.10,.17,.10,DD,0);m.at(M4.t(-.89,-.02,.02)).box(.02,.13,.07,W,7);out.tblade=m;
  m=new Mesh(); // the Colossus: chest and head, looking at you
  m.at().slab([[-1.62,.72],[-1.05,1.02],[1.05,1.02],[1.62,.72],[1.22,-.62],[.52,-1.18],[-.52,-1.18],[-1.22,-.62]],.52,W,1,.82);
  for(const s of[1,-1]){m.at(M4.t(0,0,.30)).slab([[.30*s,.88],[1.22*s,.80],[1.05*s,.10],[.46*s,-.02]],.26,W,2,.86);m.at(M4.t(0,0,.26)).slab([[.40*s,-.22],[1.00*s,-.12],[.86*s,-.62],[.34*s,-.92]],.24,ST,0,.86);
    m.at(M4.t(1.82*s,.80,0),M4.s(.62,.60,.56)).ball(W,1,24);m.at(M4.t(1.86*s,.98,.06),M4.rz(-.35*s),M4.s(.56,.36,.54)).ball(W,2,22);for(const a of[.5,1.0])m.at(M4.t(1.86*s,1.02,0),M4.rz(s>0?a:Math.PI-a),M4.t(.44,0,0)).lathe([[.40,0],[0,.09],[-.05,0]],9,BN,0);
    m.at(M4.t(.42*s,1.86,-.05),M4.rz(s*-.35)).slab([[-.07,0],[.07,0],[.03,.62],[-.03,.62]],.05,W,2,.8)}
  m.at(M4.t(0,1.10,.05),M4.s(.30,.22,.28)).ball(DD,0,16);m.at(M4.t(0,1.52,.16)).slab([[-.46,.36],[-.30,.50],[.30,.50],[.46,.36],[.40,-.20],[.20,-.40],[-.20,-.40],[-.40,-.20]],.40,W,1,.80);
  m.at(M4.t(0,1.56,.52)).slab([[-.36,.10],[.36,.10],[.28,-.08],[.06,-.03],[-.06,-.03],[-.28,-.08]],.06,EYE,3,.9);m.at(M4.t(0,1.28,.48)).box(.13,.055,.05,DD,0);
  m.at(M4.t(0,.10,.50)).tube(.46,.10,G,0,34,8);m.at(M4.t(0,.10,.46),M4.s(.42,.42,.20)).ball(W,7,22);out.gbody=m;
  m=new Mesh();m.at().slab([[-.54,.50],[.54,.50],[.64,.05],[.52,-.42],[-.52,-.42],[-.64,.05]],.44,W,1,.80);for(let i=-1.5;i<2;i++){m.at(M4.t(i*.27,-.50,.02)).box(.115,.17,.26,ST,0);m.at(M4.t(i*.27,-.30,.36),M4.s(.095,.095,.10)).ball(W,7,10)}m.at(M4.t(0,.30,.34)).slab([[-.42,.16],[.42,.16],[.34,-.14],[-.34,-.14]],.16,W,2,.86);out.gfist=m;
  m=new Mesh();m.at(M4.s(1,1,.9)).ball(ST,0,16);m.at().tube(.86,.22,W,1,26,8);out.garm=m;
}
/* the same machine, another name on another planet */
const BNAME={warden:['The Warden','The Jailer','Iron Judge'],hive:['Hive Queen','Swarm Mother','The Brood'],twins:['Twin Blades','The Reapers','Night Sisters'],golem:['The Colossus','Stone King','The Titan'],eye:['The Overseer','Evil Eye','The Watcher'],serpent:['Star Serpent','Void Eel','Night Wyrm']};
const BTIP={warden:'Shoot both cannons, then the core.',hive:'Break the four eggs, or she keeps hatching drones.',twins:'Stay out of the beam between them.',golem:'When a line shows, get out from under his fist.',eye:'Shoot when the eye is open.',serpent:'Shoot it piece by piece. Watch the head.',ace:'He dodges. Keep shooting where he is going.',dread:'Break the glowing generators.'};
function bossOf(n,mis,ch){
  const seen=k=>{let c=0;for(let i=1;i<n;i++)if(bossK(i)===k)c++;return c};
  const k=bossK(n);if(k==='ace')return{k,n:'Raka'};if(k==='dread')return{k,n:'The Iron Whale'};const L=BNAME[k];return{k,n:L[seen(k)%L.length]}}
const POOL=['warden','hive','twins','golem','eye','serpent'];
function bossK(n){const ch=Math.floor((n-1)/10),i=(n-1)%10,m=misOf(n);if(m==='duel')return'ace';if(m==='siege')return'dread';if(m==='dark')return'serpent';if(!ch)return{0:'warden',1:'hive',2:'twins',4:'golem',5:'eye',6:'warden',7:'hive'}[i]||'eye';
  let c=0;const L=orderOf(ch);for(let j=0;j<i;j++)if(!['duel','siege','dark'].includes(L[j]))c++;return POOL[(c+ch*2)%POOL.length]}

const ring8=(x,y,c,v,gap=9)=>{for(let i=0;i<c;i++){const a=i/c*TAU;let d=a-gap;d-=Math.round(d/TAU)*TAU;if(gap===9||Math.abs(d)>.55)eb(x,y,a,v)}};
const segD=(px,py,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1,t=clamp(((px-a.x)*dx+(py-a.y)*dy)/l);return Math.hypot(px-a.x-dx*t,py-a.y-dy*t)};
const NB={
 hive:{
  make(b,P,hp,big){b.m=big?.98:.84;b.sg=1;b.core=P({id:'core',lx:.1,ly:0,r:.92*b.m,hp:hp*.64,arm0:.35});for(const[i,[x,y]]of[[-.35,1.62],[-.35,-1.62],[-1.75,1.12],[-1.75,-1.12]].entries())P({id:'egg',i,lx:x,ly:y,r:.46*b.m,hp:hp*.09,n:1.2+i*1.1})},
  up(b,w,pw){const hy=PH-topI-2.5*b.m;if(!b.on){b.y+=(hy-b.y)*Math.min(1,w*1.5);if(b.y-hy<.14)b.on=1}
    b.a=-Math.PI/2+Math.sin(b.t*.8)*.10;if(b.on&&!b.lg){b.x=lerp(b.x,Math.sin(b.t*.5)*Math.max(.4,PW-2.5*b.m),Math.min(1,w*2));b.y+=(hy+Math.sin(b.t*1.1)*.25-b.y)*Math.min(1,w*2.4)}
    const eg=b.parts.filter(e=>e.id==='egg'&&!e.gone);for(const e of b.parts){if(e.gone)continue;[e.x,e.y]=loc(b,e.lx,e.ly);e.a=b.a}
    if(!eg.length&&b.core.arm0){b.core.arm0=0;if(!demo)pop(b.x,b.y,'Heart exposed!');b.pt=Math.min(b.pt,.6)}
    if(!b.on)return;for(const e of eg){e.n-=pw;e.sq=Math.max(0,(e.sq||0)-w*2);if(e.n<=0){e.n=4.6;if(foes.filter(f=>f.k==='drone').length<6){foe('drone',e.x,e.y,{vx:R(-2,2),vy:-2.5});e.sq=1;ring(e.x,e.y,SYSTEMS[LV.sys].foeL[2],1.2,.35);sfx('miss')}}}
    if(b.lg){b.lg-=w;if(b.lg>1.5){b.x+=clamp(px-b.x,-1,1)*3.2*w}else if(b.lg>.75){b.y-=15*w;b.y=Math.max(b.y,-PH*.12);if(!b.hit&&b.y<=-PH*.11){b.hit=1;shake=.8;shock(b.x,b.y,.9);sfx('boom');ring8(b.x,b.y-1,10,3.2,Math.PI/2)}}else b.y+=(hy-b.y)*Math.min(1,w*4);if(b.lg<=0){b.lg=0;b.hit=0}}
    b.pt-=pw;if(b.pt<=0&&!b.lg){b.pi=(b.pi+1)%(b.ph===2?5:4);b.pt=[3.1,3.2,2.8,3.3,3.0][b.pi];b.n=.3;b.c=0;if(b.pi===2){b.lg=2.7;sfx('aim')}if(b.pi===4)WAVES.swarm()}
    b.n-=pw;if(b.n<=0){b.c++;const[x,y]=loc(b,1.7,0);if(b.pi===0){b.n=.85;for(let i=-1;i<=1;i++)eb(x,y,aimA(x,y)+i*.27,4.1)}else if(b.pi===1){b.n=.17;for(const s of[0,Math.PI])eb(b.x,b.y,b.c*.27*b.sg+s,3.4);if(b.c>18)b.sg=-b.sg}else if(b.pi===3){b.n=1.15;hoop(b.x,b.y,15,3.2,(b.c%2)*.2,-Math.PI/2+Math.sin(b.c*1.9)*.8)}else b.n=.3}},
  draw(b,M,fl,o){if(b.lg>1.5)line(CAM,b.x,b.y,-Math.PI/2,24,.10+.04*Math.sin(time*50),SYSTEMS[LV.sys].shotL,.8,1);DEn();theirs();for(const e of b.parts)if(e.id==='egg'&&!e.gone)mesh('hegg',M4.of(M4.t(e.x,e.y,.05),M4.rx(-.2),M4.rz(time*.4+e.i),M4.s(b.m*(1+.05*Math.sin(time*5+e.i)+.18*(e.sq||0)))),{fl:Math.max(fl,e.fl*.14),thr:.5+.5*Math.sin(time*4+e.i*2),rim:RIM,rw:.045,pan:0});
    mesh('hive',M4.of(M,M4.rx(Math.sin(time*2.2)*.06)),{...o,pan:0,fl:Math.max(fl,b.core.fl*.06),thr:b.core.arm0?.25:.7+.5*Math.sin(time*7)})}
 },
 twins:{
  make(b,P,hp,big){b.m=big?1.36:1.18;for(const s of[1,-1])P({id:'tw',s,r:.66*b.m*.9,hp:hp*.5,x:s*3,y:PH+3,ds:0});b.core=b.parts[0];b.rot=0;b.cx=0;b.cy=PH*.3;b.lk=0},
  up(b,w,pw){const A=b.parts.filter(e=>!e.gone),hy=PH-topI-1.5,two=A.length>1;if(!b.on&&b.t>1.5)b.on=1;if(!A.length)return;
    const rod=b.pi===1&&two&&b.on;b.lk+=((rod?1:0)-b.lk)*Math.min(1,w*3);if(rod){b.rot+=w*(b.rt>.95?1.05*(b.ph===2?1.2:1)*b.dr:0);b.rt+=w;b.cx=clamp(b.cx+clamp(px-b.cx,-1,1)*w*1.1,-PW*.34,PW*.34);b.cy+=((b.rt>.95?-PH*.02:PH*.22)-b.cy)*Math.min(1,w*.9)}
    for(const e of A){if(e.ds>0){e.ds-=w;if(e.aim>0){e.aim-=w;let d=aimA(e.x,e.y)-e.a;d-=Math.round(d/TAU)*TAU;if(e.aim>.25)e.a+=d*Math.min(1,w*9)}else{e.x+=Math.cos(e.a)*15*w;e.y+=Math.sin(e.a)*15*w;if(R()<.7)part({x:e.x,y:e.y,l:.35,s0:.24,c:SYSTEMS[LV.sys].foeL[2],k:0,hdr:2});if(e.y<-PH-2||Math.abs(e.x)>PW+4){e.ds=0;e.x=e.s*PW*.6;e.y=PH+2}}continue}
      let gx,gy;if(rod){const L=Math.min(2.7,PW*.62);gx=b.cx+Math.cos(b.rot)*L*e.s;gy=b.cy+Math.sin(b.rot)*L*e.s}else{gx=two?e.s*(PW*.52+Math.sin(b.t*1.1)*PW*.28):Math.sin(b.t*1.2)*(PW-1);gy=hy+Math.sin(b.t*1.7+e.s)*.55}
      const q=Math.min(1,w*(rod&&b.rt>.95?14:3.2));e.x+=(gx-e.x)*q;e.y+=(gy-e.y)*q;let d=(rod?Math.atan2(b.cy-e.y,b.cx-e.x):aimA(e.x,e.y))-e.a;d-=Math.round(d/TAU)*TAU;e.a+=d*Math.min(1,w*5)}
    b.x=A.reduce((s,e)=>s+e.x,0)/A.length;b.y=A.reduce((s,e)=>s+e.y,0)/A.length;if(!b.on)return;
    if(rod&&b.rt>.95&&shipA>0&&segD(px,py,A[0],A[1])<.24)hurt(14,b.x,b.y);if(rod&&b.rt>.95&&!b.sn){b.sn=1;sfx('laser')}
    b.pt-=pw;if(b.pt<=0&&!A.some(e=>e.ds>0)){b.pi=(b.pi+1)%4;if(b.pi===1&&!two)b.pi=2;b.pt=[3.0,4.6,3.6,3.0][b.pi];b.n=.4;b.c=0;b.sn=0;b.rt=0;if(b.pi===1){b.rot=0;b.dr=R()<.5?-1:1;b.cx=clamp(px,-PW*.3,PW*.3);b.cy=PH*.24;sfx('aim')}if(b.pi===2)A.forEach((e,i)=>later(i*.95,()=>{if(e.gone||!boss||boss.dying!=null)return;e.ds=9;e.aim=1.05;sfx('aim')}))}
    b.n-=pw;if(b.n<=0){b.c++;const e=A[b.c%A.length],x=e.x+Math.cos(e.a)*.8,y=e.y+Math.sin(e.a)*.8;if(b.pi===0){b.n=two?.46:.36;for(const q of[-.09,.09])eb(x,y,aimA(x,y)+q,4.5)}else if(b.pi===3&&!(e.ds>0)){b.n=two?.95:.8;for(let i=-2;i<=2;i++)eb(x,y,-Math.PI/2+i*.30+(b.c%2)*.15,3.7)}else b.n=.3}},
  dead(b,e){const o=b.parts.find(q=>!q.gone&&q!==e);if(!o)return false;e.gone=1;b.core=o;b.lk=0;b.pt=.5;explode(e.x,e.y,1.8,SYSTEMS[LV.sys].foeL[2]);explode(e.x,e.y,1.1,HOT);shatter(e.x,e.y,16,.3,8);shock(e.x,e.y,1.3);ripple(e.x,e.y,1.8);shake=1.1;hit=.12;sfx('boom');drop(e.x,e.y,14);if(!demo)pop(e.x,e.y,'One down!');return true},
  draw(b,M,fl,o){const A=b.parts.filter(e=>!e.gone),sh=SYSTEMS[LV.sys].shotL;DDn();if(A.length>1&&b.lk>.05){const[p,q]=A,a=Math.atan2(q.y-p.y,q.x-p.x),L=Math.hypot(q.x-p.x,q.y-p.y);if(b.rt>.95)line(CAM,p.x,p.y,a,L,.52,sh,.8,2,18);else line(CAM,p.x,p.y,a,L,.05+.04*Math.sin(time*50),sh,.8,1)}
    for(const e of A)if(e.ds>0&&e.aim>0)line(CAM,e.x,e.y,e.a,26,.09+.05*Math.sin(time*50),sh,.8,1);
    for(const e of A){const T=[...SYSTEMS[LV.sys].foeL[2]],p=[],L=(e.ds>0&&e.aim<=0?1.9:.9)*b.m;for(let j=0;j<=7;j++){const u=j/7;p.push([e.x-Math.cos(e.a)*(.80*b.m+u*L),e.y-Math.sin(e.a)*(.80*b.m+u*L),.13*b.m*(1-u*.7),...C2(T,2.2),1-u,u*L])}ribbon(CAM,p,0,time)}flush(CAM);DEn();theirs();
    for(const e of A)mesh('tblade',M4.of(M4.t(e.x,e.y,.05),M4.rx(-.28),M4.rz(e.a),M4.rx(Math.sin(time*2+e.s)*.16),M4.s(b.m,b.m*e.s,b.m)),{...o,pan:1.1,fl:Math.max(fl,e.fl*.12),thr:.8,dm:(1-clamp(e.hp/e.max))*.55})}
 },
 golem:{
  make(b,P,hp,big){b.m=big?1.04:.92;b.core=P({id:'core',r:.66*b.m,hp:hp*.66});for(const s of[1,-1])P({id:'fist',s,r:.62*b.m,hp:hp*.17,x:s*4,y:PH+4,fs:0,a:0});b.fi=0;b.up1=0},
  up(b,w,pw){const hy=PH-topI-2.45*b.m;if(!b.on){b.y+=(hy-b.y)*Math.min(1,w*1.2);if(b.y-hy<.14){b.on=1;shake=.7}}else{b.x=Math.sin(b.t*.55)*Math.max(.3,PW-2.9*b.m);b.y=hy+Math.sin(b.t*1.3)*.16}
    b.a=Math.sin(b.t*.55+.7)*.05;const c=b.core;c.x=b.x;c.y=b.y+.10*b.m;const F=b.parts.filter(e=>e.id==='fist'&&!e.gone);
    for(const e of F){const rx=b.x+e.s*2.25*b.m,ry=b.y-1.35*b.m+Math.sin(b.t*2+e.s)*.18;if(!e.fs){const q=Math.min(1,w*(b.on?4:2));e.x+=(rx-e.x)*q;e.y+=(ry-e.y)*q;e.wn=0;continue}
      e.ft-=w;if(e.fs===1){ // reach over you, show the line, then slam
        if(e.ft>.55){e.x+=clamp((px-e.x)*6,-9,9)*w;e.y+=(PH*.30-e.y)*Math.min(1,w*6)}e.wn=1;if(e.ft<=0){e.fs=2;e.wn=0;sfx('dash')}}
      else if(e.fs===2){e.y-=25*w;if(e.y<-PH*.60){e.y=-PH*.60;e.fs=3;e.ft=.45;shake=1;shock(e.x,e.y,1);ripple(e.x,e.y,1.6);sfx('boom');ring(e.x,e.y,SYSTEMS[LV.sys].foeL[2],3,.5);burst(e.x,e.y,26,9,HOT);ring8(e.x,e.y+.3,LV.n>25?9:7,3.1)}}
      else if(e.fs===3){if(e.ft<=0)e.fs=0}
      else if(e.fs===4){const tx2=e.s*(PW-.35);e.x+=(tx2-e.x)*Math.min(1,w*7);e.y+=(e.gy-e.y)*Math.min(1,w*7);e.wn=2;if(e.ft<=0){e.fs=5;e.wn=0;sfx('dash')}}
      else if(e.fs===5){e.x-=e.s*17*w;if(e.x*e.s<.62*b.m){e.x=e.s*.62*b.m;e.fs=3;e.ft=.5;if(e.s>0||F.length<2){shake=1;shock(0,e.y,1.1);ripple(0,e.y,1.8);sfx('boom');burst(0,e.y,30,9,HOT);ring8(0,e.y,LV.n>25?11:8,3.2)}}}}
    if(!b.on)return;b.pt-=pw;const busy=F.some(e=>e.fs);if(b.pt<=0&&!busy){b.pi=(b.pi+1)%4;if(!F.length&&b.pi%2===0)b.pi=(b.pi+1)%4;b.pt=[4.6,3.3,3.0,3.1][b.pi];b.n=.3;b.c=0;
      if(b.pi===1){const s=R()<.5?1:-1;beam({o:{get x(){return b.x},get y(){return b.y+1.5*b.m},a:0,m:1,get gone(){return!boss||boss.dying!=null}},abs:aimA(b.x,b.y)-s*.75,w:.40,warn:1.3,dur:1.9,turn(q,w2){if(q.t>q.warn)q.abs+=s*w2*.62}});sfx('aim')}
      if(b.pi===2&&F.length){const gy=clamp(py,-PH*.62,PH*.05);F.forEach(e=>{e.fs=4;e.ft=1.35;e.gy=gy});sfx('aim')}}
    b.n-=pw;if(b.n<=0){b.c++;if(b.pi===0){b.n=F.length?1.55:9;if(F.length&&b.c<4){const e=F[b.fi++%F.length];if(!e.fs){e.fs=1;e.ft=1.25;sfx('aim')}}}else if(b.pi===3){b.n=.62;if(b.c<4)for(const s of[1,-1])foe('seeker',b.x+s*1.8*b.m,b.y+.6*b.m,{a:Math.PI/2+s*-.9});sfx('miss')}else if(b.pi===1){b.n=1.1;for(let i=-1;i<=1;i++)eb(b.x,b.y,aimA(b.x,b.y)+i*.30,3.6)}else{b.n=F.length?1.2:.9;if(!F.length)hoop(b.x,b.y,15,3.3,(b.c%2)*.2,-Math.PI/2+Math.sin(b.c*1.7)*.8)}}},
  draw(b,M,fl,o){const sh=SYSTEMS[LV.sys].shotL,F=b.parts.filter(e=>e.id==='fist'&&!e.gone);DDn();for(const e of F){if(e.wn===1){line(CAM,e.x,e.y,-Math.PI/2,PH*1.7,.50*b.m,sh,.20+.12*Math.sin(time*34),1);line(CAM,e.x,e.y,-Math.PI/2,PH*1.7,.05,sh,.9,1)}else if(e.wn===2){line(CAM,e.x,e.y,e.s>0?Math.PI:0,PW-.3,.50*b.m,sh,.20+.12*Math.sin(time*34),1)}}flush(CAM);DEn();theirs();
    const B=M4.of(M4.t(b.x,b.y,-.6),M4.rx(-.12),M4.rz(b.a),M4.s(b.m));mesh('gbody',B,{...o,pan:.8,fl:Math.max(fl,b.core.fl*.06),thr:.6+.4*Math.sin(time*4)});
    for(const e of F){const sx=b.x+e.s*1.86*b.m,sy=b.y+.55*b.m,mx=lerp(sx,e.x,.5)+e.s*.55*b.m,my=lerp(sy,e.y,.5)+.1;const nn=Math.max(7,Math.ceil(Math.hypot(e.x-sx,e.y-sy)/(.44*b.m)));for(let i=1;i<nn;i++){const u=i/nn,x=(1-u)*(1-u)*sx+2*u*(1-u)*mx+u*u*e.x,y=(1-u)*(1-u)*sy+2*u*(1-u)*my+u*u*e.y;mesh('garm',M4.of(M4.t(x,y,-.45),M4.rx(1.15),M4.s(.34*b.m)),{fl,pan:0,rim:C2(RIM,.7),rw:.03})}
      const a=e.fs===5||e.fs===4?e.s*-Math.PI/2:0;e.dr=(e.dr||0)+(a-(e.dr||0))*.2;mesh('gfist',M4.of(M4.t(e.x,e.y,.1),M4.rx(-.12),M4.rz(e.dr),M4.s(b.m*(e.fs===2?1.12:1.02))),{...o,pan:1.0,dm:(1-clamp(e.hp/e.max))*.5,fl:Math.max(fl,e.fl*.12),thr:e.fs?1.2:.5})}}
 }
};
const DEn=()=>{gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);P.mesh.use()},DDn=()=>gl.disable(gl.DEPTH_TEST);

/* ---------------- the planet joins in: one attack for each kind of world ---------------- */
let windT=0,windD=1;
const ELEM=[
 {t:'A storm front! Fly through the gap.',go(){const g=clamp(px+R(-2.4,2.4),-PW+1.3,PW-1.3);for(let x=-PW+.2;x<=PW;x+=.86)if(Math.abs(x-g)>1.25)eb(x,PH,-Math.PI/2,3.0)}},
 {t:'Strong wind! Steer against it.',go(){windT=3.4;windD=R()<.5?-1:1;sfx('miss')}},
 {t:'Ice is breaking off above us. Watch the lines!',go(){for(let i=0;i<2+(LV.n>40);i++)later(i*.65,()=>{const x=R(-PW,PW),y=PH+1,a=Math.atan2(py-y,px-x);mi.lines.push({x,y,a,t:1.3});later(1.3,()=>rockFoe(x,y,.52,{vx:Math.cos(a)*8.5,vy:Math.sin(a)*8.5,ice:1}));sfx('aim')})}},
 {t:'The lava is erupting! Leave the marked lines.',go(){for(let i=0;i<2;i++)later(i*.4,()=>{const x=i?R(-PW*.85,PW*.85):clamp(px,-PW*.85,PW*.85);beam({o:sky0(x,-PH-2,Math.PI/2),w:.40,warn:1.6,dur:.6});sfx('aim')})}},
 {t:'Loose rocks! They break when you shoot them.',go(){for(let i=0;i<4;i++)later(i*.35,()=>rockFoe(R(-PW,PW),PH+1.2,R(.5,.85)))}},
 {t:'Spores! They burst when you come near.',go(){for(let i=0;i<2+(LV.n>30);i++)later(i*.5,()=>foe('mine',R(-PW*.85,PW*.85),PH+1,{vy:-R(1.5,2.1)}))}}
];
function elemUp(w){if(phase!=='boss'||!boss||!boss.on||boss.dying!=null)return;const E=ELEM[LOOKS[LV.to.look].t];if(tick('el',w,()=>R(8.5,11.5),7)){once('els',()=>say('zoya',E.t,3));E.go()}}
function windUp(w){if(windT<=0)return;windT-=w;const k=Math.min(1,windT)*Math.min(1,(3.4-windT)*2);tx=clamp(tx+windD*k*2.3*w,-PW+.45,PW-.45);if(R()<w*60*k)part({x:-windD*(PW+1),y:R(-PH,PH),vx:windD*R(16,24),l:1.1,s0:.05,c:CREAM,k:3,str:.07,a:.32,hdr:1.1})}

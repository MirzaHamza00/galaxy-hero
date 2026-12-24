/* Galaxy Hero: Space War, the fleet in flight, damage, the journey between planets, the galaxy map and the hangar. */
let look=-1,lookP=-1,tab='ships',jr=0,brk={},pieces=[],wreck=0,crT=0,rayE=[],lastX=0,said={};
const shipI=()=>st==='hangar'&&look>=0?look:S.skin,ship=()=>FLEET[shipI()]||FLEET[0],paintI=i=>st==='hangar'&&lookP>=0?lookP:(S.paint[i]??FLEET[i].p),skin=()=>PAINTS[paintI(shipI())]||PAINTS[0];
const life=()=>clamp(hull/hullM),worn=()=>demo||st==='hangar'?0:Math.pow(1-life(),.9)*.78;
const CRIT=.30,PC={l:[-.22,.62,0],r:[-.22,-.62,0],t:[-.55,0,.12],c:[0,0,0]};

/* ---------------- flying ---------------- */
function shipMat(){const F=ship(),d=1-life(),q=demo?0:d>.55?(d-.55)*.16:0;return M4.of(M4.t(px+Math.sin(time*67)*q*.22,py+Math.sin(time*59)*q*.18,.35),TILT,M4.rz(Math.PI/2-clamp(vx*.012,-.12,.12)+wreck*wreck*1.9*(lastX<0?1:-1)),M4.rx(roll+barrel+(brk.l?.24:0)-(brk.r?.24:0)+Math.sin(time*19)*q+wreck*5.5),M4.s(F.z*.94))}
function drawShip(i,M,o={}){const b=o.brk||{};for(const k of'clrt')if(!b[k])mesh('v'+i+k,M,{al:o.al,thr:o.thr,fl:o.fl,dm:o.dm,pan:3.1,cut:o.cut,rim:o.rim,rs:o.rs,rw:o.rw})}
/* engine flames; bad > 0 makes them cough */
function jets(C,M,i,col,k,len,wid,t,bad=0){FLEET[i].eng.forEach(([x,y,q],n)=>{let g=k;if(bad>0){const f=Math.sin(t*23+n*2.6)+Math.sin(t*37+n*5.1);g*=f>1.7-bad*2.4?.12+.3*Math.random():1-bad*.25}const l=len*(.55+.45*q)*(g<k*.5?.35:1),w=wid*q,a=at(M,x,y,0),b=at(M,x-l,y,0),p=[];for(let j=0;j<=9;j++){const u=j/9;p.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u),w*(1-u*.75)*(.8+.35*Math.sin(u*3.1)),col[0]*2,col[1]*2,col[2]*2,g*(1-u)*(1-u*.3),u*l+n])}ribbon(C,p,0,t);sprite(a[0],a[1],w*2.6,w*2.6,0,col,g*.75,0,1,1.6)})}

/* ---------------- damage ---------------- */
function tear(k,quiet){if(brk[k])return;const M=shipMat(),c=PC[k],p=at(M,...c),B=M.slice();B[12]=B[13]=B[14]=0;brk[k]=1;const s=k==='l'?-1:k==='r'?1:R()<.5?-1:1;
  pieces.push({k:'v'+S.skin+k,x:p[0],y:p[1],vx:s*R(1.6,3)+vx*.3,vy:R(-.5,1.4)+vy*.2,B,c,r:[0,0,0],w:[R(-5,5),R(-6,6),s*R(-5,-2)],t:0,l:R(2.2,2.8),dm:.62});
  if(quiet)return;explode(p[0],p[1],wreck?.30:.50,HOT);shatter(p[0],p[1],9,.12,6,0,0,true);burst(p[0],p[1],wreck?7:26,8,CREAM);sfx('tear');shock(p[0],p[1],wreck?.3:.8);shake=1.2;hit=wreck?.04:.12;chr=wreck?.6:1.6;buzz([70,30,90])}
function breakUp(){const f=life();if(f<=0)return;if(f<=CRIT&&!said.b&&!demo)crT=0;const side=lastX<0?'l':'r',other=side==='l'?'r':'l';
  if(f<=.50&&!brk.l&&!brk.r){tear(side);if(!said.a){said.a=1;say('zoya','You lost a wing! She still flies, but be careful.',3)}}
  else if(f<=CRIT&&!(brk.l&&brk.r)){tear(brk.l?'r':'l');if(!said.b){said.b=1;say('zoya','Both wings are gone! Find a repair, quickly!',3)}}
  else if(f<=.14&&!brk.t){tear('t');if(!said.c){said.c=1;say('zoya','The ship is breaking up! Get out of there!',3)}}}
function mend(){const f=life();if(f>.14)delete brk.t;if(f>CRIT&&brk.l&&brk.r)delete brk[lastX<0?'r':'l'];if(f>.50){delete brk.l;delete brk.r}ring(px,py,MINT,3,.6);burst(px,py,26,6,MINT)}
function hurt(d=14,hx=px,hy=py+.4){
  if(inv>0||shipA<=0||st!=='play'||wreck)return;if(demo){inv=.5;return}
  if(up.shield&&sCool<=0){sCool=9-up.shield*2;inv=.8;ring(px,py,BOLT,2.4,.5);burst(px,py,20,6,BOLT);sfx('shield');shock(px,py,.6);clearB(2.6);return}
  d*=(1+.36*clamp((LV.n-1)/6)+Math.min(40,LV.n)*.012)*(LV.soft||1);combo=0;lastX=(hx-px)||R(-1,1);const big=d>18;chr=big?1.5:1;shake=.45+d*.026;hurtK=1;hit=big?.09:.05;inv=(big?1.5:1.25)-.25*clamp((LV.n-3)/9);shock(px,py,big?.8:.45);sfx('hurt');buzz(big?[50,30,50]:35);clearB(big?3.2:2.4);
  if(crew.length&&LV.mis!=='mayday'||crew.length&&big){const c=crew.pop();d*=.5;floats.push({x:c.x,y:c.y,vx:R(-3,3),vy:R(3.5,5),t:0,ph:R(9),again:1});pop(px,py,'Catch them!');hudC()}
  hull-=d;hullLost+=d;const a=Math.atan2(hy-py,hx-px),ix=px+Math.cos(a)*.45,iy=py+Math.sin(a)*.45;part({x:ix,y:iy,l:.14,s0:1.1,c:WHITE,k:0,hdr:2.2});burst(ix,iy,12+d|0,7,HOT);burst(ix,iy,8,4,CREAM,{l:.5});shatter(ix,iy,3+(d/5|0),.075,5,Math.cos(a)*2,Math.sin(a)*2,true);for(let i=0;i<5;i++)part({x:ix,y:iy,vx:Math.cos(a)*R(2)+R(-1,1),vy:Math.sin(a)*R(2)+R(-1,1),l:R(.4,.9),s0:.12,s1:.5,c:hex('#3a2c28'),k:0,a:.5,add:0});
  if(hull<=0){hull=0;hud(1);shipDown();return}breakUp();hud(1)}
/* smoke, sparks and fire that follow the state of the hull */
function bleed(w){if(demo||shipA<=0)return;const f=life();if(f>.74&&!wreck)return;const M=shipMat(),pick=()=>{const o=[];if(brk.l)o.push([-.25,.40]);if(brk.r)o.push([-.25,-.40]);if(brk.t)o.push([-.55,0]);if(!o.length||R()<.35)o.push([R(-.5,.35),R(-.2,.2)]);const q=o[Math.floor(R(o.length))];return at(M,q[0],q[1],.05)},n=(1-f)*(1-f);
  if(R()<w*(16+70*n)){const p=pick();part({x:p[0],y:p[1],vx:vx*.12+R(-.4,.4),vy:-R(2,3.6),l:R(.6,1.2),s0:.12+.10*n,s1:.50+.6*n,c:hex(R()<.5?'#8b827b':'#57504b'),k:0,a:.26+.30*n,add:.15,dr:.6})}
  if(f<.52&&R()<w*(30+150*n)){const p=pick();part({x:p[0],y:p[1],vx:vx*.1+R(-.3,.3),vy:-R(1.6,3.4),l:R(.25,.6),s0:.15+.16*n,s1:.02,c:R()<.5?HOT:hex('#ff5a1a'),k:0,a:.95,hdr:2.2})}
  if(f<.66&&R()<w*(2.2+7*n)){const p=pick();burst(p[0],p[1],7,5,R()<.5?BOLT:CREAM,{l:.3});part({x:p[0],y:p[1],l:.07,s0:.6,c:BOLT,k:0,hdr:2})}}
function shipDown(){st='down';stT=0;wreck=.01;inv=99;hit=.10;hurtK=0;parts=parts.filter(p=>p.k!==3);Snd.mode(0);sfx('tear');sfx('boom');wflash=1;chr=2;shake=1.4;warn({n:'Hull failure'},'Ship lost');for(const c of crew)floats.push({x:c.x,y:c.y,vx:R(-3,3),vy:R(-3,3),t:0,ph:R(9),lost:1});crew=[];hudC();buzz([80,40,80,40,160])}
/* the ship tumbles, loses what is left, then splits in two */
function wreckUp(rdt){if(!wreck)return;const t=stT;wreck=Math.min(1.6,wreck+rdt*1.05);if(shipA>0){if(R()<rdt*8)explode(px+R(-.7,.7),py+R(-.7,.7),R(.14,.30),HOT);if(R()<rdt*60)part({x:px+R(-.5,.5),y:py+R(-.5,.5),vx:R(-.6,.6),vy:R(-.4,1.6),l:R(.3,.7),s0:.16,s1:.5,c:R()<.5?HOT:hex('#5c544e'),k:0,a:.5,add:R()<.5?1:0});if(t>.22&&!brk.l)tear('l');if(t>.5&&!brk.r)tear('r');if(t>.78&&!brk.t)tear('t');
    if(t>1.25){const M=shipMat(),B=M.slice();B[12]=B[13]=B[14]=0;shipA=0;for(const s of[1,-1]){const c=[s>0?.45:-.35,0,0],p=at(M,...c),q=at(M,c[0]+s*.5,0,0);pieces.push({k:'v'+S.skin+'c',x:p[0],y:p[1],vx:(q[0]-p[0])*7+R(-.6,.6),vy:(q[1]-p[1])*7+R(-.6,.6),B,c,r:[0,0,0],w:[R(-4,4),R(-4,4),R(-4,4)],t:0,l:3.4,dm:.85,cut:[s,.05]})}
      part({x:px,y:py,l:.16,s0:3.4,s1:1,c:CREAM,k:0,hdr:2});part({x:px,y:py,l:.5,s0:1.5,s1:3.2,c:HOT,k:0,a:.6,hdr:1.6});burst(px,py,60,15,HOT);burst(px,py,40,9,CREAM);for(let i=0;i<16;i++)part({x:px,y:py,vx:R(-2.4,2.4),vy:R(-2.4,2.4),l:R(.7,1.5),s0:.4,s1:1.3,c:i%2?hex('#4a413b'):HOT,k:0,a:i%2?.55:.4,add:i%2?0:1,dr:1.4});shatter(px,py,26,.22,10,0,0,true);shock(px,py,1);ripple(px,py,2);ring(px,py,HOT,6,.8);wflash=1.5;shake=1.6;chr=1.4;hit=.10;sfx('boom')}}}
function piecesUp(w){for(const p of pieces){p.t+=w;p.x+=p.vx*w;p.y+=(p.vy-1.4*Math.min(1,p.t))*w;for(let i=0;i<3;i++)p.r[i]+=p.w[i]*w;const f=1-p.t/p.l;if(R()<w*40*f)part({x:p.x+R(-.15,.15),y:p.y+R(-.15,.15),vy:-R(.4,1.4),l:R(.3,.8),s0:.22,s1:.5,c:R()<.5?HOT:hex('#2a201d'),k:0,a:.55*f,add:R()<.5?1:0})}pieces=pieces.filter(p=>p.t<p.l)}
function drawPieces(){mine();for(const p of pieces){const c=p.c;mesh(p.k,M4.of(M4.t(p.x,p.y,.45),M4.rx(p.r[0]),M4.ry(p.r[1]),M4.rz(p.r[2]),p.B,M4.t(-c[0],-c[1],-c[2])),{dm:Math.min(1,p.dm+p.t*.16),pan:3.1,cut:p.cut,al:1})}}
/* repair kits turn up when the hull is low */
let kits=[],kitT=0;
function kitDrop(e){if(demo||life()>.50||kitT>0||kits.length||R()>.15)return;kitT=20+LV.dg*1.5;kits.push({x:clamp(e.x,-PW+.8,PW-.8),y:e.y,t:0});if(!said.k){said.k=1;say('zoya','A repair kit! Grab it to fix your ship.',2.8)}}
function kitsUp(w){kitT-=w;for(const k of kits){k.kit=1;k.t+=w;k.y-=1.5*w;k.x+=Math.cos(k.t*1.4)*.5*w;const d=Math.hypot(px-k.x,py-k.y);if(shipA>0&&!wreck&&d<2.2){k.x+=(px-k.x)*w*5;k.y+=(py-k.y)*w*5}if(shipA>0&&!wreck&&d<.95){k.gone=1;hull=Math.min(hullM,hull+hullM*.25);mend();sfx('repair');shock(px,py,.6);pop(px,py,'Repaired!')}if(k.y<-PH-1)k.gone=1}kits=kits.filter(k=>!k.gone)}
function drawKits(C,DE,DD){for(const k of kits){const q=(time*1.1)%1;sprite(k.x,k.y,1.5,1.5,0,MINT,.45,0);sprite(k.x,k.y,.6+q,.6+q,0,MINT,(1-q),2,1,1.5)}if(!kits.length)return;flush(C);DE();P.mesh.use();for(const k of kits)mesh('pod',M4.of(M4.t(k.x,k.y,.3),M4.rx(-.4),M4.rz(k.t*1.5),M4.s(.56)),{thr:.9});DD();for(const k of kits){sprite(k.x,k.y+.04,.24,.065,0,WHITE,1,1,.2,1.6);sprite(k.x,k.y+.04,.065,.24,0,WHITE,1,1,.2,1.6)}flush(C)}

/* alarm while the hull is critical */
function alarmUp(dt){const on=st==='play'&&!demo&&life()<=CRIT;document.body.classList.toggle('crit',on||st==='down'&&wreck>0&&stT<1.2);if(!on){crT=0;return}crT-=dt;if(crT<=0){crT=life()<.14?.62:1.05;sfx('siren')}}

/* ---------------- guns: every ship has its own ---------------- */
const GUN={pulse:{n:2,t:.135,d:1},needle:{n:2,t:.080,d:.60},shell:{n:1,t:.36,d:4.5},fan:{n:3,t:.150,d:.88},arc:{n:2,t:.155,d:.92},hunter:{n:2,t:.140,d:.90},phase:{n:1,t:.150,d:2.0},ray:{n:1,t:0,d:15}};
function guns(w,dm,rt){const k=demo?'pulse':ship().w,G=GUN[k],n=G.n+up.twin,d=dm*G.d*G.n*(1+.5*up.twin)/n;
  if(k==='ray'){rayE=[];sfx('ray');for(let i=0;i<n;i++){const x=px+(i-(n-1)/2)*.26;let left=1+up.pierce,y1=PH+1;const f=foes.filter(e=>!e.gone&&e.y>py&&Math.abs(e.x-x)<e.r+.10&&e.y-e.r<PH).sort((a,b)=>(a.y-a.r)-(b.y-b.r));for(const e of f){const hy=e.y-Math.sqrt(Math.max(0,e.r*e.r-(e.x-x)*(e.x-x)))*.7;hurtFoe(e,d*rt*w,x,hy);if(--left<=0){y1=hy;break}}rayE.push([x,py+.95,y1]);if(y1<PH&&R()<w*34)burst(x,y1,2,5,BOLT)}}
  else{cool-=w*rt;if(cool<=0){cool+=G.t;for(let i=0;i<n;i++){const q=i-(n-1)/2,o={x:px+q*.23+vx*.01,y:py+.95-Math.abs(q)*.12,vx:q*.42,vy:21,d,p:up.pierce,t:0,w:k};
      if(k==='needle'){o.vy=27;o.x=px+q*.17}else if(k==='shell'){o.vy=16.5;o.sp=1.15+.1*up.heavy;o.x=px+q*.34}else if(k==='fan'){const a=q*.125;o.vx=Math.sin(a)*20;o.vy=Math.cos(a)*20;o.x=px+q*.16}else if(k==='arc')o.ar=1;else if(k==='phase'){o.p=99;o.x=px+q*.42;o.vy=19}PB.push(o)}
    sideN++;if(k==='hunter'&&sideN%11===0)for(const s of[1,-1])PB.push({k:1,x:px+s*.6,y:py-.1,vx:s*2.6,vy:1,d:dm*4.2,t:0,a:Math.PI/2,p:0});
    part({x:px,y:py+1.05,l:.06,s0:k==='shell'?.8:.42,c:k==='shell'?HOT:k==='phase'?VIO:BOLT,k:0,hdr:1.5});sfx('gun',k)}}
  if(up.side){sideC-=w*rt;if(sideC<=0){sideC=.27;for(let j=0;j<up.side;j++)for(const s of[1,-1]){const a=Math.PI/2-s*(.30+j*.24);PB.push({x:px+s*.45,y:py+.2,vx:Math.cos(a)*19,vy:Math.sin(a)*19,d:dm*.8,p:0,t:0})}}}}
let sideC=0;
function onHit(b,e){if(b.sp){part({x:b.x,y:b.y,l:.20,s0:b.sp*1.3,c:HOT,k:0,hdr:2.2});ring(b.x,b.y,HOT,b.sp*1.1,.22);burst(b.x,b.y,8,6,HOT);sfx('pop',.25);for(const o of foes)if(o!==e&&!o.gone&&Math.hypot(o.x-b.x,o.y-b.y)<b.sp+o.r)hurtFoe(o,b.d*.55,o.x,o.y)}
  if(b.ar){const s=new Set([e]),o=near(e.x,e.y,2.9,s);if(o){hurtFoe(o,b.d*.55,o.x,o.y);if(zaps.length<14)zaps.push({pts:[[e.x,e.y],[o.x,o.y]],t:.03})}}}
function drawBolt(b){const a=Math.atan2(b.vy,b.vx),h=up.heavy;if(b.m)sprite(b.x,b.y,.24,.050,a,MINT,.6,8,1,1.05);else if(b.w==='needle')sprite(b.x,b.y,.42,.045+.012*h,a,BOLT,.75,8,1,1.15);else if(b.w==='shell'){sprite(b.x,b.y,.40,.40,0,BOLT,.35,0,1,1.1);sprite(b.x,b.y,.36+.04*h,.15+.03*h,a,BOLT,.85,8,1,1.25)}else if(b.w==='arc'){sprite(b.x,b.y,.36,.10,a,VIO,.75,8,1,1.15);sprite(b.x,b.y,.24,.24,time*20,VIO,.5,4,1,1.1)}else if(b.w==='phase'){sprite(b.x,b.y,.14,.34+.05*h,a,VIO,.75,8,1,1.2);sprite(b.x,b.y,.4,.4,0,VIO,.2,0)}else sprite(b.x,b.y,.38+.04*h,.066+.016*h,a,BOLT,.72,8,1,1.1)}
function drawRays(C){if(st==='play'&&phase!=='clear'||demo)for(const[x,a,b]of rayE){if(b<=a)continue;line(C,x,a,Math.PI/2,b-a,.17+.035*up.heavy,BOLT,1,2,16);sprite(x,b,.55+.2*Math.random(),.55,0,BOLT,.95,0,1,1.8)}}

/* ---------------- from one planet to the next ---------------- */
function journey(){if(phase==='clear')return 1;if(boss)return boss.dying!=null?1:.68+.30*(1-boss.hp/boss.max);if(phase==='warn')return .67;if(phase==='dive')return .58+.09*clamp(phT/DIVE);const W=clamp((wave+.6)/(LV.waves.length+.6));if(!own())return W*.58;if(mi.done)return .36+.22*(wave<0?0:W);return .36*(mi.D?clamp(mi.t/mi.D):LV.mis==='hole'?mi.ch||0:clamp((mi.i||0)/(mi.L?mi.L.length:8)))}
function place(b,w){ // where a world hangs in the sky right now
  const wide=Math.min(1.6,PW/5),a=phase==='clear'&&!demo?sstep(0,2.6,phT):0;
  if(b.role==='to'){const j=demo?.42:Math.pow(clamp(jr),1.35);b.cr=lerp(lerp(.5,demo?3.5:1.9,j),7.4,a);b.cx=b.sd*lerp(lerp(2.6,demo?2.2:2.9,j)*wide,.8,a)-px*.05;b.cy=lerp(lerp(PH*.60,PH*(demo?.36:.48),j),PH*.95,a)-py*.02;if(phase==='dive'){const q=sstep(.1,3.2,phT),e=q*q;b.cr=lerp(b.cr,15,e);b.cx=lerp(b.cx,0,q);b.cy=lerp(b.cy,-1,e)}return}
  if(b.role==='from'){const k=demo?.12:sstep(0,8,T);b.cr=lerp(9.6,6.4,k);b.cx=b.sd*1.5-px*.06;b.cy=-PH-b.cr+lerp(demo?PH*.62:PH*.86,-b.cr*.9,k);return}
  const per=2*PH+b.r*6+7,yy=b.y-scroll*b.z,c=Math.floor((yy+per/2)/per);b.cr=b.r;b.cy=yy-c*per+cam.y*.4;b.cx=(c%2?-1:1)*b.x*wide-px*b.z*.10}
function drawPlanet(C,b,x,y,r,dm,pxs,sys){const l=LOOKS[b.look],rp=r/pxs;P.planet.use().v4('uCam',C).f('uQ',x,y,r,b.ring?2.5:1.66).f('uRot',0).t('uT0',0,b.tx[0]).t('uT1',1,b.tx[1]).v3('uL',LT).v3('uLc',sys.lightL).v3('uAtm',l.airL).v3('uRingC',b.ring?RINGS[(b.ring-1)%4]:WHITE).f('uSpin',b.ph+time*b.spin*.7).f('uTilt',b.tilt).f('uTime',time).f('uPx',pxs/r).f('uLod',Math.max(0,Math.log2(b.tw/(TAU*rp))+.15)).f('uAir',l.a).f('uRing',b.ring?1:0).f('uSeed',b.seed).f('uHit',0).f('uGlowC',...l.glowL,1).i('uType',l.t).f('uDm',dm);quad()}
function drawWorlds(C,sys,pxs){const dk=LV.mis==='dark',arr=phase==='clear'?sstep(0,1.6,phT):0;
  if(!dk){const x=-viewW()/2-.1,y=PH+.15;sprite(x,y,7.5,7.5,0,sys.lightL,(demo?.22:.16)*BG,0);sprite(x,y,3.2,3.2,0,sys.lightL,(demo?.6:.42)*BG,0);flush(C)}
  for(const b of[LV.bodies[1],LV.bodies[2],LV.bodies[3],LV.bodies[0]]){if(!b.tx)continue;place(b);if(Math.abs(b.cy)-b.cr*(b.ring?2.4:1.7)>PH+1||b.role==='from'&&LV.mis==='hole'&&T>6)continue;const d=dk?.14*lerp(.6,1,BG):demo?.62:b.role==='to'?lerp(.12,.62,Math.max(BG,arr)):b.role==='from'?lerp(.05,.52,BG):.24*BG;if(d<.03)continue;drawPlanet(C,b,b.cx,b.cy,b.cr,d,pxs,sys)}}
/* other traffic, far away: freighters, a jump gate near the destination, drifting rock */
function drawTraffic(C,sys){if(BG<.05)return;const Lc=sys.lightL.map(v=>v*.92);P.mesh.v3('uLc',Lc.map(v=>v*.13*BG)).v3('uSkyC',sys.ambL.map(v=>v*.35*BG));const far=(i,z,per)=>{const yy=i*7.3-scroll*z,c=Math.floor((yy+per/2)/per);return[yy-c*per,c]};
  for(let i=0;i<2;i++){const[y,c]=far(i*1.7+1,.55+.1*i,2*PH+16+i*9),s=(c+i)%2?1:-1,x=s*(PW*.62)-px*.08;mesh('haven',M4.of(M4.t(x,y,-9),M4.rx(-.5),M4.rz(Math.PI/2+s*.5),M4.s(.12+.03*i)),{thr:.15})}
  for(let i=0;i<16;i++){const z=.7+.02*(i%5),[y,c]=far(i*1.31,z,2*PH+6),h=Math.sin((i+c*17)*12.9898)*43758.5453,q=h-Math.floor(h);mesh('rock'+i%3,M4.of(M4.t((q*2-1)*(PW+1)-px*.12,y,-8),M4.rx(time*.3+i),M4.ry(time*.4*(q-.5)+i),M4.s(.03+.07*((i*7)%5)/5)),{})}
  const b=LV.bodies[0];if(jr>.25&&b.cr){const q=b.cr;mesh('gate',M4.of(M4.t(b.cx-b.sd*q*1.12,b.cy-q*.82,-7),M4.rx(-.7),M4.rz(time*.2),M4.s(.04+.045*q)),{thr:.3})}P.mesh.v3('uLc',Lc).v3('uSkyC',sys.ambL.map(v=>v*1.7+.06))}

/* ---------------- galaxy map: the level screen ---------------- */
const MP={row:112,head:92,top:110,bot:120,k:40},mapT=new Map();let mapC=0;
const mapN=()=>Math.max(200,Math.ceil((S.max+50)/10)*10),mapH=N=>MP.top+MP.bot+N*MP.row+N/10*MP.head,mapY=(n,N)=>mapH(N)-MP.bot-(n-.5)*MP.row-(Math.floor((n-1)/10)+1)*MP.head,mapX=(n,w)=>w/2+Math.sin(n*1.02+.5)*Math.min(140,w/2-66);
function renderLevels(){const N=mapN(),box=$('lvs'),w=box.clientWidth||Math.min(cssW,560);let h='<div style="height:'+mapH(N)+'px;position:relative">';
  for(let n=1;n<=N;n++){const o=n<=S.max,g=S.st[n]||0,x=mapX(n,w),r=x<w/2,M=MIS[misOf(n)],pn=planetOf(n).name;if(n%10===1){const y=SYSTEMS[((n-1)/10)%6];h+='<h3 style="top:'+(mapY(n,N)+MP.row/2+MP.head/2)+'px">'+y.name+'<small>Levels '+n+' to '+(n+9)+'</small></h3>'}
    h+='<button class="nd'+(o?'':' lock')+(n===S.max?' cur':'')+(r?'':' rt')+'" data-n="'+n+'"'+(o?'':' disabled')+' style="top:'+mapY(n,N)+'px;--x:'+((r?x:w-x)+(n===S.max?62:46))+'px" aria-label="Level '+n+(o?'':', locked')+', '+pn+', '+M.n+'"><span class="tx"><b>'+n+'</b><i>'+mico(misOf(n))+'</i><em>'+pn+'</em><small>'+M.n+', danger '+dgOf(n)+'</small>'+(o?'<u>'+[0,1,2].map(k=>'<s class="'+(k<g?'on':'')+'">'+STAR+'</s>').join('')+'</u>':'')+'</span></button>'}
  box.innerHTML=h+'</div>';box.scrollTop=mapY(S.max,N)-box.clientHeight/2}
function renderMap(){
  const box=$('lvs'),rc=box.getBoundingClientRect(),sc=box.scrollTop,w=rc.width,N=mapN(),k=MP.k,vw=cssW/k,vh=cssH/k,C=[0,0,2/vw,2/vh],pxs=vh/H,X=x=>(rc.left+x-cssW/2)/k,Y=y=>-(rc.top+y-sc-cssH/2)/k;
  const mid=sc+rc.height/2,sys=clamp(Math.floor((mapH(N)-MP.bot-mid)/(MP.row*10+MP.head)),0,N/10-1),hy=q=>mapH(N)-MP.bot-q*(MP.row*10+MP.head)-MP.head/2,dim=sstep(20,260,Math.min(Math.abs(mid-hy(sys)),Math.abs(mid-hy(sys+1)))),si=sys%6,Sy=SYSTEMS[si];
  if(!nebT[si])bakeNebula(si);let bakes=0;const vis=[];for(let n=1;n<=N;n++){const y=mapY(n,N)-sc;if(y<-130||y>rc.height+130)continue;vis.push(n);let b=mapT.get(n);if(!b&&bakes<2){bakes++;b={...planetOf(n),w:256};bakePlanet(b);mapT.set(n,b)}else if(b){mapT.delete(n);mapT.set(n,b)}}
  while(mapT.size>28){const[q,b]=mapT.entries().next().value;b.tx.forEach(t=>gl.deleteTexture(t));mapT.delete(q)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.m||RT.f);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearDepth(1);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const Z=new Float32Array(32);
  P.sky.use().t('uNeb',0,nebT[si]).f('uView',0,0,vw,vh).f('uPar',si*2.3,-sc*.0055).f('uTime',time).f('uPx',pxs).f('uGrid',0).f('uCalm',0).f('uScr',0).f('uDim',Sy.dim*(.10+.52*dim)).v3('uGC',Sy.gridL).v4('uBody[0]',Z).v4('uBK[0]',Z).i('uN',0).v4('uRip[0]',Z.subarray(0,16));tri();
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  for(const n of[...vis,(vis[vis.length-1]||0)+1]){if(n<2||n>N)continue;const x0=mapX(n-1,w),y0=mapY(n-1,N),x1=mapX(n,w),y1=mapY(n,N),dn=n<=S.max,L=Math.hypot(x1-x0,y1-y0),q=Math.floor(L/15);for(let i=3;i<q-2;i++){const t=i/q,f=dn?.75+.25*Math.sin(time*4-i*.7-n):.4;sprite(X(lerp(x0,x1,t)),Y(lerp(y0,y1,t)),dn?.062:.045,dn?.062:.045,0,dn?GOLD:CREAM,f*(dn?1:.55),1,.4,dn?1.3:1)}}
  for(const n of vis)if(n===S.max){const q=(time*.7)%1,x=X(mapX(n,w)),y=Y(mapY(n,N));sprite(x,y,2.2,2.2,0,GOLD,.42,0);sprite(x,y,.9+q*1.1,.9+q*1.1,0,GOLD,(1-q),2,1,1.4);sprite(x,y,1.16,1.16,time*.5,GOLD,.9,5,1,1.4)}flush(C);
  for(const n of vis){const b=mapT.get(n);if(!b)continue;const big=n%10===0?1.18:n%5===0?1.05:1;drawPlanet(C,b,X(mapX(n,w)),Y(mapY(n,N)),(b.ring?.52:.68)*big,n<=S.max?1.05:.20,pxs,Sy)}
  for(const n of vis)if(S.st[n]){const x=X(mapX(n,w)),r=(planetOf(n).ring?.52:.68)*(n%10===0?1.18:n%5===0?1.05:1),y=Y(mapY(n,N))+r*.80;ribbon(C,[[x,y,.022,...CREAM,1,0],[x,y+.78,.022,...CREAM,1,1]],1,time);flag(C,x+.02,y+.78,.60,1,Sy,1)}
  if(vis.includes(S.max)){const x=X(mapX(S.max,w)),y=Y(mapY(S.max,N)),a=time*1.1,M=M4.of(M4.t(x+Math.cos(a)*1.02,y+Math.sin(a)*1.02,.5),M4.rx(-.3),M4.rz(a+Math.PI/2),M4.rx(-.5),M4.s(.36));jets(C,M,S.skin,skin().engL,1,.9,.10,time);flush(C);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);meshSetup(C,Sy);P.mesh.v4('uPt',Z.subarray(0,4));drawShip(S.skin,M,{thr:1});gl.disable(gl.DEPTH_TEST)}
  post({time,slow:0,chr:0,gl:0,fade:fadeK,flash:0,sh:Z.subarray(0,16),fl:Sy.lightL})}

/* ---------------- hangar, briefing and arrival pictures ---------------- */
function drawHero(h){const cine=st==='brief'||st==='win',i=shipI(),F=FLEET[i],vh=10,vw=vh*cssW/cssH,k=Math.min(1,vw/4.9),C=[0,h?-2.0:-1.75,2/vw,2/vh],sys=SYSTEMS[LV.sys],e=skin().engL,pxs=vh/H;gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);const al=h||cine?1:sstep(.3,.8,warpK),b=Math.sin(time*1.3)*.08,B=LV.bodies;let M;
  const cn=crew.length,pose=(i,n)=>{const a=(n-(cn-1)/2)*.40+Math.sin(time*1.4+n*.8)*.09,l=(1.62+(n%2)*.22)*k;return[Math.sin(a)*l*1.25,.10*k-Math.cos(a)*l+b,n]},tow=(crew.length?crew:[]).map(pose);
  if(h&&B[0].tx)drawPlanet(C,B[0],-vw*.36,2.5,1.75,.42,pxs,sys);
  if(st==='brief'&&B[0].tx){const q=1-Math.exp(-stT*2.2);drawPlanet(C,B[0],vw*.16,lerp(1.9,1.55,q),lerp(1.2,1.62,q)*k,.95,pxs,sys);if(B[3].tx)drawPlanet(C,B[3],-vw*.36,2.75,.20,.8,pxs,sys)}
  if(st==='win'&&B[0].tx){const q=1-Math.exp(-stT*1.3);drawPlanet(C,B[0],lerp(.2,.9,q)*k,lerp(.4,1.25,q),lerp(4.6,3.1,q)*k,.92,pxs,sys);if(B[3].tx)drawPlanet(C,B[3],-vw*.40,2.5,.26,.8,pxs,sys)}
  if(h){M=M4.of(M4.t(0,.34+b,0),M4.rx(-.98),M4.rz(time*.5+.6),M4.rx(Math.sin(time*.8)*.10),M4.s(1.62*k));for(let i=0;i<3;i++)sprite(0,.1,(2.1+i*.42)*k,(2.1+i*.42)*k,time*(.2+i*.1)*(i%2?-1:1),CREAM,.10,5);sprite(0,.2,3.2*k,3.2*k,0,e,.20,0);flush(C)}
  else{const s=st==='brief'?.80:1.30;M=st==='brief'?M4.of(M4.t(-vw*.17+Math.sin(time*.8)*.06,.10+b,0),M4.rx(-.55),M4.rz(1.05),M4.rx(-.35+Math.sin(time*1.1)*.12),M4.s(s*k)):M4.of(M4.t(Math.sin(time*.9)*.22,.72+b,0),M4.rx(-.62),M4.rz(Math.PI/2+Math.sin(time*.7)*.10-(st==='win'?.28:0)),M4.rx(Math.sin(time*1.1)*.34),M4.s(s*k));jets(C,M,i,e,1.1*al,(cine?.85:1.35)+.12*Math.sin(time*41),.15*s*k,time);flush(C);if(tow.length&&st==='win'){const o=at(M,-.6,0,0);for(const p of tow)ribbon(C,[[o[0],o[1],.018,...CREAM,.8*al,0],[p[0],p[1]+.1,.018,...CREAM,.8*al,1]],1,time)}}
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);meshSetup(C,sys);P.mesh.v4('uPt',[99,99,0,0]);if(!h&&st==='win')tow.forEach((p,n)=>astro(p[0],p[1],Math.sin(time*2+n)*.35,.50*k,.8,time*2.4+n*2,.2,al,Math.sin(time*1.2+n)*.7));
  drawShip(i,M,{al,thr:h?.35:1,dm:st==='win'?worn():0,brk:st==='win'?brk:null});gl.disable(gl.DEPTH_TEST)}
const thumbs={};function thumb(i,p){const key=i+'_'+p;if(thumbs[key])return thumbs[key];const w=192,h=160,t=tex(w,h,gl.RGBA8),f=fbo(t),d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);
  const q=PAINTS[p],s=SYSTEMS[0];P.mesh.use().v4('uCam',[0,0,2/2.4,2/2.0]).v3('uL',LT).v3('uLc',s.lightL.map(v=>v*.9)).v3('uSkyC',s.ambL.map(v=>v*1.7+.06)).f('uTime',1).f('uBlink',.4).v4('uPt',[99,99,0,0]).v3('uHull',q.hullL).v3('uAcc',q.accL).v3('uEng',q.engL);drawShip(i,M4.of(M4.t(0,-.10,0),M4.rx(-.36),M4.rz(Math.PI/2),M4.s(.90)),{thr:.5});
  const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=((h-1-y)*w+x)*4,r=(y*w+x)*4;for(let j=0;j<3;j++){let v=a[o+j]/255;v=Math.pow(1-Math.exp(-v*1.5),.52);v=lerp(v,v*v*(3-2*v),.4);im.data[r+j]=v*255}im.data[r+3]=a[o+3]}g.putImageData(im,0,0);
  gl.deleteFramebuffer(f);gl.deleteTexture(t);gl.deleteRenderbuffer(d);gl.disable(gl.DEPTH_TEST);return thumbs[key]=c.toDataURL()}
const permC=p=>Math.round(p.c*Math.pow(p.g,S.perm[p.k])/5)*5,hasPaint=(i,p)=>FLEET[i].p===p||S.pown.includes(p);
function renderHangar(){if(look<0){look=S.skin;lookP=-1}const F=FLEET[look],own=S.own.includes(look),p=paintI(look);$('hangar').dataset.tab=tab;document.querySelectorAll('#tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-pressed',b.dataset.t===tab)});
  $('skN').textContent=F.n;$('skT').textContent=tab==='paint'?PAINTS[p].n+' paint':F.d;$('bars').innerHTML=['Hull','Speed','Guns'].map((n,i)=>'<div><span>'+n+'</span><i><u style="width:'+F.b[i]*10+'%"></u></i></div>').join('');
  const g=$('bGet');g.hidden=tab==='perms';if(tab==='ships'){g.innerHTML=own?(look===S.skin?'Your ship':'Fly this ship'):'Get it <em></em>'+F.c;g.disabled=own&&look===S.skin}else{const has=hasPaint(look,p),use=(S.paint[look]??F.p)===p;g.innerHTML=!own?'Get the ship first':has?(use?'On your ship':'Use this paint'):'Get it <em></em>'+PAINTS[p].c;g.disabled=!own||has&&use}
  hangarAd();
  $('skins').innerHTML=FLEET.map((k,i)=>'<button data-i="'+i+'" class="'+(i===look?'on':'')+(S.own.includes(i)?'':' no')+'" aria-label="'+k.n+(S.own.includes(i)?'':', '+k.c+' stardust')+'"><img alt="" src="'+thumb(i,S.paint[i]??k.p)+'"><b>'+(S.own.includes(i)?k.n:'<em></em>'+k.c)+'</b></button>').join('');
  $('paints').innerHTML=PAINTS.map((k,i)=>'<button data-i="'+i+'" class="'+(i===p?'on':'')+'" aria-label="'+k.n+(hasPaint(look,i)?'':', '+k.c+' stardust')+'"><i style="background:linear-gradient(120deg,'+k.hull+' 0 52%,'+k.acc+' 52% 80%,'+k.eng+' 80%)"></i><b>'+(hasPaint(look,i)?k.n:'<em></em>'+k.c)+'</b></button>').join('');
  $('perms').innerHTML=PERMS.map(p=>{const l=S.perm[p.k],mx=l>=p.m,c=permC(p);return'<button data-k="'+p.k+'"'+(mx?' disabled':'')+' class="'+(S.coins>=c&&!mx?'can':'')+'"><i>'+ico(p.k)+'</i><span><b>'+p.n+' <small>'+l+'</small></b>'+p.d+'</span><strong>'+(mx?'Max':'<em></em>'+c)+'</strong></button>'}).join('');
  for(const id of['skins','paints']){const q=$(id),s=q.querySelector('.on');if(s&&q.clientWidth)q.scrollLeft=s.offsetLeft-q.clientWidth/2+s.offsetWidth/2}}
function getIt(){Snd.init();const i=look,F=FLEET[i];const pay=c=>{if(S.coins<c){Snd.no();note('You need '+(c-S.coins)+' more stardust');return false}S.coins-=c;return true};
  if(tab==='ships'){if(S.own.includes(i)){endTrial(1);S.skin=i;Snd.pick()}else if(pay(F.c)){endTrial(1);S.own.push(i);S.skin=i;Snd.up();wflash=1.2}else return}
  else{const p=paintI(i);if(!hasPaint(i,p)){if(!pay(PAINTS[p].c))return;S.pown.push(p);wflash=.8}S.paint[i]=p;lookP=-1;Snd.up()}save();ui('hangar')}

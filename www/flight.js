/* Galaxy Hero: Space War, how a level is built. 1) the mission, 2) the way to the planet with an elite raider, 3) the dive into its sky, 4) the boss above the ground.
   Also the super weapons you can grab on the way. */
let low=0,caps=[],sup=null,clouds=0,supZ=[],wingT=0;
const own=()=>!['assault','boss','duel','dark','siege'].includes(LV.mis); // missions with a goal of their own before the waves
const isAre=n=>/s$/.test(n)&&/^(Twin|The Reap|Night)/.test(n)?' are down':' is down';
function flightReset(){low=0;caps=[];sup=null;clouds=0;supZ=[];windT=0;wingT=0;$('supB').classList.remove('on')}

/* the mission is done, but the planet is still ahead */
function nextLeg(line){if(mi.done||phase==='clear')return;const M=MIS[LV.mis];mi.s2=[!!M.ok2(),M.l2()];mi.done=mi.t;plan=[];wave=-1;gap=2.9;waveT=0;for(const q of EB)gems.length<170&&gems.push({x:q.x,y:q.y,vx:0,vy:0,t:0,ph:R(9)});EB.length=0;beams.forEach(b=>b.dead=1);foes.forEach(e=>{if(e.k!=='cage')kill(e,1)});for(const o of rows)for(const q of o.it||[])part({x:q.x,y:o.y,l:.5,s0:.7,c:HOT,k:0});rows=[];cells=[];
  wflash=1;shake=.6;ring(px,py,MINT,9,1);shock(px,py,1.2);ripple(px,py,1.6);sfx('up');buzz(30);inv=Math.max(inv,1.5);banner('Mission done',LV.to.name+' ahead','One more fight before you land');if(line)say(...line);drop(px,py+3,12);goal('mis')}
function legUp(w){bossFlow(w);events(w);spd+=((phase==='dive'?spd:2.2)-spd)*Math.min(1,w*1.6);const s=mi.t-mi.done;
  if(ally){if(ally.k==='station')ally.y-=w*8;if(s>1.6)ally=null}if(mi.pod){mi.pod.y-=w*(2+s*4);if(mi.pod.y<-PH-4)mi.pod=null}if(mi.w)mi.w=null;if(mi.hy!=null){mi.hy-=w*(1+s*5);if(mi.hy<-PH-7)mi.hy=null}if(mi.gate!=null){mi.gate-=w*(1+s*7);if(mi.gate<-PH-4)mi.gate=null}}

/* halfway: one big raider with a super weapon inside */
function elite(){const k=['brute','spinner','lancer'][(LV.n+wave)%3],q=[4.2,6.5,4.4][(LV.n+wave)%3],m=[1.9,2.0,1.8][(LV.n+wave)%3];const e=foe(k,0,PH+2.2,{hy:PH-topI-1.9,q:q*(LV.n<4?.75:1),el:1,m,r:FOES[k].r*1.45});e.sd=1;note2('Elite raider!');sfx('warn');if(LV.n<3||LV.n%4===0)say('zoya','That big one carries a super weapon. Take it!',2.6)}

/* ---------------- the dive ---------------- */
const DIVE=6.6;
function diveUp(w){const t=phT;if(!mi.dv){mi.dv=1;for(const e of foes)if(!e.boss&&e.k!=='cage')kill(e,1);EB.length=0;beams.forEach(b=>b.dead=1);plan=[];sfx('launch');note2('Diving to '+LV.to.name);mi.sg=R(9);mi.gs=0;if(life()<.85)later(1.6,()=>kits.push({x:0,y:PH+1,t:0}))}
  spd=t<3?lerp(2.2,17,sstep(0,1.6,t)):lerp(17,3.4,sstep(3.4,DIVE-.4,t));thr=Math.max(thr,t<4?1.9:.7);inv=Math.max(inv,.12);
  const heat=sstep(1.3,2.2,t)*(1-sstep(3.0,3.8,t));if(heat>0){shake=Math.max(shake,.42*heat);for(let i=0;i<3;i++)if(R()<heat){const s=R(-1,1);part({x:px+s*.62,y:py+.85-Math.abs(s)*.55,vx:s*3.4,vy:-R(9,15),l:.38,s0:.30,s1:.08,c:R()<.5?HOT:GOLD,k:0,a:.55*heat,hdr:2})}}
  clouds=Math.exp(-Math.pow((t-3.15)/.42,2));if(t>3.15&&!low&&LV.soil){low=1;Snd.gust();buzz(40)}
  if(t>3.75&&!mi.bn){mi.bn=1;banner('You are over',LV.to.name,'Find the '+(LV.boss.k==='ace'?'captain':'boss')+' and finish this')}
  mi.gs-=w;if(t<5.2&&mi.gs<=0){mi.gs=.115;const a=t*1.75+mi.sg,x=Math.sin(a)*(PW-1.3);for(const s of t>3.7?[-.42,.42]:[0])gems.push({x:x+s,y:PH+1,vx:0,vy:0,t:0,ph:R(9),dv:t<3.4?10.5:7})}}
/* 0 = clean view, 1 = in space at full scenery */
const diveK=()=>phase==='dive'?sstep(0,.7,phT)*(1-sstep(DIVE-1.6,DIVE,phT)):0;
function drawLow(C,sys){const l=LOOKS[LV.to.look];P.low.use().t('uT',0,LV.soil).v4('uView',[C[0],C[1],2/C[2],2/C[3]]).v3('uAtm',l.airL).f('uTime',time).f('uAir',l.t===4?.16:l.a).f('uPar',C[0]).f('uScrl',scroll%2000).f('uDm',lerp([.058,.048,.034,.040,.044,.064][l.t],.62,BG)*(LV.mis==='dark'?.7:1));tri()}

/* ---------------- super weapons ---------------- */
const SUPER={laser:{n:'Mega laser',d:'Burns everything in front of you',t:7,c:BOLT0(),u:1},wing:{n:'Wingmen',d:'Two pilots fight beside you',t:15,c:hex('#5dffc0'),u:2},star:{n:'Star power',d:'Nothing can hurt you. Ram them!',t:7.5,c:hex('#ffd34d'),u:4},storm:{n:'Thunder storm',d:'Lightning strikes every raider',t:8,c:hex('#b48cff'),u:6},freeze:{n:'Time freeze',d:'Everything slows down but you',t:6.5,c:hex('#cfeaff'),u:8}};
function BOLT0(){return hex('#9af0ff')}
const supFree=()=>Object.keys(SUPER).filter(k=>SUPER[k].u<=Math.max(LV.n,S.max));
function capsule(x,y){const L=supFree(),nw=L.find(k=>SUPER[k].u===LV.n&&!mi['c_'+k]),k=nw||L.filter(q=>q!==mi.lc)[Math.floor(R(L.length-(L.length>1&&mi.lc?1:0)))]||L[0];mi['c_'+k]=1;mi.lc=k;caps.push({k,x:clamp(x,-PW+.9,PW-.9),y,t:0})}
const fz=()=>sup&&sup.k==='freeze'?.26:1;
function takeSup(k){const Q=SUPER[k];sup={k,t:Q.t,m:Q.t,n:0};Snd.super();wflash=1.1;shake=.6;shock(px,py,1.3);ripple(px,py,1.8);ring(px,py,Q.c,8,.8);burst(px,py,50,10,Q.c);pop(px,py,Q.n+'!');$('supN').textContent=Q.n;$('supB').classList.add('on');buzz([30,30,60]);goal('super');if(k==='wing')wingT=0;if(!S.seenS)S.seenS={};if(!S.seenS[k]){S.seenS[k]=1;save();say('zoya',Q.n+'! '+Q.d+(/[.!]$/.test(Q.d)?'':'.'),3)}}
function capsUp(w){for(const c of caps){c.t+=w;c.y+=((c.t<1?-1.4:-1.05))*w;c.x+=Math.cos(c.t*1.3)*.5*w;const d=Math.hypot(px-c.x,py-c.y);if(shipA>0&&!wreck){if(d<2.3){c.x+=(px-c.x)*w*4.5;c.y+=(py-c.y)*w*4.5}if(d<.95){c.gone=1;takeSup(c.k)}}if(c.y<-PH-1)c.gone=1}caps=caps.filter(c=>!c.gone)}
function supUp(w){for(const z of supZ)z.t+=w;supZ=supZ.filter(z=>z.t<.2);wingT=clamp(wingT+(sup&&sup.k==='wing'?w*1.6:-w*2));if(!sup)return;const Q=SUPER[sup.k],dm=(1+.10*S.perm.gun)*(1+.35*up.heavy);if(phase!=='clear'&&phase!=='dive')sup.t-=w;$('supF').style.transform='scaleX('+clamp(sup.t/sup.m)+')';if(sup.t<=0||phase==='clear'){sup=null;$('supB').classList.remove('on');ring(px,py,Q.c,2.4,.4);sfx('miss');return}
  if(st!=='play'||shipA<=0)return;sup.n-=w;
  if(sup.k==='laser'){shake=Math.max(shake,.26);if(sup.n<=0){sup.n=.55;sfx('laser')}for(const e of foes)if(e.y>py&&Math.abs(e.x-px)<e.r+.62&&e.k!=='cage')hurtFoe(e,dm*52*w,e.x+R(-.3,.3),e.y-e.r*.5);for(const b of EB)if(b.y>py&&Math.abs(b.x-px)<.85)b.t=99}
  else if(sup.k==='storm'){if(sup.n<=0){sup.n=.26;const L=foes.filter(e=>!e.gone&&e.y<PH&&e.y>-PH&&e.k!=='cage'&&!(e.boss&&!boss.on));for(let i=0;i<Math.min(3,L.length);i++){const e=L.splice(Math.floor(R(L.length)),1)[0];supZ.push({x:e.x,y:e.y,t:0,s:R(-1.5,1.5)});hurtFoe(e,dm*8.5,e.x,e.y);burst(e.x,e.y,10,6,VIO)}if(L.length||supZ.length)sfx('zap');shake=Math.max(shake,.22)}}
  else if(sup.k==='star'){inv=Math.max(inv,.2);if(sup.n<=0){sup.n=.10;part({x:px+R(-.4,.4),y:py-.6,vy:-3,l:.6,s0:.30,c:[GOLD,HOT,MINT,BOLT,VIO][Math.floor(R(5))],k:4,rot:R(6),hdr:1.8})}for(const g of gems)g.pull=1;for(const e of foes){if(e.gone||e.k==='cage')continue;const d=Math.hypot(e.x-px,e.y-py);if(d<e.r+.95){if(e.boss||e.el)hurtFoe(e,dm*70*w,e.x,e.y);else{hurtFoe(e,999*LV.hp,e.x,e.y);hit=Math.max(hit,.03);shake=Math.max(shake,.45);sfx('pop',.6)}}}for(const b of EB)if(Math.hypot(b.x-px,b.y-py)<1.3)b.t=99}
  else if(sup.k==='wing'){if(sup.n<=0){sup.n=.15;for(const s of[1,-1]){const[x,y]=wingP(s);for(const q of[-.16,.16])PB.push({x:x+q,y:y+.4,vx:0,vy:19,d:dm*1.5,p:0,t:0,w:'pulse'})}}}}
const wingP=s=>{const q=sstep(0,1,wingT);return[px+s*(1.55+.12*Math.sin(time*2.3+s)),lerp(-PH-2,py-.55+.14*Math.sin(time*2.9+s*2),q)]};
function drawSuper(C){
  for(const c of caps){const Q=SUPER[c.k],q=(time*1.2)%1;sprite(c.x,c.y,2.1,2.1,0,Q.c,.42,0);sprite(c.x,c.y,.8+q*1.3,.8+q*1.3,0,Q.c,(1-q),2,1,1.5);sprite(c.x,c.y,.92,.92,time*1.3,Q.c,.95,5,1,1.5)}
  if(wingT>0)for(const s of[1,-1]){const[x,y]=wingP(s);sprite(x,y,1.2,1.2,0,BLACK,.5,0,0)}
  if(sup){const Q=SUPER[sup.k],q=Math.min(1,sup.t*3)*Math.min(1,(sup.m-sup.t)*5);
    if(sup.k==='laser'){line(C,px,py+.7,Math.PI/2,2*PH+2,1.25*q,BOLT,.80,2,26);sprite(px,py+.9,2.0*q,2.0*q,0,BOLT,.6,0,1,1.4)}
    if(sup.k==='star'){const h=sup.t<1.6?.45+.55*Math.abs(Math.sin(time*16)):1;sprite(px,py,3.2,3.2,0,GOLD,.55*q*h,0,1,1.4);sprite(px,py,1.55+.08*Math.sin(time*12),1.55,time*2.4,GOLD,.95*q*h,5,1,1.8);sprite(px,py,1.30,1.30,0,GOLD,.75*q*h,6,1,1.5)}
    if(sup.k==='freeze'){sprite(px,py,1.6,1.6,-time*.8,Q.c,.8*q,5,1,1.3);for(const e of foes)if(e.y<PH&&!e.boss)sprite(e.x,e.y,e.r*2.1,e.r*2.1,0,Q.c,.35*q,6,1,1.1)}}
  flush(C);for(const z of supZ){const k=1-z.t/.2,p=[];for(let j=0;j<=12;j++){const u=j/12;p.push([z.x+z.s*(1-u)+(j&&j<12?R(-.35,.35):0),lerp(PH+1,z.y,u),.24*k+.03,...VIO,1,j])}ribbon(C,p,3,time);sprite(z.x,z.y,1.6*k,1.6*k,0,VIO,.8*k,0,1,1.8)}flush(C)}
function drawSuperMesh(){ // with the ships
  for(const c of caps){const M=M4.of(M4.t(c.x,c.y,.3),M4.rx(-.35),M4.rz(c.k==='wing'||c.k==='laser'?Math.PI/2+Math.sin(time*2)*.25:time*1.2),M4.rx(Math.sin(time*1.7)*.5));P.mesh.v3('uEng',SUPER[c.k].c).v3('uAcc',SUPER[c.k].c);if(c.k==='wing')drawShip(S.skin,M4.of(M,M4.s(.42)),{thr:1});else mesh(c.k==='laser'?'rocket':c.k==='star'?'sat':c.k==='storm'?'gen':'cell',M4.of(M,M4.s({laser:1.6,star:1.7,storm:.52,freeze:1.15}[c.k])),{thr:1.2,rim:C2(SUPER[c.k].c,.8),rw:.03})}mine();
  if(wingT>0)for(const s of[1,-1]){const[x,y]=wingP(s);drawShip(S.skin,M4.of(M4.t(x,y,.3),TILT,M4.rz(Math.PI/2),M4.rx(roll*.8),M4.s(ship().z*.60)),{thr:.9,rim:C2(MINT,.9),rs:2,rw:.035})}}
/* a small life bar over the elite */
function drawElite(C){for(const e of foes)if(e.el&&e.y<PH+1){const y=e.y+e.r*1.25,L=1.5,f=clamp(e.hp/e.max);sprite(e.x,e.y,e.r*2.3,e.r*2.3,time*.7,GOLD,.55,5,1,1.3);ribbon(C,[[e.x-L/2,y,.075,...BLACK,.75,0],[e.x+L/2,y,.075,...BLACK,.75,1]],1,time);ribbon(C,[[e.x-L/2,y,.05,...GOLD,1,0],[e.x-L/2+L*f,y,.05,...GOLD,1,1]],1,time)}}

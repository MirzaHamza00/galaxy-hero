/* Galaxy Hero: Space War, space combat. Your freed crew hang on a rope behind the ship and shoot with you. */
const $=i=>document.getElementById(i),KEY='orbitrescue2',R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PERMS=[{k:'gun',n:'Guns',d:'+10% damage',c:40,m:12,g:1.42},{k:'hull',n:'Hull',d:'+12% life',c:60,m:8,g:1.5},{k:'nova',n:'Bomb',d:'+12% charge',c:50,m:8,g:1.5},{k:'mag',n:'Magnet',d:'+20% reach',c:30,m:8,g:1.45}];
const I={twin:'M8 21V8l2-4 2 4v13M14 21V8l2-4 2 4v13',rapid:'M4 14l5-9v6h5l-5 9v-6zM15 7h5M16 12h4M15 17h5',heavy:'M12 3c4 4 4 8 4 11H8c0-3 0-7 4-11zM8 14l-2 6h12l-2-6',missile:'M12 3c2 2 3 5 3 8v5H9v-5c0-3 1-6 3-8zM9 13l-4 4v3l4-2M15 13l4 4v3l-4-2',zap:'M13 2L5 13h6l-2 9 9-12h-6z',blade:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4M12 18v4M2 12h4M18 12h4',side:'M12 20V6M12 6l-2 3M12 6l2 3M8 20L3 9M3 9l0 4M3 9l4 1M16 20l5-11M21 9l0 4M21 9l-4 1',pierce:'M12 22V3M12 3L8 8M12 3l4 5M6 13h12M7 17h10',beam:'M9 22V8M15 22V8M12 22V2M6 8h12',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',gunner:'M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM5 21c0-4 3-6 7-6s7 2 7 6',heal:'M12 5v14M5 12h14',gun:'M8 21V8l2-4 2 4v13M14 21V8l2-4 2 4v13',hull:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',nova:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM3 15c3 4 13 3 18-6',mag:'M6 4v8a6 6 0 0 0 12 0V4M6 8h4M14 8h4M10 4v8a2 2 0 0 0 4 0V4'};
const ico=k=>'<svg viewBox="0 0 24 24"><path d="'+I[k]+'"/></svg>';
const UPS=[
 {k:'twin',n:'Extra barrel',d:'One more gun in front',m:4},{k:'rapid',n:'Rapid fire',d:'Guns fire 25% faster',m:4},{k:'heavy',n:'Heavy rounds',d:'35% more damage',m:4},
 {k:'missile',n:'Homing missiles',d:'Two more seekers in every volley',m:3},{k:'zap',n:'Chain lightning',d:'Leaps from enemy to enemy',m:3},{k:'blade',n:'Orbit blades',d:'A spinning blade that cuts ships and bullets',m:3},
 {k:'side',n:'Side guns',d:'Diagonal shots on both sides',m:3},{k:'pierce',n:'Piercing rounds',d:'Shots pass through one more enemy',m:2},{k:'beam',n:'Star beam',d:'A huge beam every few seconds',m:3},
 {k:'shield',n:'Shield',d:'Blocks a hit, then recharges',m:3},{k:'gunner',n:'Gunner training',d:'Your crew fire much faster',m:3},{k:'heal',n:'Hull repair',d:'Repairs a third of your ship',m:99}
];
let S={lv:1,max:1,st:{},coins:0,skin:0,own:[0],paint:{},pown:[0,1],perm:{gun:0,hull:0,nova:0,mag:0},snd:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
homeInit();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const BLACK=[0,0,0],MINT=hex('#5dffc0'),GOLD=hex('#ffd34d'),RED=hex('#ff4a3d'),WHITE=[1,1,1],CREAM=hex('#ffe9c7'),BOLT=hex('#9af0ff'),HOT=hex('#ff9a3a'),VIO=hex('#b48cff');
const C2=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],buzz=p=>{try{!demo&&navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------------- state ---------------- */
let LV=null,st='boot',stT=0,time=0,T=0,ts=1,hit=0,demo=false,queue=[],after=null;
let px=0,py=0,tx=0,ty=0,vx=0,vy=0,roll=0,barrel=0,thr=.4,shipA=1,inv=0,hull=100,hullM=100,crew=[],up={},lost=0,freed=0,hullLost=0,revived=false,shK=0;
let foes=[],EB=[],PB=[],gems=[],floats=[],beams=[],zaps=[],plan=[],boss=null,nova=null,novaK=0,xp=0,xpN=10,rank=0,combo=0,comboT=0,kills=0,gemsGot=0,wave=-1,waveT=0,gap=0,phase='',phT=0;
let cool=0,mCool=0,zCool=0,bCool=3,pbeam=0,sCool=0,sideN=0,scroll=0,spd=2.2,flash=0,wflash=0,chr=0,shake=0,punch=0,warpK=0,warpT=0,fadeK=0,slowK=0,hurtK=0;
let parts=[],shards=[],rips=[],shocks=[],drag=null,touch=matchMedia('(pointer:coarse)').matches,keys={},idleT=0,tips={};
const cam={k:36,z:1,x:0,y:0};let PW=5,PH=11,topI=2.6;
const sfx=(n,...a)=>{if(!demo)Snd[n](...a)};
const viewW=()=>cssW/cam.k,viewH=()=>cssH/cam.k;
function field(){cam.k=Math.min(cssW/9.7,cssH/16.4);PW=Math.min(viewW()/2,6.4);PH=viewH()/2;topI=116/cam.k}

/* ---------------- particles ---------------- */
function part(o){if(parts.length<1400)parts.push(Object.assign({x:0,y:0,vx:0,vy:0,t:0,l:1,a:1,s0:.1,s1:0,c:WHITE,k:0,add:1,dr:0,rot:0,vr:0,str:0,hdr:1},o))}
function burst(x,y,n,v,c,o={}){for(let i=0;i<n;i++){const a=R(TAU),q=v*(.25+R(.9));part({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,l:.25+R(.5),s0:.05+R(.06),c,k:3,str:.07,dr:2.6,hdr:2.2,...o})}}
function ring(x,y,c,r1=1.6,l=.5,o={}){part({x,y,l,s0:.1,s1:r1,c,k:2,a:.9,hdr:1.6,ease:1,...o})}
function ripple(x,y,k=1){rips.push({x,y,r:.2,k});if(rips.length>4)rips.shift()}
function shock(x,y,k=1){shocks.push({x,y,r:0,k});if(shocks.length>4)shocks.shift()}
function shatter(x,y,n,sz,v,ux=0,uy=0,mine=false){for(let i=0;i<n&&shards.length<90;i++){const a=R(TAU),q=v*(.3+R(.9));shards.push({x,y,vx:Math.cos(a)*q+ux,vy:Math.sin(a)*q+uy,r:[R(6),R(6),R(6)],w:[R(-6,6),R(-6,6),R(-6,6)],s:sz*(.5+R(.8)),t:0,l:.7+R(.8),mine})}}
function explode(x,y,z,c){ // z: 0.4 small ... 3 huge
  sfx('pop',Math.min(1,z*.5),x/PW);part({x,y,l:.16+z*.06,s0:z*1.5,s1:z*.5,c:WHITE,k:0,hdr:2.4});part({x,y,l:.34+z*.12,s0:z*1.25,s1:z*2.1,c:HOT,k:0,a:.8,hdr:2.1});ring(x,y,c,z*2.1,.36+z*.1);burst(x,y,Math.round(9+z*13),4+z*3.4,c);burst(x,y,Math.round(5+z*8),3+z*2,CREAM,{s0:.05+z*.02});
  for(let i=0;i<4+z*5;i++){const a=R(TAU),v=R(1.3)*z;part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,l:.45+R(.55),s0:.22*z,s1:.62*z,c:i%2?hex('#4a3230'):HOT,k:0,a:i%2?.34:.42,add:i%2?0:1,dr:1.6})}
  shake=Math.min(1.3,Math.max(shake,.16+z*.26));if(z>.8){ripple(x,y,Math.min(1.8,z*.8));shock(x,y,Math.min(1.3,z*.42))}else if(z>.55)ripple(x,y,.45)}

/* ---------------- level flow ---------------- */
function resetRun(){
  T=0;foes=[];EB=[];PB=[];gems=[];floats=[];beams=[];zaps=[];plan=[];boss=null;nova=null;parts=[];shards=[];rips=[];shocks=[];crew=[];up={};for(const u of UPS)up[u.k]=0;
  hullM=FLEET[S.skin].hull*(1+.12*S.perm.hull);hull=hullM;brk={};pieces=[];kits=[];kitT=6;wreck=0;jr=0;said={};rayE=[];lost=freed=hullLost=kills=combo=gemsGot=rank=xp=0;xpN=9;novaK=.35;revived=false;wave=-1;waveT=0;gap=.9;phase='waves';phT=0;cool=mCool=zCool=0;bCool=2;pbeam=0;sCool=0;shK=0;inv=1.2;shipA=1;barrel=0;hurtK=0;ts=1;hit=0;drag=null;
  missionReset();
}
function enter(level,then){cutFilm();if(LV)for(const b of LV.bodies)if(b.tx){b.tx.forEach(t=>gl.deleteTexture(t));b.tx=null}if(LV&&LV.soil){gl.deleteTexture(LV.soil);LV.soil=null}LV=level;after=then;st='load';stT=0;queue=[()=>bakeNebula(LV.sys),...LV.bodies.map(b=>()=>bakePlanet(b)),()=>bakeSoil(LV)];resetRun()}
/* a planet never gets easier. After three losses on it, Robin fits a shield to your ship instead */
const aid=()=>(S.miss||0)>2&&S.mn===LV.n;
let PAT=false;
const patrolGo=()=>{PAT=true;warpK=.6;loadLevel(Math.max(3,S.max))};
/* the end of a patrol: record, experience and the text of the card */
/* a patrol pays by waves, so that it never beats the missions */
const paidGems=()=>PAT&&!demo?Math.min(gemsGot,Math.max(1,mi.i-(mi.px||0))*20):gemsGot;
function patrolEnd(){const i=Math.max(1,mi.i),rec=i>(S.pt||0);if(rec)S.pt=i;const d=Math.max(0,i-(mi.px||0));earnXp(d*6);gemsGot=paidGems();mi.px=i;mi.fail={title:rec?'New record!':'Patrol over',text:'You held out for '+i+(i===1?' wave':' waves')+' and destroyed '+kills+(kills===1?' raider.':' raiders.')+(rec?'':' Your best is wave '+S.pt+'.')}}
function loadLevel(n,quick){demo=false;dbl=0;if(!(quick&&trial&&trial.n===n&&st!=='win'))endTrial();S.lv=n;save();document.body.classList.toggle('pat',PAT);const L=makeLevel(n);if(PAT){L.mis='patrol';L.waves=[]}Object.assign(L,threat(L.base,n,dgOf(n)));Snd.track(L.to,L.mis,L.boss.k);enter(L,quick?begin:brief);ui('')}
/* the danger of a planet: its own minimum plus what the player adds */
const dgOf=n=>clamp(minOf(n)+(S.dx||0),1,10);
function addDanger(d){const m=minOf(LV.n),g=clamp(dgOf(LV.n)+d,m,10);S.dx=g-m;save();Object.assign(LV,threat(LV.base,LV.n,g));showDg()}
function showDg(){const m=minOf(LV.n),g=dgOf(LV.n);$('dgN').textContent='Danger '+g;$('dgP').textContent=g>m?'+'+(g-m)*15+'% stardust':'Planet minimum';$('dgB').innerHTML=Array.from({length:10},(_,i)=>'<i class="'+(i<m?'on':i<g?'ex':'')+'"></i>').join('');$('dgM').disabled=g<=m;$('dgA').disabled=g>=10}
function brief(){st='brief';stT=0;Snd.mode(0);showBrief()}
const launch=()=>{if(st!=='brief')return;st='scene';stT=0;ui('scene');film('off',begin)};
function begin(){resetRun();st='play';stT=0;ui('play');Snd.slow(0);sfx('launch');Snd.mode(1);wflash=.5;shake=1.1;thr=2;cam.z=.72;tx=px=0;px=0;py=-PH-3;ty=-PH*.42;hud(1);banner(PAT?'Near '+LV.from.name:LV.from.name+' to '+LV.to.name,MIS[LV.mis].n,MIS[LV.mis].goal());goalRun();if(MIS[LV.mis].start)MIS[LV.mis].start();if(trial&&trial.i===S.skin){trial.used=1;trial.n=LV.n}if(shieldNext){shieldNext=0;up.shield=1;note('Shield fitted')}else if(aid()){up.shield=1;later(4,()=>say('zoya','This planet is tough. I fitted a shield to your ship.'))}if(LV.n===1&&!S.st[1])tip('move','Drag to fly. Your guns fire by themselves.',4.2)}
const goTitle=()=>goHome();

/* ---------------- enemies ---------------- */
function foe(k,x,y,o={}){const F=FOES[k],e=Object.assign({k,x,y,tg:R()<.72,vx:0,vy:0,a:-Math.PI/2,t:0,r:F.r,m:F.m,fl:0,ro:0,f:R(1),n:0},o);e.hp=e.max=F.hp*LV.hp*(o.q||1);foes.push(e);return e}
/* a mission starts lighter and reaches full strength after 45 seconds, when you have your first upgrades */
const warm=()=>LV.n<4?1:lerp(.50,1,clamp(T/45));
const N=c=>Math.max(1,Math.round(c*LV.num*(mi.nk||1)*warm()));
const tgtOf=e=>ally&&ally.hp>0&&!ally.gone&&e.tg?{x:ally.x,y:ally.k==='station'?ally.y+9:ally.y}:{x:px,y:py},aimE=e=>{const q=tgtOf(e);return Math.atan2(q.y-e.y,q.x-e.x)};
const later=(t,f)=>plan.push({t,f});
const crm=(p,u)=>{const n=p.length-1,s=clamp(u,0,n-1e-4),i=Math.floor(s),t=s-i,g=j=>p[clamp(j,0,n)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);return[0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(-a[k]+3*b[k]-3*c[k]+d[k])*t*t*t))};
const PATHS=[
 [[-1.4,.75],[-.5,.62],[.55,.45],[.75,.05],[.1,-.18],[-.65,.05],[-.6,.55],[.2,.72],[1.4,.5]],
 [[.75,1.3],[.75,.5],[.2,.1],[-.6,.25],[-.7,.7],[-.1,.8],[.6,.45],[.8,-.3],[.6,-1.4]],
 [[-.8,1.3],[-.8,.35],[-.35,-.05],[0,.45],[.35,-.05],[.8,.35],[.8,1.4]],
 [[0,1.3],[0,.55],[.6,.3],[.6,.75],[-.6,.75],[-.6,.2],[0,-.05],[.9,.1],[1.5,.6]]
];
function train(path,c,flip,dt=.2,k='dart'){for(let i=0;i<c;i++)later(i*dt,()=>{const p=path.map(q=>[q[0]*flip*PW,q[1]*(PH-1)]);foe(k,p[0][0],p[0][1],{path:p,u:0,sp:.98})})}
const WAVES={
 vee(){const c=N(7)|1;for(let i=0;i<c;i++){const q=i-(c-1)/2;later(Math.abs(q)*.13,()=>foe('dart',q*Math.min(1.15,PW*1.7/c),PH+1,{dive:1,vy:-R(3.6,4),ph:q*.4}))}},
 snake(){const p=PATHS[Math.floor(R(PATHS.length))],f=R()<.5?1:-1;train(p,N(9),f);if(LV.n>9)later(2.4,()=>train(p,N(6),-f))},
 cross(){for(const f of[1,-1])train([[-1.3,.9],[-.6,.6],[0,.25],[.6,-.1],[1.3,-.45]],N(6),f,.24)},
 swarm(){const c=N(13);for(let i=0;i<c;i++)later(i*.24,()=>foe('drone',R(-PW*.9,PW*.9),PH+R(.6,2),{vy:-3}))},
 stingers(){const c=N(5);for(let i=0;i<c;i++)later(i*.75,()=>foe('stinger',lerp(-PW*.82,PW*.82,c<2?.5:i/(c-1)),PH+1,{hy:PH-topI-.9-(i%2)*.9,left:2}))},
 spinners(){const c=Math.min(4,N(2));for(let i=0;i<c;i++)later(i*.5,()=>foe('spinner',lerp(-PW*.62,PW*.62,c<2?.5:i/(c-1)),PH+1.4,{hy:PH-topI-1.5-(i%2)*1.5}));later(3,()=>WAVES.swarm())},
 brutes(){const c=Math.min(3,N(1));for(let i=0;i<c;i++)later(i*.7,()=>foe('brute',lerp(-PW*.55,PW*.55,c<2?.5:i/(c-1)),PH+1.6,{hy:PH-topI-1.4}));later(2.6,()=>WAVES.vee())},
 lancers(){for(const f of[1,-1])later(f>0?0:.8,()=>foe('lancer',f*PW*.72,PH+1.4,{hy:PH-topI-1.1,sd:f}));later(3,()=>WAVES.snake())},
 mines(){const c=N(9);for(let i=0;i<c;i++)later(i*.5,()=>foe('mine',R(-PW*.88,PW*.88),PH+1,{vy:-R(1.7,2.3)}));later(3.2,()=>WAVES.swarm())},
 rocks(){const c=N(11);for(let i=0;i<c;i++)later(i*.36,()=>rockFoe(R(-PW,PW),PH+1.2,R(.55,1.05)))}
};
function rockFoe(x,y,z,o={}){return foe('rock',x,y,{vx:R(-.7,.7),vy:-R(2.2,3.6),r:z*.92,m:z,q:z*z*1.5,mi:Math.floor(R(3)),w:R(-2,2),...o})}
/* never more than you can read: a new volley waits until the last one has cleared */
const room=(k=1)=>EB.length<(12+Math.min(42,LV.n*1.35)+LV.dg*1.6)*k*warm();
/* a ring of bullets with a way through it */
function hoop(x,y,c,v,off,gap,gw=.62){for(let i=0;i<c;i++){const a=off+i/c*TAU;let d=a-gap;d-=Math.round(d/TAU)*TAU;if(Math.abs(d)>gw)eb(x,y,a,v)}}
function eb(x,y,a,v,r=.16){if(EB.length<24+Math.min(64,LV.n*1.8)+LV.dg*2)EB.push({x,y,vx:Math.cos(a)*v*LV.spd,vy:Math.sin(a)*v*LV.spd,r,t:0});sfx('efire',x/PW)}
/* later enemies shoot at where you are going, not at where you are */
const aimA=(x,y)=>{const k=LV.lead||0;if(!k)return Math.atan2(py-y,px-x);const t=Math.min(.8,Math.hypot(px-x,py-y)/(4.6*LV.spd))*k;return Math.atan2(clamp(py+clamp(vy,-4,4)*t,-PH,PH)-y,clamp(px+clamp(vx,-6,6)*t,-PW,PW)-x)};
const onS=e=>Math.abs(e.x)<PW+.4&&e.y<PH-.2&&e.y>-PH;
function foeUp(e,w){
  e.t+=w;e.fl=Math.max(0,e.fl-w*9);const rate=LV.rate*w*warm();
  if(e.k==='dart'){
    if(e.path){e.u+=w*e.sp;const p=crm(e.path,e.u),q=crm(e.path,e.u+.06),na=Math.atan2(q[1]-p[1],q[0]-p[0]);let d=na-e.a;d-=Math.round(d/TAU)*TAU;e.ro+=(clamp(d*14,-1.3,1.3)-e.ro)*Math.min(1,w*7);e.a=na;e.x=p[0];e.y=p[1];if(e.u>=e.path.length-1)e.gone=1}
    else{e.y+=e.vy*w;e.x+=Math.cos(e.t*2.4+e.ph)*1.5*w;e.a=-Math.PI/2+Math.cos(e.t*2.4+e.ph)*.3;e.ro=Math.cos(e.t*2.4+e.ph)*.8;if(e.y<-PH-1)e.gone=1}
    e.f-=rate*.52;if(e.f<=0&&onS(e)&&(e.y>py+2||e.tg&&ally)){e.f=1+R(1.6);if(!e.gold&&R()<.55+.03*LV.dg&&room())eb(e.x,e.y,e.tg?aimE(e):aimA(e.x,e.y),4.1)}
  }else if(e.k==='drone'){
    const a=aimE(e),k=e.t<(ally?14:5)?4.4:0;e.vx+=Math.cos(a)*k*w+Math.sin(e.t*5+e.f*9)*3*w;e.vy+=Math.sin(a)*k*w-(k?0:9*w);const v=Math.hypot(e.vx,e.vy),mx=(3.4+Math.min(1,LV.n*.015))*LV.spd;if(v>mx){e.vx*=mx/v;e.vy*=mx/v}for(const o of foes)if(o!==e&&o.k==='drone'){const dx=e.x-o.x,dy=e.y-o.y,d=dx*dx+dy*dy;if(d<.55&&d>0){e.vx+=dx/d*w*3;e.vy+=dy/d*w*3}}
    e.x+=e.vx*w;e.y+=e.vy*w;e.a=Math.atan2(e.vy,e.vx);if(e.y<-PH-1)e.gone=1;
  }else if(e.k==='spinner'){
    e.y+=(e.hy-e.y)*Math.min(1,w*1.7);e.x+=Math.cos(e.t*.8+e.f*5)*.9*w;e.a+=w*2.2;if(e.t>1.5){e.n-=rate;if(e.n<=0&&room(.7)){e.n=2.9;const c=7+Math.min(4,LV.n>>3);for(let i=0;i<c;i++)eb(e.x,e.y,e.a+i/c*TAU,2.9);ring(e.x,e.y,SYSTEMS[LV.sys].foeL[2],1.1,.3);sfx('miss')}}if(e.t>15)e.hy=PH+3;if(e.y>PH+2&&e.t>16)e.gone=1;
  }else if(e.k==='brute'){
    if(e.dv){e.y-=e.dv*w;if(e.y<-PH-3)e.gone=1}else e.y+=(e.hy-e.y)*Math.min(1,w*1.5);e.x+=Math.cos(e.t*.7)*(e.cap?.3:1.2)*w;let d=clamp(aimE(e)+Math.PI/2,-.6,.6)-Math.PI/2-e.a;e.a+=d*Math.min(1,w*2.5);if(e.t>1.6){e.n-=rate;if(e.n<=0&&(e.b%4||room(.8))){e.b=(e.b||0)+1;e.n=e.b%4?.26:2.2;{const s=e.b%2?1:-1,x=e.x+Math.cos(e.a)*.9-Math.sin(e.a)*.8*s,y=e.y+Math.sin(e.a)*.9+Math.cos(e.a)*.8*s;for(const q of LV.n>12?[-.30,0,.30]:[-.17,.17])eb(x,y,e.a+q,4.0);part({x,y,l:.12,s0:.5,c:SYSTEMS[LV.sys].shotL,k:0,hdr:2})}}}
  }else if(e.k==='stinger'){
    if(e.dash){e.x+=e.vx*w;e.y+=e.vy*w;if(R()<.7)part({x:e.x,y:e.y,l:.3,s0:.16,c:SYSTEMS[LV.sys].foeL[2],k:0,hdr:2});if(e.y<-PH-1.5||Math.abs(e.x)>PW+2){if(--e.left>0){e.dash=0;e.t=0;e.x=clamp(px+R(-2,2),-PW*.85,PW*.85);e.y=PH+1.5;e.a=-Math.PI/2}else e.gone=1}}
    else{e.y+=(e.hy-e.y)*Math.min(1,w*3.4);const want=aimE(e);if(e.t<1.15){let d=want-e.a;d-=Math.round(d/TAU)*TAU;e.a+=d*Math.min(1,w*8)}if(e.t>.6&&!e.wn){e.wn=1;sfx('aim')}if(e.t>1.85){e.dash=1;e.wn=0;const v=13*Math.min(1.2,LV.spd);e.vx=Math.cos(e.a)*v;e.vy=Math.sin(e.a)*v;sfx('dash')}}
  }else if(e.k==='lancer'){
    e.y+=(e.hy-e.y)*Math.min(1,w*1.8);if(!e.bm)e.x+=clamp(px-e.x,-1,1)*1.1*w;e.a+=(clamp(aimE(e)+Math.PI/2,-.7,.7)-Math.PI/2-e.a)*(e.bm?0:Math.min(1,w*3));if(e.t>1.4){e.n-=rate;if(e.n<=0&&!e.bm){e.n=2.6;e.bm=beam({o:e,ox:.5,oy:0,w:.30,warn:1.2,dur:.7});sfx('aim')}}if(e.bm&&e.bm.dead)e.bm=null;
  }else if(e.k==='mine'){e.y+=e.vy*w;e.a+=w*1.3;const d=Math.hypot(px-e.x,py-e.y);if(d<2.1&&!e.arm){e.arm=.85;sfx('aim')}if(e.arm){e.arm-=w;e.fl=Math.max(e.fl,.5+.5*Math.sin(e.t*50));if(e.arm<=0){for(let i=0;i<6;i++)eb(e.x,e.y,i/6*TAU+e.a,3.1);kill(e,1)}}if(e.y<-PH-1)e.gone=1;
  }else if(e.k==='seeker'){
    let d=aimE(e)-e.a;d-=Math.round(d/TAU)*TAU;const tr=e.t<.25?0:e.t<3?1.7:0;e.a+=clamp(d,-tr*w,tr*w);const v=(3.6+Math.min(2.2,e.t*1.6))*LV.spd;e.vx=Math.cos(e.a)*v;e.vy=Math.sin(e.a)*v;e.x+=e.vx*w;e.y+=e.vy*w;if(R()<.7)part({x:e.x-Math.cos(e.a)*.3,y:e.y-Math.sin(e.a)*.3,l:.45,s0:.10,s1:.24,c:R()<.5?SYSTEMS[LV.sys].shotL:hex('#6a5a5a'),k:0,a:.6,hdr:1.6});if(e.t>6||Math.abs(e.y)>PH+2)e.gone=1;
  }else if(e.k==='crate'){e.x+=e.vx*w;e.y+=Math.sin(e.t*1.6)*.35*w;e.a+=w*.7;if(e.t>3&&Math.abs(e.x)>PW+2)e.gone=1;
  }else if(e.k==='rock'){if(e.ice&&R()<.9)part({x:e.x+R(-.3,.3),y:e.y+R(-.3,.3),l:.7,s0:.34,s1:.05,c:BOLT,k:0,a:.6,hdr:1.7});e.x+=e.vx*w;e.y+=e.vy*w;e.a+=e.w*w;if(e.y<-PH-1.5)e.gone=1;
  }else if(e.k==='cage'){e.y+=e.vy*w;e.x+=Math.cos(e.t*.9)*.7*w;e.a+=w*.5;if(e.y<-PH-1){e.gone=1;lost++;if(!demo)note('That crew member was left behind')}}
}
function hurtFoe(e,d,x,y){if(e.gone||e.hp<=0)return;if(e.arm0)d*=e.arm0;if(boss&&e.boss&&!boss.on)d=0;e.hp-=d;e.fl=Math.min(1,e.fl+.5);sfx('tick');if(x!=null&&R()<.6)part({x,y,vx:R(-2,2),vy:R(-3,1),l:.16,s0:.09,c:e.arm0?CREAM:HOT,k:3,str:.05,hdr:2.2});if(e.boss){boss.he=e;bossHurt(d)}if(e.hp<=0){if(e.boss)partDead(e);else kill(e)}}
function kill(e,quiet){if(e.gone)return;e.gone=1;const F=FOES[e.k],z=e.k==='rock'?e.m*.8:e.r*1.35;kills++;const col=e.k==='rock'?hex('#c9a58a'):e.k==='cage'?MINT:e.k==='crate'?GOLD:SYSTEMS[LV.sys].foeL[2];explode(e.x,e.y,z,col);if(e.k!=='rock')shatter(e.x,e.y,3+Math.round(z*4),.10+z*.09,3+z*2.4,e.vx*.3,-1);else shatter(e.x,e.y,5,.16*e.m,3);
  if(z>1)hit=Math.max(hit,.035);if(e.bm)e.bm.dead=1;
  if(e.k==='crate'){xp=Math.max(xp,xpN);ring(e.x,e.y,GOLD,3.4,.7);burst(e.x,e.y,40,7,GOLD);sfx('up');return}
  if(e.k==='cage'){floats.push({x:e.x,y:e.y,vx:R(-.6,.6),vy:.9,t:0,ph:R(9)});ring(e.x,e.y,MINT,2.4,.6);sfx('crew');if(!demo&&!tips.c&&S.lv<3){tips.c=1;say('zoya','Catch the astronaut! Crew shoot for you and take a hit for you.',4)}return}
  if(e.k==='rock'&&e.m>.72)for(const s of[1,-1])rockFoe(e.x+s*.3,e.y,e.m*.52,{vx:s*R(1.4,2.4),vy:e.vy*.8,t:.2});
  if(e.gold){drop(e.x,e.y,6);S.coins++;burst(e.x,e.y,16,6,GOLD);sfx('gem',combo)}if(e.el){capsule(e.x,e.y);explode(e.x,e.y,2.1,GOLD);shock(e.x,e.y,1.1);ripple(e.x,e.y,1.8);hit=.1;shake=1;sfx('boom');drop(e.x,e.y,14);buzz([40,40,60])}if(!quiet){goal('kill');kitDrop(e);if(LV.n>5&&(e.k==='dart'||e.k==='drone')&&e.y>py+3.2&&onS(e)&&R()<.05+.025*LV.dg&&room())eb(e.x,e.y,aimA(e.x,e.y),3.5);combo++;comboT=2.4;charge(.016+F.v*.004)}let n=F.v;if(e.k==='rock')n=Math.max(1,Math.round(e.m*2.4));drop(e.x,e.y,n)}
const charge=v=>{const was=novaK;novaK=Math.min(1,novaK+v*(1+S.perm.nova*.12));if(was<1&&novaK>=1&&!demo){sfx('charge');$('bNova').classList.add('rdy');if(!tips.n&&S.lv<4){tips.n=1;say('zoya','Your black hole bomb is ready. Tap the button!',3.5)}}};
function drop(x,y,n){for(let i=0;i<n&&gems.length<170;i++){const a=R(TAU),v=R(1,3.6);gems.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+1,t:0,ph:R(9)})}}

/* ---------------- enemy beams ---------------- */
function beam(o){const b=Object.assign({t:0,w:.3,warn:.8,dur:1,da:0,ox:0,oy:0,on:0},o);beams.push(b);return b}
function beamGeo(b){const o=b.o,c=Math.cos(o.a),s=Math.sin(o.a),m=o.m||1,x=o.x+(b.ox*c-b.oy*s)*m,y=o.y+(b.ox*s+b.oy*c)*m,a=b.abs!=null?b.abs:o.a+b.da;return[x,y,a]}
function beamUp(b,w){b.t+=w;if(b.o.gone)b.dead=1;if(b.turn)b.turn(b,w);b.on=b.t>b.warn&&b.t<b.warn+b.dur?1:0;if(b.on&&!b.snd){b.snd=1;sfx('laser');shake=Math.max(shake,.4)}if(b.t>b.warn+b.dur)b.dead=1;if(b.on){const[x,y,a]=beamGeo(b),dx=px-x,dy=py-y,l=dx*Math.cos(a)+dy*Math.sin(a),d=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(l>0&&d<b.w*.55+.08)hurt(14,px,py+.4);if(R()<.5){const q=R(20);part({x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,vx:R(-2,2),vy:R(-2,2),l:.3,s0:.08,c:SYSTEMS[LV.sys].shotL,k:0,hdr:2})}}}

/* ---------------- bosses ---------------- */
const loc=(b,x,y)=>{const c=Math.cos(b.a),s=Math.sin(b.a);return[b.x+(x*c-y*s)*b.m,b.y+(x*s+y*c)*b.m]};
const bName=b=>!b?'':b.big?'Elite '+b.n.replace('The ',''):b.n;
function spawnBoss(){
  const B=LV.boss,big=B.big,hp=(1+.06*(LV.dg-2))*(B.k==='warden'?1.3:1)*(740+150*Math.min(LV.n,20)+72*clamp(LV.n-20,0,40))*(big?1.3:1);boss={...B,x:0,y:PH+5,a:-Math.PI/2,m:big?1.12:.94,t:0,on:0,hp,max:hp,pt:1.2,pi:0,ph:1,parts:[],lost:0,fl:0,name:bName(B)};const b=boss,P=(o)=>{const e=Object.assign({k:'part',boss:b,x:0,y:9,vx:0,vy:0,a:0,t:0,r:.5,fl:0,m:b.m},o);e.max=e.hp;b.parts.push(e);foes.push(e);return e};
  if(b.k==='ace'){b.m=1.45;b.hp=b.max=hp*.72;b.vx=0;b.dg=1;b.brl=0;b.core=P({id:'ace',r:.62,hp:b.hp});say('raka','There you are. Let us finish this.')}
  else if(b.k==='dread'){b.x=0;b.y=0;b.oy=PH+5;b.cur=0;b.m=1;const H=hp*1.12;b.hp=b.max=H;mi.tk0=0;mi.tn=0;
    const G=(sec,x,y,q)=>P({id:'gen',sec,lx:x,ly:y,r:.72,hp:H*q,arm0:0}),Tu=(sec,x,y)=>{mi.tn++;P({id:'turret',sec,lx:x,ly:y,r:.62,m:1.15,hp:Math.max(9,H*.022),a:-Math.PI/2,n:R(2)})};
    G(0,0,.6,.10);Tu(0,-1.9,1.6);Tu(0,1.9,1.6);G(1,-1.35,-.4,.09);G(1,1.35,-.4,.09);Tu(1,0,1.9);Tu(1,-2.1,2.3);Tu(1,2.1,2.3);G(2,0,2.5,.12);Tu(2,-2.1,-1.6);Tu(2,2.1,-1.6);G(3,-1.5,1.2,.09);G(3,1.5,1.2,.09);Tu(3,-2.1,-1.5);Tu(3,2.1,-1.5);Tu(3,0,-1.2);b.core=P({id:'core',sec:4,lx:0,ly:-.2,r:1.05,hp:H*.30});say('zoya','Break the glowing generators to move along the hull!')}
  else if(NB[b.k])NB[b.k].make(b,P,hp,big);
  else if(b.k==='warden'){b.hx=0;b.core=P({id:'core',lx:0,ly:0,r:.78*b.m,hp:hp*.56,arm0:.4});for(const s of[1,-1])P({id:'turret',lx:.42,ly:1.52*s,r:.52*b.m,hp:hp*.22,a:-Math.PI/2})}
  else if(b.k==='serpent'){b.m=big?1.22:1.05;b.hist=[];b.v=5;b.y=PH+2;b.core=P({id:'head',r:.60*b.m,hp:hp*.46});for(let i=0;i<11;i++)P({id:'seg',i,r:.47*b.m,hp:hp*.54/11});b.way=[0,PH*.3]}
  else{b.m=big?.98:.86;b.spin=0;b.open=0;b.core=P({id:'eye',lx:0,ly:0,r:.92*b.m,hp:hp*.58});for(let i=0;i<6;i++)P({id:'orb',i,r:.42*b.m,hp:hp*.07})}
}
function bossHurt(d){boss.hp-=d;boss.lost+=d;if(boss.lost>boss.max*.035){boss.lost=0;const e=boss.k==='dread'?boss.he:boss.core;drop(e.x,e.y,4)}if(boss.ph===1&&boss.hp<boss.max*.5&&boss.on){boss.ph=2;boss.pt=.9;shock(boss.x,boss.y,1.2);ripple(boss.x,boss.y,1.6);chr=1.2;shake=.9;sfx('boom');wflash=.6;EB.length=0;if(life()<.62)kits.push({x:clamp(boss.core.x,-PW+1,PW-1),y:Math.min(boss.core.y,PH-3),t:0});if(!mi.bc){mi.bc=1;capsule(R(-2,2),PH*.55)}if(boss.k!=='dread')pop(boss.core.x,boss.core.y,'Enraged!')}}
function partDead(e){if(NB[boss.k]&&NB[boss.k].dead&&NB[boss.k].dead(boss,e))return;if(e===boss.core){bossDie();return}e.gone=1;if(boss.k==='dread'){if(e.id==='turret')mi.tk0++;else{explode(e.x,e.y,1.9,GOLD);shock(e.x,e.y,1);ripple(e.x,e.y,1.5);shake=1;sfx('boom');hit=.09}}explode(e.x,e.y,1.15,SYSTEMS[LV.sys].foeL[2]);shatter(e.x,e.y,8,.22,6);drop(e.x,e.y,5);hit=.05;charge(.05);if(boss.k==='warden'&&!boss.parts.some(p=>p.id==='turret'&&!p.gone)){boss.core.arm0=0;if(!demo)pop(boss.x,boss.y,'Core exposed!')}}
function bossDie(){const b=boss;goal('boss');b.dying=b.k==='dread'?3.6:b.k==='ace'?1.5:2.5;if(b.k==='ace')say('raka',J(['Impossible! You will see me again!','My ship! You will pay for this!','Remember my name, rescuer!']),3.2);b.on=0;b.core.hp=1;phase='dying';beams.forEach(q=>q.dead=1);for(const q of EB)gems.length<170&&gems.push({x:q.x,y:q.y,vx:0,vy:0,t:0,ph:R(9)});EB.length=0;foes.forEach(e=>{if(!e.boss&&e.k!=='cage')kill(e,1)});hit=.16;sfx('boom');Snd.mode(0);inv=9}
function bossUp(b,w){
  b.t+=w;b.fl=Math.max(0,b.fl-w*4);const S0=SYSTEMS[LV.sys],last=b.hp<b.max*.25&&b.on,rg=(b.ph===2?1.17:1)*(last?1.14:1)*(b.big?1.05:1)*Math.min(1.6,.76+.036*LV.n)*(1+.05*(LV.dg-2)),pw=w*rg;if(last&&!b.lst&&b.dying==null){b.lst=1;if(b.k!=='dread'){pop(b.core.x,b.core.y,'Last stand!');ring(b.core.x,b.core.y,S0.foeL[2],4,.5);chr=1;shake=.7}}
  if(b.dying!=null){b.dying-=w;b.y-=w*.3;b.a+=Math.sin(b.t*30)*.01;b.fl=.10+.10*Math.sin(b.t*40);b.x+=Math.sin(b.t*47)*.03;if(R()<w*17){const q=b.parts[Math.floor(R(b.parts.length))],D=b.k==='dread',x=D?R(-2.8,2.8):(q.gone?b.core.x:q.x)+R(-.9,.9),y=D?R(-PH,PH-1):(q.gone?b.core.y:q.y)+R(-.9,.9);explode(x,y,D?R(.8,1.9):R(.5,1.1),D?HOT:S0.foeL[2])}
    if(b.dying<=0){const x=b.core.x,y=b.core.y;for(const q of b.parts)if(!q.gone){q.gone=1;if(q!==b.core)explode(q.x,q.y,.9,S0.foeL[2])}explode(x,y,3,GOLD);explode(x,y,2.2,WHITE);shatter(x,y,34,.42,11);shock(x,y,1.9);ripple(x,y,2.6);ring(x,y,GOLD,9,1.1);ring(x,y,WHITE,6,.8);wflash=3.4;shake=1.5;chr=1.8;hit=.22;sfx('boom');drop(x,y,40);boss=null;phase='clear';phT=0;buzz([60,40,120])}return}
  const cx=b.core;if(NB[b.k]){NB[b.k].up(b,w,pw);return}
  if(b.k==='ace'){
    const hy=PH-topI-1.5;b.dg-=pw;b.brl*=Math.exp(-w*4);b.pt-=pw;
    if(!b.on){b.y+=(hy-b.y)*Math.min(1,w*2.2);if(Math.abs(b.y-hy)<.15)b.on=1}
    else if(b.dash){b.dash-=w;if(b.aimT>0){b.aimT-=w;b.a+=(aimA(b.x,b.y)-b.a)*Math.min(1,w*9);b.y+=w*.6}else{b.x+=Math.cos(b.a)*15*w;b.y+=Math.sin(b.a)*15*w;if(tick('ad',w,.17,0))eb(b.x,b.y,b.a+Math.PI/2,2.6),eb(b.x,b.y,b.a-Math.PI/2,2.6);if(b.y<-PH-2.5||Math.abs(b.x)>PW+4){b.dash=0;b.y=PH+3;b.x=R(-2,2);b.a=-Math.PI/2;b.pt=.1}}}
    else{
      if(b.dg<=0)for(const q of PB){const dy=b.y-q.y;if(dy>0&&dy<3.4&&Math.abs(q.x-b.x)<.7){const s=b.x>PW*.5?-1:b.x<-PW*.5?1:q.x>b.x?-1:1;b.vx=s*13;b.brl=-s*TAU;b.dg=b.ph===2?1.7:2.5;sfx('dash');break}}
      const gx=b.pi===0?clamp(px+Math.sin(b.t*1.7)*1.3,-PW+.8,PW-.8):Math.sin(b.t*.9)*(PW-1.1);b.vx+=(clamp((gx-b.x)*3,-5.5,5.5)-b.vx)*Math.min(1,w*3.2);b.x=clamp(b.x+b.vx*w,-PW+.5,PW-.5);b.y+=(hy+Math.sin(b.t*1.3)*.7-b.y)*Math.min(1,w*3);b.a+=(-Math.PI/2-b.a)*Math.min(1,w*6);
      if(b.pt<=0){b.pi=(b.pi+1)%(b.ph===2?5:4);b.pt=[3.2,2.2,3,2.8,2.6][b.pi];b.n=.25;b.c=0;if(b.pi===2){b.dash=9;b.aimT=1.1;sfx('aim')}if(b.pi===4){WAVES.vee();say('raka','Wingmen, on me!',2)}else if(R()<.35&&MIS.duel)say('raka',MIS.duel.talk[Math.floor(R(3))],2)}
      b.n-=pw;if(b.n<=0&&!b.dash){b.c++;if(b.pi===0){b.n=b.c%4?.14:.75;for(const s of[1,-1])eb(b.x+.45*s,b.y-.8,-Math.PI/2,7.2)}else if(b.pi===1){b.n=b.c<(LV.n>20?5:3)?.45:9;const s=b.c%2?1:-1;foe('seeker',b.x+s*.7,b.y,{a:-Math.PI/2+s*1.1});sfx('miss')}else if(b.pi===3){b.n=.19;b.brl=b.c*1.4;for(let i=0;i<3;i++)eb(b.x,b.y,b.c*.19*(b.sg||1)+i/3*TAU,3.7);if(b.c>14)b.sg=-(b.sg||1)}else{b.n=.95;for(let i=-2;i<=2;i++)eb(b.x,b.y,aimA(b.x,b.y)+i*.24,4.6)}}}
    cx.x=b.x;cx.y=b.y;cx.a=b.a;
  }else if(b.k==='dread'){
    const goal=PH*.26-b.cur*6.8,sp=b.on?2.7:5;b.oy+=clamp(goal-b.oy,-sp*w,sp*w);if(b.oy-goal<.1&&!b.on)b.on=1;b.y=b.oy+b.cur*6.8;let hp=0;
    for(const e of b.parts){if(e.gone)continue;hp+=e.hp;e.x=b.x+e.lx;e.y=b.oy+e.sec*6.8+e.ly;e.arm0=e.y>PH-topI+.6?.02:0}b.hp=hp;
    if(b.on&&b.cur<4&&!b.parts.some(e=>e.id==='gen'&&e.sec===b.cur&&!e.gone)){b.cur++;b.pt=.8;b.n=.5;if(!demo)note2(b.cur===4?'Reactor ahead':'Section '+(b.cur+1)+' of 5');if(b.cur===4)say('zoya','That is the reactor. Give it everything!')}
    if(b.on){for(const e of b.parts)if(e.id==='turret'&&!e.gone&&onS(e)){let d=aimA(e.x,e.y)-e.a;d-=Math.round(d/TAU)*TAU;e.a+=d*Math.min(1,w*4);e.n-=w*Math.min(1.5,LV.rate);if(e.n<=0&&(e.c%3||room(.8))){e.c=(e.c||0)+1;e.n=e.c%3?.17:2.4+R(.9);eb(e.x+Math.cos(e.a)*.7,e.y+Math.sin(e.a)*.7,e.a,4.6)}}
      b.pt-=pw;b.n-=pw;if(b.pt<=0){b.pt=b.cur===4?3.4:6.4;b.pi=(b.pi+1)%3;b.c=0;if(b.cur===2)WAVES.swarm();else if(b.cur===1||b.cur===3){const s=b.pi%2?1:-1;for(let i=0;i<2;i++)later(i*.5,()=>{beam({o:sky0(-s*(PW+2),clamp(py+(i?R(-3,3):0),-PH+1,PH*.5),s>0?0:Math.PI),w:.34,warn:1.25,dur:.7});sfx('aim')})}else if(b.cur===4&&b.pi===2){const a0=aimA(cx.x,cx.y);for(const s of[1,-1])beam({o:sky0(cx.x,cx.y,0),abs:a0+s*1.0,w:.4,warn:1,dur:2,turn(q,w){q.o.x=cx.x;q.o.y=cx.y;if(b.dying!=null)q.dead=1;q.abs-=s*w*.36}});sfx('aim')}}
      if(b.cur===4&&b.n<=0){b.c++;if(b.pi===0){b.n=.17;for(const s of[0,Math.PI])eb(cx.x,cx.y,b.c*.24+s,3.8)}else if(b.pi===1){b.n=1.1;hoop(cx.x,cx.y,16,3.4,b.c*.2,-Math.PI/2+Math.sin(b.c*1.3)*.8)}else{b.n=.6;for(let i=-1;i<=1;i++)eb(cx.x,cx.y,aimA(cx.x,cx.y)+i*.22,4.6)}}}
    for(const e of b.parts)if(e.gone&&onS({x:b.x+e.lx,y:b.oy+e.sec*6.8+e.ly})&&R()<w*14)part({x:b.x+e.lx+R(-.3,.3),y:b.oy+e.sec*6.8+e.ly+R(-.3,.3),vx:R(-.4,.4),vy:R(.2,1.4),l:R(.5,1.1),s0:.25,s1:.8,c:R()<.5?HOT:hex('#3a2a28'),k:0,a:.5});
  }else if(b.k==='warden'){
    const hy=PH-topI-2.0;if(!b.on){b.y+=(hy-b.y)*Math.min(1,w*1.5);if(b.y-hy<.12){b.on=1}}else{b.y=hy+Math.sin(b.t*.9)*.25;b.x=Math.sin(b.t*.55)*Math.max(.4,PW-3.4*b.m+.7)}
    b.a=-Math.PI/2+Math.sin(b.t*.55+.8)*.06;
    for(const e of b.parts){if(e.gone)continue;[e.x,e.y]=loc(b,e.lx,e.ly);if(e.id==='turret'){let d=aimA(e.x,e.y)-e.a;d-=Math.round(d/TAU)*TAU;e.a+=d*Math.min(1,w*5)}}
    if(b.on){b.pt-=pw;const tu=b.parts.filter(e=>e.id==='turret'&&!e.gone);
      if(b.pt<=0){b.pi=(b.pi+1)%(b.ph===2?5:4);b.pt=[3.4,3.1,3.6,3.0,3.4][b.pi];b.n=0;b.c=0;if(b.pi===2){for(const s of[1,-1])beam({o:b,ox:1.9,oy:.66*s,w:.34,warn:1.2,dur:2.3,da:.95*s,turn(q,w){q.da+=(-.02*s-q.da)*w*.62}});sfx('aim')}if(b.pi===4)WAVES.vee()}
      b.n-=pw;if(b.n<=0){
        if(b.pi===0||b.pi===4){const src=tu.length?tu:[cx];b.c++;b.n=b.c%4?.13:.80;for(const e of src)eb(e.x+Math.cos(e.a)*.6,e.y+Math.sin(e.a)*.6,aimA(e.x,e.y),5.3)}
        else if(b.pi===1){b.c++;b.n=.135;const a=-Math.PI/2+Math.sin(b.c*.26)*1.15;eb(cx.x,cx.y-.6,a,4.4);eb(cx.x,cx.y-.6,-Math.PI-a,4.4)}
        else if(b.pi===2){b.n=.95;for(let i=-1;i<=1;i++)eb(cx.x,cx.y-.6,aimA(cx.x,cx.y)+i*.26,3.3,.2)}
        else{b.n=1.05;b.c++;hoop(cx.x,cx.y,18,3.5,(b.c%2)*.17,-Math.PI/2+Math.sin(b.c*1.7)*.85)}}}
  }else if(b.k==='serpent'){
    b.pt-=pw;const h=cx;let sp=5.1*(b.ph===2?1.22:1),turn=2.5;
    if(b.dash>0){b.dash-=w;sp=b.dash>.0&&b.aimT>0?1.2:15;b.aimT-=w;turn=b.aimT>0?7:.2;b.way=b.aimT>0?[px,py]:b.way;if(b.dash<=0){b.way=[R(-PW,PW)*.7,PH*.55]}}
    else{const d=Math.hypot(b.way[0]-b.x,b.way[1]-b.y);if(d<1.7||b.wt>3){b.way=[R(-PW*.85,PW*.85),R(-PH*.12,PH-topI-1.4)];b.wt=0}b.wt=(b.wt||0)+w}
    let d=Math.atan2(b.way[1]-b.y,b.way[0]-b.x)-b.a;d-=Math.round(d/TAU)*TAU;b.a+=clamp(d,-turn*w,turn*w);if(!b.dash||b.dash<=0)b.a+=Math.sin(b.t*4.2)*.012;b.x+=Math.cos(b.a)*sp*w;b.y+=Math.sin(b.a)*sp*w;h.x=b.x;h.y=b.y;h.a=b.a;b.on=b.t>1.4?1:0;
    const H=b.hist,l=H[H.length-1];if(!l||Math.hypot(l[0]-b.x,l[1]-b.y)>.09){H.push([b.x,b.y]);if(H.length>260)H.shift()}
    let idx=0,run=0,need=.86*b.m,q=H.length-1,ox=b.x,oy=b.y;b.tail=null;for(const e of[...b.parts.filter(e=>e.id==='seg'&&!e.gone),{tail:1}]){while(q>=0){const s=Math.hypot(H[q][0]-ox,H[q][1]-oy);if(run+s>=need){run+=s;break}run+=s;ox=H[q][0];oy=H[q][1];q--}const p=q>=0?H[q]:[ox,oy+.01];const a=Math.atan2(oy-p[1],ox-p[0]);if(e.tail)b.tail=[p[0],p[1],a];else{e.x=p[0];e.y=p[1];e.a=a;e.idx=idx++}need+=(e.tail?0:.72*b.m)}
    if(b.on&&b.pt<=0){b.pi=(b.pi+1)%(b.ph===2?5:4);b.pt=[2.6,2.4,2.2,2.8,2.4][b.pi];b.n=0;b.c=0;if(b.pi===2){b.dash=2.05;b.aimT=1.0;sfx('aim');b.way=[px,py]}}
    if(b.on){b.n-=pw;const sg=b.parts.filter(e=>e.id==='seg'&&!e.gone&&onS(e));if(b.n<=0){if(b.pi===0||b.pi===4){b.n=.24;const e=sg[b.c++%Math.max(1,sg.length)];if(e)eb(e.x,e.y,aimA(e.x,e.y),4)}else if(b.pi===1){b.n=.12;if(onS(h)&&h.y>py)eb(h.x+Math.cos(h.a)*.8,h.y+Math.sin(h.a)*.8,aimA(h.x,h.y)+R(-.34,.34),R(4,6),.14)}else if(b.pi===3){b.n=1.3;for(const e of sg)if(e.idx%2===0)for(const s of[1,-1])eb(e.x,e.y,e.a+s*Math.PI/2,2.9);sfx('miss')}else b.n=.2}}
    b.jaw=(b.pi===1||(b.dash>0))?1:.25+.2*Math.sin(b.t*5);
  }else{
    const hy=PH-topI-2.45*b.m-.2;if(!b.on){b.y+=(hy-b.y)*Math.min(1,w*1.4);if(b.y-hy<.12)b.on=1}else{b.x=Math.sin(b.t*.5)*Math.max(.3,PW-2.7*b.m);b.y=hy+Math.sin(b.t*.8)*.2}
    b.spin+=w*(b.pi===0?1.5:.6)*(b.ph===2?1.35:1);b.pt-=pw;const opn=b.on&&b.pi!==0;b.open+=((opn?1:0)-b.open)*Math.min(1,w*5);cx.x=b.x;cx.y=b.y;cx.arm0=b.open>.5?0:.18;
    for(const e of b.parts)if(e.id==='orb'){const a=b.spin+e.i/6*TAU;e.x=b.x+Math.cos(a)*2.05*b.m;e.y=b.y+Math.sin(a)*2.05*b.m;e.a=a}
    if(b.on){if(b.pt<=0){b.pi=(b.pi+1)%(b.ph===2?4:3);b.pt=[3.4,3.7,3.0,3.4][b.pi];b.n=.5;b.c=0;if(b.pi===1){beam({o:{get x(){return b.x},get y(){return b.y},a:0,m:1,get gone(){return !boss||boss.dying!=null}},abs:aimA(b.x,b.y),w:.52,warn:1.3,dur:2.0,turn(q,w){let d=aimA(b.x,b.y)-q.abs;d-=Math.round(d/TAU)*TAU;const m=(q.t<q.warn?1.6:.31)*w*Math.min(1.35,LV.spd);q.abs+=clamp(d,-m,m)}});sfx('aim')}if(b.pi===3)WAVES.mines()}
      b.n-=pw;if(b.n<=0){if(b.pi===0){b.n=.21;for(const e of b.parts)if(e.id==='orb'&&!e.gone&&e.i%2===0)eb(e.x,e.y,e.a,3.2)}else if(b.pi===1){b.n=.95;const c=10;for(let i=0;i<c;i++)eb(b.x,b.y,i/c*TAU+b.t,2.7)}else{b.n=.17;b.c++;for(const s of[0,Math.PI])eb(b.x,b.y,b.c*.23+s,3.7);if(b.c%11===0)for(let i=-1;i<=1;i++)eb(b.x,b.y,aimA(b.x,b.y)+i*.22,5)}}}
  }
}

/* ---------------- you ---------------- */
function addCrew(x,y){if(crew.length>=crewCap())return false;crew.push({x,y,ox:x,oy:y,ph:R(9),f:R(.4),in:0});return true}
const HIT={drone:8,dart:11,seeker:11,mine:13,rock:15,stinger:16};
function clearB(r){EB=EB.filter(b=>{const d=Math.hypot(b.x-px,b.y-py);if(d<r){part({x:b.x,y:b.y,l:.25,s0:.22,c:SYSTEMS[LV.sys].shotL,k:0,hdr:1.6});return false}return true})}
function novaGo(){if(novaK<1||nova||st!=='play')return;novaK=0;goal('nova');$('bNova').classList.remove('rdy');nova={x:clamp(px,-PW+1.5,PW-1.5),y:Math.min(py+5.2,PH-topI-1),t:0,r:0};inv=Math.max(inv,1.2);sfx('nova');shake=.7;chr=1;ripple(px,py,1.2);buzz(40);if(!demo)pop(nova.x,nova.y,'Black hole!')}
function fireUp(w){
  const dm=(1+.10*S.perm.gun)*(1+.35*up.heavy)*(demo?1.4:1),rt=(1+.25*up.rapid)*1;guns(w,dm,rt);
  if(up.missile){mCool-=w;if(mCool<=0){mCool=1.55;for(let i=0;i<up.missile*2;i++){const s=i%2?1:-1;PB.push({k:1,x:px+s*.4,y:py,vx:s*(3.4+i*.8),vy:R(-2,1),d:dm*5,t:0,a:Math.PI/2,p:0,dl:i*.03})}sfx('miss')}}
  if(up.zap){zCool-=w;if(zCool<=0){let f=near(px,py,6.5);if(f){zCool=1.05;let x=px,y=py+.4;const seen=new Set(),pts=[[x,y]];for(let i=0;i<2+up.zap&&f;i++){seen.add(f);pts.push([f.x,f.y]);hurtFoe(f,dm*4.5,f.x,f.y);burst(f.x,f.y,6,4,VIO);x=f.x;y=f.y;f=near(x,y,3.6,seen)}zaps.push({pts,t:0});sfx('zap')}else zCool=.15}}
  if(up.beam){bCool-=w;if(bCool<=0&&pbeam<=0){bCool=4.4;pbeam=.8+.35*up.beam;sfx('laser')}if(pbeam>0){pbeam-=w;shake=Math.max(shake,.22);const bw=.34+.10*up.beam;for(const e of foes)if(e.y>py&&Math.abs(e.x-px)<e.r+bw){hurtFoe(e,dm*34*w*(1+.35*up.beam),e.x+R(-.3,.3),e.y-e.r*.5)}for(const b of EB)if(b.y>py&&Math.abs(b.x-px)<bw+.1)b.t=99}}
  if(up.blade){for(let i=0;i<up.blade;i++){const a=T*4.2+i/up.blade*TAU,x=px+Math.cos(a)*1.4,y=py+Math.sin(a)*1.4;for(const e of foes)if(Math.hypot(e.x-x,e.y-y)<e.r+.34)hurtFoe(e,dm*26*w,x,y);for(const b of EB)if(Math.hypot(b.x-x,b.y-y)<.46){b.t=99;part({x,y,l:.2,s0:.3,c:MINT,k:4,hdr:2})}}}
  crew.forEach((c,i)=>{c.f-=w*(1+.6*up.gunner);if(c.f<=0&&c.y<PH){c.f=.34;PB.push({x:c.x+.15,y:c.y+.3,vx:Math.sin(T*3+i*2)*1.4,vy:18,d:dm*.75,p:0,t:0,m:1});part({x:c.x+.15,y:c.y+.34,l:.06,s0:.26,c:MINT,k:0,hdr:1.8})}});
}
function near(x,y,r,skip){let b=null,m=r;for(const e of foes){if(e.gone||skip&&skip.has(e)||e.y>PH||e.y<-PH||e.k==='rock'&&e.m<.5||boss&&e.boss&&!boss.on)continue;const d=Math.hypot(e.x-x,e.y-y)-e.r;if(d<m){m=d;b=e}}return b}
function levelUp(){rank++;xp-=xpN;xpN=Math.round(xpN*1.32+5);if(demo)return;if(st!=='play')return;const pool=UPS.filter(u=>up[u.k]<u.m&&(u.k!=='heal'||life()<.72)&&(u.k!=='gunner'||crew.length));const c=[];while(c.length<3&&pool.length)c.push(pool.splice(Math.floor(R(pool.length)),1)[0]);cards=c;st='pick';stT=0;sfx('up');flash=.4;ring(px,py,GOLD,4,.7);
  $('cards').innerHTML=c.map((u,i)=>'<button data-i="'+i+'" style="--d:'+i*.07+'s"><i>'+ico(u.k)+'</i><span><b>'+u.n+'</b>'+u.d+'</span><u>'+(u.m<9?Array.from({length:u.m},(_,k)=>'<s class="'+(k<up[u.k]?'on':k===up[u.k]?'nx':'')+'"></s>').join(''):'')+'</u></button>').join('');ui('pick')}
let cards=[];
function choose(i){const u=cards[i];if(!u||st!=='pick'||stT<.25)return;if(u.k==='heal'){hull=Math.min(hullM,hull+hullM*.27);mend()}else up[u.k]++;if(u.k==='shield')sCool=0;if(u.k==='beam')bCool=.6;st='play';ui('play');sfx('pick');ts=.05;clearB(4.5);ring(px,py,GOLD,5,.6);shock(px,py,.8);ripple(px,py,1.4);burst(px,py,40,8,GOLD);inv=Math.max(inv,1);barrel=TAU;hud(1)}

/* ---------------- the clock ---------------- */
function danger(x,y){let d=0;for(const b of EB)for(const q of[.08,.2,.34,.5]){const dx=b.x+b.vx*q-x,dy=b.y+b.vy*q-y,m=dx*dx+dy*dy;if(m<1.3)d+=(1.3-m)*(1.1-q)*3.2}for(const e of foes){if(e.k==='cage'&&e.hp>0){const m=Math.hypot(e.x-x,e.y-y);if(m<1.3)d+=3;continue}const vx=e.vx||0,vy=e.vy||0;for(const q of[0,.25]){const m=Math.hypot(e.x+vx*q-x,e.y+vy*q-y)-e.r;if(m<1.1)d+=(1.1-m)*5}}for(const b of beams){const[bx,by,a]=beamGeo(b),l=(x-bx)*Math.cos(a)+(y-by)*Math.sin(a),m=Math.abs(-(x-bx)*Math.sin(a)+(y-by)*Math.cos(a));if(l>0&&m<b.w+.9)d+=(b.w+.9-m)*7}return d}
function pilot(w){ // flies by itself: the title screen, and play-testing
  let best=1e9,bx=px,by=py;const ga=!demo&&MIS[LV.mis].aim&&!mi.done?MIS[LV.mis].aim():null,tgt=ga?null:kits[0]||caps[0]||floats.find(f=>!f.lost&&f.t>.35)||foes.filter(e=>e.k==='cage'&&e.y>py+1.5)[0]||foes.filter(e=>e.y>py+1).sort((a,b)=>(a.boss?(a.hp/a.max)+(a===a.boss.core?.5:0):Math.abs(a.x-px)*.2+(a.y>PH?9:0))-(b.boss?(b.hp/b.max)+(b===b.boss.core?.5:0):Math.abs(b.x-px)*.2+(b.y>PH?9:0)))[0];const gx=ga?ga.x:tgt?tgt.x:gems[0]?gems[0].x:0,catchIt=ga||tgt&&(tgt.kit||tgt.ph!==undefined&&!tgt.k),gy=ga?ga.y:catchIt?tgt.y:-PH*.45;
  for(let i=0;i<17;i++){const r=i?(i<9?.55:1.5):0,a=i*TAU/8+(i>8?.39:0),x=clamp(px+Math.cos(a)*r,-PW+.5,PW-.5),y=clamp(py+Math.sin(a)*r,floorY()+.1,PH*.25),c=danger(x,y)+Math.abs(x-gx)*(ga?ga.k:.13)+Math.abs(y-gy)*(ga?ga.k*.8:catchIt?.16:.10);if(c<best){best=c;bx=x;by=y}}
  const d=Math.hypot(bx-px,by-py)||1,v=Math.min(d,w*9.5);tx=px+(bx-px)/d*v*3;ty=py+(by-py)/d*v*3;if(novaK>=1&&!demo&&(foes.length>7||EB.length>26||boss&&boss.on))novaGo();
}
let auto=false;
function run(w){ // one slice of battle
  T+=w;scroll+=w*spd;phT+=w;
  // you
  if(demo||auto)pilot(w);const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowUp||keys.w?1:0)-(keys.ArrowDown||keys.s?1:0);if(kx||ky){tx+=kx*w*11;ty+=ky*w*11}
  tx=clamp(tx,-PW+.45,PW-.45);if(phase!=='clear'||phT<1.1)ty=clamp(ty,floorY(),PH-topI-.4);else{ty+=w*(4+(phT-1.1)*26);thr=1.4}
  const ox=px,oy=py,f=1-Math.exp(-w*(stT<1.1&&!demo?2.6:ship().sp*(life()<=CRIT?.72:1)));px+=(tx-px)*f;py+=(ty-py)*f;if(w>0){vx+=((px-ox)/w-vx)*Math.min(1,w*14);vy+=((py-oy)/w-vy)*Math.min(1,w*14)}roll+=(clamp(vx*.13,-1.15,1.15)-roll)*Math.min(1,w*11);barrel*=Math.exp(-w*4);if(phase!=='clear')thr+=((.42+clamp(vy*.06,-.2,.6))-thr)*Math.min(1,w*8);
  inv=Math.max(0,inv-w);if(sCool>0){sCool-=w;if(sCool<=0&&up.shield)ring(px,py,BOLT,1.5,.5)}shK+=((up.shield&&sCool<=0?1:0)-shK)*Math.min(1,w*6);hurtK=Math.max(0,hurtK-w*2);
  jr+=(clamp(journey())-jr)*Math.min(1,w*.55);if(!wreck)bleed(w);if(phase!=='clear'&&st!=='down'&&T>.5)fireUp(w);else rayE=[];kitsUp(w);
  // rope
  let ax=px-Math.sin(roll)*.0,ay=py-.82;for(const c of crew){c.in=Math.min(1,c.in+w*2);const nx=c.x+(c.x-c.ox)*Math.exp(-w*2.6)+Math.sin(T*2+c.ph)*.12*w*w*60,ny=c.y+(c.y-c.oy)*Math.exp(-w*2.6)-17*w*w;c.ox=c.x;c.oy=c.y;c.x=nx;c.y=ny;const dx=c.x-ax,dy=c.y-ay,d=Math.hypot(dx,dy)||1,L=.70;if(d>L){c.x=ax+dx/d*L;c.y=ay+dy/d*L}ax=c.x;ay=c.y}
  // plan: waves, then the boss
  for(let i=plan.length-1;i>=0;i--){plan[i].t-=w;if(plan[i].t<=0){const p=plan.splice(i,1)[0];p.f()}}
  missionUp(w);
  if(boss)bossUp(boss,w*(sup&&sup.k==='freeze'?.45:1));
  if(phase==='clear'){for(const g of gems)g.pull=1;if(phT>1.1&&!demo&&!shipGone){if(py>PH+2){shipGone=true;st='exit';stT=0}}}
  // black hole bomb
  if(nova){const n=nova;n.t+=w;n.r=n.t<.4?sstep(0,.4,n.t)*.42:n.t>2.35?.42*(1-sstep(2.35,2.6,n.t)):.42+.02*Math.sin(n.t*20);n.y+=w*.5;if(n.t<2.5){for(const b of EB){const dx=n.x-b.x,dy=n.y-b.y,d=Math.hypot(dx,dy)||1;const g=34/(d+.6);b.vx+=(dx/d*g-dy/d*g*.55)*w;b.vy+=(dy/d*g+dx/d*g*.55)*w;if(d<.9){b.t=99;charge(0)}}
      let nb=null,nd=4.8;for(const e of foes)if(e.boss){const d=Math.hypot(n.x-e.x,n.y-e.y);if(d<nd){nd=d;nb=e}}
      for(const e of foes){const dx=n.x-e.x,dy=n.y-e.y,d=Math.hypot(dx,dy)||1;if(e.boss){if(e===nb)hurtFoe(e,w*30*(1+.10*S.perm.gun)*LV.hp**.7,e.x+R(-.4,.4),e.y+R(-.4,.4));continue}const v=Math.min(9,20/(d+1))*w;e.x+=(dx/d-dy/d*.6)*v;e.y+=(dy/d+dx/d*.6)*v;if(e.path&&d<5){e.path=null;e.dive=1;e.vy=0;e.ph=0}if(d<1.0+e.r*.4&&e.k!=='cage'){burst(e.x,e.y,8,4,HOT);kill(e)}}
      if(R()<.9){const a=R(TAU),q=R(2.4,4.6);part({x:n.x+Math.cos(a)*q,y:n.y+Math.sin(a)*q,vx:-Math.cos(a)*5-Math.sin(a)*4,vy:-Math.sin(a)*5+Math.cos(a)*4,l:.55,s0:.06,c:HOT,k:3,str:.09,hdr:2.4})}}
    if(n.t>=2.6){nova=null;explode(n.x,n.y,2.6,GOLD);shock(n.x,n.y,1.7);ripple(n.x,n.y,2.4);ring(n.x,n.y,WHITE,8,.8);wflash=2.2;shake=1.3;chr=1.4;sfx('boom');EB.length=0;const bs=foes.filter(e=>e.boss).sort((a,b)=>Math.hypot(a.x-n.x,a.y-n.y)-Math.hypot(b.x-n.x,b.y-n.y))[0];for(const e of[...foes])if((!e.boss||e===bs)&&Math.hypot(e.x-n.x,e.y-n.y)<6.5)hurtFoe(e,(e.boss?42:70)*(1+.10*S.perm.gun)*(e.boss?LV.hp**.7:LV.hp),e.x,e.y)}}
  // foes, bullets
  {const f=fz();for(const e of[...foes])if(!e.boss)foeUp(e,w*f);else{e.t+=w;e.fl=Math.max(0,e.fl-w*9)}}
  if(shipA>0)for(const e of foes)if(!e.gone&&inv<=0&&Math.hypot(e.x-px,e.y-py)<e.r*.66+.14){if(e.k==='cage'||e.k==='crate'||boss&&boss.k==='dread'&&e.boss)continue;hurt(e.boss?15:e.el?14:HIT[e.k]||14,e.x,e.y);if(!e.boss&&!e.el&&e.k!=='brute')hurtFoe(e,60,e.x,e.y)}
  if(ally&&ally.hp>0&&!ally.gone)for(const e of foes)if(!e.gone&&!e.boss&&e.k!=='cage'&&e.k!=='crate'&&ally.hit(e.x,e.y,e.r*.6)){if(e.cap){ally.hp=1;hurtAlly(99,e.x,e.y)}else hurtAlly((DMG[e.k]||6)*(e.k==='rock'?e.m:1),e.x,e.y);kill(e,1)}
  foes=foes.filter(e=>!e.gone);for(const b of beams)beamUp(b,w*fz());beams=beams.filter(b=>!b.dead);
  const bz=w*fz();for(const b of EB){b.t+=bz;b.x+=b.vx*bz;b.y+=b.vy*bz;if(ally&&ally.hp>0&&!ally.gone&&b.t<50&&ally.hit(b.x,b.y)){b.t=99;hurtAlly(2,b.x,b.y);continue}if(shipA>0){const d=Math.hypot(b.x-px,b.y-py);if(d<b.r*.6+.10){if(inv<=0){b.t=99;hurt(10.5,b.x,b.y)}}else if(d<.75&&!b.gz){b.gz=1;charge(.006);part({x:b.x,y:b.y,l:.16,s0:.18,c:WHITE,k:4,hdr:1.6})}}}EB=EB.filter(b=>b.t<14&&Math.abs(b.x)<Math.min(viewW()/2,PW+.6)+.6&&Math.abs(b.y)<PH+1);
  for(const b of PB){b.t+=w;if(b.k===1){if(b.t>.22){if(!b.g||b.g.gone)b.g=near(b.x,b.y,16);const v=Math.min(17,5+b.t*18);if(b.g){let d=Math.atan2(b.g.y-b.y,b.g.x-b.x)-b.a;d-=Math.round(d/TAU)*TAU;b.a+=clamp(d,-9*w,9*w)}b.vx=Math.cos(b.a)*v;b.vy=Math.sin(b.a)*v}else b.a=Math.atan2(b.vy+3,b.vx);if(R()<.8)part({x:b.x-Math.cos(b.a)*.2,y:b.y-Math.sin(b.a)*.2,vy:-1,l:.38,s0:.07,s1:.20,c:R()<.5?HOT:hex('#8a7a74'),k:0,a:.42,hdr:1.3})}
    b.x+=b.vx*w;b.y+=b.vy*w;for(const e of foes){if(e.gone||b.last===e)continue;const dx=e.x-b.x,dy=e.y-b.y,q=e.r+.10;if(dx*dx+dy*dy<q*q){hurtFoe(e,b.d,b.x,b.y+.1);if(b.sp||b.ar)onHit(b,e);if(b.k===1){part({x:b.x,y:b.y,l:.2,s0:.7,c:HOT,k:0,hdr:2});burst(b.x,b.y,5,4,HOT)}b.last=e;if(b.p-->0)continue;b.t=99;break}}}PB=PB.filter(b=>b.t<4&&b.y<PH+.6&&b.y>-PH-1&&Math.abs(b.x)<viewW()/2+1);
  // pickups
  const mag=(1.7+S.perm.mag*.34);for(const g of gems){g.t+=w;const dx=px-g.x,dy=py-g.y,d=Math.hypot(dx,dy)||1;if(shipA>0&&g.t>.22&&(d<mag||g.pull||g.p2)){g.p2=1;const v=10+g.t*9;g.vx+=(dx/d*v-g.vx)*Math.min(1,w*11);g.vy+=(dy/d*v-g.vy)*Math.min(1,w*11);if(d<.42){g.gone=1;gemsGot+=LV.gv||1;xp+=LV.gv||1;sfx('gem',gemsGot);part({x:g.x,y:g.y,l:.18,s0:.34,c:GOLD,k:4,hdr:1.8})}}else{g.vx*=Math.exp(-w*2.4);g.vy+=(-(g.dv||1.7)-g.vy)*Math.min(1,w*(g.dv?12:2))}g.x+=g.vx*w;g.y+=g.vy*w;if(g.y<-PH-.5)g.gone=1}gems=gems.filter(g=>!g.gone);
  if(xp>=xpN&&phase!=='dying'&&phase!=='clear')levelUp();
  for(const f of floats){f.t+=w;f.vx*=Math.exp(-w*1.3);f.vy+=((f.lost?0:f.slow?-.8:-1.15)-f.vy)*Math.min(1,w*1.5);const dx=px-f.x,dy=py-f.y,d=Math.hypot(dx,dy)||1;if(!f.lost&&shipA>0&&f.t>.35){if(d<2.3){f.vx+=dx/d*16*w;f.vy+=dy/d*16*w}if(d<.95){f.gone=1;if(!f.again){freed++;goal('crew')}const ok=addCrew(f.x,f.y);ring(f.x,f.y,MINT,2,.5);burst(f.x,f.y,18,5,MINT);sfx('crew');charge(.06);if(!demo)pop(px,py,f.again?'Got you!':ok?'Crew aboard!':'Rope full!');if(!ok){if(LV.mis==='mayday'){f.gone=0;if(!f.again)freed--;f.t=-.6;f.vy=2;f.vx=R(-3,3)}else drop(f.x,f.y,10)}hudC()}}f.x=clamp(f.x+f.vx*w,-PW+.3,PW-.3);f.y+=f.vy*w;if(f.y<-PH-1){f.gone=1;if(!f.lost&&!demo){if(!f.again)lost++;if(LV.mis!=='mayday')note('Crew member lost')}}}floats=floats.filter(f=>!f.gone);
  if(comboT>0){comboT-=w;if(comboT<=0)combo=0}for(const z of zaps)z.t+=w;zaps=zaps.filter(z=>z.t<.17);
  if(R()<w*(20+Math.max(0,spd-3)*8))part({x:R(-viewW()/2,viewW()/2),y:PH+1,vy:-R(13,24)*(1+Math.max(0,spd-3)*.09),l:2,s0:.03,c:SYSTEMS[LV.sys].gridL,k:3,str:.05,a:.15,hdr:1.1,flat:1});
}
let shipGone=false;
function update(dt){
  time+=dt;stT+=dt;const rdt=dt;field();
  if(queue.length){queue.shift()();if(!queue.length&&after){shipGone=false;after()}}
  if(st==='boot')return;if(hit>0){hit-=dt;dt*=.06}
  const idle=st==='play'&&touch&&!drag&&!demo&&!auto&&phase!=='clear'&&stT>1.4;idleT=idle?idleT+rdt:0;$('hold').classList.toggle('on',idleT>.35);
  const goal=st==='brief'?1:st==='play'||st==='title'?(idle?.16:nova&&nova.t<.35?.35:phase==='dying'?.62:1):st==='down'?(wreck?.62:.35):st==='exit'?1:0;ts+=(goal-ts)*(1-Math.exp(-rdt*(goal<ts?18:7)));if(goal===0&&ts<.01)ts=0;
  slowK+=((idle||st==='pick'||st==='paused'?1:0)-slowK)*(1-Math.exp(-rdt*9));if(!demo){Snd.slow(st==='pick'||st==='paused'||idle||st==='down'?.6:0);Snd.fly({play:st==='play'||st==='pick'||st==='paused',still:st!=='play'||idle,thr:thr+Math.min(.5,Math.hypot(vx,vy)*.03),ground:!!SC&&SC.k!=='lose'&&(st==='title'||st==='scene'||st==='win'),low:!!low&&st!=='scene',home:st==='title'})}
  let w=Math.min(dt,.05)*ts;const live=st==='play'||st==='down'||st==='exit';if(live)while(w>1e-5){const q=Math.min(w,1/90);run(q);w-=q;if(st==='pick')break}w=Math.min(dt,.05)*(st==='pick'||st==='paused'?.02:Math.max(ts,.05));
  wreckUp(rdt);piecesUp(w);alarmUp(rdt);if(SC&&(st==='scene'||st==='win'||st==='over'||st==='title')&&!onMap())sceneUp(rdt);
  if(st==='down'&&stT>(wreck?3.1:1.6)){st='over';stT=0;if(LV.mis==='patrol'&&!demo)patrolEnd();else if(!demo){S.miss=S.mn===LV.n?(S.miss||0)+1:1;S.mn=LV.n}save();$('bRev').hidden=revived||S.coins<30;adButtons();$('lT').textContent=mi.fail?mi.fail.title:'Ship destroyed';$('lS').textContent=mi.fail?mi.fail.text:phase==='boss'?bName(LV.boss)+' had '+Math.max(1,Math.ceil(boss?boss.hp/boss.max*100:0))+'% left':LV.waves.length?'You reached wave '+Math.max(1,wave+1)+' of '+LV.waves.length:LV.mis==='mayday'?MIS.mayday.hud().n:MIS[LV.mis].hud().n+': '+MIS[LV.mis].hud().t.toLowerCase();bank(0);Snd.mode(0);ui('scene');film('lose',()=>ui('lose'))}
  if(st==='exit'&&stT>.25)win();
  sayUp();const wk=st==='load'&&!demo?1:0;warpK+=(wk-warpK)*(1-Math.exp(-rdt*(wk?4.2:3.4)));if(warpK<.004)warpK=0;warpT+=rdt*(.5+warpK);
  flash=Math.max(0,flash-rdt*3);wflash=wflash<.01?0:wflash*Math.exp(-rdt*10);chr=Math.max(0,chr-rdt*2.4);shake=Math.max(0,shake-rdt*2.3);
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=w;if(p.t>=p.l){parts[i]=parts[parts.length-1];parts.pop();continue}const d=Math.exp(-p.dr*w);p.vx*=d;p.vy*=d;p.x+=p.vx*w;p.y+=p.vy*w;if(p.flat&&p.y<-PH-1)p.t=9}
  for(const h of shards){h.t+=w;h.x+=h.vx*w;h.y+=(h.vy-1.2)*w;for(let i=0;i<3;i++)h.r[i]+=h.w[i]*w}shards=shards.filter(h=>h.t<h.l);
  rips=rips.filter(r=>{r.r+=w*9+rdt*.8;r.k*=Math.exp(-w*1.8-rdt*.3);return r.k>.03});shocks=shocks.filter(r=>{r.r+=rdt*1.05;r.k*=Math.exp(-rdt*3.4);return r.k>.02});
  const q=1-Math.exp(-rdt*3);cam.x+=(px*.07-cam.x)*q;cam.y+=((phase==='boss'?.25:0)-cam.y)*q;cam.z+=((st==='pick'?1.06:phase==='dying'?1.07:wreck?1.28:1)-cam.z)*(1-Math.exp(-rdt*3.2));
  if(st==='play')hud();
}
function bank(b){const g=Math.round((Math.floor(gemsGot*.35)+b));S.coins+=g;gemsGot=0;save();return g}
function win(){
  st='win';stT=0;Snd.mode(0);const n=LV.n,M=MIS[LV.mis],all=mi.s2?mi.s2[0]:!!M.ok2(),clean=life()>=.5&&!revived,got=[true,all,clean],g=got.filter(Boolean).length,k0=kills;const earn=bank((15+g*10+LV.n)*LV.pay);S.st[n]=Math.max(S.st[n]||0,g);S.max=Math.max(S.max,n+1);S.miss=0;goal('star',g);if(clean)goal('clean');{const x0=30+g*20+Math.round(kills*.5),u=earnXp(x0);$('wR').className=u?'up':'';$('wRn').textContent=u?'Rank up! '+rankName(S.rk):rankName(S.rk);$('wRx').style.transform='scaleX('+clamp(S.rx/rankNeed(S.rk))+')'}save();
  $('wT').textContent=own()?bName(LV.boss)+isAre(LV.boss.n):M.win();$('wS').textContent='Your flag flies on '+LV.to.name+'. '+k0+(k0===1?' enemy':' enemies')+' destroyed.';wflash=1.8;Snd.arrive();$('wC').textContent='+'+earn;setDouble(earn);adButtons();
  film('land',()=>{ui('win');document.querySelectorAll('#stars div').forEach((e,i)=>{if(got[i])setTimeout(()=>{if(st==='win'){e.classList.add('on');Snd.star(i);buzz(10)}},420+i*260)})});ui('scene');
  document.querySelectorAll('#stars div').forEach((e,i)=>{e.classList.remove('on');e.querySelector('span').textContent=['Mission done',mi.s2?mi.s2[1]:M.l2(),Math.round(life()*100)+'% hull left'][i]});
}
function revive(free){if(st!=='over'||revived||free!==1&&S.coins<30)return;cutFilm();if(free!==1)S.coins-=30;save();revived=true;hull=Math.max(hull,hullM*.7);wreck=0;brk={};pieces=[];shipA=1;inv=3;mi.fail=null;if(MIS[LV.mis].revive&&!mi.done)MIS[LV.mis].revive();st='play';stT=1;px=tx=0;py=-PH-1;ty=-PH*.42;ts=.2;EB=[];beams=[];novaK=1;$('bNova').classList.add('rdy');Snd.mode(phase==='boss'?2:1);sfx('nova');wflash=1.6;addCrew(0,-PH-2);ring(0,-PH*.42,MINT,6,.8);ui('play');hud(1)}

/* ---------------- controls ---------------- */
cv.addEventListener('pointerdown',e=>{Snd.init();if(SC&&!SC.done){skip();return}if(st!=='play')return;touch=e.pointerType!=='mouse';if(drag&&touch){novaGo();return}try{cv.setPointerCapture(e.pointerId)}catch(_){}drag={id:e.pointerId,x:e.clientX,y:e.clientY};if(!touch)mouseTo(e);untip('move')});
const mouseTo=e=>{tx=(e.clientX-cssW/2)/cam.k;ty=-(e.clientY-cssH/2)/cam.k};
cv.addEventListener('pointermove',e=>{if(st!=='play')return;if(e.pointerType==='mouse'){touch=false;if(stT>.8)mouseTo(e);return}if(drag&&e.pointerId===drag.id){tx+=(e.clientX-drag.x)/cam.k*1.35;ty-=(e.clientY-drag.y)/cam.k*1.35;tx=clamp(tx,-PW+.45,PW-.45);ty=clamp(ty,floorY(),PH-topI-.4);drag.x=e.clientX;drag.y=e.clientY}});
const endDrag=e=>{if(drag&&e.pointerId===drag.id)drag=null};cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=1;if(k.startsWith('Arrow')||k===' ')e.preventDefault();if(k===' ')novaGo();if(k==='Escape')(document.body.dataset.ui==='levels'?$('bX'):$('bLv2')).click();if(SC&&!SC.done&&(k==='Enter'||k===' '||k==='Escape')){skip();return}if(k==='Enter'&&st==='brief')launch();if(st==='pick'&&'123'.includes(k))choose(+k-1)});addEventListener('keyup',e=>{keys[e.key.length===1?e.key.toLowerCase():e.key]=0});addEventListener('blur',()=>{keys={}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st==='play'&&!demo)$('bLv2').click()});

/* ---------------- drawing ---------------- */
const TILT=M4.rx(-.36),LT=(()=>{const v=[-.50,.52,.69],l=Math.hypot(...v);return v.map(x=>x/l)})();
const at=(M,x,y,z)=>[M[0]*x+M[4]*y+M[8]*z+M[12],M[1]*x+M[5]*y+M[9]*z+M[13]];
function astro(x,y,rot,sc,wave,ph,z=.25,al=1,yaw=0,gun=0){
  const B=M4.of(M4.t(x,y,z),M4.rz(rot),M4.ry(yaw),M4.rx(-.12+Math.sin(ph*.7)*.12),M4.s(sc));mesh('astro',B,{al});
  const w=Math.sin(ph*(2+wave*6)),limb=(px,py,a,q)=>mesh('limb',M4.of(B,M4.t(px,py,.02),M4.rz(a),M4.rx(q)),{al});
  if(gun){limb(.24,.02,2.75,-.2);limb(-.24,.02,-2.3+w*.2,-.2)}else{limb(.24,.02,lerp(.75+w*.12,2.55+w*.42,wave),-.2);limb(-.24,.02,-lerp(.8+w*.1,lerp(.9,2.45,wave)-w*.38*wave,wave),-.2)}
  limb(.115,-.27,.16+Math.sin(ph*1.3)*.16,.25+Math.sin(ph*1.1)*.25);limb(-.115,-.27,-.16+Math.sin(ph*1.5+1)*.16,.25-Math.sin(ph*1.1)*.25);
}
function meshSetup(C,sys){P.mesh.use().v4('uCam',C).v3('uL',LT).v3('uLc',sys.lightL.map(v=>v*.92)).v3('uSkyC',sys.ambL.map(v=>v*1.7+.06)).f('uTime',time).f('uBlink',Math.pow(.5+.5*Math.sin(time*7),4)).v4('uPt',[px,py-.7,.4,shipA*(.4+thr)]);mine()}
let RIM=null;const RIMP=[.62,.92,1.0];
const mine=()=>{const k=skin();P.mesh.v3('uHull',k.hullL).v3('uAcc',k.accL).v3('uEng',k.engL)},theirs=()=>{const f=SYSTEMS[LV.sys].foeL;RIM=C2(f[2],.85);P.mesh.v3('uHull',f[0].map(v=>v*2.5+.05)).v3('uAcc',C2(f[1],1.25)).v3('uEng',f[2])};
function line(C,x,y,a,l,w,c,al,mode,n=14){const p=[];for(let i=0;i<=n;i++){const q=i/n;p.push([x+Math.cos(a)*l*q,y+Math.sin(a)*l*q,w,...c,al,q*l])}ribbon(C,p,mode,time)}
function render(){
  if(!LV||gl.isContextLost())return;targets();field();const sys=SYSTEMS[LV.sys],kz=cam.k*cam.z,sh=RM?0:shake*shake,cx=cam.x+(Math.sin(time*61)+Math.sin(time*37))*.11*sh,cy=cam.y+(Math.sin(time*53)+Math.cos(time*43))*.11*sh,vw=cssW/kz,vh=cssH/kz,C=[cx,cy,2/vw,2/vh],pxs=vh/H,hero=st==='hangar',calm=hero||st==='brief'||st==='win';BG=calm||st==='load'?1:demo?.75:Math.max(1-sstep(.5,2.6,T),phase==='clear'?sstep(.2,2.2,phT):0,diveK());if(onMap()){renderMap();return}if(SC&&!hero&&nebT[LV.sys]){drawScene();return}
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.m||RT.f);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearDepth(1);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(warpK<.985&&nebT[LV.sys]){
    const A=new Float32Array(32),K=new Float32Array(32);let n=0;
    const BH=holeAt();if(BH){A.set([BH.x,BH.y,BH.r*2.6,24],n*4);K.set([19*BH.r/2.55,1,.35+.65*BG,0],n++*4)}if(nova){A.set([nova.x,nova.y,nova.r*2.6,6.5],n*4);K.set([3.4*nova.r/.42,1,1,0],n++*4)}if(boss&&boss.k!=='serpent'&&boss.k!=='dread'&&boss.k!=='ace'){A.set([boss.x,boss.y,1.6,4.6],n*4);K.set([1.3,0,0,0],n++*4)}
    const Rp=new Float32Array(16);rips.forEach((r,i)=>Rp.set([r.x,r.y,r.r,r.k*.55],i*4));
    if(low&&!calm)drawLow(C,sys);else P.sky.use().t('uNeb',0,nebT[LV.sys]).f('uView',cx,cy,vw,vh).f('uPar',cx*.5+LV.n%7*3.1,LV.n%5*2.7-scroll*.62).f('uTime',time).f('uPx',pxs).f('uGrid',calm?0:.95*lerp(.22,1,BG)).f('uSt',lerp(.28,1,BG)).f('uScr',scroll).f('uDim',sys.dim*(hero?.55:calm?.70:lerp(.11,LV.mis==='dark'?.40:.70,BG))).f('uCalm',calm?0:demo?.35:1).v3('uGC',sys.gridL).v4('uBody[0]',A).v4('uBK[0]',K).i('uN',n).v4('uRip[0]',Rp),tri();
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    if(!calm&&!low)drawWorlds(C,sys,pxs);
    if(nova&&nova.r>.01&&!calm){P.hole.use().v4('uCam',C).f('uQ',nova.x,nova.y,nova.r,8).f('uRot',.32+time*.6).f('uTime',time*2.2).f('uFeed',.25).f('uGlo',1).v3('uA',hex('#ffc27a')).v3('uB',hex('#ff4a26'));quad()}
    if(BH&&!calm){P.hole.use().v4('uCam',C).f('uQ',BH.x,BH.y,BH.r,8).f('uRot',.10).f('uTime',time*1.3).f('uFeed',0).f('uGlo',lerp(.085,.26,BG)).v3('uA',[.34,.17,.06]).v3('uB',C2(sys.foeL[2],.17));quad()}
    if(!calm)battle(C,sys);
  }
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  if(warpK>0){gl.disable(gl.DEPTH_TEST);P.warp.use().f('uTime',warpT*2.2).f('uK',warpK).f('uAsp',W/H).f('uCen',.5+Math.sin(time*.7)*.02,.62+Math.cos(time*.9)*.015).v3('uA',sys.nebL[2]).v3('uB',sys.ambL.map(v=>v*1.6)).v3('uC',sys.nebL[0]);tri()}
  if(calm||warpK>.25&&st==='load')drawHero(hero);
  const lau=st==='play'&&!demo?Math.pow(1-clamp(T/1.9),2):0,S4=new Float32Array(16);shocks.forEach((r,i)=>S4.set([.5+(r.x-cx)/vw,.5+(r.y-cy)/vh,r.r,r.k],i*4));
  post({dk:darkness(),lt:[.5+(px-cx)/vw,.5+(py-cy)/vh,3.1/vh],time,slow:slowK*(st==='pick'?.9:.6),chr,gl:0,fade:fadeK,flash:Math.max(wflash*.55,lau*.42),sh:S4,fl:lau>.02?LOOKS[LV.from.look].airL:sys.lightL});
}
let CAM=null,BG=1; // BG: how much of the scenery shows. Low while you fight.
function battle(C,sys){CAM=C;
  const DE=()=>{gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)},DD=()=>gl.disable(gl.DEPTH_TEST),f2=sys.foeL[2],shot=sys.shotL,M0=(e,m=1,z=0,tl=TILT)=>M4.of(M4.t(e.x,e.y,z),tl,M4.rz(e.a),M4.rx(e.ro||0),M4.s(e.m*m));
  drawPlaces(C,sys,DE,DD);
  // soft shadows lift every ship off the background
  for(const e of foes)if(!e.boss&&e.y<PH+1)sprite(e.x,e.y,e.r*2.5+.25,e.r*2.5+.25,0,BLACK,.50,0,0);if(boss&&boss.k!=='dread'){if(boss.k==='serpent')for(const e of boss.parts)e.gone||sprite(e.x,e.y,1.35,1.35,0,BLACK,.5,0,0);else if(boss.k==='twins')for(const e of boss.parts)e.gone||sprite(e.x,e.y,2.4,2.4,0,BLACK,.55,0,0);else sprite(boss.x,boss.y,boss.k==='ace'?2.5:4.3*boss.m,boss.k==='ace'?2.5:3.7*boss.m,0,BLACK,.62,0,0)}
  if(shipA>0)sprite(px,py-.05,2.15,2.25,0,BLACK,.60,0,0);for(const c of crew)sprite(c.x,c.y,.75,.75,0,BLACK,.45,0,0);flush(C);
  // glows under ships, thrusters
  for(const e of foes){if(e.boss||e.y>PH+2)continue;if(e.k==='rock')continue;if(e.k==='crate'){sprite(e.x,e.y,1.9,1.9,time,GOLD,.5,5,1,1.4);sprite(e.x,e.y,1.4,1.4,0,GOLD,.3,0);continue}if(e.k==='cage'){for(let k=0;k<2;k++){const q=(time*.7+k*.5)%1;sprite(e.x,e.y,.8+q*.9,.8+q*.9,0,MINT,(1-q)*.7,2,1,1.3)}sprite(e.x,e.y,1.3,1.3,0,MINT,.26,0);continue}const b=e.k==='mine'||e.k==='spinner'||e.k==='seeker'?0:1;if(b){const l=(e.dash?1.1:.45)*e.m*(.85+.3*Math.sin(time*40+e.f*9));sprite(e.x-Math.cos(e.a)*(.55*e.m+l*.6),e.y-Math.sin(e.a)*(.55*e.m+l*.6),l,.13*e.m,e.a,f2,.9,3,1,2.2)}else sprite(e.x,e.y,.95*e.m,.95*e.m,0,f2,.22,0);
    if(e.k==='stinger'&&e.wn&&!e.dash){}}
  for(const f of floats){const q=(time*1.1+f.ph)%1;sprite(f.x,f.y,.4+q*.9,.4+q*.9,0,MINT,(1-q)*.9,2,1,1.5);sprite(f.x,f.y,.9,.9,0,MINT,.34,0)}
  flush(C);
  for(const e of foes)if(e.k==='stinger'&&e.wn&&!e.dash)line(C,e.x,e.y,e.a,26,.05+.03*Math.sin(time*50),shot,.55+.35*Math.sin(time*50),1);
  if(boss&&(boss.k==='serpent'||boss.k==='ace')&&boss.dash>0&&boss.aimT>0)line(C,boss.x,boss.y,boss.a,26,.10+.05*Math.sin(time*50),shot,.8,1);
  for(const b of beams){const[x,y,a]=beamGeo(b);if(b.on){const q=Math.min(1,(b.t-b.warn)*9)*Math.min(1,(b.warn+b.dur-b.t)*8);if(b.bolt){const p=[];for(let i=0;i<=24;i++){const d=i/24*20,z=R(-.4,.4);p.push([x+Math.cos(a)*d-Math.sin(a)*z,y+Math.sin(a)*d+Math.cos(a)*z,.42*q,...VIO,1,i])}ribbon(C,p,3,time)}else line(C,x,y,a,30,b.w*1.7*q,shot,.72,2,26);sprite(x,y,b.w*3*q,b.w*3*q,0,shot,.7,0,1,1.3)}else if(b.t<b.warn){const q=b.t/b.warn;line(C,x,y,a,30,.03+.05*q,shot,(.3+.6*q)*(Math.sin(time*45)>-.3?1:.25),1);sprite(x,y,.2+q*.7,.2+q*.7,0,shot,q,0,1,2)}}
  if(pbeam>0&&up.beam){const q=Math.min(1,pbeam*7),bw=(.34+.10*up.beam)*2*q;line(C,px,py+.6,Math.PI/2,2*PH+2,bw,BOLT,1,2,26);sprite(px,py+.8,bw*2.2,bw*2.2,0,BOLT,.9,0,1,1.8)}
  flush(C);
  // gems
  for(const g of gems){const q=.85+.15*Math.sin(time*6+g.ph);sprite(g.x,g.y,.21*q,.21*q,.785+Math.sin(time*2+g.ph)*.3,GOLD,.95,4,1,1.4);sprite(g.x,g.y,.065,.065,0,CREAM,1,1,.4,1.4)}flush(C);
  DE();meshSetup(C,sys);theirs();
  for(const e of foes){if(e.boss||e.y>PH+3)continue;const fl=e.fl*(e.cap?.07:.13);
    if(e.k==='rock')mesh('rock'+e.mi,M4.of(M4.t(e.x,e.y,0),M4.rx(e.t*1.1+e.f),M4.ry(e.a),M4.s(e.m)),{fl:fl*.4,rim:[.62,.42,.28],rw:.035});
    else if(e.k==='cage')mesh('cage',M4.of(M4.t(e.x,e.y,.1),M4.rx(time*.6),M4.ry(time*.8),M4.s(1)),{fl});
    else if(e.k==='seeker')mesh('rocket',M0(e,1.25),{fl,rim:RIM});else mesh(e.k,M0(e),{fl,rim:e.k==='crate'||e.el||e.gold?C2(GOLD,.9):RIM,rw:.052,thr:e.k==='lancer'?(e.bm?1:.2):e.k==='spinner'?.35+.5*Math.max(0,1-e.n):.7})}
  if(boss)drawBoss(boss);
  drawFriends(C);mine();drawSuperMesh();for(const e of foes)if(e.k==='cage')astro(e.x,e.y,Math.sin(time*2+e.f*9)*.4,.46,1,time*3+e.f*5,.1);
  for(const f of floats)astro(f.x,f.y,f.ph+time*(f.lost?1.5:.9),.60,1,time*3+f.ph,.25);
  crew.forEach((c,i)=>{const o=i?crew[i-1]:{x:px,y:py};astro(c.x,c.y,Math.atan2(o.x-c.x,o.y-c.y)*-1+Math.sin(time*3+c.ph)*.12,.54,.2,time*2+c.ph,.2,1,Math.sin(time*1.3+c.ph)*.4,1)});
  for(const h of shards){if(h.mine)mine();else theirs();mesh('shard',M4.of(M4.t(h.x,h.y,.3),M4.rx(h.r[0]),M4.ry(h.r[1]),M4.rz(h.r[2]),M4.s(h.s*clamp((h.l-h.t)*3))),{fl:clamp(.5-h.t*2)})}
  mine();for(const b of PB)if(b.k===1)mesh('rocket',M4.of(M4.t(b.x,b.y,.3),M4.rz(b.a),M4.rx(time*6),M4.s(1.05)));
  if(up.blade&&shipA>0)for(let i=0;i<up.blade;i++){const a=T*4.2+i/up.blade*TAU;mesh('sat',M4.of(M4.t(px+Math.cos(a)*1.4,py+Math.sin(a)*1.4,.3),M4.rz(a+Math.PI/2),M4.rx(T*3),M4.s(1.25)),{thr:1})}
  DD();
  if(crew.length&&shipA>0){const p=[[px,py-.78,.022,...CREAM,.9,0]];crew.forEach((c,i)=>p.push([c.x,c.y+.12,.022,...CREAM,.9,i+1]));ribbon(C,p,1,time);for(const c of crew)sprite(c.x+.17,c.y+.36,.07,.20,0,c.f>.27?WHITE:MINT,c.f>.27?1:.5,3,1,2)}
  if(up.blade&&shipA>0)for(let i=0;i<up.blade;i++){const a=T*4.2+i/up.blade*TAU,p=[];for(let k=0;k<=10;k++){const q=a-k*.13;p.push([px+Math.cos(q)*1.4,py+Math.sin(q)*1.4,.17*(1-k/10),...MINT,.8*(1-k/10),k])}ribbon(C,p,3,time)}
  flush(C);drawLights(C,sys);flush(C);
  drawKits(C,DE,DD);drawSuper(C);drawElite(C);
  // your bolts
  for(const b of PB)if(b.k!==1)drawBolt(b);drawRays(C);
  for(const z of zaps){const k=1-z.t/.17;for(let i=1;i<z.pts.length;i++){const a=z.pts[i-1],b=z.pts[i],n=9,p=[];for(let j=0;j<=n;j++){const q=j/n,w=j&&j<n?R(-.26,.26):0,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;p.push([a[0]+dx*q-dy/l*w,a[1]+dy*q+dx/l*w,.15*k+.03,...VIO,1,j])}ribbon(C,p,3,time)}}
  if(shipA>0){const bl=inv>0&&inv<8&&st==='play'?(Math.sin(time*42)>0?1:.42):1,k=skin(),M=shipMat(),bad=demo?0:Math.max(0,.62-life())*1.3+(wreck?.6:0);jets(C,M,S.skin,k.engL,1.25,.62+1.05*thr*(.9+.2*Math.sin(time*49)),(.10+.05*thr),time,bad);sprite(px,py-1.0,1.0+thr*.5,1.0+thr*.5,0,k.engL,.34,0);flush(C);DE();P.mesh.use();mine();drawShip(S.skin,M,{al:1,rim:RIMP,rs:1,rw:.05,thr:.5+thr*.5,fl:Math.max(flash,bl<1?.12:0,hurtK>.7?.35:0),dm:worn(),brk});DD();if(shK>.02)sprite(px,py,1.42+.04*Math.sin(time*5),1.42,0,BOLT,shK*.85,6,1,1.3);if(!wreck)sprite(px,py+.02,.08,.08,0,WHITE,.9,1,.2,1.5)}
  if(pieces.length){DE();P.mesh.use();drawPieces();DD()}
  for(const p of parts){const q=p.t/p.l,z=p.ease?p.s0+(p.s1-p.s0)*(1-Math.pow(1-q,3)):p.s1?lerp(p.s0,p.s1,q):p.s0*(1-q),a=p.a*(p.ease?Math.pow(1-q,1.4):1-q);if(p.str){const v=Math.hypot(p.vx,p.vy);sprite(p.x,p.y,z*.7+v*p.str,z*.6,Math.atan2(p.vy,p.vx),p.c,a,3,p.add,p.hdr)}else sprite(p.x,p.y,z,z,p.rot,p.c,a,p.k,p.add,p.hdr)}
  // enemy bullets last, always readable
  for(const b of EB){const q=1+.10*Math.sin(b.t*22);sprite(b.x,b.y,b.r*2.1*q,b.r*2.1*q,0,shot,1,7,0,1)}if(clouds>.01)sprite(px,0,34,34,0,LOOKS[LV.to.look].airL.map(v=>v*.55+.45),Math.min(1,clouds*1.1),1,0,1);flush(C);
}
function drawBoss(b){
  const TB=M4.rx(-.20),fl=Math.max(b.fl,.0),M=M4.of(M4.t(b.x,b.y,-.2),TB,M4.rz(b.a),M4.s(b.m)),pul=.5+.5*Math.sin(time*(b.ph===2?11:5));
  if(NB[b.k]){NB[b.k].draw(b,M,fl,{rim:RIM,rw:.055,dm:(1-clamp(b.hp/b.max))*.55});DEn();theirs();return}
  if(b.k==='ace'){const A=M4.of(M4.t(b.x,b.y,.2),TILT,M4.rz(b.a),M4.rx(clamp(b.vx*.12,-1.1,1.1)+b.brl),M4.s(b.m*.92));gl.disable(gl.DEPTH_TEST);const ai=[6,3,4,1][LV.ch%4],hp=clamp(b.hp/b.max);jets(CAM,A,ai,RAKA.eng,1.2,b.dash&&b.aimT<=0?2.4:1.2,.17,time,Math.max(0,.5-hp));gl.enable(gl.DEPTH_TEST);P.mesh.use().v3('uHull',RAKA.hull).v3('uAcc',RAKA.acc).v3('uEng',RAKA.eng);drawShip(ai,A,{rim:C2(RAKA.eng,.9),rs:1,rw:.055,fl:Math.max(fl,b.core.fl*.08),thr:1,dm:(1-hp)*.7,brk:{l:hp<.5,r:hp<.25,t:hp<.12}});theirs()}
  else if(b.k==='dread'){for(const e of b.parts){if(e.gone||Math.abs(e.y)>PH+2)continue;if(e.id==='turret')mesh('turret',M4.of(M4.t(e.x,e.y,-1.4),M4.rz(e.a),M4.s(1.75)),{fl:e.fl*.12,rim:RIM,rw:.055});else if(e.id==='gen')mesh('gen',M4.of(M4.t(e.x,e.y,-1.6),M4.rz(time*.6),M4.s(1.15)),{rim:RIM,rw:.055,fl:e.fl*.10,thr:.35+.6*pul});else mesh('gen',M4.of(M4.t(e.x,e.y,-1.5),M4.rz(-time*.8),M4.s(1.75)),{rim:RIM,rw:.055,fl:e.fl*.10,thr:.6+.9*pul})}}
  else if(b.k==='warden'){mesh('warden',M,{rim:RIM,rw:.06,dm:(1-clamp(b.hp/b.max))*.62,fl:Math.max(fl,b.core.fl*.05),thr:.8});for(const e of b.parts){if(e.id==='turret'){if(!e.gone)mesh('turret',M4.of(M4.t(e.x,e.y,.45),TB,M4.rz(e.a),M4.s(b.m*1.5)),{fl:Math.max(fl,e.fl*.2)});else if(R()<.25)part({x:e.x,y:e.y,vx:R(-.5,.5),vy:R(-.5,.8),l:.7,s0:.2,s1:.6,c:R()<.5?HOT:hex('#4a3230'),k:0,a:.4})}}const e=b.core,o=e.arm0?.45:1;mesh('core',M4.of(M4.t(e.x,e.y,.1),TB,M4.s(.56*b.m*(1+.05*pul))),{fl:Math.max(fl,e.fl*.2),thr:o*(.35+.5*pul)})}
  else if(b.k==='serpent'){const sg=b.parts.filter(e=>e.id==='seg'&&!e.gone);if(b.tail)mesh('stail',M4.of(M4.t(b.tail[0],b.tail[1],-.1),TB,M4.rz(b.tail[2]),M4.s(b.m)),{fl});for(let i=sg.length-1;i>=0;i--){const e=sg[i];mesh('sseg',M4.of(M4.t(e.x,e.y,0),TB,M4.rz(e.a),M4.rx(Math.sin(time*3-e.idx*.6)*.22),M4.s(b.m*(1-.025*e.idx))),{rim:RIM,rw:.05,fl:Math.max(fl,e.fl*.2),thr:.25+.6*Math.max(0,Math.sin(time*7-e.idx*.8))})}
    const h=b.core,H=M4.of(M4.t(h.x,h.y,.25),TB,M4.rz(h.a),M4.s(b.m*1.06));mesh('shead',H,{rim:RIM,rw:.055,dm:(1-clamp(b.hp/b.max))*.5,fl:Math.max(fl,h.fl*.3),thr:.5});for(const s of[1,-1])mesh('jaw',M4.of(H,M4.t(.34,.14*s,0),M4.rz(s*(.10+.52*b.jaw)),M4.s(1,s,1)),{fl:Math.max(fl,h.fl*.3)})}
  else{mesh('ering',M4.of(M4.t(b.x,b.y,-.1),TB,M4.rz(b.spin),M4.s(b.m)),{fl,rim:RIM,rw:.055,dm:(1-clamp(b.hp/b.max))*.6,thr:.4+.5*pul});for(const e of b.parts)if(e.id==='orb'){if(e.gone){if(R()<.12)part({x:e.x,y:e.y,l:.6,s0:.18,s1:.5,c:HOT,k:0,a:.4})}else if(e.fl>.05)mesh('core',M4.of(M4.t(e.x,e.y,.35),M4.s(.24)),{fl:e.fl,thr:.6})}
    const e=b.core,lx=clamp((px-b.x)*.05,-.25,.25),ly=clamp((py-b.y)*.04,-.35,.35);mesh('eye',M4.of(M4.t(b.x,b.y,.1),M4.rx(-ly*1.3),M4.ry(lx*1.3),M4.s(b.m*1.02)),{fl:Math.max(fl,e.fl*.3*b.open),thr:b.open*(.6+.5*pul)});for(let i=0;i<6;i++){const a=i/6*TAU+time*.15,o=.02+.62*b.open;mesh('blade',M4.of(M4.t(b.x+Math.cos(a)*o*b.m,b.y+Math.sin(a)*o*b.m,1.05-b.open*.35),M4.rz(a),M4.s(b.m*.98*(1-.25*b.open))),{fl:Math.max(fl,e.fl*.12)})}}
}
/* ---------------- interface ---------------- */
const onMap=()=>{const d=document.body.dataset;return d.ui==='levels'||d.ui==='sheet'&&d.bk==='levels'};
function ui(n){if(n==='sheet'&&document.body.dataset.ui!=='sheet')document.body.dataset.bk=document.body.dataset.ui;document.body.dataset.ui=n;Snd.ui(n);if(n==='levels')renderLevels();if(n==='hangar')renderHangar();document.querySelectorAll('.coinN').forEach(e=>e.textContent=S.coins);if(n==='win'||n==='lose')adButtons()}
const H0={};const put=(k,v,f)=>{if(H0[k]!==v){H0[k]=v;f(v)}};
function hud(all){if(all)for(const k in H0)delete H0[k];
  const f=life(),pc=Math.ceil(f*100);put('h',pc,v=>{$('lifeF').style.transform=$('lifeG').style.transform='scaleX('+f+')';$('life').dataset.s=f<=CRIT?'bad':f<.66?'mid':'ok';$('lifeT').textContent=v+'%';$('lifeN').textContent=v<=0?'Destroyed':f<=CRIT?'Critical':f<.66?'Damaged':'Hull'});if(all)hudC();
  put('rt',LV.n,()=>{const c=b=>{const q=LOOKS[b.look].c;return'radial-gradient(circle at 32% 30%,'+q[2]+','+q[1]+' 45%,'+q[0]+')'};$('rtA').style.background=c(LV.to);$('rtB').style.background=c(LV.from);$('rtT').textContent=LV.to.name});put('jr',Math.round(jr*200),v=>$('route').style.setProperty('--p',v/2+'%'));
  put('g',S.coins+Math.floor((st==='play'||st==='pick'||st==='paused'?paidGems():gemsGot)*.35),v=>document.querySelectorAll('.coinN').forEach(e=>e.textContent=v));put('l',LV.n,v=>$('lvN').textContent=v);
  const b=boss&&boss.dying==null?boss:null;put('b',!!b,v=>{$('bossB').classList.toggle('on',v);if(v)$('bossN').textContent=b.name});if(b)$('bossF').style.transform='scaleX('+clamp(b.hp/b.max)+')';
  const M=!b&&!mi.done&&MIS[LV.mis].hud&&phase!=='clear'&&mi.t>0?MIS[LV.mis].hud():null;put('m',!!M,v=>$('misB').classList.toggle('on',v));if(M){put('mn',M.n+'|'+M.t,()=>{$('misN').textContent=M.n;$('misT').textContent=M.t});put('mc',M.c,v=>$('misB').dataset.c=v);$('misF').style.transform='scaleX('+clamp(M.v)+')'}$('xpF').style.transform='scaleX('+clamp(xp/xpN)+')';
  put('n',Math.round(novaK*50),v=>$('bNova').style.setProperty('--p',v*2+'%'));put('cb',combo,v=>{const e=$('combo');e.classList.toggle('on',v>=5);if(v>=5){e.innerHTML='<b>'+v+'</b>combo';if(v%5===0){e.classList.remove('k');void e.offsetWidth;e.classList.add('k')}}})}
const HEL='<svg viewBox="0 0 32 32"><path d="M7 32c0-6 4-8 9-8s9 2 9 8z" fill="#fff1da"/><path d="M10 27h12v3H10z" fill="#ff5a1f"/><rect x="2.500" y="10" width="5" height="9" rx="2.500" fill="#ff5a1f"/><rect x="24.500" y="10" width="5" height="9" rx="2.500" fill="#ff5a1f"/><circle cx="16" cy="14" r="11.500" fill="#fff1da"/><rect x="7.500" y="8" width="17" height="12.500" rx="6" fill="#14313c"/><path d="M10.500 13c.4-1.800 1.600-2.700 3.500-2.800" stroke="#8fe9ff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function hudC(){$('crew').innerHTML=crew.map(()=>'<i>'+HEL+'</i>').join('')}
function banner(a,b,c){const e=$('banner');$('bnA').textContent=a;$('bnB').textContent=b;$('bnC').textContent=c;e.className='';void e.offsetWidth;e.className='fx'}
function warn(b,t){const e=$('warn');$('wnA').textContent=t||'Warning';$('wnB').textContent=bName(b);e.className='';void e.offsetWidth;e.className='fx'}
let nT=0,tT=0;function note(t){const n=$('note');n.textContent=t;n.classList.add('on');clearTimeout(nT);nT=setTimeout(()=>n.classList.remove('on'),1900)}
function note2(t){const e=$('wvN');e.textContent=t;e.className='';void e.offsetWidth;e.className='fx'}
function tip(k,t,s){say('zoya',t,s);$('tip').dataset.k=k}function untip(k){if($('tip').dataset.k===k)setTimeout(()=>$('tip').dataset.k===k&&(sayT=Math.min(sayT,time)),1500)}
let popT=-9,popY=0;function pop(x,y,t){const k=cam.k*cam.z,e=document.createElement('div');e.className='pop';e.textContent=t;$('pops').append(e);const hw=e.offsetWidth/2+16;e.style.left=clamp(cssW/2+(x-cam.x)*k,hw,Math.max(hw,cssW-hw))+'px';let q=clamp(cssH/2-(y-cam.y)*k-44,150,cssH-150);if(time-popT<.7&&Math.abs(q-popY)<30)q=popY+30;popT=time;popY=q;e.style.top=q+'px';setTimeout(()=>e.remove(),1000)}
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.200l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.8z"/></svg>';
function showBrief(){const M=MIS[LV.mis],b=J(M.brief);$('brI').innerHTML=mico(LV.mis);$('brL').textContent=PAT?'Near '+LV.from.name:'Level '+LV.n+', '+LV.from.name+' to '+LV.to.name;$('brT').textContent=M.n;$('brF').innerHTML=WHO[b[0]].f;$('brW').textContent=WHO[b[0]].n;$('brS').textContent=b[1];$('brG').innerHTML=[1,2,3].map((t,i)=>'<li class="'+(!PAT&&(S.st[LV.n]||0)>i?'on':'')+'">'+STAR+'<span></span></li>').join('');[M.goal()+(LV.mis==='duel'||LV.mis==='siege'||PAT?'':' Then beat the '+bName(LV.boss).replace(/^The /,'')+'.'),M.s2(),PAT?'Every fifth wave brings an elite raider':'Keep half of your hull'].forEach((t,i)=>$('brG').children[i].lastChild.textContent=t);showDg();ui('brief');Snd.line(b[1])}
let back='title';const on=(i,f)=>$(i).addEventListener('click',e=>{Snd.init();Snd.click();f(e)});
on('bPlay',()=>{PAT=false;warpK=.6;loadLevel(S.max,S.max===1&&!S.st[1])});on('bPat',patrolGo);on('bLv',()=>{back='title';ui('levels')});on('bLv2',()=>{if(st!=='play'&&st!=='pick')return;back=st;st='paused';drag=null;ui('levels')});on('bLv3',()=>{back='win';ui('levels')});on('bHm3',goHome);on('bHm4',goHome);on('hmC',()=>$('bPlay').click());on('bGift',()=>sheet('gift'));on('bGoal',()=>sheet('goal'));const shOff=()=>ui(document.body.dataset.bk||'title');on('shX',shOff);on('shG',()=>$('shB').className==='snd'?(S.snd=!S.snd,Snd.set(S.snd),save(),sndUI(),sheet('snd')):takeGift());$('sheet').addEventListener('click',e=>{if(e.target===$('sheet'))shOff()});$('shB').addEventListener('input',e=>{const k=e.target.dataset.v;if(!k)return;S.vol[k]=e.target.value/100;e.target.style.setProperty('--p',e.target.value+'%');Snd.mix(k,S.vol[k]);save()});$('shB').addEventListener('change',e=>{const k=e.target.dataset.v;if(k==='f')Snd.gun('pulse'),setTimeout(()=>Snd.pop(.5),160);if(k==='v')Snd.voice('pw2')});$('shB').addEventListener('click',e=>{const b=e.target.closest('button');if(b)takeGoal(+b.dataset.i)});
on('bX',()=>{if(back==='play'||back==='pick'){st=back;stT=9;ts=0}ui(back)});on('bHome',()=>goTitle());$('lvs').addEventListener('click',e=>{const b=e.target.closest('.nd');if(!b||b.disabled)return;Snd.init();Snd.click();PAT=false;warpK=.7;loadLevel(+b.dataset.n)});
let hback='title';const hangar=b=>{hback=b;look=-1;lookP=-1;tab='ships';st='hangar';ui('hangar')};on('bHg',()=>hangar('title'));on('bHg2',()=>hangar('win'));on('bHg3',()=>hangar('lose'));on('bHX',()=>{if(hback==='title'){st='title';renderHome();ui('title')}else if(hback==='brief'){st='brief';ui('brief')}else{warpK=.6;loadLevel(hback==='win'?LV.n+1:LV.n)}});
$('skins').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;look=+b.dataset.i;lookP=-1;Snd.init();Snd.click();renderHangar()});$('paints').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lookP=+b.dataset.i;Snd.init();Snd.click();renderHangar()});$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;if(tab!=='paint')lookP=-1;Snd.init();Snd.click();renderHangar()});
$('bGet').addEventListener('click',getIt);
$('perms').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=PERMS.find(q=>q.k===b.dataset.k),c=permC(p);Snd.init();if(S.coins<c){Snd.no();note('You need '+(c-S.coins)+' more stardust');return}S.coins-=c;S.perm[p.k]++;save();Snd.up();wflash=.5;ui('hangar')});
$('cards').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i)});$('bNova').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();Snd.init();novaGo()});$('bNova').addEventListener('click',novaGo);
on('bNext',()=>between(()=>loadLevel(LV.n+1)));on('dgM',()=>addDanger(-1));on('dgA',()=>addDanger(1));on('bTry',()=>{warpK=.5;loadLevel(LV.n,1)});on('bGo',launch);on('bSkip',skip);on('bLv5',()=>{back='brief';ui('levels')});on('bHg4',()=>hangar('brief'));on('bRev',()=>revive());adWire(on);
const sndUI=()=>document.querySelectorAll('.snd').forEach(b=>{b.classList.toggle('off',!S.snd);b.setAttribute('aria-pressed',S.snd)});document.querySelectorAll('.snd').forEach(b=>b.addEventListener('click',()=>{Snd.init();Snd.click();sheet('snd')}));if(!S.vol)S.vol={m:.40,f:.50,v:.25};for(const k in S.vol)Snd.mix(k,S.vol[k]);Snd.set(S.snd);sndUI();

/* ---------------- studio splash, then run ---------------- */
function hideSplash(){const e=$('splash');if(!e||e.classList.contains('off'))return;e.classList.add('off');fadeK=0;setTimeout(()=>e.remove(),800)}
if(document.readyState==='complete')setTimeout(hideSplash,2000);else addEventListener('load',()=>setTimeout(hideSplash,2000));$('splash').onclick=()=>{Snd.init();hideSplash()};
let last=0,slowF=0,hf=false; // the home screen draws every second frame, to keep the phone cool
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;let dt=(now-last)/1000;last=now;if(dt>.25)dt=.016;if(st!=='load'&&stT>1){if(dt>.0225)slowF++;else slowF=Math.max(0,slowF-.5);if(slowF>30){slowF=0;if(Q.scale>.6)Q.scale-=.13;else if(Q.ms>1)Q.ms=1}}dt=Math.min(dt,.05);fadeK=Math.min(1,fadeK+dt*1.6);update(dt);if(st==='title'&&(hf=!hf)&&!SC?.shk)return;render()}
function boot(){try{initGL()}catch(e){console.error(e);$('nogl').hidden=false;return}targets();field();goTitle();if(!window.__MANUAL){last=performance.now();requestAnimationFrame(frame)}}
if(!gl){$('nogl').hidden=false}else{cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{for(const k in nebT)delete nebT[k];mapT.clear();initGL();if(LV){LV.bodies.forEach(b=>b.tx=null);const q=[()=>bakeNebula(LV.sys),...LV.bodies.map(b=>()=>bakePlanet(b)),()=>bakeSoil(LV)];q.forEach(f=>f())}});boot()}

/* Galaxy Hero: Space War, the ten missions, their story lines, the hazards of each star system, and how they are drawn. */
let mi={k:'assault',t:0,tk:{}},ally=null,cells=[],rows=[],zips=[];
const J=a=>a[LV.ch%a.length],stName=()=>LV.to.name+' Station';
function tick(id,w,gap,first){const v=(id in mi.tk?mi.tk[id]:first==null?(typeof gap==='function'?gap():gap):first)-w;if(v<=0){mi.tk[id]=typeof gap==='function'?gap():gap;return true}mi.tk[id]=v;return false}
const once=(id,f)=>{if(!mi.tk['_'+id]){mi.tk['_'+id]=1;f()}};
const DMG={dart:6,drone:4,stinger:9,spinner:14,brute:18,lancer:16,mine:8,seeker:6,rock:5};

/* ---------------- people on the radio ---------------- */
const face=(bg,b)=>'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="13" fill="'+bg+'"/>'+b+'</svg>';
const WHO={
 zoya:{n:'Robin',f:face('#12a57c','<circle cx="24" cy="9" r="6" fill="#2a1a22"/><path d="M11 25c0-10 5-15 13-15s13 5 13 15v7H11z" fill="#2a1a22"/><path d="M8 48c1-9 7-12 16-12s15 3 16 12z" fill="#fff1da"/><path d="M20 32h8v6c-2 3-6 3-8 0z" fill="#b9794f"/><ellipse cx="24" cy="25" rx="8.500" ry="10" fill="#d3946a"/><path d="M15 21c4-1 9-3 11-7 1 4 4 6 7 7-1-6-4-9-9-9s-8 3-9 9z" fill="#2a1a22"/><circle cx="20.500" cy="25" r="1.400" fill="#2a1a22"/><circle cx="27.500" cy="25" r="1.400" fill="#2a1a22"/><path d="M21 30c2 1.500 4 1.500 6 0" stroke="#7a3f2a" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M13 27c0 6 3 8 8 8" stroke="#ffd34d" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="11" y="22" width="4" height="8" rx="2" fill="#ffd34d"/>')},
 raka:{n:'Raka',f:face('#6d0f1c','<path d="M6 48c1-9 8-12 18-12s17 3 18 12z" fill="#14161c"/><path d="M9 26C9 14 15 7 24 7s15 7 15 19c0 8-5 13-15 13S9 34 9 26z" fill="#1f232c"/><path d="M24 7l3 8h-6z" fill="#e8202f"/><path d="M12 22c7-3 17-3 24 0-1 7-5 9-9 8l-3-2-3 2c-4 1-8-1-9-8z" fill="#ff3b4e"/><path d="M15 23c4-1 6-1 8-1l-4 5c-2 0-3-2-4-4z" fill="#ffb3ba"/><path d="M20 34h8" stroke="#5a606c" stroke-width="2" stroke-linecap="round"/>')},
 noor:{n:'Captain Noor',f:face('#2f6fae','<path d="M7 48c1-9 8-12 17-12s16 3 17 12z" fill="#fff"/><path d="M20 32h8v6c-2 3-6 3-8 0z" fill="#a8683f"/><ellipse cx="24" cy="25" rx="9" ry="10.500" fill="#c98a5e"/><path d="M15 26c1 9 5 12 9 12s8-3 9-12c-2 3-5 4-9 4s-7-1-9-4z" fill="#ece6dc"/><circle cx="20.500" cy="23.500" r="1.400" fill="#2a1a22"/><circle cx="27.500" cy="23.500" r="1.400" fill="#2a1a22"/><path d="M12 18c2-8 6-11 12-11s10 3 12 11c-7-2-17-2-24 0z" fill="#12303b"/><path d="M11 19c8-3 18-3 26 0l-1 2c-7-2-17-2-24 0z" fill="#ffd34d"/>')}
};
let sayQ=[],sayT=0;
function say(who,text,s=3.6){if(demo)return;if(sayT>time&&sayQ.length<2){sayQ.push([who,text,s]);return}const e=$('tip');e.dataset.k='';e.innerHTML=WHO[who].f+'<div><b>'+WHO[who].n+'</b><span></span></div>';e.querySelector('span').textContent=text;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');sayT=time+Math.max(s,Snd.line(text)+.35)}
function sayUp(){if(sayT&&time>sayT){$('tip').classList.remove('on');sayT=0;if(sayQ.length&&st==='play')say(...sayQ.shift())}}

/* ---------------- extra waves ---------------- */
const XW={
 /* rich, fast and unarmed */
 gold(){const f=R()<.5?1:-1,L=[[-1.35,.62],[-.6,.80],[0,.30],[.6,.70],[1.4,.42]],c=7;for(let r=0;r<2;r++)for(let i=0;i<c;i++)later(r*3.1+i*.27,()=>{const s=r?-f:f,p=L.map(q=>[q[0]*s*PW,q[1]*(PH-1)-(r?1.5:0)]);foe('dart',p[0][0],p[0][1],{path:p,u:0,sp:.86,gold:1})})},
 pincer(){const c=N(5);for(const s of[1,-1])for(let i=0;i<c;i++)later(i*.34,()=>{const p=[[1.02,1.15],[.92,.5],[.80,.05],[.10,.22],[-.75,.62],[-1.3,1.0]].map(q=>[q[0]*s*PW,q[1]*(PH-1)]);foe('dart',p[0][0],p[0][1],{path:p,u:0,sp:.92})})},
 flank(){const c=N(4);for(const s of[1,-1])for(let i=0;i<c;i++)later(i*.45,()=>foe('drone',s*(PW+1.2+i*.2),R(PH*.15,PH*.7),{vx:-s*3}))},
 behind(){const c=N(5);for(let i=0;i<c;i++)later(i*.5,()=>foe('drone',(i%2?1:-1)*PW*R(.7,.95),-PH-1,{vy:4}))},
 bombers(){const c=Math.min(3,N(1));for(let i=0;i<c;i++)later(i*1.1,()=>foe('brute',lerp(-PW*.55,PW*.55,c<2?.5:i/(c-1)),PH+1.6,{dv:1.05,q:.6}))},
 divers(){const c=N(6);for(let i=0;i<c;i++)later(i*.5,()=>foe('dart',R(-PW*.85,PW*.85),PH+1,{dive:1,vy:-R(3.6,4.4),ph:R(6)}))}
};
const wv=k=>(WAVES[k]||XW[k])();

/* ---------------- wins, losses, the ship you protect ---------------- */
function missionWin(line){if(phase==='clear')return;phase='clear';phT=0;plan=[];Snd.mode(0);inv=9;for(const q of EB)gems.length<170&&gems.push({x:q.x,y:q.y,vx:0,vy:0,t:0,ph:R(9)});EB.length=0;beams.forEach(b=>b.dead=1);foes.forEach(e=>{if(e.k!=='cage')kill(e,1)});rows=[];wflash=1.6;shake=.8;chr=1;ring(px,py,MINT,9,1);ring(px,py,WHITE,6,.7);ripple(px,py,2);shock(px,py,1.5);sfx('up');if(line)say(...line)}
function missionFail(title,text){if(st!=='play'||phase==='clear')return;mi.fail={title,text};st='down';stT=0;Snd.mode(0);sfx('boom');wflash=1.4;chr=2;shake=1.4}
function hurtAlly(d,x,y){if(!ally||ally.hp<=0||phase==='clear'||demo)return;ally.hp-=d*(ally.k==='station'?.35:.23)*1.5/(LV.num*Math.sqrt(LV.rate));ally.fl=1;part({x,y,l:.2,s0:.5,c:HOT,k:0,hdr:2});burst(x,y,5,4,HOT);sfx('tick');if(ally.hp<ally.max*.35){sfx('alarm');once('low',()=>say(ally.k==='haven'?'noor':'zoya',ally.k==='haven'?'We are badly hit! Stay close!':'The station cannot take much more!'))}
  if(ally.hp<=0){ally.hp=0;const y0=ally.k==='station'?ally.y+9:ally.y;for(let i=0;i<5;i++)explode(ally.x+R(-1.6,1.6),y0+R(-1,1),R(1,2.2),HOT);shatter(ally.x,y0,24,.3,8,0,0,true);missionFail(ally.n+' was lost',MIS[LV.mis].lost)}}
const crewCap=()=>LV&&LV.mis==='mayday'?8:5,floorY=()=>MIS[LV.mis].floor&&!mi.done?MIS[LV.mis].floor():-PH+1.1;

/* ---------------- waves, then a boss ---------------- */
function bossFlow(w){
  if(phase==='waves'){waveT+=w;const alive=foes.filter(e=>e.k!=='cage'&&e.k!=='crate'&&!(e.k==='rock'&&e.y<0)).length;if(wave<0?(gap-=w)<=0:!plan.length&&(alive<=2+(LV.n>5)+(LV.n>12)+(LV.dg>5)&&waveT>Math.max(1.5,3.1-LV.n*.05-LV.dg*.08)&&!foes.some(e=>e.el)||waveT>(foes.some(e=>e.el)?22:Math.max(7,12-LV.n*.2-LV.dg*.25)))){wave++;waveT=0;if(wave>=LV.waves.length){phase='dive';phT=0}else{const q=LV.waves[wave];wv(q.k);if(q.x)later(2.2,()=>wv(q.x));if(q.el)later(1.4,elite);if(q.cage)later(1.1,()=>foe('cage',R(-PW*.6,PW*.6),PH+1,{vy:-1.35,q:.7}));if(wave&&!q.el)note2(q.k==='gold'?'Gold convoy! Catch them':'Wave '+(wave+1))}}}
  else if(phase==='dive'){diveUp(w);if(phT>=DIVE){phase='warn';phT=0;sfx('warn');Snd.mode(2);warn(LV.boss);if(LV.boss.k!=='ace'){const L=LINES.foe[(LV.n*3+LV.ch*2+1)%4];say('raka',L[1],3.2);Snd.voice(L[0],.9)}}}
  else if(phase==='warn'&&phT>2.7&&!boss){spawnBoss();phase='boss';phT=0;shake=.8;S.seenB=S.seenB||{};if(!S.seenB[LV.boss.k]){S.seenB[LV.boss.k]=1;if(LV.boss.k!=='dread')say('zoya',BTIP[LV.boss.k],3.4)}}
}
/* a supply crate and, sometimes, a meteor storm */
function events(w){if(demo||phase==='dive'||phase==='boss'||phase==='warn'||phase==='dying'||phase==='clear')return;
  if(mi.t>13&&LV.n>1)once('crate',()=>{const s=R()<.5?1:-1;foe('crate',-s*(PW+1),R(PH*.1,PH*.45),{vx:s*1.7});note('Supply crate! Shoot it open')});
  if(LV.n%3===1&&LV.n>3&&mi.t>24)once('storm',()=>{say('zoya','Meteor storm coming through!',2.6);for(let i=0;i<N(11);i++)later(1.2+i*.2,()=>rockFoe(R(-PW,PW),PH+1.2,R(.5,.95),{vy:-R(5,7.5)}))});
  if(LV.sys>0&&tick('hz',w,()=>R(8,12),8)){once('hzs',()=>say('zoya',HZ[LV.sys].t));HZ[LV.sys].go()}}
const sky0=(x,y,a)=>({x,y,a,m:1,gone:false});
const HZ=[null,
 {t:'Solar flares here. Leave the bright line before it burns!',go(){const c=1+(LV.n>40)+(R()<.4);for(let i=0;i<c;i++)later(i*.5,()=>{const x=i?R(-PW*.85,PW*.85):clamp(px+R(-1,1),-PW*.85,PW*.85);beam({o:sky0(x,PH+2,-Math.PI/2),w:.46,warn:1.8,dur:.7});sfx('aim')})}},
 {t:'Lightning storm. When a line blinks, get out of its way!',go(){for(let i=0;i<3;i++)later(i*.55,()=>{const s=R()<.5?1:-1,y=py+R(-1,5);beam({o:sky0(-s*(PW+2),y,s>0?R(-.35,.35):Math.PI-R(-.35,.35)),w:.26,warn:1.3,dur:.28,bolt:1});sfx('aim')})}},
 {t:'Those purple spores burst when you come near.',go(){for(let i=0;i<3;i++)later(i*.7,()=>foe('mine',R(-PW*.85,PW*.85),PH+1,{vy:-R(1.5,2.6)}))}},
 {t:'Comets! They cross fast, so watch the warning lines.',go(){for(let i=0;i<3;i++)later(i*.7,()=>{const s=R()<.5?1:-1,x=-s*(PW+1.5),y=R(PH*.3,PH+1),a=Math.atan2(py-y,px-x);mi.lines.push({x,y,a,t:1.3});later(1.3,()=>rockFoe(x,y,.62,{vx:Math.cos(a)*9,vy:Math.sin(a)*9,ice:1}));sfx('aim')})}},
 {t:'Fire rain! Find the gap in the curtain.',go(){const g=Math.floor(R(1,6)),n=7;for(let i=0;i<n;i++)if(i!==g&&i!==g-1)later(Math.abs(i-g)*.05,()=>beam({o:sky0(lerp(-PW*.95,PW*.95,i/(n-1)),PH+2,-Math.PI/2),w:.36,warn:1.8,dur:.5}));sfx('aim')}}
];

/* ---------------- the missions ---------------- */
const bossGoal={s2:()=>LV.cages===2?'Free both crew members':'Free all '+LV.cages+' crew members',l2:()=>Math.min(freed,LV.cages)+' of '+LV.cages+' crew freed',ok2:()=>freed>=LV.cages,up(w){bossFlow(w);events(w)}};
const allyStar={s2:()=>'Keep it above 60%',l2:()=>ally?Math.round(ally.hp)+'% left':'',ok2:()=>ally&&ally.hp>=60};
const PATROL=[['vee','snake','swarm','pincer','divers','gold'],['stingers','spinners','rocks','cross'],['brutes','lancers','flank','mines','bombers']];
const MIS={
 /* no boss and no end: wave after wave, a little harder each time, until the ship is lost. S.pt = best wave */
 patrol:{n:'Endless patrol',win:()=>'Patrol over',goal:()=>'Hold out as long as you can.',s2:()=>S.pt?'Your best: wave '+S.pt:'Set your first record',l2:()=>'',ok2:()=>false,brief:[['zoya','No boss and no end. Raiders keep coming until your ship gives up. How many waves can you take?'],['zoya','Long patrol today. Pick your upgrades well, they stay with you the whole flight.'],['raka','You want to fly around my space all day? Fine. I have plenty of raiders.']],
  start(){mi.i=0;mi.nw=1.4;mi.g0=Math.min(3,LV.dg);mi.lk=''},
  hud:()=>({n:'Wave '+Math.max(1,mi.i),v:clamp(mi.i/Math.max(5,S.pt||0)),c:'ok',t:S.pt?'Best '+S.pt:'First patrol'}),
  up(w){const m=mi;events(w);m.nw-=w;const alive=foes.filter(e=>e.k!=='cage'&&e.k!=='crate'&&e.k!=='rock').length;
    if(!(m.nw<=0||m.i&&alive<2&&!plan.length&&m.nw<3.2))return;
    const i=++m.i;wave=i;Object.assign(LV,threat(LV.base,LV.n,m.g0-1+i*.42+i*i*.008));
    const pool=[...PATROL[0],...(i>2?PATROL[1]:[]),...(i>5?PATROL[2]:[])],pk=()=>{let k;do k=pool[Math.floor(R(pool.length))];while(k===m.lk);return m.lk=k};
    wv(pk());if(i>4&&R()<.2+i*.04)later(1.4,()=>wv(pk()));if(i>14&&R()<(i-10)*.03)later(3,()=>wv(pk()));
    if(i%5===0)elite();if(i%10===0){later(2,()=>{foe('brute',0,PH+3,{dv:.5,q:4,m:2.35,r:1.55,cap:1});sfx('warn');warn({n:'Bomb ship'})})}
    if(i%4===2)foe('cage',R(-PW*.6,PW*.6),PH+1,{vy:-1.4,q:.7});
    if(S.pt&&i===S.pt+1){sfx('up');wflash=.7;ring(px,py,GOLD,7,.9);banner('New record!','Wave '+i,'Keep going')}
    else if(i>1)note2('Wave '+i);
    if(i>1&&i%5===1){drop(0,PH*.5,10+i);say('zoya',J(['Good flying! Have some stardust.','Still here? Impressive.','They are running out of raiders. Almost.']),2.2)}
    m.nw=Math.max(5.2,8.2-i*.07)}},
 assault:{...bossGoal,n:'Assault',win:()=>bName(LV.boss)+isAre(LV.boss.n),goal:()=>'Break through the raiders.',brief:[['zoya','Raiders took our crews. Break their line and bring our people back.'],['zoya','They hold the next gate. Cut a path through and open every cage you see.'],['zoya','A big patrol is ahead. Hit it hard before it calls for help.']]},
 boss:{...bossGoal,n:'Boss hunt',win:()=>bName(LV.boss)+isAre(LV.boss.n),goal:()=>'Fight past the guards of this sector.',brief:[['zoya','This one guards the whole sector. It is bigger and faster than the last. Aim for the weak spot.'],['zoya','Raka built this machine to stop you. Show him it was a waste of money.'],['zoya','Biggest target yet. Save your black hole for the moment it opens up.']]},
 duel:{...bossGoal,n:'Duel',win:()=>'Raka runs away',goal:()=>'Shoot down Raka, the raider captain.',brief:[['raka','So you are the one stealing my prisoners. Come and fight me.'],['raka','You again! I have a new ship and new missiles. What do you have?'],['raka','No more games. One of us goes home today.']],talk:['Too slow, rescuer!','Try to dodge these!','My turn!']},
 dark:{...bossGoal,n:'Blackout',win:()=>'Light in the dark',goal:()=>'Fight by headlight and kill the serpent that hides in the cloud.',brief:[['zoya','No light gets into this cloud, and something long is moving in there. Watch for the glow.'],['zoya','Your headlight is all you have. Explosions will show you the rest.'],['zoya','Crews went silent in here. Find out why, and do not trust the dark.']],
  up(w){bossFlow(w);events(w);mi.fl=Math.max(0,(mi.fl||0)-w*1.5);if(tick('L',w,()=>R(4.5,7.5),4)){mi.fl=1;wflash=Math.max(wflash,.16);sfx('thunder')}}},
 siege:{n:'Battleship',win:()=>'The Iron Whale sinks',goal:()=>'Fly over the Iron Whale and destroy it, section by section.',s2:()=>'Destroy every gun turret',l2:()=>(mi.tk0||0)+' of '+(mi.tn||12)+' turrets',ok2:()=>mi.tn&&mi.tk0>=mi.tn,brief:[['zoya','That is the Iron Whale, Raka’s battleship. Break the glowing generators, then hit the reactor in its nose.'],['zoya','They rebuilt the Iron Whale with thicker plates. The generators are still its weak spot.'],['raka','My Whale has eaten better pilots than you. Come closer!']],up(w){bossFlow(w);if(phase!=='warn'&&phase!=='dying'&&tick('cr',w,17,4)){const s=R()<.5?1:-1;foe('crate',-s*(PW+1),R(-PH*.1,PH*.3),{vx:s*1.7});if(!mi.cr){mi.cr=1;note('Supply crate! Shoot it open')}}}},

 escort:{...allyStar,n:'Escort',win:()=>'Haven is through',lost:'The raiders got past you.',goal:()=>'Protect the hospital ship Haven until it reaches the gate.',brief:[['noor','I have two hundred patients aboard. Keep the raiders off me until the gate.'],['noor','Haven is moving again. My engines are slow, so I need you close.'],['noor','They know our route. Block their shots if you must, but keep us flying.']],
  start(){ally={n:'Haven',k:'haven',x:0,y:-PH-3,hp:100,max:100,fl:0,rl:0,hit:(x,y,r=0)=>Math.abs(x-ally.x)<.85+r&&Math.abs(y-ally.y)<1.5+r};mi.D=44+Math.min(14,LV.ch*2);mi.i=0;mi.nk=LV.n>60?.66:.8},
  up(w){const m=mi,a=ally;events(w);if(!m.gate){const wx=Math.sin(m.t*.42)*(PW-1.5),wy=PH*.04+Math.sin(m.t*.31)*1.3,ox=a.x;a.x+=(wx-a.x)*Math.min(1,w*1.1);a.y+=(wy-a.y)*Math.min(1,w*.9);a.rl+=(clamp((a.x-ox)/Math.max(w,.001)*.28,-.5,.5)-a.rl)*Math.min(1,w*5);
     if(m.t<m.D-3&&tick('w',w,Math.max(3.2,4.6-LV.ch*.2),2)){wv(['flank','vee','behind','stingers','flank','cross','spinners','divers','snake','behind'][m.i++%10])}
     if(tick('c',w,19,5))foe('cage',R(-PW*.6,PW*.6),PH+1,{vy:-1.5,q:.7});
     if(m.t>4)once('a',()=>say('noor','They are shooting at us! Get in front!'));if(m.t>m.D*.55)once('b',()=>say('noor','Halfway to the gate. You are doing well.'));
     if(m.t>m.D){m.gate=PH+3;m.out=0;say('noor','I can see the gate! Hold them back!')}}
    else{m.gate+=(PH*.44-m.gate)*Math.min(1,w*1.5);a.x+=(0-a.x)*Math.min(1,w*1.6);a.rl*=Math.exp(-w*3);if(m.gate<PH*.62)a.y+=(2.2+m.out*8)*w;if(a.y>m.gate-1){if(!m.out)sfx('warp');m.out+=w*1.5;if(R()<.8)part({x:a.x+R(-1,1),y:m.gate+R(-.4,.4),vy:R(2,6),l:.5,s0:.12,c:MINT,k:0,hdr:2})}if(m.out>=1){a.gone=1;ring(0,m.gate,MINT,7,.8);shock(0,m.gate,1.6);ripple(0,m.gate,2.2);nextLeg(['noor','We are through. Thank you, pilot!'])}}},
  hud:()=>({n:'Haven',v:ally.hp/ally.max,c:ally.hp<35?'bad':'ok',t:mi.gate?'Gate open':'Gate in '+Math.max(0,Math.ceil(mi.D-mi.t))+' s'}),
  revive(){ally.hp=Math.max(ally.hp,55);ally.gone=0},aim(){return ally&&{x:ally.x,y:Math.max(-PH*.5,ally.y-3.4),k:.10}}},

 hold:{...allyStar,n:'Last stand',win:()=>stName()+' is safe',lost:'Too many raiders got past you.',goal:()=>'Do not let the raiders reach '+stName()+'.',brief:[['zoya','Raiders are diving at the station. Nothing gets past you. Every kill charges our big cannon.'],['zoya','They want the station, not you. Stay in the middle and stop the bomb ship.'],['noor','My patients are inside that station. Please, hold the line.']],
  start(){ally={n:stName(),k:'station',x:0,y:-PH-13,hp:100,max:100,fl:0,hit:(x,y,r=0)=>Math.hypot(x-ally.x,y-ally.y)<9.2+r};mi.L=['divers','swarm','snake','bombers','divers','stingers','bombers','cross','swarm','divers'].slice(0,8+Math.min(2,LV.ch));mi.i=0;mi.cn=0;mi.kk=0},
  floor:()=>-PH+3.7,
  up(w){const m=mi;events(w);ally.y+=(-PH-6.9-ally.y)*Math.min(1,w*1.6);m.cn+=kills-m.kk;m.kk=kills;const alive=foes.filter(e=>e.k!=='cage'&&e.k!=='crate').length;
    if(m.i<m.L.length&&(tick('w',w,Math.max(3.6,5.2-LV.ch*.2),1.6)||(alive<2&&!plan.length&&m.t>4&&tick('q',w,.7)))){m.tk.w=Math.max(3.6,5.2-LV.ch*.2);wv(m.L[m.i++]);if(m.i%3===2)foe('cage',R(-PW*.6,PW*.6),PH+1,{vy:-1.4,q:.7});if(m.i>1)note2('Wave '+m.i+' of '+m.L.length)}
    if(m.i>=m.L.length&&!m.big&&alive<4&&!plan.length){m.big=1;m.sh=foe('brute',0,PH+3,{dv:.62,q:4.6,m:2.35,r:1.55,cap:1});sfx('warn');Snd.mode(2);warn({n:'Bomb ship'});say('zoya','Bomb ship! Destroy it before it touches the station!')}
    if(m.big&&m.sh.gone&&!alive)nextLeg(['zoya','The station is safe. Great flying!']);
    if(m.cn>=26&&!m.beam){m.cn=0;m.beam=1.7;sfx('laser');shake=.7;say('zoya','Cannon charged. Firing!',2)}
    if(m.beam){m.beam-=w;m.bx=Math.sin((1.7-m.beam)/1.7*TAU)*(PW-.6);shake=Math.max(shake,.3);for(const e of foes)if(e.k!=='cage'&&Math.abs(e.x-m.bx)<e.r+.6&&e.y>-PH+2)hurtFoe(e,w*(e.cap?70:300)*LV.hp,e.x,e.y);for(const b of EB)if(Math.abs(b.x-m.bx)<.8)b.t=99;if(m.beam<=0)m.beam=0}},
  hud:()=>({n:ally.n,v:ally.hp/ally.max,c:ally.hp<35?'bad':'ok',t:mi.big?'Bomb ship!':'Cannon '+Math.min(100,Math.round(mi.cn/26*100))+'%'}),
  revive(){ally.hp=Math.max(ally.hp,55);foes.forEach(e=>{if(e.cap)e.y=Math.max(e.y,PH*.4)})}},

 run:{n:'Asteroid run',win:()=>'Out of the belt',goal:()=>'Fly through the asteroid belt at full speed.',s2:()=>'Fly through 80% of the hoops',l2:()=>(mi.got||0)+' of '+(mi.hn||0)+' hoops',ok2:()=>mi.hn&&mi.got/mi.hn>=.8,brief:[['zoya','The belt is the only way round their guns. Fly fast and follow the gold hoops.'],['zoya','Their laser fence is up. Thread the gaps, and do not slow down!'],['raka','Nobody has flown my belt and lived. Go on, try it.']],
  start(){mi.D=38+Math.min(14,LV.ch*2);mi.d=0;mi.nx=17;mi.got=0;mi.hn=0;mi.sd=R(50);mi.ri=0;mi.v=5;for(let i=0;i<2;i++)addCrew(0,-PH-2)},
  path:d=>(Math.sin(d*.105+mi.sd)*.62+Math.sin(d*.23+mi.sd*2)*.38)*(PW-1.7),
  up(w){const m=mi,end=m.t>m.D,v=m.v=lerp(m.v,end?22:Math.min(14.5,8.6+LV.ch*.45+m.t*.055),Math.min(1,w*1.5));spd=v*.85;m.d+=v*w;thr=Math.max(thr,1.15);shake=Math.max(shake,.10);
    if(!end&&m.d+2*PH+2>m.nx){const d=m.nx,y=PH+2+(m.nx-m.d-2*PH-2),g=this.path(d),gw=Math.max(1.55,2.15-LV.ch*.07),k=m.ri++,ty=k<2?'rocks':['rocks','laser','rocks','slide','plug','laser'][Math.floor(R(6))],o={y,ty,g,gw,ph:R(TAU),it:[]};
      if(ty==='rocks'||ty==='plug'){for(let x=-PW-.6;x<PW+1;x+=1.32){if(Math.abs(x-g)<gw+.62)continue;const z=R(.86,1.12);o.it.push({x:x+R(-.14,.14),dy:R(-.4,.4),z,mi:Math.floor(R(3)),a:R(6),w:R(-1,1)})}if(ty==='plug')for(const s of[-.75,.75])rockFoe(g+s,y,.72,{vx:0,vy:0,run:1})}
      rows.push(o);m.nx+=lerp(10.5,8.6,Math.min(1,LV.ch/8));const hy=y+(m.nx-d)/2;rows.push({y:hy,ty:'hoop',g:this.path(d+(m.nx-d)/2)});m.hn++;if(LV.ch>0&&k%6===4)later(.5,()=>train(PATHS[2],4,1,.25))}
    for(const o of rows){const py0=o.y;o.y-=v*w;if(o.ty==='slide')o.gx=clamp(o.g+Math.sin(m.t*1.9+o.ph)*1.1,-PW+1,PW-1);else o.gx=o.g;
      if(o.ty==='hoop'){if(!o.dn&&py0>=py&&o.y<py){o.dn=1;if(Math.abs(px-o.g)<1.15){m.got++;o.hit=1;m.ch=(m.ch||0)+1;sfx('hoop',m.ch);ring(o.g,py,GOLD,2.4,.35);burst(o.g,py,14,7,GOLD);drop(o.g,py+2,2);charge(.04);punch=1}else m.ch=0}}
      else if(o.ty==='laser'||o.ty==='slide'){if(Math.abs(o.y-py)<.22+v*w&&Math.abs(px-o.gx)>o.gw-.18)hurt(20,px+Math.sign(px-o.gx),py+.2)}
      else for(const q of o.it){q.a+=q.w*w;if(Math.hypot(q.x-px,o.y+q.dy-py)<q.z*.86+.16)hurt(24,q.x,o.y+q.dy)}}
    rows=rows.filter(o=>o.y>-PH-2);for(const e of foes)if(e.run)e.y-=v*w;
    if(end&&!rows.some(o=>o.y>py)&&m.t>m.D+1)nextLeg(['zoya','You are clear of the belt. That was fast!'])},
  hud:()=>({n:'Belt exit',v:clamp(mi.t/mi.D),c:'gold',t:mi.got+' of '+mi.hn+' hoops'}),
  aim(){const o=rows.filter(o=>o.y>py-.3).sort((a,b)=>a.y-b.y)[0];return o?{x:o.gx??o.g,y:-PH*.45,k:.9}:{x:0,y:-PH*.45,k:.1}}},

 mayday:{n:'Mayday',win:()=>mi.saved+' lives saved',goal:()=>'Catch the crew and carry '+mi.q+' of them to the lifeboat.',s2:()=>'Save '+(mi.q+3)+' people',l2:()=>mi.saved+' people saved',ok2:()=>mi.saved>=mi.q+3,brief:[['noor','A liner is breaking up! Catch the people and bring them to my lifeboat.'],['noor','More wreckage, more people. You can carry eight on the rope at once.'],['zoya','Raiders hit a passenger ship. Get everyone off before it blows.']],
  start(){mi.pod={x:0,y:-PH-2};mi.saved=0;mi.sp=0;mi.D=60;mi.i=0;mi.nk=.6;mi.w={x:0,y:PH+4,s:0}},pre(){mi.q=8+Math.min(6,LV.ch);mi.tot=mi.q+6},
  up(w){const m=mi,p=m.pod;events(w);p.y+=(-PH*.60-p.y)*Math.min(1,w*1.5);p.x=Math.sin(m.t*.5)*(PW-1.6);m.w.y+=(PH*.44-m.w.y)*Math.min(1,w*.9);m.w.s=Math.min(1,m.t/m.D);
    if(m.sp<m.tot&&tick('f',w,(m.D-16)/m.tot,1.4)){m.sp++;const x=m.w.x+R(-1.6,1.6),y=m.w.y+R(-1,1);floats.push({x,y,vx:R(-2.6,2.6),vy:R(-1,1.4),t:0,ph:R(9),slow:1});explode(x,y,.5,HOT)}
    if(R()<w*5)part({x:m.w.x+R(-1.3,1.3),y:m.w.y+R(-.6,.6),vx:R(-.5,.5),vy:R(-.3,1),l:R(.6,1.3),s0:.3,s1:.9,c:R()<.5?HOT:hex('#4a3230'),k:0,a:.5});
    if(tick('w',w,Math.max(4.4,6.4-LV.ch*.2),4))wv(['swarm','vee','rocks','stingers','divers','cross'][m.i++%6]);
    if(crew.length&&Math.hypot(px-p.x,py-p.y)<2.1){m.dl=(m.dl||0)-w;if(m.dl<=0){m.dl=.11;const c=crew.shift();zips.push({x:c.x,y:c.y,t:0,ph:c.ph});m.saved++;m.cs=(m.cs||0)+1;sfx('gem',m.cs*2);charge(.03);hudC();if(!crew.length){pop(p.x,p.y,m.cs>2?m.cs+' safe! Bonus':m.cs+' safe!');sfx('crew');drop(p.x,p.y+1.5,m.cs*m.cs);ring(p.x,p.y,MINT,3,.6);m.cs=0}}}
    if(m.t>2.5)once('a',()=>say('noor','Catch them, then fly close to my lifeboat to drop them off.'));if(m.D-m.t<15)once('b',()=>{say('noor','The wreck will blow in fifteen seconds!');sfx('alarm')});
    const left=m.tot-m.sp+floats.filter(f=>!f.lost).length+crew.length;
    if(m.saved+left<m.q)missionFail('Too few made it',m.saved+' of '+m.q+' reached the lifeboat.');
    else if(m.t>m.D||(!left&&m.sp>=m.tot&&!zips.length)){explode(m.w.x,m.w.y,3,HOT);explode(m.w.x+1,m.w.y-1,2.4,GOLD);shatter(m.w.x,m.w.y,30,.4,10);wflash=3;shake=1.4;if(m.saved+crew.length>=m.q){m.saved+=crew.length;nextLeg(['noor','Everyone is warm and safe. Thank you.'])}else missionFail('Too few made it',m.saved+' of '+m.q+' reached the lifeboat.')}},
  hud:()=>({n:mi.saved+' of '+mi.q+' saved',v:clamp(mi.saved/mi.q),c:'ok',t:'Blows in '+Math.max(0,Math.ceil(mi.D-mi.t))+' s'}),
  revive(){mi.D=Math.max(mi.D,mi.t+22);mi.tot+=5},aim(){const f=floats.filter(f=>!f.lost&&f.t>.3).sort((a,b)=>a.y-b.y)[0];if(crew.length>=4||(crew.length&&!f))return{x:mi.pod.x,y:mi.pod.y+1,k:.5};return f?{x:f.x,y:f.y,k:.3}:null}},

 hole:{n:'Black hole',win:()=>'You escaped',goal:()=>'Stay above the black hole until your warp drive is full.',s2:()=>'Catch 10 energy cells',l2:()=>(mi.cg||0)+' of 10 cells',ok2:()=>mi.cg>=10,brief:[['zoya','Your warp drive needs a minute to charge, and that black hole is climbing. Energy cells push it back.'],['zoya','This one is bigger. Grab the blue cells or it will reach you.'],['raka','I left you a present. It is very heavy. Goodbye!']],
  start(){mi.hy=-PH-1.6;mi.ch=0;mi.cg=0;mi.hv=0;mi.i=0;mi.nk=.75},floor:()=>Math.max(-PH+1.1,mi.hy+.5),
  up(w){const m=mi;m.ch=Math.min(1,m.ch+w/54);const rise=.21+LV.ch*.012;m.hv*=Math.exp(-w*3);m.hy+=(rise*(m.hy<-PH?2.2:1)-m.hv)*w;m.hy=Math.max(m.hy,-PH-1.2);const cy=m.hy-3.4;
    const pull=(o,k)=>{const dy=o.y-cy,dx=o.x,d=Math.hypot(dx,dy)||1,g=k*26/(d*d*.35+4)*w;if('vx'in o&&!o.path){o.vx-=dx/d*g;o.vy-=dy/d*g}else{o.x-=dx/d*g*.5;o.y-=dy/d*g*.5}return d};
    for(const b of EB)if(pull(b,1.5)<3.2)b.t=99;for(const g of gems)if(!g.p2)pull(g,1);
    for(const e of foes){if(e.k==='spinner'||e.k==='stinger')continue;if(pull(e,.55)<3.3){part({x:e.x,y:e.y,l:.4,s0:.8,c:HOT,k:0,hdr:2});e.gone=1}}
    for(const f of floats)if(pull(f,.4)<3.2)f.y=-99;
    if(tick('cell',w,3.4,2.2))cells.push({x:R(-PW*.85,PW*.85),y:PH+1,vx:0,vy:-R(2.4,3.1),t:0,ph:R(9)});
    if(tick('w',w,Math.max(3.8,5.4-LV.ch*.2),2.4))wv(['rocks','swarm','snake','rocks','vee','stingers','cross'][m.i++%7]);if(tick('c',w,18,7))foe('cage',R(-PW*.6,PW*.6),PH+1,{vy:-1.2,q:.6});
    if(R()<w*30){const a=R(TAU);part({x:R(-PW,PW),y:m.hy+R(1,6),vx:R(-1,1),vy:-R(3,7),l:.6,s0:.05,c:HOT,k:3,str:.09,hdr:2.2})}
    if(m.hy>-PH+3)once('a',()=>say('zoya','It is climbing! Catch the blue cells to push it down.'));if(m.ch>.8)once('b',()=>say('zoya','Eighty percent. Almost there!'));
    if(py<m.hy+1.5){sfx('alarm');shake=Math.max(shake,.35)}if(py<m.hy+.75&&inv<=0){hurt(22,px,py-1);ty=m.hy+3}
    if(m.hy>-PH*.04)missionFail('Swallowed','The black hole reached you before the warp drive was full.');
    if(m.ch>=1){nextLeg(['zoya','Warp drive full. Jump!'])}},
  got(c){mi.cg++;mi.hv+=3.1;mi.ch=Math.min(1,mi.ch+.012);ring(c.x,c.y,BOLT,3,.5);burst(c.x,c.y,18,6,BOLT);shock(px,mi.hy+1,.7);ripple(0,mi.hy,1.6);sfx('pick');charge(.05);pop(px,py,'Pushed back!')},
  hud:()=>({n:'Warp drive',v:mi.ch,c:'cy',t:mi.cg+' of 10 cells'}),revive(){mi.hy=-PH-.5},aim(){const c=cells.filter(c=>c.y>mi.hy+1).sort((a,b)=>a.y-b.y)[0];return c?{x:c.x,y:clamp(c.y,mi.hy+2.5,PH*.2),k:.35}:{x:0,y:Math.max(-PH*.4,mi.hy+3.5),k:.12}}}
};
function missionReset(){mi={k:LV?LV.mis:'assault',t:0,tk:{},lines:[]};ally=null;cells=[];rows=[];zips=[];sayQ=[];spd=2.2;flightReset();if(LV&&MIS[LV.mis].pre)MIS[LV.mis].pre()}
function missionUp(w){
  if(st==='title'||st==='play'&&phase!=='clear'){mi.t+=w;if(mi.done)legUp(w);else MIS[LV.mis].up(w);elemUp(w)}windUp(w);capsUp(w);supUp(w);
  if(phase==='clear'&&LV.mis==='run')spd=20;
  for(const l of mi.lines)l.t-=w;mi.lines=mi.lines.filter(l=>l.t>0);if(ally)ally.fl=Math.max(0,ally.fl-w*5);
  for(const c of cells){c.t+=w;c.x+=c.vx*w;c.y+=c.vy*w;const d=Math.hypot(px-c.x,py-c.y);if(shipA>0&&d<2){c.x+=(px-c.x)*w*5;c.y+=(py-c.y)*w*5}if(shipA>0&&d<.85){c.gone=1;MIS[LV.mis].got(c)}if(c.y<(mi.hy||-PH-1))c.gone=1}cells=cells.filter(c=>!c.gone);
  for(const z of zips){z.t+=w*3.2;if(z.t>=1&&mi.pod)ring(mi.pod.x,mi.pod.y,MINT,1.4,.25)}zips=zips.filter(z=>z.t<1);
}

/* ---------------- drawing ---------------- */
const SHEAR=new Float32Array([1,0,0,0,0,1,0,0,-.20,.46,1,0,0,0,0,1]);
const RAKA={hull:hex('#262a34'),acc:hex('#ff1f36'),eng:hex('#ff5a3a')};
function holeAt(){return LV.mis==='hole'&&mi.hy!=null&&st!=='hangar'&&!demo?{x:0,y:mi.hy-3.1,r:2.55*(phase==='clear'?Math.max(.01,1-phT*.8):1)}:null}
function drawPlaces(C,sys,DE,DD){ // behind the fight
  if(mi.gate!=null){const y=mi.gate,o=mi.out||0;sprite(0,y,3.4,3.4,0,MINT,.45,0);for(let i=0;i<4;i++)sprite(0,y,(1.0+i*.34)*1.35,(1.0+i*.34)*1.35,time*(1.2-i*.2)*(i%2?-1:1),i%2?MINT:BOLT,.55,5,1,1.6);sprite(0,y,1.7+o*2,1.7+o*2,0,WHITE,.5+o,0,1,1.5);flush(C)}
  DE();meshSetup(C,sys);if(LV.mis!=='dark'){drawTraffic(C,sys);gl.clear(gl.DEPTH_BUFFER_BIT)}
  if(mi.gate!=null)mesh('gate',M4.of(M4.t(0,mi.gate,-1),M4.rx(-.35),M4.rz(time*.25),M4.s(2.0)),{thr:1});
  if(ally&&ally.k==='station'&&ally.hp>0)mesh('station',M4.of(M4.t(ally.x,ally.y,-1.2),M4.rx(-.05)),{thr:.4+.8*Math.max(clamp((mi.cn||0)/26),mi.beam?2:0),fl:ally.fl*.12});
  if(mi.w&&phase!=='clear'){const g=.7+mi.w.s*1.1,r=mi.w.s*.35;mesh('deckA',M4.of(M4.t(mi.w.x-g*1.25,mi.w.y+.2,-5),M4.rz(1.35+r),M4.rx(.35+Math.sin(time*.3)*.1),SHEAR,M4.s(.50)),{tone:.42});mesh('deckN',M4.of(M4.t(mi.w.x+g*1.35,mi.w.y-.1,-5),M4.rz(-1.75-r*1.3),M4.rx(-.3+Math.sin(time*.26)*.1),SHEAR,M4.s(.50)),{tone:.55})}
  if(boss&&boss.k==='dread'){theirs();const Lc=sys.lightL.map(v=>v*.92);P.mesh.v3('uHull',sys.foeL[0].map(v=>v*1.5+.012)).v3('uLc',Lc.map(v=>v*.26));const fl=Math.max(boss.fl||0,0);['deckS','deckA','deckB','deckA','deckN'].forEach((k,i)=>{const y=boss.oy+i*6.8;if(Math.abs(y)<PH+5)mesh(k,M4.of(M4.t(boss.x,y-.25,-3),SHEAR),{thr:.7,fl:fl*.5,dm:(1-clamp(boss.hp/boss.max))*.5,pan:1.1,tone:.50})});P.mesh.v3('uLc',Lc)}
  DD();if(boss&&boss.k==='dread')for(const x of[-1.7,-.56,.56,1.7]){const y=boss.oy-3.5;if(y>-PH-3){sprite(x,y,.55,.45,0,sys.foeL[2],1,0,1,1.8);line(C,x,y,-Math.PI/2,2.4+Math.sin(time*37+x)*.3,.30,sys.foeL[2],.8,0,8)}}
}
function drawFriends(C){ // with the ships
  mine();const a=ally;
  if(a&&a.k==='haven'&&!a.gone&&a.hp>0){const k=1-clamp(mi.out||0)*.9;mesh('haven',M4.of(M4.t(a.x,a.y,-1.5),TILT,M4.rz(Math.PI/2-a.rl*.35),M4.rx(a.rl),M4.s(k)),{thr:.8+(mi.out||0),fl:a.fl*.16})}
  if(mi.pod&&st!=='win')mesh('pod',M4.of(M4.t(mi.pod.x,mi.pod.y,.05),M4.rx(-.35),M4.rz(time*.3),M4.s(1.15)),{thr:.7});
  for(const c of cells)mesh('cell',M4.of(M4.t(c.x,c.y,.2),M4.rz(time*1.4+c.ph),M4.rx(time*2+c.ph),M4.s(1.25)),{thr:.6});
  for(const z of zips){const q=z.t*z.t*(3-2*z.t);astro(lerp(z.x,mi.pod.x,q),lerp(z.y,mi.pod.y,q),z.t*6,.54*(1-q*.5),1,time*4+z.ph,.5)}
  for(const o of rows){if(o.y>PH+2.5)continue;if(o.ty==='hoop'){if(!o.hit)mesh('hoop',M4.of(M4.t(o.g,o.y,0),M4.rx(-1.02),M4.rz(time*1.6),M4.s(1.12)),{});continue}
    for(const q of o.it)mesh('rock'+q.mi,M4.of(M4.t(q.x,o.y+q.dy,-.1),M4.rx(q.a),M4.ry(q.a*.7),M4.s(q.z)),{});
    if(o.gx!=null&&!o.it.length){theirs();for(const s of[1,-1])mesh('pylon',M4.of(M4.t(o.gx+s*(o.gw+.12),o.y,.1),M4.rx(-.3),M4.s(.72)),{thr:.6+.4*Math.sin(time*20)});mine()}}
}
function drawLights(C,sys){ // beams, shields and light on top
  const shot=sys.shotL;
  for(const o of rows){if(o.gx==null||o.it&&o.it.length||o.ty==='hoop'||o.y>PH+2)continue;const L=viewW()/2+1;for(const s of[1,-1]){const x0=o.gx+s*(o.gw+.3),l=L-Math.abs(x0)*Math.sign(x0*s);if(l>0)line(C,x0,o.y,s>0?0:Math.PI,l,.26,shot,1,2,10);sprite(o.gx+s*(o.gw+.1),o.y,.7,.7,0,shot,.7,0,1,1.4)}}
  for(const o of rows)if(o.ty==='hoop'&&!o.hit){sprite(o.g,o.y,1.5,.95,0,GOLD,.30,0)}
  for(const c of cells){const q=(time*1.2+c.ph)%1;sprite(c.x,c.y,1.1,1.1,0,BOLT,.5,0);sprite(c.x,c.y,.5+q*.9,.5+q*.9,0,BOLT,(1-q)*.8,2,1,1.4)}
  for(const l of mi.lines)line(C,l.x,l.y,l.a,30,.05,shot,.5+.4*Math.sin(time*50),1);
  if(mi.pod&&st!=='win'){const n=crew.length,q=(time*.8)%1;sprite(mi.pod.x,mi.pod.y,1.9,1.9,time*.5,MINT,n?.75:.28,5,1,1.4);if(n)sprite(mi.pod.x,mi.pod.y,1+q*1.6,1+q*1.6,0,MINT,(1-q)*.8,2,1,1.5)}
  if(ally&&ally.k==='haven'&&!ally.gone&&ally.hp>0&&!mi.gate){for(const s of[1,-1])sprite(ally.x+.24*s,ally.y-1.75,.34,.75,0,HOT,.8,0,1,1.7);if(ally.fl>.02)sprite(ally.x,ally.y,1.55,2.35,0,BOLT,ally.fl*.8,6,1,1.3)}
  if(ally&&ally.k==='station'&&ally.hp>0){const p=[],h=ally.hp/100,c=h<.35?RED:MINT;for(let i=0;i<=30;i++){const a=Math.PI/2+(i/30-.5)*1.3;p.push([ally.x+Math.cos(a)*9.55,ally.y+Math.sin(a)*9.55,.06+ally.fl*.10,...c,.30+.35*h+ally.fl*.6,i*.4])}ribbon(C,p,1,time);if(mi.beam){const q=Math.min(1,mi.beam*5)*Math.min(1,(1.7-mi.beam)*8);line(C,mi.bx,-PH+2.6,Math.PI/2,2*PH,1.25*q,BOLT,1,2,30);sprite(mi.bx,-PH+2.7,2.2*q,1.5*q,0,BOLT,1,0,1,1.8)}else if((mi.cn||0)>8)sprite(ally.x,ally.y+10.1,.3+mi.cn*.03,.3+mi.cn*.03,0,BOLT,.8,0,1,1.6)}
}
function darkness(){return LV&&LV.mis==='dark'&&st!=='hangar'&&st!=='title'?.95*clamp(T*1.1-.3)*(1-.75*diveK())*(1-(mi.fl||0)*.75)*(phase==='clear'?clamp(1-phT*1.5):1)*(1-warpK):0}

/* ---------------- icons ---------------- */
const MI_ICO={patrol:'M7 8c-2.500 0-4.500 1.800-4.500 4S4.500 16 7 16c4 0 6-8 10-8 2.500 0 4.500 1.800 4.500 4S19.500 16 17 16c-4 0-6-8-10-8z',assault:'M12 3l3 7h6l-5 4.500 2 7-6-4-6 4 2-7L3 10h6z',escort:'M12 3c3 2 4 5 4 8v7H8v-7c0-3 1-6 4-8zM8 13l-4 4v3l4-2M16 13l4 4v3l-4-2M12 8.500v5M9.500 11h5',run:'M4 20L11 4M20 20L13 4M12 20v-3M12 13v-2M12 7.500V6',duel:'M4 4l11 11M20 4L9 15M13 17l4-4M7 13l4 4M4 20l4-4M20 20l-4-4',boss:'M5 11a7 7 0 0 1 14 0v4l-3 2v3H8v-3l-3-2zM9 12.500h.01M15 12.500h.01',hold:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5',mayday:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5.600 5.600l3.600 3.600M14.800 14.800l3.600 3.600M18.400 5.600l-3.600 3.600M9.200 14.800l-3.600 3.600',hole:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2.500 15.500c4 3.500 15 1 19-7',dark:'M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.500 9.500zM17 4v4M15 6h4',siege:'M3 13h18l-3 6H6zM7 13V9h6v4M13 10h6M9 9V5'};
const mico=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+MI_ICO[k]+'"/></svg>';

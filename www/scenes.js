/* Galaxy Hero: Space War, the short films. Your take off, landing with your flag, and Raka laughing at you.
   Every film can be skipped with a tap. Units: the view is always 10 high. */
let SC=null; // {k, t, shot, cut, dust, done, end}
const FILM={home:[1e9],off:[1.7,3.3,5.0],land:[6.2],lose:[2.9]};
const LINES={
  off:[['pl1','Strapped in. Systems green. Let’s fly.'],['pl2','Engines hot. Time to go to work.'],['pl3','Okay Robin, I’m ready. Lift off!'],['pl4','One more planet. Let’s bring them home.']],
  foe:[['rl1','All fighters, launch! Do not let them land!'],['rl2','There you are. Burn them out of my sky!'],['rl3','Nobody takes my planet. Attack!'],['rl4','You again? This time, you will not get away!']],
  land:[['pw1','This planet is free!'],['pw2','The flag is up. We did it!'],['pw3','One more world for our side!'],['pw4','Sorry, Raka. This one is ours now.']],
  lose:[['rt1','Is that all you have? Go home, little pilot.'],['rt2','Too slow! Come back when you learn to fly.'],['rt3','Look at you burn! Come back, if you dare.'],['rt4','My planet. My sky. And you just lost.'],['rt5','I was not even trying!']],
  fail:[['rt6','You could not protect them. How sad.']]
};
const ME='<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="14" fill="#1d5f86"/><path d="M8 48c1-9 8-12 16-12s15 3 16 12z" fill="#ff5a1f"/><circle cx="24" cy="22" r="14" fill="#fff1da"/><rect x="13" y="14" width="22" height="16" rx="8" fill="#e8902c"/><path d="M17 20c1-2.500 3-3.500 6-3.600" stroke="#ffe2b0" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>';

/* ---------------- models only used here ---------------- */
function buildProps(out){
  const W=hex('#f4f1ea'),D=hex('#39404c'),DD=hex('#14171e'),K=hex('#0b0d12'),G=hex('#aab3bf'),O=hex('#ff6a2b'),R=hex('#e8202f'),RL=hex('#ff2a3c'),LAMP=hex('#ffe9b0'),CY=hex('#7fe8ff'),ST=hex('#4a5160'),BN=hex('#d8d2c4');
  let m=new Mesh();for(const[x,y]of[[.42,0],[-.34,.26],[-.34,-.26]]){m.bar(x,y,x+.02,y*1.12,-.16,.022,.022,G,0);m.at(M4.t(x,y*1.02,-.15)).box(.018,.018,.10,ST,0);m.at(M4.t(x,y*1.06,-.262),M4.s(.062,.062,.02)).ball(D,0,12)}out.legs=m;
  m=new Mesh();m.at(M4.rz(Math.PI/2)).lathe([[1.62,0],[1.62,.022],[0,.026],[-.03,0]],10,G,0);m.at(M4.t(0,1.65,0),M4.s(.052)).ball(LAMP,3,10);out.pole=m;
  /* Raka, chest up. +z looks at the viewer, y is up */
  m=new Mesh();
  m.at(M4.t(0,-1.02,-.06),M4.s(1,.62,.46)).ball(DD,0,26);m.at(M4.t(0,-1.9,-.10)).slab([[-.92,.95],[.92,.95],[.74,-1.2],[-.74,-1.2]],.36,DD,0,.9);m.at(M4.t(0,-1.95,.27)).slab([[-.13,.9],[.13,.9],[.20,-1.1],[-.20,-1.1]],.03,R,0,.9);for(const s of[1,-1])m.at(M4.t(.86*s,-1.75,-.34),M4.rz(.10*s)).slab([[-.34,1.15],[.24,1.0],[.42,-1.5],[-.50,-1.5]],.06,hex('#5e0d18'),0,.92);
  for(const s of[1,-1]){m.at(M4.t(.78*s,-.66,-.04),M4.rz(-.28*s),M4.s(.46,.30,.42)).ball(D,0,22);m.at(M4.t(.80*s,-.60,.0),M4.rz(-.28*s),M4.s(.36,.28,.40)).ball(R,0,22);
    for(const[a,l]of[[.9,.34],[.45,.28],[.05,.22]])m.at(M4.t(.80*s,-.56,-.06),M4.rz(s>0?a:Math.PI-a),M4.t(.30,0,0)).lathe([[l,0],[0,.075],[-.06,0]],10,BN,0);
    m.at(M4.t(.42*s,-.86,.36),M4.rz(.5*s),M4.s(.30,.05,.06)).ball(ST,0,14);m.at(M4.t(.36*s,-1.10,.36),M4.rz(.4*s),M4.s(.28,.05,.06)).ball(ST,0,14)}
  m.at(M4.t(0,-.92,.40),M4.s(.105,.105,.06)).ball(RL,3,16);m.at(M4.t(0,-.92,.385)).tube(.135,.028,G,0,22,8);
  m.at(M4.t(0,-.56,-.10),M4.rx(Math.PI/2)).tube(.36,.13,K,0,30,10);out.rakaB=m;
  m=new Mesh(); // helmet
  m.at(M4.t(0,.10,-.02),M4.s(.50,.55,.52)).ball(DD,0,30);
  m.at(M4.t(0,.16,.05),M4.s(.475,.42,.49)).ball(D,0,30);
  m.at(M4.t(0,.40,.02),M4.ry(-Math.PI/2)).slab([[.52,-.20],[.40,.10],[.08,.36],[-.30,.34],[-.58,.02],[-.34,.02],[-.02,.16],[.30,-.02]],.045,R,0,.86);
  for(const s of[1,-1]){m.at(M4.t(.225*s,.085,.485),M4.ry(.42*s),M4.rz(.32*s)).slab([[-.20*s,-.035],[.19*s,-.055],[.21*s,.045],[-.06*s,.062]].map(p=>p),.028,RL,3,.86);
    m.at(M4.t(.22*s,.165,.50),M4.ry(.42*s),M4.rz(.36*s)).slab([[-.23,-.035],[.24,-.035],[.22,.035],[-.20,.045]],.055,K,0,.8);
    {const H=q=>[(.40+Math.sin(q*1.75)*.40)*s,.26+q*q*.74+q*.10,-.10-.10*q],n=16;for(let i=0;i<n;i++){const a=H(i/n),b=H((i+1)/n),r=q=>.125*Math.pow(1-q,.75)+.004,d=Math.hypot(b[0]-a[0],b[1]-a[1]);m.at(M4.t(a[0],a[1],a[2]),M4.rz(Math.atan2(b[1]-a[1],b[0]-a[0]))).lathe([[d+.012,r((i+1)/n)],[-.004,r(i/n)]],14,i>10?R:i%5===4?ST:BN,0)}}
    m.at(M4.t(.40*s,-.12,.26),M4.ry(.75*s),M4.s(.13,.23,.08)).ball(ST,0,14)}
  m.at(M4.t(0,-.05,.50),M4.rx(.2)).slab([[-.05,-.12],[.05,-.12],[.075,.13],[-.075,.13]],.05,ST,0,.7);
  m.at(M4.t(0,-.27,.20),M4.s(.29,.19,.27)).ball(K,0,18);m.at(M4.t(0,-.30,.36),M4.s(.17,.09,.06)).ball(hex('#7a0a12'),3,14);
  for(let i=-3;i<4;i++)m.at(M4.t(i*.070,-.205-.004*i*i,.445-.012*i*i),M4.s(.027,.045,.022)).ball(BN,0,8);out.rakaH=m;
  m=new Mesh(); // jaw, hinge at the origin
  m.at(M4.t(0,-.15,.28),M4.rx(-.12)).slab([[-.30,.09],[-.25,-.08],[-.13,-.17],[.13,-.17],[.25,-.08],[.30,.09]],.13,ST,0,.74);
  m.at(M4.t(0,-.19,.40)).slab([[-.13,.07],[-.10,-.08],[.10,-.08],[.13,.07]],.045,R,0,.7);for(let i=-3;i<4;i++)m.at(M4.t(i*.066,-.045,.385-.012*i*i),M4.s(.025,.045,.022)).ball(BN,0,8);
  for(const s of[1,-1])m.at(M4.t(.30*s,-.06,.10)).box(.035,.075,.20,D,0);out.rakaJ=m;
  /* raider tower with a pad arm */
  m=new Mesh();m.at().slab([[-.30,0],[.30,0],[.17,1.5],[-.17,1.5]],.24,DD,0,.8);m.at(M4.t(0,1.62,0)).box(.27,.14,.25,D,0);m.at(M4.t(0,1.63,.255)).box(.21,.045,.012,RL,3);m.at(M4.t(0,1.98,0)).box(.014,.24,.014,G,0);m.at(M4.t(0,2.24,0),M4.s(.05)).ball(RL,5,10);for(let i=0;i<4;i++)m.at(M4.t(0,.25+i*.30,.245)).box(.11-.012*i,.030,.01,i%2?LAMP:RL,3);m.at(M4.t(.42,.85,0)).box(.30,.045,.12,D,0);m.at(M4.t(.70,.90,.10),M4.s(.035)).ball(RL,5,8);out.tower=m;
  /* cockpit: seat behind, dash in front */
  m=new Mesh();m.at(M4.t(0,-.05,-.55)).slab([[-.62,-1.3],[.62,-1.3],[.60,.35],[.42,.95],[-.42,.95],[-.60,.35]],.15,DD,0,.86);m.at(M4.t(0,.62,-.38)).slab([[-.34,-.24],[.34,-.24],[.30,.26],[-.30,.26]],.07,D,0,.8);for(const s of[1,-1]){m.at(M4.t(.40*s,-.50,-.36)).box(.07,.62,.05,O,0);m.at(M4.t(1.10*s,-.95,-.20),M4.rz(.10*s)).box(.42,.36,.42,DD,0);for(let i=0;i<5;i++)for(let j=0;j<2;j++)m.at(M4.t((.82+i*.125)*s,-.70+.012*i-j*.15,.235),M4.s(.030)).ball([CY,LAMP,O,hex('#36ff9a'),CY][(i+j*2)%5],(i+j)%3===1?5:3,8)}out.seat=m;
  m=new Mesh();m.at().slab([[-2.1,-.75],[2.1,-.75],[1.95,.10],[1.05,.36],[-1.05,.36],[-1.95,.10]],.16,DD,0,.95);for(const[x,w,h]of[[0,.44,.20],[-.88,.29,.16],[.88,.29,.16]]){m.at(M4.t(x,-.10,.155)).box(w+.035,h+.035,.012,ST,0);m.at(M4.t(x,-.10,.17)).box(w,h,.01,hex('#0d4a5c'),3)}for(let i=0;i<13;i++)m.at(M4.t(-1.2+i*.2,-.44,.17),M4.s(.036)).ball(i%4===1?O:i%3===0?hex('#36ff9a'):LAMP,i%4===2?5:3,8);out.dash=m;
  m=new Mesh();m.at(M4.t(0,-.55,0)).tube(2.62,.075,ST,0,64,8);m.at(M4.t(0,-.55,-.05)).tube(2.80,.13,DD,0,64,8);for(const s of[1,-1])m.at(M4.t(1.34*s,1.05,-.1),M4.rz(s*-.42)).box(.05,1.12,.05,ST,0);out.canopy=m;
}

/* ---------------- running a film ---------------- */
function film(k,end){Snd.hush();SC={k,t:0,shot:0,cut:0,dust:[],done:false,end,ev:{},x:LV.n*7.31%19,shk:0};const e=$('scene');e.dataset.k=k;$('scQ').classList.remove('on');$('scT').textContent='';document.body.classList.toggle('film',true);cap();return SC}
function cap(){const s=SC;if(!s)return;const c=s.k==='off'?[[LV.from.name,'Launch pad'],['',''],[LV.from.name,'Lift off']][s.shot]:s.k==='land'?[LV.to.name,'Landing']:['',''];$('scT').textContent=c[0];$('scS').textContent=c[1];const e=$('scC');e.classList.remove('on');void e.offsetWidth;if(c[0])e.classList.add('on')}
function speak(who,l){const e=$('scQ');e.innerHTML=(who==='me'?ME:WHO.raka.f)+'<div><b>'+(who==='me'?'You':'Raka')+'</b><span></span></div>';e.querySelector('span').textContent=l[1];e.classList.add('on');Snd.voice(l[0],who==='me'?1:1.15);SC.say=SC.t+((VOICES[l[0]]||[2.4])[0]);SC.who=who}
const once2=(k,t,f)=>{if(SC&&!SC.ev[k]&&SC.t>=t){SC.ev[k]=1;f()}};
function skip(){const s=SC;if(!s||s.done||s.t<.3)return;Snd.hush();wrap()}
function wrap(){const s=SC;if(!s||s.done)return;s.done=true;document.body.classList.remove('film');$('scC').classList.remove('on');if(s.k==='off'){$('scQ').classList.remove('on');SC=null}else if(s.k==='land'){if(s.t<4.3){s.t=Math.max(s.t,4.3);s.ev.land=s.ev.hop=s.ev.plant=1;s.dust=[]}$('scQ').classList.remove('on')}s.doneT=time;s.end()}
/* leave a film at once, for example when another level loads */
function cutFilm(){if(SC)Snd.hush();SC=null;document.body.classList.remove('film');$('scQ').classList.remove('on');$('scC').classList.remove('on')}
const dust=(x,y,n,v,c,o={})=>{for(let i=0;i<n;i++){const s=R()<.5?1:-1;SC.dust.push({x:x+R(-.3,.3),y,vx:s*R(.2,1)*v,vy:R(0,.45)*v*(o.up||1),t:0,l:R(.5,1.3)*(o.l||1),s0:R(.15,.35)*(o.z||1),s1:R(.6,1.4)*(o.z||1),c,a:o.a||.30,add:0,dr:1.6,g:0,...o.p})}};
const spark=(x,y,n,v,c,o={})=>{for(let i=0;i<n;i++){const a=R(TAU);SC.dust.push({x,y,vx:Math.cos(a)*R(v),vy:Math.sin(a)*R(v)+(o.up||0),t:0,l:R(.5,1.1)*(o.l||1),s0:R(.03,.07)*(o.z||1),s1:0,c,a:1,add:1,k:4,h:1.6,dr:.8,g:o.g==null?-2.4:o.g})}};
const lk=()=>LOOKS[(SC.k==='off'||SC.k==='home'?LV.from:LV.to).look],soil=()=>{const l=lk();return C2(l.t===3?l.cL[1]:l.t===2?l.cL[1]:l.cL[2],.55)};
function sceneUp(w){const s=SC;if(!s)return;s.t+=w;s.shk=Math.max(0,s.shk-w*1.6);const F=FILM[s.k],t=s.t;
  if(s.k==='off'&&!s.done){const n=F.findIndex(q=>t<q);if(n>=0&&n!==s.shot){s.shot=n;s.cut=t;s.dust=[];cap()}
    for(let i=0;i<4;i++)once2('f'+i,.10+i*.27,()=>Snd.foot(i));once2('hop',1.12,()=>Snd.hop());once2('hatch',1.40,()=>{Snd.hatch();s.shk=.12});
    once2('pit',1.78,()=>{Snd.beeps();speak('me',LINES.off[(LV.n*3+LV.ch)%4])});once2('ign',2.72,()=>{Snd.ignite();s.shk=.5});
    once2('up',3.34,()=>{Snd.lift();s.shk=.5});if(t>3.32&&t<4.5&&R()<w*70)dust(R(-.5,.5),GY+.05,1,3.2*(1-clamp((t-3.9)/.8)*.6),soil(),{z:1.1});
    if(t>=F[2]){wrap();return}}
  if(s.k==='land'){
    once2('retro',.05,()=>Snd.retro());if(t>.9&&t<2.0&&R()<w*70)dust(SX()+R(-.4,.4),GY+.02,1,3.0*clamp((t-.7)/.7),soil(),{z:1});once2('land',1.96,()=>{Snd.thud();s.shk=.42;dust(SX(),GY,22,2.6,soil(),{z:1})});
    once2('out',2.35,()=>{Snd.hatch()});once2('hop',2.45,()=>Snd.hop());once2('ft',2.98,()=>{Snd.foot(0);dust(SX()-1.0,GY-.1,4,.7,soil(),{z:.5})});for(let i=0;i<3;i++)once2('g'+i,3.12+i*.2,()=>Snd.foot(i));
    once2('plant',4.02,()=>{Snd.plant();s.shk=.34;dust(FX(),GY-.18,14,1.3,soil(),{z:.65});spark(FX(),GY-.12,14,2.2,GOLD,{up:1.4});Snd.fanfare()});once2('flap',4.16,()=>Snd.flap());once2('say',4.55,()=>speak('me',LINES.land[(LV.n*3+LV.ch)%4]));
    once2('cheer',4.75,()=>Snd.voice('cheer',crew.length?.8:.45));for(let i=0;i<5;i++)once2('w'+i,4.3+i*.42,()=>{const x=SX()+R(-2,1.6),y=R(1.4,3.4),c=[GOLD,MINT,CREAM,HOT,BOLT][i];spark(x,y,26,2.6,c,{z:1.2,l:1.3,g:-1.6});Snd.pop(.35)});
    if(s.say&&t>s.say+.5){$('scQ').classList.remove('on')}if(!s.done&&t>=F[0])wrap()}
  if(s.k==='lose'){
    once2('st',.02,()=>{Snd.static();Snd.sad()});once2('ha',.42,()=>{const q=['ha1','ha4','ha3'][(LV.n+(S.miss||0))%3];s.ha=[q,s.t];Snd.voice(q,1.15);s.len=VOICES[q][0]});
    once2('tt',.42+(s.len||2.5)+.12,()=>{const f=mi.fail&&!PAT,L=f?LINES.fail:LINES.lose;speak('raka',L[f?0:(LV.n*2+(S.miss||0)+(PAT?mi.i:0))%L.length])});
    if(s.say&&!s.ev.h2&&t>s.say+.55){s.ev.h2=1;s.ha=['ha2',s.t];Snd.voice('ha2',.8)}if(!s.done&&t>=F[0])wrap();if(R()<w*9)s.dust.push({x:R(-3,3),y:R(1,4),vx:R(-.3,.3),vy:-.4,t:0,l:R(1,2),s0:.02,s1:.02,c:HOT,a:.7,add:1,k:0,h:1.6,dr:0,g:0})}
  for(const p of s.dust){p.t+=w;const d=Math.exp(-p.dr*w);p.vx*=d;p.vy=p.vy*d+p.g*w;p.x+=p.vx*w;p.y+=p.vy*w}s.dust=s.dust.filter(p=>p.t<p.l)}

/* ---------------- drawing ---------------- */
const GY=-1.25,HZ0=.35;           // where feet stand, where the ground ends
const SX=()=>.62*kS(),FX=()=>-1.42*kS(),kS=()=>clamp(10*cssW/cssH/4.62,.9,1.35);
const EL=.42;                     // how far the camera looks down on parked things
const stand=(x,y,yaw,s,pit=0,rl=0)=>M4.of(M4.t(x,y,0),M4.rz(pit),M4.rx(-Math.PI/2+EL),M4.rz(yaw),M4.rx(rl),M4.s(s));
/* a person standing at (x, y feet). yaw 0 looks at you, + looks right. walk = phase or null, l and r = arm angles */
function man(x,y,sc,yaw,o={}){const ph=o.walk,sw=ph==null?0:Math.sin(ph),bob=ph==null?Math.sin(time*2.2+x*3)*.012:Math.abs(Math.cos(ph))*.05,B=M4.of(M4.t(x,y+(.72+bob+(o.up||0))*sc,o.z||0),M4.rz(o.lean||0),M4.ry(yaw),M4.rx(o.tip||0),M4.s(sc)),q={rim:o.rim,rw:.022,rs:2};mesh('astro',B,q);
  const limb=(px,py,a,f)=>mesh('limb',M4.of(B,M4.t(px,py,.02),M4.rz(a),M4.rx(f)),q);limb(.24,.02,o.r??.42,o.rf??-sw*.75);limb(-.24,.02,-(o.l??.42),o.lf??sw*.75);limb(.115,-.27,o.jump?.35:.10,o.jump?.7:sw*.75);limb(-.115,-.27,o.jump?-.35:-.10,o.jump?-.3:-sw*.75)}
const shade=(x,y,w,a=.55)=>sprite(x,y,w,w*.27,0,BLACK,a,0,0);
function landPass(pass,C,b,o){const l=LOOKS[b.look],sys=SYSTEMS[LV.sys],p=P.land.use();p.i('uPass',pass).i('uType',l.t).v4('uView',[C[0],C[1],2/C[2],2/C[3]]).v3('uC[0]',[].concat(...l.cL)).v3('uAtm',l.airL).v3('uGlow',l.glowL).v3('uLc',sys.lightL.map(v=>v*.95)).v3('uSunP',o.sun||[-1.6,3.3,.26]).f('uSeed',b.seed%23).f('uTime',time).f('uPx',2/C[3]/H).f('uHz',HZ0).f('uAir',l.t===4?.16:l.a).f('uDusk',o.dusk||0).f('uPar',o.par||0).v4('uPad',o.pad||[0,0,1,0]);tri()}
function flag(C,x,y,w,open,sys,k=1){const c=hex('#ff5a1f');gl.bindVertexArray(vao0);P.flag.use().v4('uCam',C).v4('uQ',[x,y,w,w*.62]).f('uTime',time).f('uOpen',open).f('uAspF',1.61).v3('uF',C2(c,1.0)).v3('uS',CREAM).v3('uLc',sys.lightL.map(v=>v*k));gl.drawArrays(gl.TRIANGLES,0,648)}
const setMesh=(C,sys,l,dusk=0)=>{meshSetup(C,sys);const a=l.airL,k=lerp(.95,.55,dusk);P.mesh.v4('uPt',[99,99,0,0]).v3('uLc',sys.lightL.map((v,i)=>v*k*lerp(1,[1,.55,.45][i],dusk))).v3('uSkyC',a.map((v,i)=>v*.55+.10+(dusk?[.16,.02,.02][i]:0)))};
function drawDust(C){for(const p of SC.dust){const q=p.t/p.l;if(p.k===4||p.k===0)sprite(p.x,p.y,p.k===4?p.s0*(1.6-q):p.s0,p.k===4?p.s0*(1.6-q):p.s0,p.t*3,p.c,p.a*(1-q),p.k,1,p.h);else sprite(p.x,p.y,lerp(p.s0,p.s1,q),lerp(p.s0,p.s1,q)*.72,0,p.c,p.a*Math.min(1,q*7)*(1-q),0,0)}flush(C)}
/* lift engines under the ship */
function belly(C,x,y,s,k){if(k<=.01)return;for(const q of[-.34,.36]){const X=x+q*s,L=(.55+.12*Math.sin(time*53+q*9))*k*s,p=[];for(let j=0;j<=7;j++){const u=j/7;p.push([X+Math.sin(time*31+j)*.01,y-u*L,.085*s*(1-u*.6),...C2(HOT,2.2),k*(1-u),u*L])}ribbon(C,p,0,time);sprite(X,y,.30*s,.22*s,0,HOT,.8*k,0,1,1.5)}}
function drawScene(){const s=SC,vh=10,vw=vh*cssW/cssH,sys=SYSTEMS[LV.sys],k=kS(),sh=RM?0:s.shk*s.shk*.8,sx=Math.sin(time*61)*sh*.35,sy=Math.sin(time*53)*sh*.35,t=s.t,DE=()=>{gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)},DD=()=>gl.disable(gl.DEPTH_TEST),I=S.skin,pn=skin().engL;
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.m||RT.f);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);DD();gl.depthMask(true);gl.clearDepth(1);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const pxs=vh/H,on2=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)};
  const to=LV.bodies[0],from=LV.bodies[1];let C;const cam2=(x,y,z=1)=>C=CAM=[x+sx,y+sy,2/vw*z,2/vh*z];
  if(s.k==='off'&&s.shot===1){ // in the cockpit
    const u=t-s.cut,ig=sstep(1.0,1.35,u);cam2(0,.15,lerp(1.0,1.10,clamp(u/1.6)));landPass(0,C,from,{});on2();if(to.tx)drawPlanet(C,to,vw*.24,2.7,.95*k,.75,pxs,sys);landPass(1,C,from,{par:u*.15});
    sprite(0,0,9,9,0,BLACK,.45,0,0);flush(C);const q=Math.min(k,1.12),Z=2.05*q,Y=-.35+Math.sin(time*57)*.012*ig;DE();setMesh(C,sys,LOOKS[from.look]);P.mesh.v3('uSkyC',[.20,.26,.30]);
    mesh('canopy',M4.of(M4.t(0,Y,-2),M4.s(q)),{tone:.8,pan:0});mesh('seat',M4.of(M4.t(0,Y,-1.2),M4.s(1.55*q)),{pan:0});const B=M4.of(M4.t(0,Y,0),M4.ry(Math.sin(time*.9)*.16-(.18*(1-ig))),M4.rx(.04-.10*ig),M4.s(Z));mesh('astro',B,{});const limb=(x,y,a,f)=>mesh('limb',M4.of(B,M4.t(x,y,.05),M4.rz(a),M4.rx(f)),{});limb(.24,.02,.55,-1.0-.25*ig);limb(-.24,.02,-.50,-1.0+.12*Math.sin(time*9)*(1-ig));
    mesh('dash',M4.of(M4.t(0,Y-1.42*q,2.2),M4.rx(-.30),M4.s(1.12*q)),{pan:0});DD();
    const g=(x,y,w2,c,a)=>sprite(x,y,w2,w2*.5,0,c,a,0,1,1.2);g(-.22*Z+Math.sin(time*2)*.03,Y+.42*Z,.34,BOLT,.35);g(.13*Z,Y+.27*Z,.42,HOT,.20+.5*ig);sprite(0,Y-1.10*q,3.4,1.0,0,BOLT,.16,0);sprite(0,Y-1.6*q,3.6,1.6,0,HOT,.30*ig,0,1,1.3);
    for(let i=0;i<3;i++){const w=(.5+i*.32)*q,y=Y-1.53*q+.02;const a=clamp((u-.2-i*.12)*5);line2(C,-.40*q,y+.10-i*.075,.8*q*(.35+.6*Math.abs(Math.sin(time*3+i*2))),BOLT,.75*a);line2(C,(-1.27)*q,y+.08-i*.065,.45*q*Math.abs(Math.sin(time*2.3+i)),MINT,.7*a);line2(C,(.73)*q,y+.08-i*.065,.45*q*ig,i===0?HOT:GOLD,.8*a)}
    const hud1=[];for(let i=0;i<=20;i++){const a=lerp(.5,Math.PI-.5,i/20);hud1.push([Math.cos(a)*1.75*q,Y+Math.sin(a)*1.55*q-.15,.012,...BOLT,.55*clamp(u*3),i])}ribbon(C,hud1,1,time);flush(C)}
  else if(s.k==='lose'){ // a call from the bridge
    const open=clamp(t*3.2),vy=s.done?lerp(.0,-1.15,sstep(0,1,time-s.doneT)):0;cam2(Math.sin(time*.4)*.08,vy-.0);on2();sprite(0,1.2,7,7,0,hex('#5a0f18'),.75,0,0);sprite(0,1.0,4.6,4.6,0,hex('#c02030'),.30,0);flush(C);
    if(to.tx)drawPlanet(C,to,.55*k,2.5,2.3*k,.42,pxs,sys);
    for(let i=0;i<4;i++){const q=(t*.16+i*.27+.1)%1,x=lerp(2.4,-2.2,q)*k,y=lerp(4.6,1.4,q)+i*.2;for(let j=0;j<6;j++)sprite(x+j*.09,y+j*.075,.14+j*.03,.14+j*.03,0,j?hex('#5a3028'):HOT,(j?.30:1)*(1-q)*(1-j*.13),0,j?0:1,1.5)}flush(C);
    DE();setMesh(C,sys,LOOKS[to.look],.8);P.mesh.v3('uSkyC',[.34,.10,.10]);for(const x of[-1,1])for(let i=0;i<2;i++)mesh('tower',M4.of(M4.t(x*(1.95+i*.85)*k,-3.1+i*.1,-4),M4.s(1.9,2.35,1)),{tone:.6});mesh('canopy',M4.of(M4.t(0,2.0,-5),M4.s(1.0*k)),{tone:.5});gl.clear(gl.DEPTH_BUFFER_BIT);
    let j=0,hd=0;if(s.ha){const M=HA[s.ha[0]]||[],a=t-s.ha[1];for(const m of M){const d=a-m;if(d>-.05&&d<.5){const e=d<0?(d+.05)*20:Math.exp(-d*8)*1.0;j=Math.max(j,e)}}if(a<(VOICES[s.ha[0]]||[2])[0])hd=.30}j=Math.max(j*.95,chat());s.hd=(s.hd||0)+(hd-(s.hd||0))*.12;const z=1.62*Math.min(k,1.25);
    DD();sprite(0,.35,3.6*z,3.6*z,0,RED,.22+.10*j,0);flush(C);DE();P.mesh.use();raka(Math.sin(time*.7)*.05,.35+j*.09,z,Math.sin(time*.6)*.14,j,s.hd);DD();drawDust(C);
    s.noise=Math.max(0,1-open)+(Math.sin(time*1.7)>.985?.5:0)}
  else{ // on the ground: take off and landing
    const home=s.k==='home',land=s.k==='land',b=land?to:from,oth=land?from:to,l=LOOKS[b.look],u=home?0:land?t:t<1.7?t:t-3.3+1.7;let X,Y,pit=0,by=0,main=.0,yaw,sc=1.22*k,cy=0,z=1,rl=0;
    if(home){X=.34*k;yaw=.50+Math.sin(time*.35)*.16;Y=GY+.36*sc+Math.sin(time*1.3)*.012;const sm=cssH<700?.35:0;cy=-1.05-sm;z=1.0+.02*Math.sin(time*.25)}
    else if(!land){X=.42*k;yaw=.50;const g=Math.max(0,u-1.75);const r=sstep(0,.75,g);Y=GY+.36*sc+r*.95+Math.max(0,g-.7)**2*7;by=g>0?clamp(g*8)*(1-clamp((g-.85)*3)):0;pit=sstep(.45,1.05,g)*.62;main=clamp((g-.62)*4);X+=Math.max(0,g-.7)**2*4.6;cy=Math.max(0,g-.75)**2*2.2;z=lerp(1.06,1,clamp(t/1.6));if(s.shot===0)z=lerp(1.0,1.07,t/1.7)}
    else{X=SX();yaw=.50+(1-sstep(0,2,t))*.4;const q=clamp(t/1.95),e=1-Math.pow(1-q,2.2);Y=lerp(6.2,GY+.36*sc,e);X+=(1-e)*1.9;pit=(1-sstep(.1,1.7,t))*.34;by=t<1.95?.55+.45*Math.sin(t*3):Math.max(0,1-(t-1.95)*6);cy=lerp(.9,0,sstep(.2,2,t));z=lerp(1,1.09,sstep(2,4.2,t));if(t>1.95)Y-=Math.exp(-(t-1.95)*7)*Math.sin((t-1.95)*22)*.09}
    if(s.done&&!home)cy=lerp(cy,-2.25-clamp((740-cssH)/100)*.75,sstep(0,.9,time-s.doneT));cam2(0,cy,z);
    const pad=land?[SX(),GY+.02,1.5*k,2+clamp((t-1.0)/1.2)]:[X>.42*k?.42*k:X,GY+.02,1.62*k,1];landPass(0,C,b,{});on2();if(oth.tx)drawPlanet(C,oth,vw*(land?.30:home?.27:.24),land?3.35:home?1.38:3.0,(land?.50:home?.74:.92)*k,.80,pxs,sys);landPass(1,C,b,{pad,par:Math.sin(t*.2)*.1});
    const near2=clamp(1-(Y-GY-.4)*.35);shade(X-(land?0:0),GY,1.55*k*lerp(1.3,1,near2),.62*near2);
    const old=!land&&LV.n>1,fx=land?FX():home?-1.72*k:-1.95*k,fy=GY-(home?-.10:.12);if(land||old)shade(fx+.05,fy,.34,.5);
    // people
    const P1=[];const mh=.60*k;
    if(home){const hi=Math.sin(time*.45)>.2,j=Math.max(0,Math.sin(time*.45-1.2))>.93?Math.abs(Math.sin(time*5))*.14:0;P1.push([X-1.18*k,GY-.34,.30+Math.sin(time*.5)*.25,{l:hi?2.5+Math.sin(time*7)*.34:.45,r:.45,up:j,s:.72}]);P1.push([X+1.02*k,GY+.30,-.75,{l:1.5+.10*Math.sin(time*9),r:1.6,lf:-1.0,rf:-1.1+.12*Math.sin(time*11),s:.46,crew:1}]);if(Math.sin(time*.9)>.1&&Math.random()<.5)spark(X+.78*k,GY+.62,2,1.3,GOLD,{up:.8,z:.7,l:.5,g:-3.5})}
    else if(!land){const x0=-vw/2-.35,xa=X-.95*k;if(s.shot===0){if(t<1.12){const q=clamp(t/1.1);P1.push([lerp(Math.max(x0,-2.9*k),xa,q),GY-.05,1.45,{walk:t*13}])}else{const q=clamp((t-1.12)/.34);if(q<1)P1.push([lerp(xa,X+.22*k,q),lerp(GY-.05,Y+.10*k,q)+Math.sin(q*Math.PI)*.75,1.2,{jump:1,l:2.3,r:2.3}])}}}
    else{const xs=X-1.0*k,xf=FX()+.36*k;if(t>2.42&&t<2.96){const q=(t-2.42)/.54;P1.push([lerp(X+.15,xs,q),lerp(Y+.1,GY-.12,q*q)+Math.sin(q*Math.PI)*.62,-1.1,{jump:1,l:2.2,r:2.2,pole:1}])}else if(t>=2.96&&t<3.62){const q=(t-2.96)/.66;P1.push([lerp(xs,xf,q),GY-.12,-1.4,{walk:t*13,pole:1}])}else if(t>=3.62){const q=clamp((t-3.62)/.40),d=sstep(4.35,4.7,t),j=d*Math.abs(Math.sin(time*4.4))*.13;P1.push([xf,GY-.12,lerp(-.95,.15,d),{l:d?lerp(1.0,2.55+Math.sin(time*9)*.3,d):lerp(2.5,1.0,q*q),r:d?lerp(1.0,.5,d):lerp(2.5,1.0,q*q),lf:d?0:-.4,rf:d?0:-.4,up:j,hold:1-d}])}
      const cn=Math.min(4,crew.length);for(let i=0;i<cn;i++){const g=t-3.55-i*.18;if(g<0)continue;const gx=X-.30*k+i*Math.min(.62*k,(vw/2/z-.30*k-X+.30*k)/Math.max(1,cn-1)),q=clamp(g/.5);P1.push([lerp(X,gx,q),lerp(Y,GY-.42-.10*(i%2),q*q)+Math.sin(q*Math.PI)*.6,0,{jump:q<1,l:q<1?2.2:2.5+Math.sin(time*8+i)*.35,r:q<1?2.2:2.5+Math.cos(time*8.6+i*2)*.35,up:q<1?0:Math.abs(Math.sin(time*4.2+i*1.3))*.22,s:.52,crew:1}])}}
    for(const p of P1)shade(p[0],Math.min(p[1],GY-.05+(p[3].crew?-.35:0)),.34*k,.5);flush(C);
    if(old){DE();setMesh(C,sys,l);mesh('pole',M4.of(M4.t(fx,fy+.05,-2),M4.s(.80*k)),{});DD();flag(C,fx+.02,fy+1.33*k,.70*k,1,sys,.85)}
    const M=stand(X,Y,yaw,sc,pit,rl);if(main>0||land&&t<1.7)jets(C,M,I,pn,land?.5*(1-t/1.7):main,land?.5:2.2,.15*k,time);belly(C,X,Y-.16*sc,sc,by);if(by>0)sprite(X,GY+.05,2.6*k,.8*k,0,HOT,.5*by*near2,0);flush(C);DE();setMesh(C,sys,l);if(by>.05)P.mesh.v4('uPt',[X,Y-.8,.6,by*1.4]).v3('uEng',HOT);
    const gear=home?1:land?sstep(.5,1.3,t):1-sstep(2.1,2.5,u);if(gear>.02)mesh('legs',M4.of(M,M4.s(1,1,gear)),{});mine();drawShip(I,M,{thr:Math.max(main,by*.6,.15),dm:land?worn()*.8:0,brk:land?brk:null,rim:RIMP,rs:2,rw:.03});
    if(land&&worn()>.12&&R()<.35)SC.dust.push({x:X-.4+R(-.2,.2),y:Y+.15,vx:R(-.1,.3),vy:R(.5,1),t:0,l:R(.8,1.5),s0:.10,s1:.5,c:hex('#2a2422'),a:.4*worn()+.12,add:0,dr:.4,g:0});
    P1.sort((a,b)=>b[1]-a[1]).forEach(([x,y,w,o])=>{const q=(o.s||.60)*k;if(o.pole&&!o.crew)mesh('pole',M4.of(M4.t(x-.10,y+.30*k,.3),M4.rz(.95),M4.s(.72*k)),{});man(x,y,q,w,{...o,z:.2+(GY-y),rim:o.crew?null:RIMP})});
    if(land&&t>=3.62){const q=clamp((t-3.62)/.40),py2=lerp(fy+.75,fy,q*q*q);mesh('pole',M4.of(M4.t(fx,py2,.3),M4.rz(lerp(-.10,0,q)+(t>4.02?Math.exp(-(t-4.02)*6)*Math.sin((t-4.02)*30)*.07:0)),M4.s(1.12*k)),{});DD();const op=1-Math.pow(1-clamp((t-4.08)/.6),3);if(op>0)flag(C,fx+.03*k,py2+1.80*k,1.30*k,op,sys,1.05)}
    DD();drawDust(C)}
  const near3=s.k==='off'?Math.min(...[0,...FILM.off].map(q=>Math.abs(t-q))):Math.min(t*2,9),fd=Math.min(1,near3/.13);
  post({time,slow:0,chr:s.noise?s.noise*2:0,gl:s.noise||0,fade:fadeK*(s.k==='lose'?1:sstep(0,1,fd)),flash:wflash*.4,sh:new Float32Array(16),fl:sys.lightL})}
const line2=(C,x,y,w,c,a)=>{if(w>.01)ribbon(C,[[x,y,.018,...c,a,0],[x+w,y,.018,...c,a,1]],1,time)};
/* how far a talking mouth is open right now */
const chat=()=>SC&&SC.who==='raka'&&SC.say>SC.t?.28+.72*Math.abs(Math.sin(time*13.5)*Math.sin(time*5.1+1)):0;
function raka(x,y,s,yaw,jaw,back){const br=Math.sin(time*2.1)*.012,B=M4.of(M4.t(x,y+br,0),M4.ry(yaw*.6),M4.s(s));mesh('rakaB',M4.of(B,M4.t(0,jaw*.035,0),M4.s(1+.02*jaw)),{pan:0,rim:[.75,.12,.10],rw:.03,rs:2});const Hd=M4.of(B,M4.t(0,-.02+jaw*.03,.02),M4.ry(yaw*.5),M4.rx(-back-jaw*.10+Math.sin(time*1.3)*.03),M4.rz(Math.sin(time*.9)*.04));mesh('rakaH',Hd,{pan:0,rim:[.75,.12,.10],rw:.03,rs:2});mesh('rakaJ',M4.of(Hd,M4.t(0,-.16,.06),M4.rx(.02+jaw*.62)),{pan:0})}

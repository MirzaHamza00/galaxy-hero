/* Galaxy Hero: Space War sound. Nothing is beeped out by code any more: every effect is a recording (sfx.js), the music is
   recorded (mus_*.js, fetched when needed) and the crew speak (voices.js, crew.js). This file plays and mixes them. */
const Snd=(()=>{
  let ac=null,out,soft,mus,musF,talk,dip,fx,bed,vox,on=true,off=null,mode=0,place='',one=null,timer=0;
  const vol={m:.40,f:.50,v:.25},B={},last={},lastV={},now=()=>off==null?ac.currentTime:off,live=()=>ac&&on&&(off!=null||ac.state==='running');
  const lv=v=>Math.pow(v/.8,1.6),c1=(v,a,b)=>Math.max(a,Math.min(b,v)),semi=n=>Math.pow(2,n/12),jit=a=>1+(Math.random()*2-1)*a;
  const buf=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
  function dec(s,f){let d=0;const ok=b=>{if(!d){d=1;f(b)}},no=()=>ok(null);try{const q=ac.decodeAudioData(buf(s),ok,no);if(q&&q.catch)q.catch(no)}catch(e){no()}}
  const gain=(v,to)=>{const g=ac.createGain();g.gain.value=v;g.connect(to);return g};

  /* ---- the mixing desk ---- */
  function desk(ctx){ac=ctx;const lim=ac.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=8;lim.ratio.value=14;lim.attack.value=.003;lim.release.value=.18;lim.connect(ac.destination);
    soft=ac.createBiquadFilter();soft.type='highshelf';soft.frequency.value=3200;soft.gain.value=-5;soft.connect(lim);out=gain(on?.86:0,soft);talk=gain(1,out);dip=gain(1,talk);musF=ac.createBiquadFilter();musF.type='lowpass';musF.frequency.value=19000;musF.Q.value=.3;musF.connect(dip);
    mus=gain(.68*lv(vol.m),musF);fx=gain(.80*lv(vol.f),out);bed=gain(.80*lv(vol.f),talk);vox=gain(1.0*lv(vol.v),out)}
  function init(){
    if(ac){if(ac.state==='suspended'&&!document.hidden&&!held)ac.resume();return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{desk(new A())}catch(e){ac=null;return}
    got();for(const k in VOICES)dec(VOICES[k][1],b=>{B['v_'+k]=b});timer=setInterval(pump,250);go()}
  function got(){if(!ac||got.d||typeof SFX==='undefined')return;got.d=1;for(const k in SFX)dec(SFX[k][1],b=>{B[k]=b})}
  let held=false;document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(!held)ac.resume()});

  /* ---- one effect ---- */
  let film=[];
  function play(n,v=1,r=1,p=0,at=0,dst){const b=B[n];if(!b)return null;const s=ac.createBufferSource(),g=ac.createGain(),t=now()+at;s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);let e=g;
    if(p&&ac.createStereoPanner){const q=ac.createStereoPanner();q.pan.value=c1(p,-1,1)*.65;g.connect(q);e=q}e.connect(dst||fx);s.start(t);return{s,g}}
  const any=(n,c)=>{let i=Math.floor(Math.random()*c);if(i===lastV[n])i=(i+1)%c;lastV[n]=i;return n+i};
  const E=(f,gap=0,id)=>(...a)=>{if(!live())return;if(gap){const t=now();if(t-(last[id]==null?-9:last[id])<gap)return;last[id]=t}try{f(...a)}catch(e){if(window.__MANUAL||window.__LOW)console.error('sound',e.message)}};
  const F=(...a)=>{const q=play(...a);if(q)film.push(q)}; // part of a film: stops when the film is skipped
  function duck(v,d){const t=now(),g=dip.gain;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,.02);g.setTargetAtTime(1,t+d,.35)}

  /* ---- loops: engine, beam, the place you are in ---- */
  const L={};
  function loop(id,n,v,r=1,tc=.12){let q=L[id];if(q&&q.n!==n){q.g.gain.setTargetAtTime(0,now(),.5);try{q.s.stop(now()+3)}catch(e){}q=L[id]=null}
    if(!q){if(v<=.001||!B[n])return;const s=ac.createBufferSource(),g=gain(0,id==='ray'?fx:bed),len=LOOPS[n];s.buffer=B[n];s.loop=true;s.loopStart=.1;s.loopEnd=.1+len;s.connect(g);s.start(now(),.1+(off==null?Math.random()*len*.9:0));q=L[id]={n,s,g,v:0,r:1}}
    if(Math.abs(q.v-v)>.012||v===0&&q.v){q.v=v;q.g.gain.setTargetAtTime(v,now(),tc)}if(Math.abs(q.r-r)>.012){q.r=r;q.s.playbackRate.setTargetAtTime(r,now(),tc)}}
  const BEDS=['bed_sea','bed_sea','bed_wind','bed_wind','bed_wind','bed_ice','bed_lava','bed_dust','bed_alien','bed_alien','bed_alien'];
  let rayT=-9;
  function fly(q){if(!live()||!B.bed_eng)return;const w=BEDS[plan.look]||'bed_wind';loop('ray','ray',now()-rayT<.13?.17:0,1,.03);
    loop('eng','bed_eng',q.play?(.05+.09*c1(q.thr,0,1.6))*(q.still?.35:1):0,.86+.34*c1(q.thr,0,1.6));loop('space','bed_space',q.play&&!q.low?.10:0,1,.6);loop('bed',w,q.home?.13:q.ground?.36:q.low?.26:0,1,.5)}

  /* ---- music ---- */
  const LEN={home:99,map:84,star:122.5,f1:97,f2:95,f3:105,f4:101,f5:73,b1:99,b2:64.5,win:20.57,lost:10.13839};
  const SRC={},DEC={},ask={};let cur=null,wish=null,plan={bat:'f1',boss:'b1',rate:1,look:2,title:1};
  function fetchT(k){if(SRC[k]||ask[k])return;ask[k]=1;const s=document.createElement('script');s.src='mus_'+k+'.js';s.onerror=()=>{s.remove();fetch('mus_'+k+'.js').then(r=>r.text()).then(t=>{const m=t.match(/','([^']+)'\)/);if(m)arrive2(k,m[1]);else ask[k]=0}).catch(()=>{ask[k]=0})};document.head.appendChild(s)}
  function arrive2(k,s){SRC[k]=s;if(ac&&(wish&&wish.k===k||!plan.title&&k===plan.bat))ready(k)}
  function ready(k){if(DEC[k]||!SRC[k]){if(!SRC[k])fetchT(k);return DEC[k]}if(ask[k]===2)return;ask[k]=2;dec(SRC[k],b=>{ask[k]=1;if(b)DEC[k]=b;if(wish&&wish.k===k&&b)start(wish)})}
  function drop2(){for(const k in DEC)if(!(cur&&cur.k===k)&&!(wish&&wish.k===k)&&!(mode>0&&k===plan.boss)&&!(mode===0&&!plan.title&&k===plan.bat))delete DEC[k]}
  function music(k,o={}){wish={k,once:false,fade:1.0,rate:1,v:1,...o};if(cur&&cur.k===k&&cur.once===wish.once&&!cur.end)return;if(DEC[k])start(wish);else ready(k)}
  function fadeOut(q,f){const t=now();q.end=1;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,f/3);for(const s of q.src)try{s.stop(t+f*1.8)}catch(e){}}
  function start(w){if(cur&&cur.k===w.k&&!cur.end&&cur.once===w.once)return;if(cur)fadeOut(cur,w.fade);const t=now()+.05,g=gain(0,mus);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(w.v,t+(w.once?.02:Math.min(1.8,w.fade)));cur={k:w.k,once:w.once,g,src:[],next:t,t0:t,rate:w.rate,b:DEC[w.k],n:0};pump();if(off==null)setTimeout(drop2,3000)}
  function pump(){if(!ac||!cur||cur.end)return;const t=now();if(cur.once&&cur.n){if(t>cur.t0+LEN[cur.k]-.6){fadeOut(cur,1);cur=null;go()}return}
    while(cur.next<t+(off==null?2.5:1e3)&&cur.n<9){const s=ac.createBufferSource();s.buffer=cur.b;s.playbackRate.value=cur.rate;s.connect(cur.g);s.start(cur.next);cur.src.push(s);if(cur.src.length>3)cur.src.shift();cur.next+=LEN[cur.k]/cur.rate;if(off==null)cur.n=1;else cur.n++;if(cur.once)break}}
  /* which piece belongs to this moment */
  function go(){if(!ac)return;if(cur&&cur.once&&!cur.end&&mode===0&&/scene|win|lose/.test(place))return;
    if(mode===2)music(plan.boss,{rate:plan.rate,fade:1.6,v:1.05});else if(mode===1)music(plan.bat,{rate:plan.rate,fade:1.8});
    else if(place==='title'||place===''&&plan.title)music('home',{fade:2,v:1});else if(place==='levels'||place==='hangar')music('map',{fade:2,v:1});else music('star',{fade:2.2,v:.9})}
  const BAT=['f1','f3','f4','f2','f5'],RATE=[1,.97,.94,.985,.955,1,.965];
  function track(p,mis,bk){if(mis==='title'){plan={...plan,title:1,look:p.look};fetchT('home');return}
    plan={title:0,look:p.look,bat:BAT[(p.n*2+(p.n/12|0))%5],boss:/dread|ace|golem|hive/.test(bk)?'b1':'b2',rate:RATE[(p.n*3+p.look)%7]};fetchT(plan.bat);fetchT('star');if(ac)ready(plan.bat)}
  function setMode(m){if(m===mode)return;mode=m;go();if(m===1){fetchT(plan.boss);fetchT('lost');if(off==null)setTimeout(()=>{if(mode===1&&ac)ready(plan.boss)},7000)}if(m===2)fetchT('win')}

  /* ---- people ---- */
  let voices=[],talkT=0,mine=0;
  function say2(b,v){if(!b||!live())return 0;const t=now(),s=ac.createBufferSource(),g=gain(v,vox);s.buffer=b;s.connect(g);s.start(t);voices.push({s,g});if(voices.length>4)voices.shift();
    talkT=Math.max(talkT,t+b.duration);const a=talk.gain;a.cancelScheduledValues(t);a.setTargetAtTime(.40,t,.06);a.setTargetAtTime(1,Math.max(t+.2,talkT-.2),.3);return b.duration}
  function hush(){mine++;if(!ac)return;const t=now();for(const q of[...voices,...film])try{q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,.05);q.s.stop(t+.3)}catch(e){}voices=[];film=[];talkT=0;talk.gain.cancelScheduledValues(t);talk.gain.setTargetAtTime(1,t,.1)}
  const voice=(k,v=1)=>say2(B['v_'+k],v*.76);
  /* a line over the radio. Gives its length, or 0 if that line was never recorded */
  function line(x){const c=typeof CREW!=='undefined'&&CREW[x];if(!c||!live()){S1.radio();return 0}for(const q of voices)try{q.g.gain.setTargetAtTime(0,now(),.04);q.s.stop(now()+.2)}catch(e){}voices=[];const id=++mine;dec(c[1],b=>{if(id===mine)say2(b,.76)});return c[0]}

  let pops=[];
  const S1={
    /* guns */
gun:E(k=>{if(k==='shell')play(any('shell',2),.26,jit(.05));else if(k==='needle')play(any('needle',3),.12,jit(.06));else if(k==='arc')play(any('arc',2),.13,jit(.06));else if(k==='phase')play(any('phase',2),.14,jit(.04));else play(any('pulse',4),.17,(k==='fan'?1.10:k==='hunter'?.90:1)*jit(.05))},.24,'s'),
    ray:E(()=>{rayT=now()}),
    miss:E(()=>play('miss',.22,jit(.08)),.25,'m'),zap:E(()=>play('zap',.20,jit(.08)),.16,'z'),
    efire:E((x=0)=>play(any('efire',2),.08,jit(.08),x),.30,'ef'),super:E(()=>{play('charge',.55);play('boom',.62,1.25,0,.10);play('up',.4,1,0,.25);duck(.5,.6)}),
    /* hits */
    tick:E(()=>play(any('tick',4),.07,jit(.10)),.15,'h'),
    pop:E((k=.4,x=0)=>{const t=now();pops=pops.filter(q=>t-q<.8);const q=Math.pow(.72,pops.length);pops.push(t);if(k>.62){play(any('big',2),(.46+.26*k)*Math.max(.5,q),.94*jit(.06),x);duck(.8,.15)}else play(any('pop',4),(.32+.34*k)*q,(1.08-.4*k)*jit(.06),x)},.09,'p'),
    boom:E(()=>{play('boom',.82,.95*jit(.04));duck(.5,.6)},.35,'b'),
    hurt:E(()=>{play(any('hurt',2),.72,jit(.05));duck(.5,.2)},.1,'hu'),tear:E(()=>{play('tear',.68,jit(.03));duck(.5,.3)}),
    shield:E(()=>play('shield',.6,jit(.04))),
    /* good things */
    gem:E((i=0)=>play(any('gem',2),.055,semi([0,0,2,2,4,4,5,7][Math.floor(i)%8]-1)*jit(.02)),.20,'g'),
    star:E((i=0)=>play('star',.36,semi([0,4,7][Math.floor(i)%3]-3))),hoop:E((i=0)=>play('hoop',.32,semi([0,2,4,7,9,12][Math.floor(i)%6]-5)),.05,'o'),
    crew:E(()=>play('crew',.34)),up:E(()=>play('up',.42),.1,'up'),pick:E(()=>play('pick',.50)),charge:E(()=>play('charge',.42)),repair:E(()=>play('repair',.60)),arrive:E(()=>play('arrive',.55)),
    /* danger */
    nova:E(()=>{play('nova',.85);duck(.4,1.6)}),laser:E(()=>play('laser',.32,.92*jit(.05)),.45,'l'),aim:E(()=>play('aim',.17,.9*jit(.05)),.35,'a'),dash:E(()=>play('dash',.32,jit(.08)),.16,'d'),
    warn:E(()=>{play('warn',.80);duck(.45,2.4)}),alarm:E(()=>play('alarm',.34),4,'al'),siren:E(()=>play('siren',.85),.5,'sr'),thunder:E(()=>play(any('thunder',2),.62,jit(.10))),warp:E(()=>{play('warp',.7);duck(.6,1.2)}),
    /* flying and the films */
    launch:E(()=>{play('launch',.62);duck(.7,.8)}),gust:E(()=>play('gust',.8)),
    foot:E((i=0)=>F('foot'+Math.floor(i)%4,.42,jit(.05)),.08,'ft'),hop:E(()=>F('hop',.42)),hatch:E(()=>F('hatch',.60)),beeps:E(()=>F('beeps',.55)),ignite:E(()=>F('ignite',.80)),lift:E(()=>F('lift',.95)),retro:E(()=>F('retro',.80)),
    thud:E(()=>F('thud',.90)),plant:E(()=>F('plant',.85)),flap:E(()=>F('flap',.42)),static:E(()=>F('static',.28)),
    fanfare:E(()=>music('win',{once:true,fade:.5,v:1.15})),sad:E(()=>music('lost',{once:true,fade:.4,v:1.0})),
    /* buttons */
    radio:E(()=>play('radio',.10)),click:E(()=>play('click',.42)),no:E(()=>play('no',.40)),lose:E(()=>play('lose',.6))
  };
  let sl=-1;
  return{...S1,init,got,mus:arrive2,track,mode:setMode,voice,hush,line,fly,
    hold(v){held=v;if(!ac)return;if(v)ac.suspend();else if(!document.hidden)ac.resume()},
    ui(p){if(p==='sheet')return;place=p;go()},
    set(v){on=v;if(out)out.gain.setTargetAtTime(v?.86:0,ac.currentTime,.05)},get on(){return on},
    mix(k,v){vol[k]=v;if(!ac)return;const g=lv(v);if(k==='m')mus.gain.setTargetAtTime(.68*g,now(),.04);if(k==='f'){fx.gain.setTargetAtTime(.80*g,now(),.04);bed.gain.setTargetAtTime(.80*g,now(),.04)}if(k==='v')vox.gain.setTargetAtTime(g,now(),.04)},
    slow(k){if(!musF||Math.abs(k-sl)<.01)return;sl=k;musF.frequency.setTargetAtTime(19000*Math.pow(.030,k),now(),.07)},
    get state(){return{mode,place,wish:wish&&wish.k,cur:cur&&cur.k,rate:cur&&cur.rate,plan,dec:Object.keys(DEC),fx:Object.keys(B).length,loops:Object.fromEntries(Object.entries(L).map(([k,q])=>[k,q?q.n+' '+q.v.toFixed(2):0]))}},
    /* checking the mix without speakers: a list of [time, what to do], played into a file */
    async bake(sec,ev,pre=[]){const o=new OfflineAudioContext(2,44100*sec,44100);off=0;desk(o);const w=(s,k,T)=>new Promise(r=>dec(s,b=>{T[k]=b;r()}));for(const k in SFX)await w(SFX[k][1],k,B);for(const k in VOICES)await w(VOICES[k][1],'v_'+k,B);for(const k of pre)await w(SRC[k],k,DEC);for(const[t,f]of ev){off=t;f(this)}const b=await o.startRendering();off=null;return b}
  }})();

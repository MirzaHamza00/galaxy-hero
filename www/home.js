/* Galaxy Hero: Space War, the home screen. Your ship on the pad of the last planet you freed, the next mission, your rank, the daily gift and the daily goals. */
const RANKS=['Cadet','Pilot','Sky Guard','Ace Pilot','Captain','Major','Commander','Star Hero','Legend'];
const rankNeed=r=>120+60*r,rankName=r=>RANKS[Math.min(RANKS.length-1,Math.floor(r/3))]+' '+(['I','II','III'][r%3]);
function homeInit(){S.rk=S.rk||0;S.rx=S.rx||0;S.gift=S.gift||{d:'',n:0};S.goals=S.goals||{d:'',g:[]};S.tot=S.tot||{kill:0,crew:0,boss:0};}
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
/* daily goals */
const GOALS={kill:{t:n=>'Destroy '+n+' raiders',q:[150,200,250],p:[25,30,40]},crew:{t:n=>'Rescue '+n+' crew members',q:[5,8,10],p:[25,35,45]},boss:{t:n=>'Beat '+n+' bosses',q:[2,3,4],p:[30,40,50]},super:{t:n=>'Use '+n+' super weapons',q:[3,5,6],p:[20,30,35]},nova:{t:n=>'Fire '+n+' black hole bombs',q:[5,7,9],p:[20,25,30]},star:{t:n=>'Earn '+n+' gold stars',q:[5,7,9],p:[30,40,50]},clean:{t:n=>'Win '+n+' times with half your hull left',q:[2,2,3],p:[30,30,45]}};
function newGoals(){if(S.goals.d===day()&&S.goals.g.length)return;const r=mulberry(day().split('-').reduce((a,b)=>a*37+ +b,7)),K=Object.keys(GOALS),g=[];while(g.length<3){const k=K.splice(Math.floor(r()*K.length),1)[0],i=Math.min(2,Math.floor(r()*3));g.push({k,n:GOALS[k].q[i],p:GOALS[k].p[i],v:0,c:0})}S.goals={d:day(),g};save()}
function goal(k,n=1){if(k in S.tot)S.tot[k]+=n;for(const g of S.goals.g)if(g.k===k&&g.v<g.n){g.v=Math.min(g.n,g.v+n);if(g.v>=g.n){note('Daily goal done: '+GOALS[k].t(g.n));Snd.star(2);save()}}}
function goalRun(){newGoals()}
const giftReady=()=>S.gift.d!==day(),GIFT=[20,25,30,40,50,60,150],giftDay=()=>S.gift.d===day()?(S.gift.n-1)%7:S.gift.d===day(-1)?S.gift.n%7:0,goalsReady=()=>S.goals.g.filter(g=>g.v>=g.n&&!g.c).length;
/* rank: every mission earns experience, every new rank pays stardust */
function earnXp(n){let up=0;S.rx+=n;while(S.rx>=rankNeed(S.rk)){S.rx-=rankNeed(S.rk);S.rk++;S.coins+=25;up++}save();return up}
const pcol=p=>{const q=LOOKS[p.look].c;return'radial-gradient(circle at 32% 28%,'+q[2]+','+q[1]+' 44%,'+q[0]+' 92%)'};
const BICO={warden:'<path d="M4 9l8-5 8 5-2 9-6 3-6-3z"/><circle cx="12" cy="12" r="3"/>',hive:'<ellipse cx="12" cy="13" rx="6" ry="7"/><path d="M6 10L2 7M6 14H2M7 18l-4 3M18 10l4-3M18 14h4M17 18l4 3M9 6L7 2M15 6l2-4"/>',twins:'<path d="M9 3C3 7 3 17 9 21c-2-6-2-12 0-18zM15 3c6 4 6 14 0 18 2-6 2-12 0-18z"/>',golem:'<path d="M8 3h8v6H8zM4 10h16v7H4zM2 12v7M22 12v7M10 6h4"/>',eye:'<path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><circle cx="12" cy="12" r="3.500"/>',serpent:'<path d="M5 4c8 0 10 4 5 7s-3 8 9 8M5 4L3 7M5 4l3 1"/>',ace:'<path d="M12 2l3 9 7 6-7-1-3 6-3-6-7 1 7-6z"/>',dread:'<path d="M12 2l4 6v10l-4 4-4-4V8zM8 11H4v5h4M16 11h4v5h-4"/>'};
function goHome(){PAT=false;cutFilm();warpK=0;demo=false;endTrial();const l=makeLevel(S.max);newGoals();enter(l,()=>{st='title';stT=0;SC={k:'home',t:0,shot:0,cut:0,dust:[],done:true,ev:{},shk:0,doneT:-9};renderHome();ui('title')});Snd.track(l.to,'title');Snd.mode(0);ui('')}
function renderHome(){const n=S.max,L=makeLevel(n),M=MIS[L.mis],free=Object.keys(S.st).length;$('hmR').textContent=S.rk+1;$('hmN').textContent=RANKS[Math.min(RANKS.length-1,Math.floor(S.rk/3))];$('hmX').style.transform='scaleX('+clamp(S.rx/rankNeed(S.rk))+')';
  $('hmP').style.background=pcol(L.to);$('hmL').textContent='Level '+n+(free?', '+free+(free===1?' planet':' planets')+' freed':'');$('hmT').textContent=L.to.name;$('hmM').innerHTML=mico(L.mis)+'<span></span>';$('hmM').lastChild.textContent=M.n;$('hmB').innerHTML='<svg viewBox="0 0 24 24">'+BICO[L.boss.k]+'</svg><span></span>';$('hmB').lastChild.textContent=bName(L.boss);
  $('bPat').hidden=S.max<3;$('bPatB').textContent=S.pt?'Best: wave '+S.pt:'New';const a=giftReady(),g=goalsReady();$('bGift').classList.toggle('new',a);$('bGoal').classList.toggle('new',g>0)}
/* the evening reminder for the daily gift, only when the player asks for it */
/* ads.js, which fills it in, loads after this file */
let LN=null;
async function remPlan(){if(!LN)return;try{await LN.cancel({notifications:[1,2,3,4,5].map(id=>({id}))});if(!S.rem)return;try{await LN.createChannel({id:'daily',name:'Daily gift',importance:3})}catch(e){}
  const o=[];for(let k=0;k<7&&o.length<5;k++){const d=new Date();d.setDate(d.getDate()+k);d.setHours(18,30,0,0);if(d<=Date.now()+6e4||!k&&!giftReady())continue;o.push({id:o.length+1,title:'Your daily gift is ready',body:'Stardust and new goals are waiting in the hangar.',channelId:'daily',smallIcon:'ic_stat_hero',iconColor:'#FF5A1F',schedule:{at:d,allowWhileIdle:true}})}
  await LN.schedule({notifications:o})}catch(e){}}
async function remSet(v){if(v){let p={};try{p=await LN.requestPermissions()}catch(e){}if(p.display!=='granted'){v=false;note('Notifications are off for this game in your phone settings')}}S.rem=v;save();remUI();await remPlan()}
const remUI=()=>{$('rmB').textContent=S.rem?'Evening reminder is on':'Remind me in the evening'};
/* the two cards that slide up */
function sheet(k){const g=k==='gift';
  if(k==='snd'){$('shT').textContent='Sound';$('shS').textContent='';const b=$('shB');b.className=k;b.innerHTML=[['m','Music'],['f','Effects'],['v','Voices']].map(q=>'<label><span>'+q[1]+'</span><input type="range" min="0" max="100" step="5" data-v="'+q[0]+'" value="'+Math.round(S.vol[q[0]]*100)+'" style="--p:'+Math.round(S.vol[q[0]]*100)+'%"'+(S.snd?'':' disabled')+'></label>').join('');
    $('shG').hidden=false;$('shG').textContent=S.snd?'Turn all sound off':'Turn sound on';$('shE').textContent='Music: X3nus, Kris Klavenes, SoundFlakes, tyops, Victor Natas (CC BY 4.0), Nikola Whallon, Oblidivm (CC BY 3.0), yd, szegvari. Wind: inchadney, Leandros.Ntounis (CC BY). Effects: Kenney. All shortened, softened and mixed.';$('shL').hidden=false;$('rmB').hidden=true;$('adO').hidden=!AdS.opt;ui('sheet');return}
  $('shL').hidden=true;$('rmB').hidden=!(g&&LN);remUI();
  $('shT').textContent=g?'Daily gift':'Daily goals';$('shS').textContent=g?'Come back every day. Day seven is the big one.':'New goals every day.';const b=$('shB');b.className=k;
  if(g){const d=giftDay(),rd=giftReady();b.innerHTML=GIFT.map((v,i)=>'<div class="'+(i<d||i===d&&!rd?'got':i===d?'now':'')+'"><b>Day '+(i+1)+'</b><em>'+v+'</em></div>').join('');$('shG').hidden=!rd;$('shG').textContent='Take '+GIFT[d]+' stardust';$('shE').textContent=rd?'':'Your next gift is ready tomorrow.';giftAd()}
  else{newGoals();b.innerHTML=S.goals.g.map((q,i)=>'<div class="'+(q.c?'got':q.v>=q.n?'now':'')+'"><span><b></b><u><i style="transform:scaleX('+clamp(q.v/q.n)+')"></i></u><small>'+q.v+' of '+q.n+'</small></span>'+(q.c?'<strong>Taken</strong>':'<button data-i="'+i+'"'+(q.v>=q.n?'':' disabled')+'><em>'+q.p+'</em></button>')+'</div>').join('');b.querySelectorAll('b').forEach((e,i)=>e.textContent=GOALS[S.goals.g[i].k].t(S.goals.g[i].n));$('shG').hidden=true;$('shE').textContent=''}
  ui('sheet')}
function takeGift(){if(!giftReady()){if(S.gift.x||!adReady())return;return reward(()=>{S.gift.x=1;S.coins+=GIFT[giftDay()];save();Snd.up();Snd.star(2);wflash=.5;sheet('gift');renderHome()})}const d=giftDay();S.gift={d:day(),n:d+1};S.coins+=GIFT[d];save();remPlan();Snd.up();Snd.star(2);wflash=.5;sheet('gift');renderHome()}
function takeGoal(i){const g=S.goals.g[i];if(!g||g.c||g.v<g.n)return;g.c=1;S.coins+=g.p;save();Snd.up();Snd.star(1);sheet('goal');renderHome()}

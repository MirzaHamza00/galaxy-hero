/* Galaxy Hero: Space War, ads. In the Android app these are real AdMob ads. In the browser a short stand-in shows where an ad would play.
   Test ads are used until the Play Store build switches "test" off. */
const ADS={test:true,rewarded:'ca-app-pub-8492279813789325/2621363553',inter:'ca-app-pub-8492279813789325/2569392663'};
const PRIV='https://github.com/MirzaHamza00/galaxy-hero/blob/main/PRIVACY.md';
const AdS={on:false,rew:false,int:false,can:true,ok:false,rd:null,id:null,last:-1e9,busy:false,opt:false};
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
function plug(n){const C=window.Capacitor;try{if(C&&C.Plugins&&C.Plugins[n])return C.Plugins[n];if(C&&C.registerPlugin)return C.registerPlugin(n)}catch(e){}return null}
const adMob=()=>NATIVE?plug('AdMob'):null,nowS=()=>performance.now()/1000;
const PLAYI='<svg class="vid" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 8.500v7l6-3.500z"/></svg>';
/* a reward button is only offered when a video is really ready */
const adReady=()=>NATIVE?AdS.on&&AdS.rew:true;
async function adsInit(){const A=adMob();if(!A)return;try{
  await A.initialize({initializeForTesting:ADS.test});
  try{let c=await A.requestConsentInfo();if(c&&c.isConsentFormAvailable&&c.status==='REQUIRED')c=await A.showConsentForm()||c;AdS.can=!c||c.canRequestAds!==false;AdS.opt=!!c&&c.privacyOptionsRequirementStatus==='REQUIRED'}catch(e){}
  A.addListener('onRewardedVideoAdReward',()=>{AdS.ok=true});
  A.addListener('onRewardedVideoAdDismissed',()=>{const f=AdS.rd;AdS.rd=null;f&&f(AdS.ok)});
  A.addListener('onRewardedVideoAdFailedToShow',()=>{const f=AdS.rd;AdS.rd=null;f&&f(null)});
  A.addListener('interstitialAdDismissed',()=>{const f=AdS.id;AdS.id=null;f&&f()});
  A.addListener('interstitialAdFailedToShow',()=>{const f=AdS.id;AdS.id=null;f&&f()});
  AdS.on=true;prepRew();prepInt()}catch(e){AdS.on=false;setTimeout(adsInit,45000)}}
async function prepRew(k=0){const A=adMob();if(!A||!AdS.can)return;try{await A.prepareRewardVideoAd({adId:ADS.rewarded,isTesting:ADS.test});AdS.rew=true;adButtons()}catch(e){AdS.rew=false;adButtons();if(k<6)setTimeout(()=>prepRew(k+1),20000*(k+1))}}
async function prepInt(k=0){const A=adMob();if(!A||!AdS.can)return;try{await A.prepareInterstitial({adId:ADS.inter,isTesting:ADS.test});AdS.int=true}catch(e){AdS.int=false;if(k<6)setTimeout(()=>prepInt(k+1),20000*(k+1))}}
/* the stand-in */
function demoAd(kind,cb){const e=$('adv');$('advH').textContent=kind;$('advT').textContent='3';e.classList.add('on');let n=3;const iv=setInterval(()=>{n--;$('advT').textContent=Math.max(1,n);if(n<=0){clearInterval(iv);e.classList.remove('on');cb()}},900)}
/* watch a video, get something. cb only runs when the whole video was watched */
function reward(cb){if(AdS.busy)return;Snd.init();AdS.busy=true;let done=false;const end=ok=>{if(done)return;done=true;AdS.busy=false;AdS.last=nowS();Snd.hold(false);if(NATIVE)prepRew();adButtons();if(ok)cb();else note(ok===null?'No video right now. Please try again in a minute':'Watch the whole video to get the reward')};
  const A=adMob();Snd.hold(true);if(!NATIVE)return demoAd('Reward video',()=>end(true));if(!A||!AdS.rew)return end(null);
  AdS.ok=false;AdS.rew=false;AdS.rd=end;A.showRewardVideoAd().then(r=>{if(r&&(r.amount!=null||r.type))AdS.ok=true}).catch(()=>end(null))}
/* a full screen ad between missions: only after a won mission, never in the first levels, not often, and not soon after another ad */
function between(cb){S.adn=(S.adn||0)+1;if(AdS.busy||LV.n<4||S.adn<3||nowS()-AdS.last<180){save();return cb()}
  let done=false;const end=()=>{if(done)return;done=true;AdS.busy=false;AdS.last=nowS();Snd.hold(false);if(NATIVE)prepInt();cb()};
  if(!NATIVE){S.adn=0;save();AdS.busy=true;Snd.hold(true);return demoAd('Ad between missions',end)}
  const A=adMob();if(!A||!AdS.on||!AdS.int){if(AdS.on)prepInt();return cb()}
  S.adn=0;save();AdS.busy=true;AdS.int=false;AdS.id=end;Snd.hold(true);A.showInterstitial().catch(end)}
/* ---- the buttons ---- */
let dbl=0,trial=null; // dust that can still be doubled; the ship being tried
function adButtons(){const r=adReady(),ui0=document.body.dataset.ui,v=(id,x)=>{const e=$(id);if(e)e.hidden=!x};
  v('bRevA',r&&!revived);v('bShA',r&&revived);v('bDbl',r&&dbl>0);
  if(ui0==='lose'||st==='over'){const a=!$('bRevA').hidden||!$('bShA').hidden,c=!$('bRev').hidden;$('bRev').className=a?'alt':'go';$('bTry').className=a||c?'alt':'go'}
  if(ui0==='hangar')hangarAd();if(ui0==='sheet'&&$('shB').className==='gift')giftAd()}
function setDouble(n){dbl=n;$('bDbl').innerHTML=PLAYI+'<span>Double it, +'+n+'</span>'}
function giftAd(){const d=S.gift.d===day()&&!S.gift.x&&adReady();if(giftReady())return;$('shG').hidden=!d;if(d)$('shG').innerHTML=PLAYI+'<span>Double it, +'+GIFT[giftDay()]+'</span>'}
function hangarAd(){const c=tab==='ships'&&!S.own.includes(look);$('bTrS').hidden=!(c&&adReady());$('bTrS').innerHTML=PLAYI+'<span>'+(trial&&trial.i===look?'Ready to fly':'Try it once')+'</span>';$('bTrS').disabled=!!(trial&&trial.i===look)}
function tryShip(){const i=look;reward(()=>{if(!trial)trial={back:S.skin,i};trial.i=i;trial.used=0;S.back=trial.back;S.skin=i;save();Snd.up();wflash=1;ui('hangar');note(FLEET[i].n+' is yours for one mission')})}
function endTrial(force){if(!trial||!(force||trial.used))return;S.skin=trial.back;delete S.back;trial=null;save()}
function adWire(on){on('bRevA',()=>reward(()=>revive(1)));on('bShA',()=>reward(()=>{shieldNext=1;warpK=.5;loadLevel(LV.n,1)}));on('bDbl',()=>{const n=dbl;reward(()=>{if(!dbl)return;dbl=0;S.coins+=n;save();$('wC').textContent='+'+n*2;Snd.up();Snd.star(2);wflash=.5;adButtons();document.querySelectorAll('.coinN').forEach(e=>e.textContent=S.coins)})});on('bTrS',tryShip);LN=NATIVE&&plug('LocalNotifications')||window.__LN||null;on('rmB',()=>LN&&remSet(!S.rem));setTimeout(remPlan,1500);on('adO',()=>{const A=adMob();if(A&&A.showPrivacyOptionsForm)A.showPrivacyOptionsForm().catch(()=>{})});
  if(S.back!=null){S.skin=S.back;delete S.back;save()}setTimeout(adsInit,2600)}
let shieldNext=0;
/* Android back button */
function backKey(){const u=document.body.dataset.ui,go=id=>$(id).click();if(AdS.busy)return;
  if(u==='sheet')go('shX');else if(u==='hangar')go('bHX');else if(u==='levels')go('bX');else if(u==='brief'||u==='win'||u==='lose')goHome();else if(u==='play')go('bLv2');else if(u==='scene')go('bSkip');else if(u==='title'){const A=plug('App');A&&(A.minimizeApp?A.minimizeApp():A.exitApp())}}
if(NATIVE){const A=plug('App');A&&A.addListener('backButton',backKey)}

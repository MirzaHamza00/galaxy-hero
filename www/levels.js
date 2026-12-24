/* Galaxy Hero: Space War, star systems, enemy types and the running order of every level. */
const SYSTEMS=[
 {name:'Coral Drift', neb:['#04161d','#0d4a55','#ff7a4d','#ffd9a0'],grid:'#6fe3da',light:'#fff0dc',amb:'#2f8d97',dim:.80, foe:['#3a4552','#e8344f','#ff4d5e'],shot:'#ff3f8e'},
 {name:'Amber Reach', neb:['#150a06','#6b2f14','#ffb13d','#fff0b8'],grid:'#ffc36b',light:'#ffe9cf',amb:'#a5622c',dim:.72, foe:['#38304e','#7d35f0','#a874ff'],shot:'#ff3f7a'},
 {name:'Rose Abyss',  neb:['#10061a','#5a1450','#ff5d8f','#ffc2d8'],grid:'#ff9cc4',light:'#ffeaf0',amb:'#8a3b86',dim:.78, foe:['#2f2a4a','#ffb21f','#ffc84a'],shot:'#ff5a2a'},
 {name:'Jade Hollow', neb:['#03130e','#0c5a3c','#b6e85a','#f4ffcf'],grid:'#9df0a6',light:'#fbffe6',amb:'#2f8f62',dim:.72, foe:['#4a3450','#c936d8','#f063ff'],shot:'#ff4f8f'},
 {name:'Frost Halo',  neb:['#050d1c','#1d4f86','#9fdcff','#ffffff'],grid:'#a9d8ff',light:'#f2f8ff',amb:'#4a80bd',dim:.62, foe:['#33302f','#ff6a1f','#ff8a3a'],shot:'#ff5a3a'},
 {name:'Ember Crown', neb:['#140304','#7a1518','#ff7a2e','#ffe08a'],grid:'#ff9a7a',light:'#ffe6d6',amb:'#a03a34',dim:.74, foe:['#33283f','#e62f86','#ff5cae'],shot:'#ff7a2a'}
].map(s=>({...s,nebL:s.neb.map(hex),gridL:hex(s.grid),lightL:hex(s.light),ambL:hex(s.amb),foeL:s.foe.map(hex),shotL:hex(s.shot)}));
const LOOKS=[
 {t:0,c:['#0f6f9c','#3f8f4a','#c9a35c','#d9cdb8'],air:'#6fd0ff',a:1,glow:'#ffc873'},
 {t:0,c:['#0e7d7a','#d0743f','#e8b56a','#f3e0c0'],air:'#8cf0e0',a:1,glow:'#ffd9a0'},
 {t:1,c:['#a8482f','#e08a4f','#f4cf9a','#fff2da'],air:'#ffc79a',a:.7,glow:'#ffffff'},
 {t:1,c:['#1f5e78','#4fa9b0','#bfe6d8','#f8f4e4'],air:'#a4f0f0',a:.8,glow:'#ffffff'},
 {t:1,c:['#6a2a5c','#c25b7c','#f2a98f','#ffe6cf'],air:'#ffb0c8',a:.75,glow:'#ffffff'},
 {t:2,c:['#6fa9c9','#cfeaf2','#2f7fae','#1d5f93'],air:'#c4f0ff',a:.6,glow:'#7fe0ff'},
 {t:3,c:['#1a1012','#43282a','#ff7a1e','#ffcf6a'],air:'#ff7a3a',a:.65,glow:'#ff6a1a'},
 {t:4,c:['#7d6a5c','#b59a7e','#d9c3a4','#8f4f3c'],air:'#e8d0b0',a:.22,glow:'#000000'},
 {t:4,c:['#6f7480','#a6abb5','#d6d9de','#4c5870'],air:'#c8d6ee',a:.18,glow:'#000000'},
 {t:5,c:['#123d3a','#1f8a72','#e86fa4','#c8ffe0'],air:'#7dffd0',a:.9,glow:'#6affc8'},
 {t:5,c:['#2d1a4a','#8a3f9c','#f5a35c','#fff0a8'],air:'#e0a0ff',a:.85,glow:'#ffd76a'}
].map(l=>({...l,cL:l.c.map(hex),airL:hex(l.air),glowL:hex(l.glow)}));
const RINGS=['#f2d2a4','#cfe6ea','#e8a68f','#bfd8ff'].map(hex);
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* r = size, hp, v = dust it drops, m = model scale */
const FOES={
 dart:{r:.44,hp:3,v:2,m:.95},drone:{r:.34,hp:1.4,v:1,m:.85},spinner:{r:.62,hp:17,v:6,m:1.15},brute:{r:.84,hp:34,v:10,m:1.25},
 stinger:{r:.40,hp:5,v:3,m:.95},lancer:{r:.66,hp:22,v:8,m:1.2},mine:{r:.42,hp:4,v:2,m:1.15},rock:{r:.62,hp:8,v:2,m:1},cage:{r:.72,hp:12,v:3,m:1},
 seeker:{r:.27,hp:1.3,v:1,m:1.25},crate:{r:.68,hp:12,v:6,m:1.15}
};
/* the voyage: level n flies from planet n-1 to planet n. Planet 0 is home. */
const WORLDS=[['Veyra','Osmun','Tarek','Lumo','Brask','Kessim','Nerida','Othar','Quill','Corala'],['Sahra','Dunai','Embry','Calcor','Topaz','Rustam','Halden','Mirak','Solenne','Ambra'],['Rosalin','Velour','Cardia','Orchis','Noctis','Pavone','Isolde','Marenka','Vesper','Abyssia'],['Verdan','Mossi','Kelda','Jadeite','Fernhold','Ivo','Chlora','Banyan','Sylva','Hollow'],['Rime','Boreal','Kelvin','Sleet','Nivara','Glace','Tundra','Polara','Skaldi','Halo'],['Cinder','Magmar','Pyra','Ashfall','Obsidia','Scoria','Kiln','Brimm','Furnace','Crown']];
const THEME=[[1,3,7,9,2],[2,7,6,1,10],[4,10,8,2,7],[9,0,3,10,1],[5,8,3,5,0],[6,2,7,6,4]],ROMAN=['','','II','III','IV','V','VI','VII','VIII'];
function planetOf(n){if(n<1)return{n:0,name:'Earth',look:0,seed:3.3,tilt:.32,spin:.007,ph:.18,ring:0};
  const r=mulberry(n*131+17),c=Math.floor((n-1)/10),rep=Math.floor(c/6)+1,look=THEME[c%6][(n*3+(r()<.4?1:0))%5],t=LOOKS[look].t;
  return{n,name:WORLDS[c%6][(n-1)%10]+(rep>1?' '+(ROMAN[rep]||rep):''),look,seed:r()*40,tilt:r()*.9-.45,spin:(r()<.5?-1:1)*(.006+r()*.008),ph:r(),ring:t===1||r()<.14?1+Math.floor(r()*4):0}}
/* ten missions to a star system; from the second system on, their order changes */
const ORDER=['assault','escort','run','duel','boss','hold','mayday','hole','dark','siege'];
const orderOf=c=>{if(!c)return ORDER;const r=mulberry(c*977+5),mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return[...mix(ORDER.slice(0,4)),'boss',...mix(ORDER.slice(5,9)),'siege']};
const misOf=n=>orderOf(Math.floor((n-1)/10))[(n-1)%10];
/* which wave, how many, how hard */
function makeLevel(n){
  const rnd=mulberry(n*7919+31),pick=a=>a[Math.floor(rnd()*a.length)],w=[],pool=['vee','snake','swarm','pincer','divers'];
  if(n>=2)pool.push('stingers','spinners');if(n>=3)pool.push('rocks','brutes');if(n>=4)pool.push('lancers','cross');if(n>=5)pool.push('mines','flank');if(n>=6)pool.push('bombers');
  const mis=misOf(n),ch=Math.floor((n-1)/10),own=!['assault','boss','duel','dark','siege'].includes(mis),count={assault:n===1?14:16,boss:14,duel:13,dark:13,siege:11}[mis]||(ch?8:7),intro=n===1?['vee','swarm','snake','gold','rocks','vee','pincer','stingers','swarm','cross','divers','snake']:[];let last='';
  for(let i=0;i<count;i++){let k=intro[i];if(!k)do k=pick(pool);while(k===last);if(n>1&&i===Math.floor(count*.62))k='gold';last=k;const x=i>1&&n>=2&&rnd()<Math.min(.95,.34+n*.045)?pick(['vee','snake','swarm','stingers']):null;w.push({k,x:x===k?null:x,el:own?i===Math.floor(count*.55):i===Math.floor(count*.36)||i===count-1&&n>2||n>6&&i===Math.floor(count*.72),cage:own?i===1||i===5:mis==='assault'?i%4===0:i%4===1})}
  const big=mis==='boss',b=bossOf(n,mis,ch);
  const to=planetOf(n),from=planetOf(n-1),looks=LOOKS.map((_,i)=>i).filter(i=>i!==to.look&&i!==from.look).sort(()=>rnd()-.5),sd=rnd()<.5?-1:1;
  const bodies=[{...to,role:'to',sd,w:2048},{...from,role:'from',sd:-sd,w:1024},...[0,1].map(i=>({role:'by',look:looks[i],r:[1.05,.42][i]*(.8+rnd()*.5),x:(rnd()<.5?-1:1)*(1.6+rnd()*3),y:[-4,12][i]+rnd()*5,z:[.42,.62][i],seed:rnd()*40,tilt:rnd()*.9-.45,spin:(rnd()<.5?-1:1)*(.006+rnd()*.01),ph:rnd(),ring:LOOKS[looks[i]].t===1?1+Math.floor(rnd()*4):0,w:512}))];
  return{n,mis,ch,to,from,sys:Math.floor((n-1)/10)%SYSTEMS.length,waves:w,boss:{...b,big},bodies,cages:w.filter(x=>x.cage).length,
    ...threat({hp:1.28*(1+.078*(Math.min(n,45)-1)),spd:Math.min(1.28,.84+.018*(n-1)),rate:Math.min(2.2,.84+.064*(n-1)),num:Math.min(1.75,.78+.050*(n-1))*(mis==='dark'?.68:mis==='hole'?.86:1),xv:Math.min(2.2,1.3+.035*(n-1))},n,2)};
}
/* Danger, 1 to 10. Every planet has its own lowest danger. A player can add to it for more stardust, but never go below it. */
const minOf=n=>{const c=Math.floor((n-1)/10),i=(n-1)%10;return c?Math.min(10,[4,4,4,5,5,4,5,5,5,6][i]+(c>4?2:c>1?1:0)):[1,2,3,3,4,4,5,4,5,5][i]};
function threat(b,n,g){const k=g-2,r=clamp((n-1)/5),num=b.num*(1+.28*r)*(1+.07*k);
  return{base:b,dg:g,num,hp:b.hp*(1+.18*r)*(1+.06*k),spd:b.spd*(1+.12*r)*(1+.034*k),rate:b.rate*(1+.40*r)*(1+.10*k),gv:b.xv/num,soft:(1+.32*r)*(1+.10*k),lead:clamp((n-3)*.07+.05*k,0,.9),pay:(1+.05*(minOf(n)-1))*(1+.15*Math.max(0,g-minOf(n)))}}

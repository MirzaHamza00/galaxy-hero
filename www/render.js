/* Galaxy Hero: Space War, WebGL2 renderer. */
const cv=document.getElementById('cv');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'});
let P={},VB={},vao0,RT=null,Q={scale:matchMedia('(pointer:coarse)').matches?.88:1,ms:4,bloom:6},cssW=1,cssH=1,W=1,H=1,HDR=true;
function prog(vs,fs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error(gl.getShaderInfoLog(o)+'\n'+s.slice(0,300));return o};
  const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,vs));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error(gl.getProgramInfoLog(p));
  const L={},l=n=>n in L?L[n]:L[n]=gl.getUniformLocation(p,n);
  return{use(){gl.useProgram(p);return this},f(n,...v){gl['uniform'+v.length+'f'](l(n),...v);return this},i(n,v){gl.uniform1i(l(n),v);return this},v3(n,a){gl.uniform3fv(l(n),a);return this},v4(n,a){gl.uniform4fv(l(n),a);return this},m4(n,m){gl.uniformMatrix4fv(l(n),false,m);return this},t(n,u,x){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(l(n),u);return this}}}
function tex(w,h,ifmt,fmt,type,mip){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mip?Math.floor(Math.log2(Math.max(w,h)))+1:1,ifmt,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,mip?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function fbo(...ts){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);ts.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));return f}
const MAXSP=6000,spD=new Float32Array(MAXSP*12);let spN=0;const rbD=new Float32Array(9000*8);
function initGL(){
  HDR=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));
  P={};const F=(k,f,v)=>P[k]=prog(SH[v||'fsv'],SH[f]);
  F('neb','nebula');F('bake','bake');F('sky','sky');F('warp','warp');F('down','down');F('up','up');F('comp','comp');
  F('planet','planet','quadv');F('sun','sun','quadv');F('hole','hole','quadv');F('land','land');F('low','low');P.flag=prog(SH.flagv,SH.flagf);F('portal','portal','quadv');
  P.mesh=prog(SH.meshv,SH.meshf);P.rib=prog(SH.ribv,SH.ribf);P.spr=prog(SH.sprv,SH.sprf);
  vao0=gl.createVertexArray();VB={};
  const ms=buildMeshes(),fl={};buildFleet(fl);buildProps(fl);buildBosses(fl);for(const k in fl)ms[k]=new Float32Array(fl[k].v);for(const k in ms){const va=gl.createVertexArray();gl.bindVertexArray(va);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,ms[k],gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,3,24],[3,1,36]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o)});VB[k]={va,n:ms[k].length/10}}
  {const va=gl.createVertexArray();gl.bindVertexArray(va);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,spD.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i,1)}VB.sp={va,b}}
  {const va=gl.createVertexArray();gl.bindVertexArray(va);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,rbD.byteLength,gl.DYNAMIC_DRAW);[[0,2,0],[1,2,8],[2,4,16]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});VB.rb={va,b}}
  gl.bindVertexArray(vao0);gl.disable(gl.CULL_FACE);RT=null;
}
function targets(){
  const dpr=Math.min(window.devicePixelRatio||1,2);cssW=cv.clientWidth||innerWidth;cssH=cv.clientHeight||innerHeight;const w=Math.max(8,Math.round(cssW*dpr*Q.scale)),h=Math.max(8,Math.round(cssH*dpr*Q.scale));
  if(RT&&w===W&&h===H&&RT.ms===Q.ms)return;W=cv.width=w;H=cv.height=h;
  if(RT){RT.tx.forEach(t=>gl.deleteTexture(t));RT.fb.forEach(f=>gl.deleteFramebuffer(f));RT.rb.forEach(r=>gl.deleteRenderbuffer(r))}
  const IF=HDR?gl.RGBA16F:gl.RGBA8;RT={ms:Q.ms,tx:[],fb:[],rb:[],mip:[]};
  RT.t=tex(w,h,IF);RT.f=fbo(RT.t);RT.tx.push(RT.t);RT.fb.push(RT.f);
  let n=0;if(Q.ms>1){const s=gl.getInternalformatParameter(gl.RENDERBUFFER,IF,gl.SAMPLES);n=s&&s.length?Math.min(Q.ms,s[0]):0}
  const mf=gl.createFramebuffer(),cr=gl.createRenderbuffer(),dr=gl.createRenderbuffer();RT.rb.push(cr,dr);
  if(n>1){gl.bindRenderbuffer(gl.RENDERBUFFER,cr);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,IF,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,dr);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.DEPTH_COMPONENT24,w,h);
    gl.bindFramebuffer(gl.FRAMEBUFFER,mf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,cr);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dr);RT.fb.push(mf);RT.m=mf;
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){Q.ms=1;RT.ms=-1;return targets()}}
  else{gl.bindRenderbuffer(gl.RENDERBUFFER,dr);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,RT.f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dr);RT.m=null}
  let a=w,b=h;for(let i=0;i<Q.bloom;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);const t=tex(a,b,IF),f=fbo(t);RT.tx.push(t);RT.fb.push(f);RT.mip.push({t,f,w:a,h:b})}
}
const tri=()=>{gl.bindVertexArray(vao0);gl.drawArrays(gl.TRIANGLES,0,3)},quad=()=>{gl.bindVertexArray(vao0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
/* baking */
const nebT={};
function bakeNebula(i){if(nebT[i])return nebT[i];const s=SYSTEMS[i],w=window.__LOW?256:768,h=w*2,t=tex(w,h,gl.RGBA8,0,0,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);const f=fbo(t);gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);P.neb.use().v3('uA',s.nebL[0]).v3('uB',s.nebL[1]).v3('uC',s.nebL[2]).v3('uD',s.nebL[3]).f('uSeed',i*3.7+1.3+[0,1,1,1,1,0][i]*23.17);tri();gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);return nebT[i]=t}
function bakePlanet(b){const w=window.__LOW?Math.min(512,b.w||512):b.w||1024,h=w/2,l=LOOKS[b.look],a=tex(w,h,gl.RGBA8,0,0,1),c=tex(w,h,gl.RGBA8,0,0,1),f=fbo(a,c);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);P.bake.use().i('uType',l.t).f('uSeed',b.seed).v3('uC[0]',[].concat(...l.cL));tri();gl.deleteFramebuffer(f);for(const t of[a,c]){gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D)}b.tx=[a,c];b.tw=w}
/* the ground under the boss, painted once while the level loads */
function bakeSoil(L){const b=L.to,l=LOOKS[b.look],w=window.__LOW?256:1024,t=tex(w,w*2,gl.RGBA8,0,0,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);const f=fbo(t);gl.viewport(0,0,w,w*2);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);P.land.use().i('uPass',2).i('uType',l.t).v4('uView',[0,0,1,1]).v3('uC[0]',[].concat(...l.cL)).v3('uAtm',l.airL).v3('uGlow',l.glowL).v3('uLc',SYSTEMS[L.sys].lightL.map(v=>v*.95)).v3('uSunP',[0,0,1]).f('uSeed',b.seed%23).f('uTime',0).f('uPx',.002).f('uHz',0).f('uAir',l.a).f('uDusk',0).f('uPar',0).v4('uPad',[0,0,1,0]);tri();gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);L.soil=t}
function freeLevel(L){if(L)for(const b of L.bodies)if(b.tx){b.tx.forEach(t=>gl.deleteTexture(t));b.tx=null}}
/* batches */
function sprite(x,y,sx,sy,rot,c,a,kind=0,add=1,k=1){if(spN>=MAXSP||a<=.002)return;const o=spN++*12;spD[o]=x;spD[o+1]=y;spD[o+2]=sx;spD[o+3]=sy;spD[o+4]=rot;spD[o+5]=c[0]*k;spD[o+6]=c[1]*k;spD[o+7]=c[2]*k;spD[o+8]=a;spD[o+9]=kind;spD[o+10]=add;spD[o+11]=0}
function flush(cam){if(!spN)return;gl.bindVertexArray(VB.sp.va);gl.bindBuffer(gl.ARRAY_BUFFER,VB.sp.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,spD,0,spN*12);P.spr.use().v4('uCam',cam);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,spN);spN=0}
/* pts: [x,y,width,r,g,b,a,u] */
function ribbon(cam,pts,mode,time){if(pts.length<2)return;let n=0;for(let i=0;i<pts.length&&n<8990;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],p=pts[i];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;for(const s of[1,-1]){const o=n++*8;rbD[o]=p[0]-dy*p[2]*s;rbD[o+1]=p[1]+dx*p[2]*s;rbD[o+2]=p[7];rbD[o+3]=s;rbD[o+4]=p[3];rbD[o+5]=p[4];rbD[o+6]=p[5];rbD[o+7]=p[6]}}
  gl.bindVertexArray(VB.rb.va);gl.bindBuffer(gl.ARRAY_BUFFER,VB.rb.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,rbD,0,n*8);P.rib.use().v4('uCam',cam).i('uMode',mode).f('uTime',time);gl.drawArrays(gl.TRIANGLE_STRIP,0,n)}
/* o.rim: a bright line drawn round the shape, just behind it, so it reads against anything */
const RIMD=[...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4+.39),Math.sin(i*Math.PI/4+.39)]);
function mesh(k,M,o={}){const p=P.mesh;p.m4('uM',M);gl.bindVertexArray(VB[k].va);
 if(o.rim){const w=o.rw||.045,s=o.rs||2;p.v4('uFlat',[...o.rim,1]);for(let i=0;i<8;i+=s){p.v3('uOff',[RIMD[i][0]*w,RIMD[i][1]*w,-1.6]);gl.drawArrays(gl.TRIANGLES,0,VB[k].n)}if(o.dm>0){p.v4('uFlat',[.012,.012,.016,1]).v3('uOff',[0,0,-1.2]);gl.drawArrays(gl.TRIANGLES,0,VB[k].n)}p.v4('uFlat',[0,0,0,0]).v3('uOff',[0,0,0])}
 p.f('uAl',o.al??1).f('uTone',o.tone??1).f('uFlash',o.fl??0).f('uThr',o.thr??0).f('uDmg',o.dm??0).f('uCut',...(o.cut||[0,0])).f('uPan',o.pan??2.3);gl.bindVertexArray(VB[k].va);gl.drawArrays(gl.TRIANGLES,0,VB[k].n)}
function post(o){
  if(RT.m){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null)}
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);let src=RT.t,sw=W,sh=H;P.down.use();
  RT.mip.forEach((m,i)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,m.f);gl.viewport(0,0,m.w,m.h);P.down.t('uT',0,src).f('uS',.5/sw*1.4,.5/sh*1.4).f('uTh',i?0:HDR?.95:.72);tri();src=m.t;sw=m.w;sh=m.h});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);P.up.use();for(let i=RT.mip.length-1;i>0;i--){const m=RT.mip[i],d=RT.mip[i-1];gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,d.w,d.h);P.up.t('uT',0,m.t).f('uS',1/m.w,1/m.h).f('uK',.82);tri()}
  gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
  P.comp.use().t('uT',0,RT.t).t('uB',1,RT.mip[0].t).f('uTime',o.time%600).f('uAsp',W/H).f('uSlow',o.slow).f('uChr',o.chr).f('uGl',o.gl).f('uFade',o.fade).f('uFlash',o.flash).f('uBloom',.30).f('uDk',o.dk||0).v3('uLt',o.lt||[.5,.3,.2]).v4('uSh[0]',o.sh).v3('uFl',o.fl);tri();
}

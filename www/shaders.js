/* Galaxy Hero: Space War, every shader in the game. Nothing here uses an image file. */
const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 M3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
const mat2 M2=mat2(.8,.6,-.6,.8);
`;
const HEAD = `#version 300 es
precision highp float;precision highp int;
`;
const SH = {};

/* fullscreen triangle */
SH.fsv = HEAD + `out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;

/* ---------- baked once per star system: the nebula ---------- */
SH.nebula = HEAD + NOISE + `
in vec2 uv;out vec4 o;uniform vec3 uA,uB,uC,uD;uniform float uSeed;
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n2(p);p=M2*p*2.03+17.1;a*=.5;}return s;}
float ridge(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){float n=1.-abs(n2(p)*2.-1.);s+=a*n*n;p=M2*p*2.1+9.7;a*=.5;}return s;}
void main(){
 vec2 p=uv*vec2(2.6,5.2)+uSeed*7.31;
 vec2 q=vec2(fbm(p+1.7),fbm(p+vec2(8.3,2.8)));
 vec2 r=vec2(fbm(p+3.2*q+vec2(1.7,9.2)),fbm(p+3.2*q+vec2(8.3,2.8)));
 float f=fbm(p+3.4*r);
 float fil=ridge(p*1.5+r*2.2);
 // one big soft river of gas crossing the sky
 float x=uv.x-.5,y=uv.y-.5;float band=exp(-pow((x*.9+y*.62+(q.x-.5)*.9)*2.3,2.));
 vec3 c=uA*.55;
 float d1=smoothstep(.28,.85,f+band*.25);
 c=mix(c,uB,d1*.75*(.35+band));
 c=mix(c,uC,smoothstep(.45,.95,r.x+band*.22)*band*.85);
 c+=uD*pow(smoothstep(.35,1.,fil),2.2)*band*.75;
 c+=uD*pow(smoothstep(.5,.98,f*r.y*2.1),3.)*band*.9;
 // fine cloud structure everywhere, so no patch is ever flat
 float fine=fbm(p*4.6+r*3.),wis=ridge(p*3.3-q*2.4);c*=.45+1.05*fine*(.55+.9*wis);
 // dust lanes eat light
 float dust=smoothstep(.42,.72,fbm(p*1.3+q*2.6+31.));
 c*=mix(1.,.34,dust*(.45+.4*band));float den=smoothstep(.20,1.02,band*.80+(f-.42)*1.5+(fine-.5)*.5);c=mix(uA*.32*(.5+fine),c,.06+.94*den);c=1.-exp(-c*1.55);
 c*=.62+.38*smoothstep(0.,.5,1.-length(vec2(x*1.1,y*.7)));
 {vec2 e=(uv-vec2(.64,.36))*vec2(1.,2.);e=mat2(.82,.57,-.57,.82)*e;e.y*=2.3;float r=length(e),a=atan(e.y,e.x);float ar=pow(.5+.5*cos(2.*a-log(r+.004)*5.2+n2(e*60.)*1.2),2.2);float g=exp(-r*13.);c+=mix(uC,uD,exp(-r*22.))*(g*(.30+1.5*ar)*(.6+.8*n2(e*150.)))*.95+vec3(1.,.93,.82)*exp(-r*r*1500.)*1.4;c*=1.-.45*g*(1.-ar)*smoothstep(.02,.08,r);}
 // far, unresolved stars
 float s=h21(floor(uv*vec2(620.,1240.))+uSeed);c+=pow(s,90.)*.35*(.4+band);
 o=vec4(sqrt(max(c,0.)),1.);}`;

/* ---------- baked once per planet: colour, height, glow, gloss, cloud ---------- */
SH.bake = HEAD + NOISE + `
in vec2 uv;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform int uType;uniform float uSeed;uniform vec3 uC[4];
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<8;i++){if(i>=n)break;s+=a*n3(p);p=M3*p*2.02+11.3;a*=.5;}return s;}
float rid(vec3 p,int n){float a=.5,s=0.,w=1.;for(int i=0;i<8;i++){if(i>=n)break;float v=1.-abs(n3(p)*2.-1.);v*=v*w;w=clamp(v*1.6,0.,1.);s+=a*v;p=M3*p*2.07+5.7;a*=.5;}return s;}
vec2 vor(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 r=g+h33(i+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
float crat(vec3 p,float k){vec3 i=floor(p),f=fract(p);float h=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 q=h33(i+g+k);float R=.16+.3*q.x*q.y;float d=length(g+.2+.6*q-f)/R;h+=smoothstep(1.35,1.,d)*(smoothstep(.35,1.,d)*1.35-1.);}return h;}
void main(){
 float th=(uv.y-.5)*3.14159265,ph=uv.x*6.2831853;vec3 d=vec3(cos(th)*cos(ph),sin(th),cos(th)*sin(ph));
 vec3 p=d*1.7+uSeed*3.17;vec3 col=vec3(0);float h=0.,glow=0.,gloss=0.,cl=0.;
 if(uType==0){ // living world
  vec3 w=vec3(fbm(p+2.1,5),fbm(p+7.7,5),fbm(p+13.3,5));h=fbm(p*1.25+w*1.5,8);float sea=.535;float l=smoothstep(sea-.004,sea+.006,h);
  float dep=smoothstep(sea-.22,sea,h);vec3 ocean=mix(uC[0]*.35,uC[0],dep*dep);ocean=mix(ocean,uC[0]*1.5+vec3(.02,.12,.12),smoothstep(.86,1.,dep)*.75);
  float m=smoothstep(sea,sea+.17,h),dry=fbm(p*3.+w*2.,5);vec3 land=mix(uC[1],uC[2],smoothstep(.38,.62,dry));land=mix(land,uC[3]*.8,smoothstep(.45,.9,m));
  land*=.78+.5*fbm(p*9.,4);float ice=smoothstep(.76,.86,abs(d.y)+(h-.5)*.55);col=mix(mix(ocean,land,l),vec3(.92,.96,1.),ice);
  float ct=pow(n3(p*46.),7.)*smoothstep(.5,.66,fbm(p*6.,3))*l*(1.-ice);glow=ct*3.2;gloss=(1.-l)*(1.-ice);h=mix(sea,h,l);
  vec3 cp=p*1.5+vec3(fbm(p*1.9+20.,4),0.,fbm(p*1.9+30.,4))*2.;cl=smoothstep(.5,.78,fbm(cp*vec3(1.,1.7,1.)+40.,7));
 }else if(uType==1){ // gas giant
  vec3 w=vec3(fbm(p*2.2,5),fbm(p*2.2+9.,5),fbm(p*2.2+19.,5))-.5;float lat=d.y+w.x*.10;float b=n2(vec2(lat*7.+uSeed*9.,1.5))*.6+n2(vec2(lat*19.+uSeed,7.))*.4;
  float t=fbm(vec3(p.x*2.,p.y*11.,p.z*2.)+w*3.4,7);float v=b*.62+t*.5;col=mix(uC[0],uC[1],smoothstep(.25,.52,v));col=mix(col,uC[2],smoothstep(.48,.72,v));col=mix(col,uC[3],smoothstep(.68,.9,v)*.8);
  vec3 sc=normalize(vec3(.72,-.34,.6));vec3 e=d-sc;e.y*=1.9;float sd=length(e);float sw=fbm(vec3(sd*16.-atan(e.y,e.x)*1.1,sd*7.,uSeed),4);
  col=mix(col,mix(uC[3],uC[2]*.8,sw),smoothstep(.34,.2,sd)*.9);h=.5+t*.12;gloss=.0;
 }else if(uType==2){ // ice moon
  vec3 w=vec3(fbm(p*1.6,4),fbm(p*1.6+5.,4),fbm(p*1.6+11.,4));vec2 v=vor(p*2.1+w*1.3);float ck=smoothstep(.09,.0,v.y-v.x);vec2 v2=vor(p*5.2+w*2.);float ck2=smoothstep(.06,.0,v2.y-v2.x);
  float t=fbm(p*3.+w*2.,6);col=mix(uC[0],uC[1],smoothstep(.3,.7,t));col=mix(col,uC[2],ck2*.45);col=mix(col,uC[3],ck*.85);h=.5+t*.25-ck*.18-ck2*.07;glow=ck*.10;gloss=.55*(1.-ck);
 }else if(uType==3){ // lava world
  vec3 w=vec3(fbm(p*1.8,4),fbm(p*1.8+5.,4),fbm(p*1.8+11.,4));float t=fbm(p*3.4+w*2.4,7);vec2 v=vor(p*1.9+w*1.5);float k=smoothstep(.17,.0,v.y-v.x);float r=pow(rid(p*2.3+w*1.2,6),2.2);
  float hot=clamp(k*.9*smoothstep(.75,.35,t)+smoothstep(.34,.62,r)*.7,0.,1.);hot=max(hot,smoothstep(.40,.30,fbm(p*1.3+50.,5)));col=mix(uC[0],uC[1],smoothstep(.35,.7,t));col=mix(col,uC[2],hot);h=.45+t*.4-hot*.25;glow=hot*hot*1.5;
 }else if(uType==4){ // cratered rock
  vec3 w=vec3(fbm(p*2.,4),fbm(p*2.+4.,4),fbm(p*2.+9.,4))-.5;float t=fbm(p*2.6+w*2.,8);float c=crat(p*1.7+w*.2,1.)*1.+crat(p*3.6,7.)*.55+crat(p*8.,13.)*.28;h=.5+t*.25+c*.13;
  col=mix(uC[0],uC[1],smoothstep(.3,.7,t));col=mix(col,uC[2],smoothstep(.1,.9,c)*.5);col*=1.+c*.22;col=mix(col,uC[3],smoothstep(.62,.8,fbm(p*1.1+70.,5))*.7);
 }else{ // glowing garden world
  vec3 w=vec3(fbm(p*1.5,5),fbm(p*1.5+5.,5),fbm(p*1.5+11.,5));float t=fbm(p*2.+w*3.,7);float s=sin((d.y*2.6+w.x*2.4+t*1.6)*9.);col=mix(uC[0],uC[1],smoothstep(-.4,.6,s));col=mix(col,uC[2],smoothstep(.55,.8,t));
  float sp=smoothstep(.13,.02,vor(p*6.5).x)*smoothstep(.42,.62,w.y);glow=sp*1.8+smoothstep(.93,1.,s)*.25;col=mix(col,uC[3],sp);h=.5+t*.3+s*.02;gloss=.35;cl=smoothstep(.62,.86,fbm(p*2.2+w+90.,6))*.6;
 }
 o0=vec4(sqrt(clamp(col,0.,1.)),h);o1=vec4(clamp(glow/3.,0.,1.),gloss,cl,1.);}`;

/* ---------- a quad placed in world space ---------- */
SH.quadv = HEAD + `uniform vec4 uCam;uniform vec4 uQ;uniform float uRot;out vec2 p;void main(){vec2 q=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1);p=q*uQ.w;vec2 r=mat2(cos(uRot),sin(uRot),-sin(uRot),cos(uRot))*q;gl_Position=vec4((uQ.xy+r*uQ.z*uQ.w-uCam.xy)*uCam.zw,0,1);}`;

/* ---------- planet: lit sphere from the baked maps, air, rings, city lights ---------- */
SH.planet = HEAD + NOISE + `
in vec2 p;out vec4 o;uniform sampler2D uT0,uT1;uniform vec3 uL,uLc,uAtm,uRingC;uniform float uSpin,uTilt,uTime,uPx,uLod,uAir,uRing,uSeed,uHit;uniform vec4 uGlowC;uniform int uType;uniform float uDm;
const float PI=3.14159265;
vec3 rotIn(vec3 n){float c=cos(uTilt),s=sin(uTilt);n=vec3(c*n.x+s*n.y,-s*n.x+c*n.y,n.z);float a=.38;n=vec3(n.x,cos(a)*n.y+sin(a)*n.z,-sin(a)*n.y+cos(a)*n.z);return n;}
vec2 toUV(vec3 d,float sp){return vec2(atan(d.z,d.x)/(2.*PI)+sp,asin(clamp(d.y,-1.,1.))/PI+.5);}
float ringD(float r){float x=(r-1.42)/.92;if(x<0.||x>1.)return 0.;float a=smoothstep(0.,.06,x)*smoothstep(1.,.93,x);float b=.35+.65*n2(vec2(x*26.+uSeed,3.));b*=.55+.45*n2(vec2(x*90.,uSeed));return a*b*(1.-.92*smoothstep(.035,.0,abs(x-.62)));}
void main(){
 float d2=dot(p,p),d=sqrt(d2);vec4 c=vec4(0);
 vec3 rn=normalize(vec3(sin(uTilt)*.92,-cos(uTilt)*.92,.42));
 if(d<1.+uPx){
  float z=sqrt(max(1.-d2,0.));vec3 n=vec3(p,z);vec3 q=rotIn(n);vec2 t=toUV(q,uSpin);
  vec4 a=textureLod(uT0,t,uLod),b=textureLod(uT1,t,uLod);float e=1.6/1024.*exp2(uLod);
  float hx=textureLod(uT0,t+vec2(e,0),uLod).a-textureLod(uT0,t-vec2(e,0),uLod).a,hy=textureLod(uT0,t+vec2(0,e*2.),uLod).a-textureLod(uT0,t-vec2(0,e*2.),uLod).a;
  vec3 tx=normalize(vec3(n.z,0.,-n.x)+1e-4),ty=cross(n,tx);float bk=uType==1?.6:uType==0?2.2:3.;vec3 nn=normalize(n-(tx*hx-ty*hy)*bk*smoothstep(0.,.35,z)*.9);
  float nl=dot(n,uL),nb=dot(nn,uL);float day=smoothstep(-.16,.30,nl);float df=max(nb,0.)*.92+.08*day;
  vec3 alb=a.rgb*a.rgb;
  if(uType==0||uType==5){float sh=textureLod(uT1,t+vec2(uL.x*.012+uTime*.0009,uL.y*.010),uLod).b;df*=1.-.45*sh;}
  vec3 lit=alb*uLc*(df*1.75)+alb*uAtm*.085;
  vec3 hv=normalize(uL+vec3(0,0,1));lit+=uLc*pow(max(dot(nn,hv),0.),mix(18.,70.,b.g))*b.g*day*.85;
  float cl=0.;if(uType==0||uType==5){cl=textureLod(uT1,t+vec2(uTime*.0009,0.),uLod).b;lit=mix(lit,mix(vec3(1.),uAtm,.18)*uLc*(max(nl,0.)*1.45+.07*day)+uAtm*.02,cl*.92);}
  if(uRing>0.){float k=-dot(rn,n)/dot(rn,uL);if(k>0.){float rr=length(n+uL*k);lit*=1.-.72*ringD(rr);}}
  float glow=b.r*3.;float night=1.-smoothstep(-.12,.12,nl);
  if(uType==0)lit+=uGlowC.rgb*glow*night*(1.-cl)*1.6;else lit+=uGlowC.rgb*glow*(uType==3?(.75+.35*sin(uTime*.9+a.a*22.)):.6+.6*night)*uGlowC.a;
  float fr=pow(1.-z,2.6);vec3 term=mix(uAtm,vec3(1.,.42,.18),smoothstep(.28,-.05,nl)*.75);lit+=term*fr*day*1.25*uAir;lit+=uAtm*fr*.05;
  lit*=mix(1.,.55+.45*z,.35);lit+=uHit*vec3(1.6,.8,.4)*pow(1.-z,1.4);
  float al=smoothstep(1.+uPx,1.-uPx,d);c=vec4(lit*al,al);
 }
 if(uAir>0.){float g=max(d-1.,0.);vec2 dir=p/max(d,1e-3);float s=smoothstep(-.55,.75,dot(dir,normalize(uL.xy+1e-4))*length(uL.xy)+uL.z*.12);vec3 h=uAtm*(exp(-g*15.)*.75+exp(-g*4.6)*.20)*(s+.045)*uAir*step(1.-uPx,d);h*=smoothstep(1.62,1.2,d);c.rgb+=h*(1.-c.a);}
 if(uRing>0.){float z=-dot(rn.xy,p)/rn.z;vec3 q=vec3(p,z);float rr=length(q);float r=ringD(rr);if(r>0.){float front=(d>1.||z>0.)?1.:0.;float ql=dot(q,uL);float sh=ql<0.?mix(.36,1.,smoothstep(.86,1.06,length(q-uL*ql))):1.;float gr=.8+.4*n2(vec2(atan(q.y,q.x)*60.,rr*70.));vec3 rc=uRingC*uLc*sh*gr*(.72+.4*max(dot(rn,uL),0.)+.3);float al=r*.86*front;c=vec4(rc*al,al)+c*(1.-al);}}
 c.rgb*=uDm;o=c;}`;

/* ---------- star ---------- */
SH.sun = HEAD + NOISE + `
in vec2 p;out vec4 o;uniform float uTime,uPx,uSeed;uniform vec3 uA,uB;
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=M3*p*2.1+3.;a*=.5;}return s;}
void main(){float d=length(p);vec3 c=vec3(0);float al=0.;
 if(d<1.+uPx){float z=sqrt(max(1.-d*d,0.));vec3 n=vec3(p,z);float a=uTime*.05;vec3 q=vec3(n.x*cos(a)+n.z*sin(a),n.y,n.z*cos(a)-n.x*sin(a));
  float w=fb(q*2.6+uTime*.06);float f=fb(q*5.+w*3.-uTime*.10);float g=1.-abs(fb(q*9.+w*4.+uTime*.16)*2.-1.);
  float v=f*.75+pow(g,4.)*.55;c=mix(uB*.55,uA,smoothstep(.28,.62,v));c=mix(c,vec3(1.,.96,.86)*1.6,smoothstep(.62,.95,v));c*=1.15+.55*z;c+=uA*pow(1.-z,3.)*1.5;al=smoothstep(1.+uPx,1.-uPx,d);c*=al*1.35;}
 float g=max(d-1.,0.);float an=atan(p.y,p.x);float r=n2(vec2(cos(an)*3.+uSeed,sin(an)*3.+uTime*.12))*.6+n2(vec2(an*7.,uTime*.2-d*1.5))*.4;
 vec3 h=uA*exp(-g*6.)*.9+uB*exp(-g*2.2)*(.22+.5*r*r);h*=smoothstep(3.2,1.3,d);c+=h*(1.-al);o=vec4(c,al);}`;

/* ---------- black hole: light really is bent, one step at a time ---------- */
SH.hole = HEAD + NOISE + `
in vec2 p;out vec4 o;uniform float uTime,uFeed,uGlo;uniform vec3 uA,uB;
void main(){
 vec3 dn=normalize(vec3(.22,.93,.30));vec3 ax=normalize(cross(dn,vec3(0,0,1))),ay=cross(dn,ax);
 vec3 x=vec3(p,11.),v=vec3(0,0,-1);vec3 hv=cross(x,v);float h2=dot(hv,hv);vec3 c=vec3(0);float tr=1.;bool eat=false;
 float jit=h21(gl_FragCoord.xy)*.5;x+=v*jit;
 for(int i=0;i<64;i++){float r2=dot(x,x),r=sqrt(r2);if(r<1.02){eat=true;break;}if(x.z<-9.&&r>9.)break;
  float dt=clamp(r*.17,.05,1.3);vec3 a=-1.5*h2*x/(r2*r2*r);vec3 xo=x;v+=a*dt;x+=v*dt;
  float s0=dot(xo,dn),s1=dot(x,dn);
  if(s0*s1<0.){vec3 q=mix(xo,x,s0/(s0-s1));float rr=length(q);if(rr>2.3&&rr<7.4){float an=atan(dot(q,ay),dot(q,ax));float w=2.6/pow(rr,1.5);float sw=an+uTime*w*2.1;
    float t=n2(vec2(sw*3.+rr*2.2,rr*4.5))*.55+n2(vec2(sw*7.-rr*1.3,rr*13.))*.45;float dens=smoothstep(2.3,2.9,rr)*smoothstep(7.4,4.2,rr);dens*=.25+1.25*t*t;
    vec3 td=normalize(cross(dn,q));float dop=pow(clamp(1.+dot(td,-v)*.62,.25,2.),2.6);vec3 e=mix(uB,uA,smoothstep(6.4,2.9,rr));e=mix(e,vec3(1.,.95,.9)*1.3,smoothstep(3.7,2.4,rr)*.8);
    float al=clamp(dens*.95,0.,1.);c+=tr*e*dens*dop*(2.1+uFeed*3.);tr*=1.-al*.75;}}}
 float d=length(p);float edge=smoothstep(8.,6.6,d);float ring=exp(-pow((d-2.72)*5.5,2.))*1.1+exp(-max(d-2.7,0.)*1.5)*step(2.6,d)*.18;c+=uA*ring*tr;
 c*=uGlo;float al=eat?1.:1.-tr;o=vec4(c*edge,al*edge);}`;

/* ---------- wormhole mouth and the open gate ---------- */
SH.portal = HEAD + NOISE + `
in vec2 p;out vec4 o;uniform float uTime,uOpen,uKind;uniform vec3 uA,uB;
void main(){float d=length(p);if(d>1.6)discard;float a=atan(p.y,p.x);float t=uTime;float s=a+log(d+.05)*2.4*(uKind>.5?1.:-1.)+t*1.5;
 vec2 q=vec2(cos(s),sin(s));float n=n2(q*2.2+vec2(0.,t*.5-1./(d+.22)))*.6+n2(q*5.+vec2(t*.4,-1.8/(d+.2)))*.4;
 float arms=pow(.5+.5*sin(s*3.+n*4.),3.);float in_=smoothstep(1.,.82,d);vec3 c=mix(uB,uA,n)*(arms*.9+n*.7)*in_*(.35+d*.9);
 c+=vec3(1.)*exp(-d*5.)*.9*(uKind>.5?1.:.35);float rim=exp(-pow((d-.92)*13.,2.));c+=uA*rim*(1.4+.5*sin(a*5.-t*4.+n*6.));c+=uB*exp(-max(d-.92,0.)*6.)*step(.92,d)*.6*smoothstep(1.6,1.2,d);
 float al=in_*(uKind>.5?.55:.9)*uOpen;o=vec4(c*uOpen,al);}`;

/* ---------- sky: nebula, three depths of stars, bent space grid ---------- */
SH.sky = HEAD + NOISE + `
in vec2 uv;out vec4 o;uniform sampler2D uNeb;uniform vec4 uView;uniform vec2 uPar;uniform float uTime,uPx,uGrid,uDim,uScr,uCalm,uSt;uniform vec3 uGC;uniform vec4 uBody[8];uniform vec4 uBK[8];uniform int uN;uniform vec4 uRip[4];
vec3 neb(vec2 u){if(uCalm<.01)return texture(uNeb,u).rgb;float b=uCalm*2.1,e=.0036*uCalm;return(texture(uNeb,u+vec2(e,e*.4),b).rgb+texture(uNeb,u+vec2(-e*.4,e),b).rgb+texture(uNeb,u-vec2(e,e*.4),b).rgb+texture(uNeb,u+vec2(e*.4,-e),b).rgb)*.25;}
vec3 stars(vec2 P,float sc,float th,float br){vec2 g=P*sc,i=floor(g),f=fract(g)-.5;vec3 c=vec3(0);vec2 h=h22(i+sc*7.);float k=h21(i*1.7+sc);if(k>th){vec2 q=f-(h-.5)*.7;float r=length(q);float m=(k-th)/(1.-th);float tw=.65+.35*sin(uTime*(1.+h.x*3.)+h.y*40.);float w=uPx*sc;float core=smoothstep(w*(1.+m*1.3),0.,r);float hal=m>.72?exp(-r*r*70.)*.16+smoothstep(w*1.3,0.,min(abs(q.x),abs(q.y)))*exp(-r*13.)*.55:0.;
  vec3 t=mix(vec3(1.,.78,.6),vec3(.7,.86,1.),h.x);c=t*(core*(.35+m*1.6)+hal*tw)*tw*br;}return c;}
void main(){
 vec2 P=uView.xy+(uv-.5)*uView.zw;vec2 L=vec2(0);float hole=0.;
 for(int i=0;i<uN;i++)if(uBK[i].y>.5){vec2 e=P-uBody[i].xy;float d=length(e)+1e-3;L-=e/d*min(uBody[i].z*uBody[i].z*1.5/d,d*.96);}
 vec2 V=(P+L-uView.xy)/uView.zw;
 float as=uView.z/uView.w;vec3 n=neb(.5+(as>1.?vec2(V.y*1.5/as,V.x*.75):vec2(V.x*1.24*as,V.y*.62))+uPar*vec2(.012,-.012));vec3 c=n*n*uDim;vec3 nn=neb(vec2(.87,.61)+vec2(V.y*.74,V.x*as*.37)+vec2(-uPar.y,uPar.x)*vec2(.034,.017));c+=nn*nn*mix(vec3(dot(nn,vec3(.33))),nn,.7)*uDim*.55;
 if(uCalm>0.){float l=dot(c,vec3(.3,.5,.2));vec3 q=c*.34+uGC*uGC*l*1.35;q*=.66/(1.+l*3.6);q=max(q,vec3(0));c=mix(c,q,uCalm);}
 c+=(stars(P+L-uPar*.90,1.5,.86,.50)+stars(P+L-uPar*.78,.85,.80,.9)+stars(P+L-uPar*.55,.42,.76,1.35)*(1.-.6*uCalm))*(1.-.35*uCalm)*uSt;
 if(uGrid>0.){vec2 G=P+vec2(0.,uScr);float near=0.;
  for(int i=0;i<uN;i++){vec2 e=P-uBody[i].xy;float d2=dot(e,e),d=sqrt(d2);float R=uBody[i].w,r=uBody[i].z;if(d<R*1.25){float m=uBK[i].x;float f=1.-smoothstep(.55,1.2,d/R);G+=e*m*f/(d2+r*r*.9);near=max(near,f*smoothstep(r*.9,r*1.4,d));
    float w=fract((d-r)/(R-r)*2.5+uTime*.22);float pr=(d-r)/(R-r);if(pr>0.&&pr<1.)c+=uBK[i].z*uGC*pow(1.-abs(w*2.-1.),14.)*(1.-pr)*.16*uGrid;
    }}
  for(int i=0;i<4;i++)if(uRip[i].w>0.){vec2 e=P-uRip[i].xy;float d=length(e)+1e-3;float k=d-uRip[i].z;G+=e/d*exp(-k*k*2.2)*uRip[i].w;near=max(near,exp(-k*k*2.)*uRip[i].w*1.6);}
  vec2 g=abs(fract(G/1.1)-.5)*1.1;vec2 w=max(fwidth(G),vec2(1e-4));vec2 l=smoothstep(w*1.35,w*.2,.55-g);float ln=max(l.x,l.y)*(1.-min(max(w.x,w.y)*1.1,.9));c+=uGC*ln*(.004+near*.20)*uGrid;
  vec2 cr=smoothstep(w*2.6,w*.6,.55-g);c+=uGC*cr.x*cr.y*(.012+near*.6)*uGrid;}
 o=vec4(c,1.);}`;

/* ---------- hyperspace ---------- */
SH.warp = HEAD + NOISE + `
in vec2 uv;out vec4 o;uniform float uTime,uK,uAsp;uniform vec3 uA,uB,uC;uniform vec2 uCen;
void main(){vec2 p=(uv-uCen)*vec2(uAsp,1.);float r=length(p)+1e-4,a=atan(p.y,p.x)/6.2831853+.5;vec3 c=vec3(0);
 for(int i=0;i<4;i++){float N=70.+float(i)*46.;float x=a*N,id=floor(x),f=abs(fract(x)-.5);float h=h21(vec2(id,float(i)*9.1)),h2=h21(vec2(id+7.,float(i)*3.3));if(h>.62)continue;
  float t=fract(h2*9.+uTime*(.35+h*.9));float R=.03+pow(t,2.4)*1.5;float len=R*(.32+.5*uK);float s=smoothstep(R-len,R,r)*smoothstep(R+.004,R,r);float w=smoothstep(.5,.0,f*(1.+1.2/(r*N*.16+.2)));vec3 k=mix(mix(uA,uB,h2),vec3(1),.35+.4*h);c+=k*s*w*(1.4*t+.25)*1.5;}
 float tn=n2(vec2(cos(a*6.2831853),sin(a*6.2831853))*2.+vec2(0.,uTime*.4-.35/r))*.6+n2(vec2(cos(a*6.2831853),sin(a*6.2831853))*5.+vec2(uTime*.2,uTime*1.1-.6/r))*.4;
 vec3 fog=mix(uC*.35,uB,tn*tn)*smoothstep(.0,.7,r)*tn*.62+uA*exp(-r*9.)*.9;c+=fog;float k=smoothstep(0.,1.,uK);o=vec4(c*k,k);}`;

/* ---------- lit 3D models ---------- */
SH.meshv = HEAD + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aC;layout(location=3) in float aM;uniform mat4 uM;uniform vec4 uCam;uniform vec3 uOff;out vec3 n,c,w,ob,on;flat out int m;
void main(){vec4 q=uM*vec4(aP,1.);q.xyz+=uOff;w=q.xyz;n=mat3(uM)*aN;c=aC;ob=aP;on=aN;m=int(aM+.5);gl_Position=vec4((q.xy-uCam.xy)*uCam.zw,-q.z*.04,1.);}`;
SH.meshf = HEAD + NOISE + `in vec3 n,c,w,ob,on;flat in int m;out vec4 o;uniform vec3 uL,uLc,uSkyC,uHull,uAcc,uEng;uniform float uTime,uThr,uFlash,uAl,uBlink,uDmg,uPan;uniform vec4 uFlat;uniform float uTone;uniform vec2 uCut;uniform vec4 uPt;
void main(){if(uFlat.a>0.){o=uFlat;return;}vec3 N=normalize(n),V=vec3(0,0,1);if(N.z<0.&&m!=3)N=normalize(N*vec3(1,1,.2));vec3 a=m==1?uHull:m==2?uAcc:c;float gls=1.;
 // plating: thin seams, slightly different sheets, rivets. Only where a sheet of metal would be.
 if(uPan>0.&&m<3){vec3 an=abs(on);vec2 g=an.z>.45?ob.xy:an.y>an.x?ob.xz:ob.yz;g=g*uPan+vec2(0.,.5);float row=floor(g.y*1.55);g=vec2(g.x+h21(vec2(row,3.))*.7,g.y*1.55);vec2 id=floor(g),f=fract(g),fw=max(fwidth(g),vec2(1e-4));vec2 e=min(f,1.-f)/fw;float vis=1.-smoothstep(.22,.55,max(fw.x,fw.y));
  float ln=smoothstep(1.35,.35,min(e.x,e.y))*vis;float t=h21(id+7.);a*=mix(1.,.90+.20*t,vis);a*=1.-.52*ln;gls=mix(1.,.7+.7*t,vis)*(1.-ln);}
 float burn=0.,rim=0.;
 if(uCut.x!=0.){float k=(ob.x-uCut.y+(n3(ob*7.)-.5)*.22)*uCut.x;if(k<0.)discard;rim=smoothstep(.07,.0,k)*1.3;burn=smoothstep(.26,.04,k);a=mix(a,vec3(.012),burn*.9);}
 if(uDmg>0.&&m!=3){vec3 q=ob*3.1+4.7;float k=n3(q)*.55+n3(q*2.6+3.)*.30+n3(q*6.1)*.15;float th=mix(.80,.36,uDmg);burn=smoothstep(th-.10,th+.05,k);float hole=th+.115;
  if(k>hole+.022&&m!=4)discard;rim=smoothstep(hole-.055,hole+.01,k)*step(.12,uDmg);a=mix(a,vec3(.012,.010,.009)+a*.05,burn*.94);gls*=1.-burn*.9;}
 float d=dot(N,uL);float df=smoothstep(-.25,1.,d);df=df*df*1.25+max(d,0.)*.35;vec3 H=normalize(uL+V);float sp=pow(max(dot(N,H),0.),m==4?90.:28.)*(m==4?2.4:m==6?.12:.26)*gls;
 float fr=pow(1.-max(N.z,0.),3.);vec3 k=a*(uLc*df+uSkyC*(.30+.22*N.y))+uLc*sp+uSkyC*fr*.95*smoothstep(-.9,.4,N.y+.3)*mix(1.,.25,burn);
 if(m==4){vec3 rf=reflect(-V,N);k=a*.22+uSkyC*(.35+.5*smoothstep(-.2,.5,rf.y))*.8+uLc*sp+vec3(1.)*fr*.55;k+=vec3(1.)*smoothstep(.86,.9,dot(N,normalize(vec3(-.45,.55,.7))))*1.1;k*=1.-.8*burn;}
 if(m==3)k=c*1.55;if(m==5)k=c*(.25+uBlink*4.);if(m==7)k=uEng*(.35+uThr*5.)*(1.-.9*burn);
 vec3 pl=uPt.xyz-w;float pd=dot(pl,pl);k+=a*uEng*uPt.w*max(dot(N,normalize(pl)),0.)/(1.+pd*7.);
 k+=vec3(2.3,.60,.09)*rim*(.55+.45*sin(uTime*11.+ob.x*9.+ob.y*13.));
 k=mix(k,vec3(2.6,2.3,2.),uFlash);o=vec4(k*uAl*uTone,uAl);}`;

/* ---------- ribbons: engine plume, tethers ---------- */
SH.ribv = HEAD + `layout(location=0) in vec2 aP;layout(location=1) in vec2 aU;layout(location=2) in vec4 aC;uniform vec4 uCam;out vec2 u;out vec4 c;void main(){u=aU;c=aC;gl_Position=vec4((aP-uCam.xy)*uCam.zw,0,1);}`;
SH.ribf = HEAD + NOISE + `in vec2 u;in vec4 c;out vec4 o;uniform float uTime;uniform int uMode;void main(){float e=1.-abs(u.y);
 if(uMode==0){float n=n2(vec2(u.x*3.2-uTime*7.,u.y*1.6+3.))*.6+n2(vec2(u.x*8.-uTime*13.,u.y*3.))*.4;float b=smoothstep(0.,.9,e)*(.35+1.1*n);float core=smoothstep(.55,1.,e)*c.a;vec3 k=c.rgb*b*c.a*1.5+vec3(1.)*core*core*1.1;o=vec4(k,0.);}
 else if(uMode==2){float n=n2(vec2(u.x*1.4-uTime*16.,u.y*2.));float n1=n2(vec2(u.x*5.-uTime*34.,u.y*4.));float w=e+(n-.5)*.35;float core=smoothstep(.52,.80,w),mid=smoothstep(.16,.66,w)*(.65+.6*n1),halo=e*e*.42;o=vec4((c.rgb*(mid*1.7+halo)+vec3(1.)*core*1.9)*c.a,core*c.a*.5);}
 else if(uMode==3){float j=smoothstep(0.,1.,e);o=vec4((c.rgb*pow(j,1.5)*1.6+vec3(1.)*smoothstep(.62,.95,j)*2.)*c.a,0.);}
 else{float b=smoothstep(0.,.6,e);float a=b*c.a;o=vec4(c.rgb*a,a*.6);}}`;

/* ---------- sprites: glow, disc, ring, spark, glint, dust ---------- */
SH.sprv = HEAD + `layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aD;uniform vec4 uCam;out vec2 q;out vec4 c;flat out vec2 k;
void main(){vec2 v=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1);q=v;c=vec4(aB.yzw,aD.x);k=aD.yz;float s=sin(aB.x),t=cos(aB.x);vec2 r=mat2(t,s,-s,t)*(v*aA.zw);gl_Position=vec4((aA.xy+r-uCam.xy)*uCam.zw,0,1);}`;
SH.sprf = HEAD + `in vec2 q;in vec4 c;flat in vec2 k;out vec4 o;void main(){float r=length(q);float a=0.;int m=int(k.x+.5);
 if(m==0){a=exp(-r*r*4.5)-.011;a=max(a,0.);}
 else if(m==1){float w=fwidth(r);a=smoothstep(1.,1.-w*1.8,r);}
 else if(m==2){float w=max(fwidth(r)*1.4,.028);a=smoothstep(w,0.,abs(r-.94))+exp(-pow((r-.94)*9.,2.))*.35*step(r,1.);}
 else if(m==3){float x=abs(q.x),y=abs(q.y);a=smoothstep(1.,0.,x)*smoothstep(1.,.0,y);a*=a*1.6;}
 else if(m==4){vec2 p=abs(q);float st=max(0.,1.-r);a=st*st*(smoothstep(.16,.0,p.x)+smoothstep(.16,.0,p.y))*.9+exp(-r*r*26.)*1.3;}
 else if(m==5){float w=max(fwidth(r)*1.4,.03);float an=atan(q.y,q.x);a=smoothstep(w,0.,abs(r-.92))*smoothstep(-.15,.15,sin(an*8.));}
 if(m==6){float b=smoothstep(1.,.96,r)*(pow(r,5.)*.9+.10)+smoothstep(.10,.0,length(q-vec2(-.38,.42))-.10)*.7;o=vec4(c.rgb*c.a*b,c.a*b*.35);return;}
 if(m==7){float ha=smoothstep(1.,.62,r)*.85,rg=smoothstep(.70,.60,r),co=smoothstep(.27,.13,r);vec3 z=mix(c.rgb*mix(1.05,1.75,smoothstep(.70,.30,r)),vec3(1.7),co)*rg;o=vec4(z*c.a,max(ha,rg)*c.a);return;}
 if(m==8){float x=q.x,y=q.y;float b=smoothstep(1.,.0,abs(y))*smoothstep(-1.,.55,x)*smoothstep(1.,.8,x);float w=smoothstep(.55,.0,abs(y))*smoothstep(-.35,.7,x)*smoothstep(1.,.86,x);o=vec4((c.rgb*b*1.7+vec3(1.)*w*1.5)*c.a,b*c.a*.25);return;}
 o=vec4(c.rgb*c.a*a,c.a*a*(1.-k.y));}`;

/* ---------- light bleeding, then the final picture ---------- */
SH.down = HEAD + `in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uS;uniform float uTh;void main(){vec3 c=texture(uT,uv+uS*vec2(-1,-1)).rgb+texture(uT,uv+uS*vec2(1,-1)).rgb+texture(uT,uv+uS*vec2(-1,1)).rgb+texture(uT,uv+uS).rgb;c*=.25;if(uTh>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uTh*.55,uTh*1.5,l);c=min(c,vec3(9.));}o=vec4(c,1.);}`;
SH.up = HEAD + `in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uS;uniform float uK;void main(){vec3 c=texture(uT,uv).rgb*4.;c+=(texture(uT,uv+uS*vec2(1,0)).rgb+texture(uT,uv-uS*vec2(1,0)).rgb+texture(uT,uv+uS*vec2(0,1)).rgb+texture(uT,uv-uS*vec2(0,1)).rgb)*2.;c+=texture(uT,uv+uS).rgb+texture(uT,uv-uS).rgb+texture(uT,uv+uS*vec2(1,-1)).rgb+texture(uT,uv+uS*vec2(-1,1)).rgb;o=vec4(c/16.*uK,1.);}`;
SH.comp = HEAD + NOISE + `in vec2 uv;out vec4 o;uniform sampler2D uT,uB;uniform float uTime,uAsp,uSlow,uChr,uGl,uFade,uFlash,uBloom;uniform vec4 uSh[4];uniform vec3 uFl;uniform float uDk;uniform vec3 uLt;
void main(){vec2 u=uv;float gl=uGl;if(gl>0.){float l=floor(uv.y*90.);u.x+=(h21(vec2(l,floor(uTime*24.)))-.5)*.05*gl*step(.55,h21(vec2(l*.13,floor(uTime*17.))));u.y+=sin(uTime*60.)*.0015*gl;}
 float rim=0.;for(int i=0;i<4;i++)if(uSh[i].w>0.){vec2 d=(u-uSh[i].xy)*vec2(uAsp,1.);float r=length(d)+1e-4;float k=(r-uSh[i].z);float f=exp(-k*k*900.)*uSh[i].w;u-=d/r*f*.055/vec2(uAsp,1.);rim+=f;}
 vec2 c=u-.5;float r2=dot(c,c);vec2 ab=c*(uChr*.017+gl*.012+uSlow*.004)*(.3+r2*3.);
 vec3 k;k.r=texture(uT,u+ab).r;k.g=texture(uT,u).g;k.b=texture(uT,u-ab).b;vec3 b=texture(uB,u).rgb;
 if(uDk>0.){vec2 d=(u-uLt.xy)*vec2(uAsp,1.)/uLt.z;float cy=max(d.y,0.),cw=.16+cy*.27;float li=exp(-dot(d,d)*1.5)+.95*smoothstep(cw,cw*.35,abs(d.x))*exp(-cy*.30)*smoothstep(0.,.25,d.y)+dot(b,vec3(.55));float em=smoothstep(.75,1.8,max(k.r,max(k.g,k.b)));k*=mix(1.,clamp(li+em,.035,1.),uDk);}
 k+=b*uBloom;k+=rim*.10*uFl;
 float g=dot(k,vec3(.3,.55,.15));k=mix(k,mix(vec3(g),uFl*g*1.15,.45),uSlow*.42);k*=1.-uSlow*smoothstep(.10,.62,r2)*.75;
 k*=1.-smoothstep(.16,.78,r2)*.55;k+=uFlash*uFl;k=1.-exp(-k*1.35);k=pow(k,vec3(.52));k=mix(k,k*k*(3.-2.*k),.42);
 if(gl>0.)k*=.86+.14*sin(uv.y*900.);k*=uFade;k+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.016;o=vec4(k,1.);}`;

/* ---------- standing on a planet: pass 0 is the sky, pass 1 the hills and the ground ---------- */
SH.land = HEAD + NOISE + `
in vec2 uv;out vec4 o;uniform vec4 uView;uniform vec3 uC[4];uniform vec3 uAtm,uGlow,uLc,uSunP;uniform int uType,uPass;uniform float uSeed,uTime,uPx,uHz,uAir,uDusk,uPar;uniform vec4 uPad;
float f4(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=M2*p*2.07+7.3;a*=.5;}return s;}
float f3(vec2 p){float a=.55,s=0.;for(int i=0;i<3;i++){s+=a*n2(p);p=M2*p*2.1+3.1;a*=.5;}return s;}
vec3 hor(){vec3 h=mix(uAtm*uAtm*1.15,uAtm,.30)*mix(.16,.92,smoothstep(.1,.7,uAir))+vec3(.10,.045,.02)*uAir;return mix(h,uAtm*.05+vec3(.50,.055,.04)*(.40+.60*uAir),uDusk);}
float hill(float x,float s){float v=0.,a=.55;vec2 q=vec2(x,s*7.7);
 if(uType==2){for(int i=0;i<4;i++){v+=a*(1.-abs(n2(q)*2.-1.));q=q*2.13+vec2(4.1,2.2);a*=.45;}return pow(v,2.1)*1.45;}
 if(uType==3){v=f3(q*1.4)*.42;for(int i=-1;i<2;i++){float id=floor(x*.42)+float(i);float r=h21(vec2(id,s+3.));float c=(id+.25+.5*r)/.42;float w=1.1+r*1.2;float d=abs(x-c)/w;v=max(v,min(.92*pow(max(0.,1.-d),1.25)*(.6+.8*r),.70*(.6+.8*r)));}return v;}
 if(uType==4){float n=f3(q*1.1);return mix(n*.55,floor(n*5.)/5.*.75+smoothstep(.75,1.,fract(n*5.))*.15,.6);}
 if(uType==5){v=f3(q)*.35;for(int i=-1;i<2;i++){float id=floor(x*1.3)+float(i);float r=h21(vec2(id,s+9.));if(r<.38)continue;float c=(id+.3+.4*h21(vec2(id,s)))/1.3;float d=(x-c)/(.13+.20*r);float cap=(x-c)/(.30+.30*r);v=max(v,(1.-smoothstep(.75,1.,abs(d)))*r*.92);v=max(v,r*(.80+.26*sqrt(max(0.,1.-cap*cap)))*step(abs(cap),1.));}return v;}
 if(uType==1){for(int i=0;i<4;i++){v+=a*(1.-pow(abs(n2(q)*2.-1.),1.6));q=q*1.9+vec2(3.,1.7);a*=.5;}return v*.62;}
 return f4(q)*.95;}
float edge(vec2 p,out float id){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 m=vec2(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 r=g+h22(i+g)*.85-f;float d=dot(r,r);if(d<a){b=a;a=d;m=i+g;}else if(d<b)b=d;}id=h21(m);return sqrt(b)-sqrt(a);}
float hgt(vec2 w){float h=f4(w*1.3);if(uType==5)h=h*.6+.28*sin(w.y*5.+f3(w*.8)*7.);if(uType==0)h=h*.55+.20*sin(w.x*1.1+w.y*4.2+n2(w*1.3)*5.);
 if(uType==4||uType==1){vec2 g=w*.62;for(int k=0;k<2;k++){vec2 i=floor(g),f=fract(g);vec2 c=.5+(h22(i+float(k)*7.)-.5)*.34;float r=.10+.135*h21(i+3.+float(k));float d=length(f-c)/r;h+=(smoothstep(1.35,1.,d)*smoothstep(.62,1.,d)*.55-smoothstep(1.,.35,d)*.42)*(uType==4?1.:.4);g=g*1.9+11.3;}}return h;}
vec3 soil(vec2 w,float z,float ft,vec3 li,vec3 r0,vec3 r1){
  float e=.035*max(1.,z*.35);float h0=hgt(w);vec2 gr=vec2(hgt(w+vec2(e,0))-h0,hgt(w+vec2(0,e))-h0)/e*ft;gr*=mix(.45,1.,smoothstep(.35,1.1,z));vec3 N=normalize(vec3(-gr*.42,1.));float df=max(dot(N,normalize(vec3(-.62,.30,.55))),0.);
  float n=f3(w*.55+4.);vec3 a=mix(r0,r1,smoothstep(.25,.75,n));vec3 em=vec3(0);float sp=0.,id;
  if(uType==0){a=mix(uC[1],uC[2],smoothstep(.30,.62,n+.25*(h0-.4)));a*=.82+.36*n2(w*9.);}
  if(uType==1){a=mix(uC[2],uC[3],n)*.80;}
  if(uType==2){float k=edge(w*.85,id);a=mix(uC[1],uC[0],smoothstep(.35,.7,h0)*.5);float cr=smoothstep(.07,.0,k)*ft;a=mix(a,uC[3]*.8,cr*.75);em+=uGlow*cr*.05;sp=.55;}
  if(uType==3){float k=edge(w*.75+n2(w*2.)*.35,id);a=mix(uC[0]*1.3,uC[1],id*.7);float cr=smoothstep(.10,.0,k)*ft;em+=vec3(3.2,.78,.10)*cr*(.55+.45*sin(uTime*1.3+id*19.))*.95+vec3(.9,.16,.02)*smoothstep(.38,.0,k)*.22;df*=1.-.7*cr;}
  if(uType==4){a=mix(uC[0],uC[2],n)*(.82+.3*n2(w*7.));}
  if(uType==5){a=mix(uC[1]*.62,uC[0]*1.4,n);float k=edge(w*1.9,id);float dt=smoothstep(.55,.95,k)*step(.72,id);em+=uGlow*dt*ft*(.55+.45*sin(uTime*1.7+id*40.))*.9;}
  a*=mix(1.,.74+.52*f3(w*7.),.85*ft);{vec2 i=floor(w*3.2),f=fract(w*3.2);float k=h21(i+2.7);if(k>.86){vec2 c=.3+.4*h22(i);float r=.06+.16*(k-.86)*7.;vec2 q=(f-c)*vec2(1.,.62);float m=smoothstep(r,r*.8,length(q))*ft*smoothstep(.62,1.0,z)*(uPass==2?0.:1.);a=mix(a,mix(r0,r1,.3)*(.55+1.1*clamp(.5+(q.y-q.x)/r*.6,0.,1.)),m);a*=1.-.5*smoothstep(r*1.5,r*.9,length(q-vec2(r*.7,-r*.35)))*(1.-m)*ft*smoothstep(.62,1.0,z)*(uPass==2?0.:1.);}}
  vec3 q=a*(li*(df*1.35+.03)+uAtm*.17+.02)+em;q+=li*pow(max(dot(N,normalize(vec3(-.3,.15,1.))),0.),40.)*sp*.5;return q;}
void main(){vec2 P=uView.xy+(uv-.5)*uView.zw;vec3 H=hor();float y=P.y-uHz;
 if(uPass==0){float t=clamp(y/7.5,0.,1.);vec3 z=uAtm*uAtm*.13*uAir*(1.-.75*uDusk)+vec3(.004,.006,.012);vec3 c=mix(H,z,pow(t,.52-.10*uAir));c=mix(c,z*.6,1.-min(1.,uAir*1.4+.12+exp(-max(y,0.)*1.6)*.75));
  vec2 g=P*3.1,i=floor(g),f=fract(g)-.5;float k=h21(i+4.);if(k>.80){vec2 q=f-(h22(i)-.5)*.7;c+=vec3(.8,.9,1.)*smoothstep(uPx*3.1*1.7,0.,length(q))*(k-.8)*6.*(1.-.80*uAir*(1.-t))*(.7+.3*sin(uTime*2.+k*90.));}
  float sd=length(P-uSunP.xy);vec3 sc=mix(uLc,vec3(1.,.35,.2),uDusk*.7);c+=sc*(smoothstep(uSunP.z,uSunP.z*.86,sd)*2.6+exp(-sd*sd*2.2)*.42+exp(-sd*1.15)*.24*(.25+uAir));
  if(uType==0||uType==5){float n=f4(vec2(P.x*.28+uTime*.012+uSeed,y*1.15+n2(P*.7)*.5));float cl=smoothstep(.50,.78,n)*smoothstep(.1,1.2,y)*smoothstep(6.5,2.,y);c=mix(c,mix(H*1.25,sc*.95,.45),cl*.62);}
  if(uType==1){float n=f4(vec2(P.x*.22+uTime*.02+uSeed,y*.9));float b=.5+.5*sin(y*2.3+n*5.+uSeed);c=mix(c,mix(uC[1],uC[3],b)*(.30+.45*uAir)*mix(1.,.45,uDusk),smoothstep(5.8,.2,y)*.75*smoothstep(.25,.7,n+.25*b));}
  if(uType==2){float a=0.;for(int j=0;j<3;j++){float fj=float(j);float w=n2(vec2(P.x*.45+fj*3.+uTime*.05,uSeed+fj))*2.2+2.1+fj*.75;float d=y-w;a+=exp(-abs(d)*(d>0.?.9:6.))*(.5+.5*n2(vec2(P.x*5.+uTime*.35,fj)))*(.5-.12*fj);}c+=mix(vec3(.08,.85,.55),vec3(.25,.35,1.),clamp(y*.2,0.,1.))*a*.42;}
  if(uType==3)c+=vec3(.75,.16,.03)*exp(-max(y,0.)*.9)*(.45+.35*f3(vec2(P.x*.5+uTime*.05,y-uTime*.1)));
  o=vec4(c,1.);return;}
 vec4 c=vec4(0);vec3 li=mix(uLc,vec3(1.,.42,.26)*.75,uDusk);vec3 r0=mix(uC[0],uC[1],.45),r1=uC[2];if(uType==3){r0=uC[0]*1.2+.006;r1=uC[1];}if(uType==2){r0=uC[3]*.6+uC[2]*.4;r1=uC[1];}if(uType==1){r0=uC[1];r1=uC[3];}if(uType==5){r0=uC[1]*.75;r1=uC[2];}
 if(uPass==2){vec3 a=soil(uv*vec2(5.,10.)+uSeed,1.25,1.,li,r0,r1);o=vec4(sqrt(a*.5),1.);return;}
 for(int L=0;L<3;L++){float l=float(L);float fr=.34+l*.24;float x=(P.x+uPar*(.10+l*.16))*fr+l*13.7+uSeed;float am=2.15-l*.62,b0=.02-l*.05;float h=hill(x,l+uSeed*.1)*am+b0;if(y>h+.03)continue;float e=.05*fr;float sl=(hill(x+e,l+uSeed*.1)-hill(x-e,l+uSeed*.1))*am/(.10);
  float n=f4(vec2(P.x*(2.2+l),y*(3.1+l*.6))+l*5.);float df=clamp(.55-sl*.42+(n-.5)*1.15,0.,1.25);vec3 a=mix(r0,r1,smoothstep(.35,.75,n)*.55);
  if(uType==0||uType==2)a=mix(a,uC[uType==0?3:1],smoothstep(.75,1.15,y/am*2.+n*.55)*(uType==2?.9:.7));
  vec3 q=a*(li*df*.95+uAtm*.16);if(uType==3){float v=abs(n2(vec2(x*5.,y*1.7-uTime*.05))*2.-1.);q+=vec3(2.6,.62,.08)*smoothstep(.12,.0,v)*smoothstep(.15,.9,y)*.7;}
  if(uType==5)q+=uGlow*pow(max(0.,1.-abs(y-h+.03)*9.),2.)*.30;
  float hz=(.74-l*.25)*mix(.25,1.,uAir);hz=clamp(hz+exp(-max(y,0.)*1.5)*.30*uAir,0.,.95);q=mix(q,H*(uType==1?1.15:.92),hz);float al=smoothstep(uPx,-uPx,y-h);c=mix(c,vec4(q,1.),al);}
 float g=-.03+.05*(n2(vec2(P.x*1.7+uPar*.5,uSeed))-.5);
 if(y<g+.02){float d=max(g-y,.0)+.045;float z=1.75/d;vec2 w=vec2((P.x+uPar*.6)*z,z*2.7)*1.05+uSeed;float ft=clamp(1.5-z*uPx*5.,0.,1.);
  vec3 q=soil(w,z,ft,li,r0,r1);
  if(uPad.w>0.){vec2 p=(P-uPad.xy)/vec2(uPad.z,uPad.z*.33);float r=length(p);float aa=uPx/uPad.z*3.;float in_=smoothstep(1.+aa,1.-aa,r);
   if(uPad.w<1.5){vec3 m=vec3(.075,.085,.10)*(li*.9+.25);float an=atan(p.y,p.x);m*=.82+.18*step(.05,abs(fract(an/6.2831853*12.)-.5));m*=.9+.2*n2(p*9.);m=mix(m,vec3(1.,.42,.12)*(li*.8+.2),smoothstep(aa,-aa,abs(r-.80)-.035));m=mix(m,vec3(.95,.88,.74)*(li*.8+.2),smoothstep(aa,-aa,abs(r-.42)-.025)*step(.12,abs(fract(an/6.2831853*4.)-.5)));float rim=smoothstep(.955,.975,r);m=mix(m,vec3(.35,.38,.42)*(li*.8+.2),rim);q=mix(q*(1.-.55*smoothstep(1.25,1.,r)),m,in_);}
   else q*=1.-.72*smoothstep(1.,.15,r+.25*(n2(p*5.)-.5))*(uPad.w-2.);}
  q=mix(q,H*.92,clamp((1.-exp(-(z-1.)*.075))*mix(.35,1.,uAir),0.,.92));float al=smoothstep(uPx,-uPx,y-g);c=mix(c,vec4(q,1.),al);}
 o=vec4(c.rgb,c.a);}`;

/* ---------- your flag: a waving cloth with the game's sign on it ---------- */
SH.flagv = HEAD + `uniform vec4 uCam,uQ;uniform float uTime,uOpen;out vec2 p;out float sh;
void main(){int q=gl_VertexID/6,k=gl_VertexID%6;ivec2 c=ivec2(q%18,q/18)+ivec2(k==1||k==2||k==4?1:0,k==2||k==4||k==5?1:0);p=vec2(c)/vec2(18.,6.);float u=p.x*uOpen,a=u*6.4-uTime*7.,w=.085*sqrt(u);float yy=sin(a)*w*.5+cos(a*.6+1.)*w*.35-u*u*.05-(1.-uOpen)*.18*p.x;sh=cos(a)*sqrt(u);
 vec2 P=uQ.xy+vec2(u*uQ.z*(1.-.06*abs(sh)),(p.y-1.)*uQ.w+yy*uQ.z);gl_Position=vec4((P-uCam.xy)*uCam.zw,0.,1.);}`;
SH.flagf = HEAD + `in vec2 p;in float sh;out vec4 o;uniform vec3 uF,uS,uLc;uniform float uAspF;
void main(){vec2 q=(p-.5)*vec2(uAspF,1.);float r=length(q),e=fwidth(r)*1.1;vec3 c=uF;float ring=smoothstep(e,-e,abs(r-.265)-.062);c=mix(c,uS,ring);vec2 d=q-vec2(.188,.188);float m=length(d);c=mix(c,uF,smoothstep(e,-e,m-.135));c=mix(c,uS,smoothstep(e,-e,m-.092));
 float hem=step(p.x,.045)+step(.93,abs(p.y*2.-1.));c=mix(c,uS*.9,clamp(hem,0.,1.)*.8);o=vec4(c*(uLc*.72+.22)*(1.+.42*sh),1.);}`;

/* ---------- the same ground seen from above in a fight: one painted picture that scrolls ---------- */
SH.low = HEAD + NOISE + `in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec4 uView;uniform vec3 uAtm;uniform float uTime,uAir,uPar,uScrl,uDm;
void main(){vec2 P=uView.xy+(uv-.5)*uView.zw,g=P+vec2(uPar*.25,uScrl);vec2 w=g*.34/vec2(5.,10.)+vec2(.5,0.);vec3 a=texture(uT,w).rgb;a=a*a*2.;float cs=n2(g*.16+vec2(uTime*.02,3.));a*=.55+.75*smoothstep(.75,.25,cs);float l=dot(a,vec3(.35,.5,.15));a=mix(vec3(l)*mix(vec3(1.),uAtm,.4),a,mix(.5,.80,smoothstep(.1,.5,uDm)));
 float cl=n2(vec2(P.x*.30,(P.y+uScrl*1.7)*.22)+9.)*.65+n2(vec2(P.x*.9,(P.y+uScrl*1.7)*.7))*.35;a=mix(a,mix(uAtm,vec3(1.),.35)*.55,smoothstep(.55,.85,cl)*.30*uAir);a*=uDm;o=vec4(a/(1.+l*uDm*1.1),1.);}`;

/* Swasthya Manch motion engine for HyperFrames. Draws only what PLAN says; no randomness, no network, seekable. */
(function(){
const P=window.PLAN,W=P.w,H=P.h,B=P.base,V=H>W,tl=gsap.timeline({paused:true});
const $=i=>document.getElementById(i),at=t=>Math.max(0,t-B),N={immediateRender:false};
const ft=(s,a,b,t,d,e)=>tl.fromTo(s,a,{...b,duration:Math.max(d,.02),ease:e||"power2.out",...N},Math.max(0,t));
// an entrance: the element already sits in its hidden start state before its time comes
const en=(s,a,b,t,d,e)=>tl.fromTo(s,a,{...b,duration:Math.max(d,.02),ease:e||"power2.out"},Math.max(0,t));
const to=(s,b,t,d,e)=>tl.to(s,{...b,duration:Math.max(d,.02),ease:e||"power2.in"},Math.max(0,t));
const on=(s,a,b)=>{gsap.set(s,{autoAlpha:0});tl.set(s,{autoAlpha:1},Math.max(0,a));if(b!=null)tl.set(s,{autoAlpha:0},Math.max(0,b));};
let pn=0;
const panel=(c,st,z)=>{const d=document.createElement("div");d.className="panel";d.id="pn"+(pn++);d.style.cssText=`background:${c};${st}`;if(z)d.style.zIndex=z;$("root").appendChild(d);return d;};
const clr=(s,t)=>tl.set(s,{clipPath:"none",webkitMaskImage:"none",maskImage:"none",filter:"none",x:0,y:0,scale:1,scaleX:1,scaleY:1,rotation:0,opacity:1},t);
const C=P.colors;

/* ---- transitions: A = outgoing layer, Bn = incoming layer, z = index of Bn, t = start, d = length ---- */
const push=(x,y)=>(A,b,t,d)=>{ft(A,{x:0,y:0},{x:-x*W,y:-y*H},t,d,"power3.inOut");ft(b,{x:x*W,y:y*H},{x:0,y:0},t,d,"power3.inOut");};
const whip=(x,y)=>(A,b,t,d)=>{const f=x?"wx":"wy",k=x?"44 0":"0 34";tl.set([A,b],{filter:`url(#${f})`},t);
  ft("#"+f+"b",{attr:{stdDeviation:"0 0"}},{attr:{stdDeviation:k}},t,d*.5,"power2.in");to("#"+f+"b",{attr:{stdDeviation:"0 0"}},t+d*.5,d*.48,"power2.out");
  push(x,y)(A,b,t,d);tl.set([A,b],{filter:"none"},t+d);};
const cover=(x,y)=>(A,b,t,d)=>{ft(A,{x:0,y:0,filter:"brightness(1)"},{x:-x*W*.28,y:-y*H*.28,filter:"brightness(.45)"},t,d,"power2.inOut");ft(b,{x:x*W,y:y*H},{x:0,y:0},t,d,"power3.out");};
const top=(A,z,t)=>tl.set(A,{zIndex:z+1},t);
const reveal=(x,y)=>(A,b,t,d,z)=>{top(A,z,t);ft(A,{x:0,y:0,rotation:0},{x:-x*W*1.08,y:-y*H*1.08,rotation:x*-3},t,d,"power3.in");ft(b,{scale:1.18},{scale:1},t,d,"power2.out");};
const iris=(x,y)=>(A,b,t,d)=>{const r=Math.hypot(W,H);ft(b,{clipPath:`circle(0px at ${x}% ${y}%)`},{clipPath:`circle(${r}px at ${x}% ${y}%)`},t,d,"power2.in");};
const mask=(g,e)=>(A,b,t,d)=>{tl.set(b,{webkitMaskImage:g,maskImage:g},t);ft(b,{"--p":0},{"--p":1},t,d,e||"power2.inOut");};
const spin=s=>(A,b,t,d)=>{ft(A,{scale:1,rotation:0,opacity:1},{scale:2,rotation:14*s,opacity:0},t,d,"power2.in");tl.set(b,{opacity:0},t);ft(b,{scale:1.8,rotation:-12*s,opacity:0},{scale:1,rotation:0,opacity:1},t+d*.1,d*.9,"power3.out");};
const bars=(s,n)=>(A,b,t,d)=>{const w=W*(V?.34:.17),k=W*(V?.5:.16);
  for(let i=0;i<n;i++){const p=panel(C.bars[i%C.bars.length],`left:0;top:-5%;width:${w}px;height:110%`);gsap.set(p,{skewX:-13*s});on(p,t,t+d);const o=(i+1)*w*.96;
    ft(p,{x:s>0?-o-k*.6+0:W+o-w+k*.6},{x:s>0?W+k+(n-i-1)*w*.96+k*.2:-k-w-(n-i-1)*w*.96-k*.2},t,d,"power1.inOut");}
  const a0=s>0?`polygon(-60% 0%,-${45+n*4}% 0%,-${60+n*4}% 100%,-60% 100%)`:`polygon(160% 0%,${160+n*4}% 0%,${145+n*4}% 100%,160% 100%)`;
  const a1=s>0?"polygon(-60% 0%,125% 0%,110% 100%,-60% 100%)":"polygon(160% 0%,-10% 0%,-25% 100%,160% 100%)";
  ft(b,{clipPath:a0},{clipPath:a1},t,d,"power1.inOut");};
const block=(x,y)=>(A,b,t,d)=>{const m=t+d*.5;C.bars.slice(0,2).forEach((c,i)=>{const p=panel(c,"inset:0");on(p,t,t+d);const g=i*d*.07;
   ft(p,{x:-x*W,y:-y*H},{x:0,y:0},t+g,d*.43-g,"power3.in");to(p,{x:x*W,y:y*H},m+(1-i)*d*.07+.01,d*.42,"power3.out");});cut(A,b,t,m);};
const cut=(A,b,t,m)=>{ft(b,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 100% 0)"},t,m-t-.01,"none");tl.set(b,{clipPath:"inset(0 0 0% 0)"},m);};
const T={
 whip_left:whip(1,0),whip_right:whip(-1,0),whip_up:whip(0,1),whip_down:whip(0,-1),push_left:push(1,0),push_right:push(-1,0),push_up:push(0,1),push_down:push(0,-1),
 zoom_hit:(A,b,t,d)=>{ft(b,{scale:1.5,filter:"brightness(1.5)"},{scale:1,filter:"brightness(1)"},t,d*1.1,"power4.out");},
 flash_cut:(A,b,t,d)=>{const p=panel("#fff","inset:0");on(p,t,t+d+.12);ft(p,{opacity:.85},{opacity:0},t,d+.1,"power2.out");ft(b,{scale:1.1},{scale:1},t,d+.1,"power3.out");},
 glitch:(A,b,t,d)=>{const s=d/6;[[-46,1.04,80],[38,1.06,-60],[-22,1.02,140],[16,1.03,-90],[-8,1.01,40]].forEach((g,i)=>tl.set(b,{x:g[0],scale:g[1],filter:`hue-rotate(${g[2]}deg) contrast(1.3) saturate(1.6)`,clipPath:i%2?"inset(0 0 0 0)":"inset(8% 0 14% 0)"},t+i*s));tl.set(b,{x:0,scale:1,filter:"none",clipPath:"none"},t+5*s);},
 squeeze:(A,b,t,d)=>{tl.set(A,{transformOrigin:"0% 50%"},t);tl.set(b,{transformOrigin:"100% 50%"},t);ft(A,{scaleX:1},{scaleX:0},t,d,"power2.inOut");ft(b,{scaleX:0},{scaleX:1},t,d,"power2.inOut");tl.set([A,b],{transformOrigin:"50% 50%"},t+d);},
 wipe_left:mask("linear-gradient(270deg,#000 calc(var(--p)*120% - 20%),transparent calc(var(--p)*120%))"),wipe_right:mask("linear-gradient(90deg,#000 calc(var(--p)*120% - 20%),transparent calc(var(--p)*120%))"),
 iris_center:iris(50,50),iris_left:iris(18,70),iris_right:iris(82,30),
 cover_left:cover(1,0),cover_right:cover(-1,0),cover_up:cover(0,1),cover_down:cover(0,-1),reveal_left:reveal(1,0),reveal_right:reveal(-1,0),reveal_up:reveal(0,1),
 blinds_v:mask("repeating-linear-gradient(90deg,#000 0 calc(var(--p)*161px),transparent calc(var(--p)*161px) 160px)"),blinds_h:mask("repeating-linear-gradient(0deg,#000 0 calc(var(--p)*136px),transparent calc(var(--p)*136px) 135px)"),
 blinds_diag:mask("repeating-linear-gradient(125deg,#000 0 calc(var(--p)*151px),transparent calc(var(--p)*151px) 150px)"),
 barn_h:(A,b,t,d)=>{ft(A,{scale:1},{scale:1.25},t,d,"power2.in");ft(b,{clipPath:"inset(50% 0% 50% 0%)"},{clipPath:"inset(0% 0% 0% 0%)"},t,d,"power3.inOut");},
 barn_v:(A,b,t,d)=>{ft(A,{scale:1},{scale:1.25},t,d,"power2.in");ft(b,{clipPath:"inset(0% 50% 0% 50%)"},{clipPath:"inset(0% 0% 0% 0%)"},t,d,"power3.inOut");},
 clock:mask("conic-gradient(#000 calc(var(--p)*361deg),transparent calc(var(--p)*361deg + .5deg))"),
 dots:(A,b,t,d)=>{const g="radial-gradient(circle at center,#000 calc(var(--p)*74%),transparent calc(var(--p)*76%))";tl.set(b,{webkitMaskImage:g,maskImage:g,webkitMaskSize:"120px 120px",maskSize:"120px 120px"},t);ft(b,{"--p":0},{"--p":1},t,d,"power1.in");},
 spin_cw:spin(1),spin_ccw:spin(-1),
 zoom_through:(A,b,t,d,z)=>{top(A,z,t);ft(A,{scale:1,opacity:1},{scale:3.2,opacity:0},t,d,"power2.in");ft(b,{scale:.72},{scale:1},t,d,"power2.out");},
 bars_left:bars(-1,2),bars_right:bars(1,2),crossfade:(A,b,t,d)=>ft(b,{opacity:0},{opacity:1},t,d,"sine.inOut"),
 panel_left:block(-1,0),panel_right:block(1,0),panel_up:block(0,-1),
 doors:(A,b,t,d)=>{const m=t+d*.5;[[0,"left:0;top:0;width:50.2%;height:100%",-1],[1,"right:0;top:0;width:50.2%;height:100%",1]].forEach(([i,s,k])=>{const p=panel(C.bars[0],s);on(p,t,t+d);ft(p,{xPercent:k*101},{xPercent:0},t,d*.44,"power3.in");to(p,{xPercent:k*101},m+.03,d*.42,"power3.inOut");});cut(A,b,t,m);},
 ring_burst:(A,b,t,d,z)=>{const r=Math.hypot(W,H)*.52,c0="circle(0px at 50% 50%)",c1=`circle(${r}px at 50% 50%)`;
   C.bars.forEach((c,i)=>{const p=panel(c,"inset:0",z-1);on(p,t,t+d);tl.set(p,{clipPath:c0},t);ft(p,{clipPath:c0},{clipPath:c1},t+i*d*.11,d*.55,"power2.in");});
   tl.set(b,{clipPath:c0},t);ft(b,{clipPath:c0},{clipPath:c1},t+d*.36,d*.62,"power2.in");},
 color_dip:(A,b,t,d)=>{const p=panel(C.chip,"inset:0"),m=t+d*.48;on(p,t,t+d);ft(p,{opacity:0},{opacity:1},t,d*.44,"power1.in");to(p,{opacity:0},m+.03,d*.45,"power1.out");cut(A,b,t,m);},
 light_flash:(A,b,t,d)=>{const p=panel("#fff8e8","inset:0"),m=t+d*.4;on(p,t,t+d);ft(p,{opacity:0},{opacity:1},t,d*.36,"power2.in");to(p,{opacity:0},m+.03,d*.55,"power2.out");cut(A,b,t,m);ft(b,{scale:1.14},{scale:1},m,d*.6,"power2.out");},
 shutter:(A,b,t,d,z)=>{top(A,z,t);ft(A,{clipPath:"inset(0% 0% 0% 0%)"},{clipPath:"inset(49.6% 0% 49.6% 0%)"},t,d*.55,"power3.in");to(A,{clipPath:"inset(49.6% 50% 49.6% 50%)"},t+d*.56,d*.4,"power2.out");},
 zoom_back:(A,b,t,d,z)=>{top(A,z,t);ft(A,{scale:1,borderRadius:0,rotation:0,opacity:1},{scale:.12,borderRadius:60,rotation:-9,opacity:0},t,d,"power3.in");ft(b,{scale:1.2},{scale:1},t,d,"power2.out");},
 triple_bars:bars(1,3)};

/* ---- transitions: ready-made shaders of gl-transitions.com (MIT), only played here. ---- */
let G=null;const PR={};
const fade=(A,b,t,d)=>ft(b,{opacity:0},{opacity:1},t,d,"sine.inOut");
function glOn(){if(G!==null)return G;const c=document.createElement("canvas");c.width=W/2;c.height=H/2;c.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:690;visibility:hidden`;c.id="glc";
 const g=c.getContext("webgl",{preserveDrawingBuffer:true,antialias:false});if(!g)return G=false;$("root").appendChild(c);
 const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const mk=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const [k,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);return t;};
 const q=document.createElement("canvas");q.width=c.width;q.height=c.height;return G={g,c,q,x:q.getContext("2d"),ta:mk(),tb:mk()};}
function prog(n){if(n in PR)return PR[n];const o=glOn(),S=(P.gl||{})[n];if(!o||!S)return PR[n]=null;const g=o.g;
 const sh=(k,src)=>{const s=g.createShader(k);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){console.warn("GLFAIL "+n+" "+g.getShaderInfoLog(s));return null;}return s;};
 const v=sh(g.VERTEX_SHADER,"attribute vec2 p;varying vec2 _uv;void main(){_uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}");
 const f=sh(g.FRAGMENT_SHADER,"#extension GL_OES_standard_derivatives : enable\nprecision highp float;varying vec2 _uv;uniform sampler2D from,to;uniform float progress,ratio;vec4 getFromColor(vec2 u){return texture2D(from,u);}vec4 getToColor(vec2 u){return texture2D(to,u);}\n"+S.glsl+"\nvoid main(){gl_FragColor=transition(_uv);}");
 if(!v||!f)return PR[n]=null;g.getExtension("OES_standard_derivatives");const r=g.createProgram();g.attachShader(r,v);g.attachShader(r,f);g.linkProgram(r);if(!g.getProgramParameter(r,g.LINK_STATUS)){console.warn("GLFAIL "+n);return PR[n]=null;}
 return PR[n]={r,S};}
// the picture as it stands on screen at this moment (camera move included) goes into a texture
function snap(o,tex,img,cam){const x=o.x,w=o.q.width,h=o.q.height,k=w/W,gp=p=>+gsap.getProperty(cam,p)||0;x.setTransform(1,0,0,1,0,0);x.fillStyle="#000";x.fillRect(0,0,w,h);
 x.translate(w/2+gp("x")*k,h/2+gp("y")*k);x.rotate(gp("rotation")*Math.PI/180);const s=gp("scaleX")||1;x.scale(s,s);const f=Math.max(w/(img.naturalWidth||w),h/(img.naturalHeight||h)),iw=img.naturalWidth*f,ih=img.naturalHeight*f;
 if(img.naturalWidth)x.drawImage(img,-iw/2,-ih/2,iw,ih);const g=o.g;g.bindTexture(g.TEXTURE_2D,tex);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,o.q);}
function shader(n,ia,ib,ca,cb,t,d){const p=prog(n);if(!p)return false;const o=glOn(),g=o.g,u=k=>g.getUniformLocation(p.r,k);
 const draw=v=>{g.useProgram(p.r);g.viewport(0,0,o.c.width,o.c.height);g.activeTexture(g.TEXTURE0);snap(o,o.ta,$(ia),ca);g.activeTexture(g.TEXTURE1);snap(o,o.tb,$(ib),cb);
  g.uniform1i(u("from"),0);g.uniform1i(u("to"),1);g.uniform1f(u("progress"),v);g.uniform1f(u("ratio"),W/H);
  for(const k in p.S.types){const l=u(k),y=p.S.types[k],z=p.S.params[k];if(!l||z==null)continue;if(y==="float")g.uniform1f(l,z);else if(y==="int"||y==="bool")g.uniform1i(l,+z);else if(y[0]==="v")g["uniform"+y.slice(-1)+"fv"](l,z);else if(y[0]==="i"&&y[1]==="v")g["uniform"+y.slice(-1)+"iv"](l,z);}
  const a=g.getAttribLocation(p.r,"p");g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,3);};
 let cur=0;const h={get v(){return cur;},set v(x){cur=x;if(x>0&&x<1)draw(x);}};tl.set("#glc",{visibility:"visible"},t);tl.fromTo(h,{v:.001},{v:.999,duration:d-.001,ease:"sine.inOut",immediateRender:false},t);tl.set("#glc",{visibility:"hidden"},t+d);return true;}

/* ---- word animations: ready-made keyframes of animate.css (MIT) ---- */
const AN=(n,s,t,d)=>{const K=(P.an||{})[n];if(!K){en(s,{opacity:0},{opacity:1},t,.2);return;}const first={};for(const p in K)first[p]=K[p][0][1];if(!("opacity" in first)){gsap.set(s,{autoAlpha:0});tl.set(s,{autoAlpha:1},t);}gsap.set(s,first);
 for(const p in K)K[p].slice(1).forEach((f,i)=>{const g=K[p][i];tl.fromTo(s,{[p]:g[1]},{[p]:f[1],duration:Math.max(.01,(f[0]-g[0])*d),ease:"power2.out",...N},t+g[0]*d);});};

/* ---- camera on every picture ---- */
const M={push_in:[{scale:1.02},{scale:1.14}],pull_out:[{scale:1.16},{scale:1.03}],pan_left:[{scale:1.16,x:.06*W},{x:-.06*W}],pan_right:[{scale:1.16,x:-.06*W},{x:.06*W}],
 tilt_up:[{scale:1.18,y:-.07*H},{y:.07*H}],tilt_down:[{scale:1.18,y:.07*H},{y:-.07*H}],drift:[{scale:1.08,x:-.025*W,y:.02*H},{scale:1.15,x:.03*W,y:-.02*H}],punch_in:[{scale:1.26},{scale:1.34}],
 zoom_punch:[{scale:1.42},{scale:1.16}],shake:[{scale:1.14},{scale:1.17}]};
P.beats.forEach((b,i)=>{
 const L="#L"+b.k,c="#C"+b.k,s=at(b.start),e=at(b.end)+b.out,z=2*b.k+2;
 on(L,s,e);gsap.set(L,{zIndex:z});
 const m=M[b.motion]||M.push_in;
 if(b.motion==="zoom_punch"){ft(c,m[0],m[1],s,.34,"power4.out");to(c,{scale:1.2},s+.34,e-s-.34,"none");}
 else if(b.motion==="shake"){ft(c,m[0],m[1],s,e-s,"none");[14,-12,10,-8,6,-4,0].forEach((x,j)=>tl.set(c,{x:x*1.6,y:-x},s+j*.045));}
 else ft(c,m[0],{...m[0],...m[1]},s,e-s,"sine.inOut");
 if(i>0&&b.d>0){const q=P.beats[i-1];if(T[b.tr]){T[b.tr]("#L"+q.k,L,s,b.d,z);clr(L,s+b.d+.001);}else if(!shader(b.tr,"SA"+q.k,"SB"+b.k,"#C"+q.k,c,s,b.d))fade("#L"+q.k,L,s,b.d);}
});

/* ---- words on the picture ---- */
const X={pop:"bounceIn",red_box:"tada",typewriter:"fadeInLeft",slide_in:"lightSpeedInLeft",drop_bounce:"bounceInDown",highlight_sweep:"jackInTheBox",underline_draw:"fadeInUp",stamp:"zoomInDown",rotate_in:"rotateIn",glow_pulse:"pulse",word_stagger:"flipInX",split_color:"backInLeft"};
P.texts.forEach(x=>{const w="#"+x.id,t=at(x.t0),e=at(x.t1);on(w,t,e+.02);
 if(x.icon){AN("bounceIn",w+" .ico",t,.55);}
 if(x.fx){AN(X[x.fx]||"bounceIn",w+" .big",t+(x.icon?.08:0),.62);if(x.fx==="underline_draw")en(w+" .ul",{scaleX:0},{scaleX:1},t+.25,.36,"power3.inOut");to(w,{opacity:0,y:-18},e-.16,.16);}else to(w,{opacity:0},e-.16,.16);});

/* ---- key-point bar: every chunk on its own spoken word ---- */
P.kps.forEach(k=>{const w="#"+k.id,t=at(k.t0),e=at(k.t1);on(w,t,e+.02);en(w,{opacity:0},{opacity:1},t,.18);to(w,{opacity:0},e-.18,.18);
 const F=k.form;if(F&&F!=="bar"){k.ch.forEach((c,i)=>{const s="#"+c.id,u=Math.max(t,at(c.t)-.05);
  if(F==="list"){AN(k.side==="right"?"bounceInRight":"bounceInLeft",s,u,.6);}
  if(F==="flow"){if(i)en(s+"a",{opacity:0,scale:.2,x:V?0:-50},{opacity:1,scale:1,x:0},Math.max(t,u-.16),.22,"back.out(2)");AN("bounceIn",s,u,.5);}
  if(F==="compare")AN(i?"backInRight":"backInLeft",s,u,.55);
  if(F==="alert"){if(!i){AN("tada",w+" .tri",t,.9);}AN("bounceInDown",s,u,.6);}
  if(F==="number"){if(!i){AN("zoomIn",s,u,.4);en(s+" .ring",{strokeDashoffset:1157},{strokeDashoffset:0},u+.08,.9,"power2.inOut");ft(s+" .num",{scale:1},{scale:1.12},u+.98,.16,"sine.out");to(s+" .num",{scale:1},u+1.14,.2,"sine.inOut");}
   else AN("fadeInUp",s,u,.4);}
 });return;}
 k.ch.forEach(c=>{const s="#"+c.id,u=Math.max(t,at(c.t)-.05);if(c.ar)en(s+"a",{opacity:0,x:-22},{opacity:1,x:0},Math.max(t,u-.12),.16);if(c.hl){AN("bounceIn",s,u,.45);}
  else AN("fadeInUp",s,u,.3);});});

/* ---- cards: title, chapter, end ---- */
P.cards.forEach(c=>{const w="#"+c.id,t=at(c.t0),e=at(c.t1);on(w,t,e+(c.kind==="end"?9:.02));
 if(c.kind==="title"){en(w+" .sh",{opacity:0},{opacity:1},t,.25);en(w+" .tk",{scaleX:0},{scaleX:1},t+.1,.35,"power4.out");tl.fromTo(w+" .ln",{yPercent:120,opacity:0},{yPercent:0,opacity:1,duration:.42,ease:"back.out(1.6)",stagger:.12},t+.12);
  en(w+" .sb",{opacity:0,x:-60},{opacity:1,x:0},t+.55,.35,"power3.out");to(w,{opacity:0},e-.25,.25);}
 if(c.kind==="chapter"){en(w+" .p1",{xPercent:-104},{xPercent:0},t,.34,"power4.out");en(w+" .p2",{xPercent:-108},{xPercent:0},t+.07,.38,"power4.out");en(w+" .no",{scale:0,rotation:-50},{scale:1,rotation:0},t+.22,.42,"back.out(1.9)");
  en(w+" .hd",{opacity:0,x:-90},{opacity:1,x:0},t+.32,.34,"power3.out");to([w+" .hd",w+" .no"],{opacity:0,x:-70},e-.34,.2);to(w+" .p2",{xPercent:-108},e-.28,.26,"power3.in");to(w+" .p1",{xPercent:-104},e-.22,.22,"power3.in");}
 if(c.kind==="point"){en(w+" .hd",{opacity:0,scale:.8},{opacity:1,scale:1},t+.08,.34,"back.out(1.8)");en(w+" .tk",{scaleX:0},{scaleX:1},t+.25,.4,"power3.inOut");}
 if(c.kind==="end"){en(w+" .hd",{opacity:0,y:70},{opacity:1,y:0},t+.2,.45,"back.out(1.6)");en(w+" .tk",{scaleX:0},{scaleX:1},t+.5,.45,"power3.inOut");en(w+" .sb",{opacity:0,y:40},{opacity:1,y:0},t+.7,.35);
  ft(w+" .hd",{scale:1},{scale:1.05},t+1.1,.4,"sine.inOut");to(w+" .hd",{scale:1},t+1.5,.4,"sine.inOut");}});

/* ---- word captions (Shorts) ---- */
P.caps.forEach(c=>{const w="#"+c.id;on(w,at(c.t0),at(c.t1));en(w,{scale:.86,opacity:0},{scale:1,opacity:1},at(c.t0),.12,"back.out(2)");
 c.w.forEach(x=>{const s="#"+x.id;tl.set(s+" .bg",{opacity:1},at(x.s));tl.set(s,{color:x.c||"#15120c",textShadow:"none"},at(x.s));tl.set(s+" .bg",{opacity:0},at(x.e));tl.set(s,{color:"#fff",textShadow:"0 5px 18px rgba(0,0,0,.85)"},at(x.e));});});
if(P.badge)on("#badge",at(P.badge[0]),at(P.badge[1]));
if(P.fade){const p=panel("#000","inset:0",2000);on(p,at(P.fade[0]),at(P.fade[1])+9);ft(p,{opacity:0},{opacity:1},at(P.fade[0]),P.fade[1]-P.fade[0],"none");}
window.__timelines=window.__timelines||{};window.__timelines.main=tl;tl.seek(0);
})();

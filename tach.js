/* Mặt cà phê: một mặt nước WebGL. Kéo tay thì hình trôi theo; đổi quán thì hình xoáy vào nhau như rót sữa. */
(() => {
const VS=`#version 300 es
in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0,1);}`;
const FS_KHUAY=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D T;uniform vec2 M,V;uniform float K;
void main(){vec2 d=texture(T,u).xy;d=texture(T,u-d*.055).xy;
float e=1./160.;vec2 tb=(texture(T,u+vec2(e,0)).xy+texture(T,u-vec2(e,0)).xy+texture(T,u+vec2(0,e)).xy+texture(T,u-vec2(0,e)).xy)*.25;
d=mix(d,tb,.16)*K;vec2 q=u-M;float g=exp(-dot(q,q)*70.);d+=V*g+vec2(-q.y,q.x)*length(V)*g*3.;
float r=length(u*2.-1.);d*=smoothstep(1.04,.8,r);o=vec4(clamp(d,-.6,.6),0,1);}`;
const FS_VE=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B,T;uniform float t,s,vien;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
vec2 x(vec2 p,float g){float c=cos(g),k=sin(g);return mat2(c,k,-k,c)*p;}
vec3 l(sampler2D m,vec2 p){return texture(m,vec2(p.x,p.y)*.5+.5).rgb;}
void main(){vec2 p=u*2.-1.;float r=length(p);vec2 D=texture(T,u).xy;float e=1./160.;
vec2 dx=texture(T,u+vec2(e,0)).xy-texture(T,u-vec2(e,0)).xy,dy=texture(T,u+vec2(0,e)).xy-texture(T,u-vec2(0,e)).xy;
float song=dx.x+dy.y;
vec2 nhe=vec2(sin(s*.7+p.y*4.),cos(s*.6+p.x*4.))*.004;vec2 q=p-D*1.9+nhe;
float tt=t*t*(3.-2.*t),G=7.*exp(-r*1.3);
vec3 a=l(A,x(q,-G*tt)),b=l(B,x(q,G*(1.-tt)));
vec2 w=x(q,-6.*(1.-r)*sin(tt*1.57));float bien=fb(w*2.6+3.)*.75+r*.42;float nguong=mix(-.06,1.25,tt);
float m=smoothstep(nguong+.025,nguong-.025,bien);float duong=exp(-pow((bien-nguong)*13.,2.))*smoothstep(0.,.06,t)*smoothstep(1.,.94,t);
vec3 c=mix(a,b,m);float vet=fb(w*vec2(9.,9.)+s*.1);
c=mix(c,mix(vec3(.46,.24,.11),vec3(.97,.89,.77),smoothstep(.3,.62,vet)),clamp(duong*1.25,0.,1.));
float gon=smoothstep(.93,.995,r+(fb(q*2.2+s*.05)-.5)*.05);vec3 kem=mix(vec3(.20,.085,.035),vec3(.66,.40,.20),smoothstep(.3,.75,fb(q*5.)));
c=mix(c,kem,gon*vien);c+=clamp(song,-.28,.28)*vec3(1.,.95,.86)*.6;
c+=.05*smoothstep(.55,0.,length(p-vec2(-.45,.5)));
o=vec4(c,1.)*smoothstep(1.,.992,r);}`;
const im=matchMedia('(prefers-reduced-motion:reduce)').matches;
class Tach{
  constructor(el,{vien=1}={}){this.el=el;this.cv=el.querySelector('canvas');this.vien=vien;this.t=1;this.hinh={};this.v=[0,0];this.m=[.5,.5];this.quang=0;this.nghe=()=>{};
    const g=this.g=this.cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return;
    if(!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float')){this.g=null;return}
    this.dung();
    this.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.mat=true;el.classList.remove('chay')});
    this.cv.addEventListener('webglcontextrestored',()=>{this.mat=false;this.dung();const c=this.hinh;this.hinh={};Promise.all(Object.entries(c).map(([k,o])=>this.nap(k,o.src))).then(()=>{this.t=1;this.a=this.b;el.classList.add('chay');this.goi()})});
    new IntersectionObserver(e=>{this.thay=e[0].isIntersecting;this.goi()}).observe(el);
    new ResizeObserver(()=>{const w=Math.min(1000,Math.round(this.cv.clientWidth*Math.min(devicePixelRatio,innerWidth<760?1.6:1.5)));if(w&&w!=this.cv.width){this.cv.width=this.cv.height=w;this.goi()}}).observe(this.cv);
    let c=null;
    const di=e=>{const r=this.cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=1-(e.clientY-r.top)/r.height;if(c){const dx=x-c[0],dy=y-c[1],k=im?0:1.5;this.v[0]+=Math.max(-.12,Math.min(.12,dx))*k;this.v[1]+=Math.max(-.12,Math.min(.12,dy))*k;this.quang+=Math.hypot(dx,dy);this.nghe(this.quang)}c=[x,y];this.m=c;this.goi()};
    this.cv.addEventListener('pointermove',di);this.cv.addEventListener('pointerdown',e=>{c=null;di(e)});for(const t of ['pointerleave','pointerup','pointercancel'])this.cv.addEventListener(t,e=>{if(t!='pointerup'||e.pointerType!='mouse')c=null});
  }
  dung(){const g=this.g,ct=f=>{const p=g.createProgram();for(const [k,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(k);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);const u={};return{p,u:n=>u[n]??=g.getUniformLocation(p,n)}};
    this.k=ct(FS_KHUAY);this.ve=ct(FS_VE);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    this.f=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,160,160,0,g.RGBA,g.HALF_FLOAT,null);for(const [a,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,v);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clear(g.COLOR_BUFFER_BIT);return{t,f}})}
  async nap(k,src){if(!this.g)return;let o=src;if(typeof src=='string'){o=new Image;o.src=src;await o.decode()}const g=this.g,t=this.hinh[k]?.t||g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,o);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);this.hinh[k]={t,src};this.goi()}
  dat(k){this.a=this.b=k;this.t=1;this.el.classList.add('chay');this.goi()}
  rot(k){if(this.b==k&&k!='chu')return;this.a=this.t>.5?this.b:this.a;this.b=k;this.t=im?1:0;this.quang=0;this.goi()}
  goi(){if(!this.g||this.mat||this.xep||!this.thay||!this.b||!this.hinh[this.b])return;this.xep=requestAnimationFrame(x=>{this.xep=0;this.khung(x)})}
  khung(x){const g=this.g,dt=Math.min(50,x-(this.truoc||x));this.truoc=x;if(this.t<1)this.t=Math.min(1,this.t+dt/1700);
    const buoc=Math.max(1,Math.min(3,Math.round(dt/16.7)));g.useProgram(this.k.p);g.viewport(0,0,160,160);g.activeTexture(g.TEXTURE0);
    for(let i=0;i<buoc;i++){g.bindFramebuffer(g.FRAMEBUFFER,this.f[1].f);g.bindTexture(g.TEXTURE_2D,this.f[0].t);g.uniform1i(this.k.u('T'),0);g.uniform2f(this.k.u('M'),...this.m);g.uniform2f(this.k.u('V'),...(i?[0,0]:this.v));g.uniform1f(this.k.u('K'),.985);g.drawArrays(g.TRIANGLES,0,3);this.f.reverse()}
    this.v=[this.v[0]*.5,this.v[1]*.5];g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.cv.width,this.cv.height);g.useProgram(this.ve.p);
    [['A',this.hinh[this.a]?.t||this.hinh[this.b].t],['B',this.hinh[this.b].t],['T',this.f[0].t]].forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(this.ve.u(n),i)});
    g.activeTexture(g.TEXTURE0);g.uniform1f(this.ve.u('t'),this.t);g.uniform1f(this.ve.u('s'),im?0:x/1000);g.uniform1f(this.ve.u('vien'),this.vien);g.drawArrays(g.TRIANGLES,0,3);
    if(!im||this.t<1)this.goi()}
}
window.Tach=Tach;
})();

/* Ô KÍNH ĐỌNG SƯƠNG (WebGL2, không dùng thư viện)
   Một tấm kính cố định sau cả trang. Phía sau kính là các cảnh (video, ảnh).
   Lớp mặt nạ: kênh R = vết lau của khách (tự mờ lại), kênh G = chữ viết trên kính.
   API: Kinh.tao(canvas) → { canh, dat, viet, lau, ... } */
(function () {
  'use strict';
  var V = '#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
  var H = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;';
  // ảnh phủ kín khung r (x,y,w,h, gốc trên trái); ngoài khung thì soi gương
  var CANH = 'uniform sampler2D tA,tB;uniform vec4 rA,rB;uniform vec2 sA,sB,res,fA,fB;uniform float t;' +
    'vec2 phu(vec2 u,vec4 r,vec2 s,vec2 f){vec2 q=(u-r.xy)/r.zw;vec2 k=r.zw*res;float a=k.x/k.y,b=s.x/s.y;vec2 z=a>b?vec2(1.,b/a):vec2(a/b,1.);return q*z+(1.-z)*f;}' +
    'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 p){return no(p)*.5+no(p*2.1+7.)*.27+no(p*4.3+3.)*.15+no(p*8.7)*.08;}' +
    'float pha(vec2 u){return smoothstep(0.,1.,t*1.8-.4+(fb(u*vec2(res.x/res.y,1.)*2.6)-.5)*.9);}' +
    'vec3 canh(vec2 u){float m=pha(u);vec3 a=texture(tA,phu(u,rA,sA,fA)).rgb,b=texture(tB,phu(u,rB,sB,fB)).rgb;return mix(a,b,t<=0.?0.:t>=1.?1.:m);}';
  var F_NHO = H + CANH + 'void main(){vec2 u=vec2(v.x,1.-v.y);vec2 e=1.5/res;o=vec4((canh(u+e*vec2(-2,-1))+canh(u+e*vec2(1,-2))+canh(u+e*vec2(2,1))+canh(u+e*vec2(-1,2)))*.25,1);}';
  var F_NHOE = H + 'uniform sampler2D s;uniform vec2 d;void main(){vec3 c=texture(s,v).rgb*.204;' +
    'c+=(texture(s,v+d*1.41).rgb+texture(s,v-d*1.41).rgb)*.304;c+=(texture(s,v+d*3.29).rgb+texture(s,v-d*3.29).rgb)*.094;o=vec4(c,1);}';
  var F_TRU = H + 'uniform vec4 c;void main(){o=c;}';
  // vệt ngón tay: viên nhộng giữa hai điểm
  var V_VET = '#version 300 es\nin vec2 p;uniform vec4 ab;uniform float r;uniform vec2 res;out vec2 w;void main(){vec2 a=min(ab.xy,ab.zw)-r*1.3,b=max(ab.xy,ab.zw)+r*1.3;w=mix(a,b,p*.5+.5);vec2 c=w/res*2.-1.;gl_Position=vec4(c.x,-c.y,0,1);}';
  var F_VET = '#version 300 es\nprecision highp float;in vec2 w;out vec4 o;uniform vec4 ab;uniform float r,luc;uniform vec4 kenh;void main(){vec2 d=ab.zw-ab.xy,q=w-ab.xy;float h=clamp(dot(q,d)/max(dot(d,d),1e-4),0.,1.);float l=length(q-d*h)/r;o=kenh*luc*smoothstep(1.25,.55,l);}';
  var F_CHU = H + 'uniform sampler2D s;void main(){o=vec4(0,texture(s,vec2(v.x,1.-v.y)).a,0,0);}';
  // giọt nước: mỗi giọt một ô vuông, ghi pháp tuyến
  var V_GIOT = '#version 300 es\nin vec2 p;in vec4 g;uniform vec2 res;out vec2 q;out float k;void main(){q=p;k=g.w;vec2 w=g.xy+p*vec2(g.z,g.z*(1.+g.w));vec2 c=w/res*2.-1.;gl_Position=vec4(c.x,-c.y,0,1);}';
  var F_GIOT = '#version 300 es\nprecision highp float;in vec2 q;in float k;out vec4 o;void main(){vec2 p=q;p.x*=1.+k*.35*(-p.y+.2);float d=length(p);float a=smoothstep(1.,.72,d);if(a<.01)discard;o=vec4(p*.5+.5,1.,a);}';
  var F_CUOI = H + CANH + 'uniform sampler2D tM,tN,tG,tT;uniform float nen,chu,mua,gio,duc;uniform vec3 mau;uniform vec4 om[4];uniform float omk[4];uniform vec3 omm[4];' +
    'float hop(vec2 u,vec4 r){vec2 px=u*res;vec2 a=r.xy,b=r.xy+r.zw;vec2 d=max(a-px,px-b);float l=length(max(d,0.));return 1.-smoothstep(0.,1.,l/(min(res.x,res.y)*.31));}' +
    'void main(){vec2 u=vec2(v.x,1.-v.y);vec2 asp=vec2(res.x/res.y,1.);' +
    'float n=fb(u*asp*3.+vec2(gio*.015,gio*.008));' +
    'float bv=0.;vec3 mm=mau;for(int i=0;i<4;i++){float b=hop(u+(n-.5)*.19,om[i])*omk[i];bv=max(bv,b);mm=mix(mm,omm[i],b);}' +
    'float giao=1.-abs(2.*t-1.);float f0=max(max(nen,bv*.97),giao*giao*.9);f0=clamp(f0+(n-.5)*.22*(1.-abs(2.*f0-1.)),0.,1.);' +
    'vec2 e=1.7/res;vec4 M=texture(tM,v);float ml=max(M.r*(1.-bv),M.g*chu);' +
    'vec4 Mx=texture(tM,v+vec2(e.x*1.6,0)),My=texture(tM,v-vec2(0,e.y*1.6));' +
    'float dx=max(Mx.r*(1.-bv),Mx.g*chu)-ml,dy=max(My.r*(1.-bv),My.g*chu)-ml;' +
    'float ho=smoothstep(.22,.68,ml+(n-.5)*.10);float f=f0*(1.-ho);' +
    'vec2 vien=vec2(dx,dy)*f0;' +
    'vec4 tinh=texture(tT,v),dong=texture(tG,v);' +
    'float at=(1.-smoothstep(.25,.8,bv))*tinh.a*mua*smoothstep(.12,.7,f),ad=dong.a*(1.-.92*smoothstep(.3,.8,bv));vec2 nn=(tinh.xy*2.-1.)*at;nn=mix(nn,dong.xy*2.-1.,ad);float ag=max(at,ad);' +
    'vec3 ro=canh(u+vien*.10-nn*.075);ro*=1.-.34*smoothstep(.3,.8,M.g*chu)*f0;' +
    'vec3 mo=texture(tN,vec2(u.x,1.-u.y)+vec2(-nn.x,nn.y)*.05).rgb;float L=dot(mo,vec3(.3,.59,.11));' +
    'vec3 suong=mix(mo,mm*(.84+.26*L),duc);suong=mix(suong,mm*(.93+.12*L),bv*.72);suong+=(h1(floor(v*res/1.5))-.5)*.022;' +
    'vec3 c=mix(ro,suong,f*(1.-ag*.86));' +
    'float r2=dot(nn,nn);c*=1.-ag*smoothstep(.25,.95,r2)*.42*step(.0,nn.y+.35);c+=ag*smoothstep(.13,.0,length(nn-vec2(-.34,-.42)))*.75;c+=ag*smoothstep(.1,.8,nn.y)*.10;' +
    'c+=(-vien.y*.30-vien.x*.16);' +
    'c*=1.-.16*smoothstep(.45,1.05,length((u-.5)*vec2(1.,.9)*1.35));o=vec4(c,1);}';

  function tao(cv) {
    var gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    var W = 0, Hh = 0, tyle = 1, X = {}, song = true;
    function prog(vs, fs, attr) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
        var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
        gl.attachShader(p, o);
      });
      gl.bindAttribLocation(p, 0, 'p'); if (attr) gl.bindAttribLocation(p, 1, attr);
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
      return { p: p, u: u };
    }
    var P = { nho: prog(V, F_NHO), nhoe: prog(V, F_NHOE), tru: prog(V, F_TRU), vet: prog(V_VET, F_VET), chu: prog(V, F_CHU), giot: prog(V_GIOT, F_GIOT, 'g'), cuoi: prog(V, F_CUOI) };
    var quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var gbuf = gl.createBuffer();
    function tex(wrap) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap || gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap || gl.CLAMP_TO_EDGE);
      return t;
    }
    function khung(w, h) {
      var t = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      return { t: t, f: f, w: w, h: h };
    }
    function bo(k) { if (k) { gl.deleteTexture(k.t); gl.deleteFramebuffer(k.f); } }
    function vao(k) { gl.bindFramebuffer(gl.FRAMEBUFFER, k ? k.f : null); gl.viewport(0, 0, k ? k.w : cv.width, k ? k.h : cv.height); }
    function dan(i, t, loc) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc, i); }
    function ve() { gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }

    var K = {};
    function veGiot(ds, k, xoa) { // ds: Float32Array x,y,r,keo
      vao(k); if (xoa) { gl.clearColor(.5, .5, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      if (!ds.length) return;
      gl.useProgram(P.giot.p); gl.uniform2f(P.giot.u.res, W, Hh);
      gl.bindBuffer(gl.ARRAY_BUFFER, gbuf); gl.bufferData(gl.ARRAY_BUFFER, ds, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, ds.length / 4);
      gl.disable(gl.BLEND); gl.disableVertexAttribArray(1); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    }
    function doLai(w, h, dpr) {
      W = w; Hh = h; tyle = dpr;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ['a', 'b', 'mask', 'giot', 'tinh'].forEach(function (k) { bo(K[k]); });
      var nw = Math.max(64, Math.round(w / 7)), nh = Math.max(64, Math.round(h / 7));
      K.a = khung(nw, nh); K.b = khung(nw, nh);
      K.mask = khung(w, h);
      K.giot = khung(Math.round(w * dpr * .75), Math.round(h * dpr * .75));
      K.tinh = khung(cv.width, cv.height);
      // hơi nước đọng: rất nhiều giọt li ti, ít giọt to
      var n = Math.round(w * h / 260), ds = new Float32Array(n * 4), s = 91;
      function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
      for (var i = 0; i < n; i++) { var z = Math.pow(r(), 9); ds[i * 4] = r() * w; ds[i * 4 + 1] = r() * h; ds[i * 4 + 2] = .7 + r() * .9 + z * 6.5; ds[i * 4 + 3] = z * .25 * r(); }
      veGiot(ds, K.tinh, true);
    }

    /* ---- vết lau và chữ ---- */
    function vet(x0, y0, x1, y1, r, luc, kenh) {
      vao(K.mask); gl.useProgram(P.vet.p);
      gl.uniform4f(P.vet.u.ab, x0, y0, x1, y1); gl.uniform1f(P.vet.u.r, r); gl.uniform1f(P.vet.u.luc, luc == null ? 1 : luc);
      gl.uniform2f(P.vet.u.res, W, Hh); gl.uniform4f(P.vet.u.kenh, kenh ? 0 : 1, kenh ? 1 : 0, 0, 0);
      gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); ve();
      gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND);
    }
    function xoaChu() { vao(K.mask); gl.colorMask(false, true, false, false); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true); }
    var tChu = tex();
    function dongChu(c2d) { // chép chữ từ canvas 2D (cùng tỉ lệ màn hình) sang kênh G
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tChu); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2d);
      vao(K.mask); gl.colorMask(false, true, false, false); gl.useProgram(P.chu.p); dan(0, tChu, P.chu.u.s); ve(); gl.colorMask(true, true, true, true);
    }
    var dem = 0;
    function moLai() { // sương đọng lại từ từ
      if (++dem % 3) return;
      vao(K.mask); gl.useProgram(P.tru.p); gl.uniform4f(P.tru.u.c, 1 / 255, 0, 0, 0);
      gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT); gl.blendFunc(gl.ONE, gl.ONE); ve(); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND);
    }

    /* ---- giọt chảy ---- */
    var gs = [];
    function nho(x, y, r) { if (gs.length < 46) gs.push({ x: x, y: y, r: r || 3 + Math.random() * 3, v: 0, cho: Math.random() * .8, lac: Math.random() * 9, het: 0 }); }
    function chay(dt) {
      for (var i = gs.length - 1; i >= 0; i--) {
        var g = gs[i], y0 = g.y, x0 = g.x;
        g.cho -= dt; if (g.cho > 0) { g.r += dt * .5; continue; }
        if (Math.random() < dt * .5) g.cho = .15 + Math.random() * .6; // dính lại rồi mới chảy tiếp
        g.v += (g.r * 34 - g.v) * Math.min(1, dt * 2.2); g.y += g.v * dt; g.lac += dt * 2; g.x += Math.sin(g.lac) * dt * 5;
        g.r -= g.v * dt * .0042;
        vet(x0, y0, g.x, g.y - g.r * .4, g.r * .78, .85);
        if (g.r < 1.3 || g.y > Hh + 20) gs.splice(i, 1);
      }
      var ds = new Float32Array(gs.length * 4);
      gs.forEach(function (g, i) { ds[i * 4] = g.x; ds[i * 4 + 1] = g.y; ds[i * 4 + 2] = g.r; ds[i * 4 + 3] = Math.min(.8, .12 + g.v / 260); });
      veGiot(ds, K.giot, true);
    }

    /* ---- cảnh ---- */
    var CS = {};
    function mauNen(c) { var t = tex(gl.MIRRORED_REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(c)); return t; }
    function them(ten, o) { CS[ten] = { t: mauNen(o.nen || [96, 116, 112, 255]), w: 16, h: 9, o: o, san: false }; return CS[ten]; }
    function nap(ten) {
      var c = CS[ten]; if (!c || c.goi) return; c.goi = true;
      var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';
      im.onload = function () {
        (im.decode ? im.decode().catch(function () { }) : Promise.resolve()).then(function () {
          if (!c.vdOk) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, c.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); if (!c.o.video) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } c.w = im.naturalWidth; c.h = im.naturalHeight; }
          c.san = true; X.canVe = true; if (c.o.xong) c.o.xong();
        });
      };
      im.onerror = function () { c.loi = true; };
      im.src = c.o.anh;
    }
    function napVideo(ten) {
      var c = CS[ten]; if (!c || !c.o.video || c.vd) return;
      var v = c.vd = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', ''); v.src = c.o.video;
    }
    function capVideo(c) {
      var v = c.vd; if (!v || v.readyState < 2 || v.paused || v.currentTime === c.luc) return;
      c.luc = v.currentTime; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, c.t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); c.w = v.videoWidth; c.h = v.videoHeight; c.vdOk = true;
    }
    function datCanh(p, A, B, t) {
      dan(0, A.t, p.u.tA); dan(1, B.t, p.u.tB); gl.uniform4fv(p.u.rA, A.r || [0, 0, 1, 1]); gl.uniform4fv(p.u.rB, B.r || [0, 0, 1, 1]);
      gl.uniform2f(p.u.sA, A.w, A.h); gl.uniform2f(p.u.sB, B.w, B.h); gl.uniform2fv(p.u.fA, A.o.tam || [.5, .5]); gl.uniform2fv(p.u.fB, B.o.tam || [.5, .5]);
      gl.uniform2f(p.u.res, W, Hh); gl.uniform1f(p.u.t, t);
    }
    // s: {A,B,t,nen,mau,duc,chu,mua,om:[[x,y,w,h,k]...],gio}
    function khungHinh(s, dt) {
      if (!song) return;
      var A = CS[s.A], B = CS[s.B];
      for (var k in CS) { var c = CS[k]; if (!c.vd) continue; var dung = (c === A && s.t < 1) || (c === B && s.t > 0); if (dung && c.vd.paused && !s.yen && !(performance.now() < c.thu)) { c.thu = performance.now() + 1500; c.vd.play().catch(function () { }); } /* iPhone tiết kiệm pin từ chối phát: giữ ảnh tĩnh, lâu lâu thử lại */ if ((!dung || s.yen) && !c.vd.paused) { c.vd.pause(); c.thu = 0; } }
      if (s.t < 1) capVideo(A); if (s.t > 0) capVideo(B);
      moLai(); chay(dt);
      vao(K.a); gl.useProgram(P.nho.p); datCanh(P.nho, A, B, s.t); ve();
      gl.useProgram(P.nhoe.p);
      [1, 2.2, 3.6].forEach(function (r) {
        vao(K.b); dan(0, K.a.t, P.nhoe.u.s); gl.uniform2f(P.nhoe.u.d, r / K.a.w, 0); ve();
        vao(K.a); dan(0, K.b.t, P.nhoe.u.s); gl.uniform2f(P.nhoe.u.d, 0, r / K.a.h); ve();
      });
      vao(null); var p = P.cuoi; gl.useProgram(p.p); datCanh(p, A, B, s.t);
      dan(2, K.mask.t, p.u.tM); dan(3, K.a.t, p.u.tN); dan(4, K.giot.t, p.u.tG); dan(5, K.tinh.t, p.u.tT);
      gl.uniform1f(p.u.nen, s.nen); gl.uniform1f(p.u.chu, s.chu); gl.uniform1f(p.u.mua, s.mua); gl.uniform1f(p.u.gio, s.gio); gl.uniform1f(p.u.duc, s.duc); gl.uniform3fv(p.u.mau, s.mau);
      var om = new Float32Array(16), ok = new Float32Array(4), omm = new Float32Array(12);
      s.om.slice(0, 4).forEach(function (q, i) { om.set(q.slice(0, 4), i * 4); ok[i] = q[4]; omm.set(q[5], i * 3); });
      gl.uniform4fv(p.u.om, om); gl.uniform1fv(p.u.omk, ok); gl.uniform3fv(p.u.omm, omm); ve();
    }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); song = false; document.documentElement.classList.add('khong-gl'); });
    return Object.assign(X, { doLai: doLai, vet: vet, xoaChu: xoaChu, dongChu: dongChu, nho: nho, them: them, nap: nap, napVideo: napVideo, canh: CS, khungHinh: khungHinh, soGiot: function () { return gs.length; }, co: function () { return [W, Hh, tyle]; } });
  }
  window.Kinh = { tao: tao };
})();

/* KHAY RANG: vài trăm hạt cà phê, khách khuấy bằng tay, đổi màu theo phút rang. */
(function () {
  'use strict';
  var VS = '#version 300 es\nin vec2 p;in vec4 a;in vec4 b;uniform vec2 res;uniform float rh;out vec2 q;out vec4 s;out vec2 cs;void main(){q=p*1.7;s=b;float c=cos(a.z),n=sin(a.z);cs=vec2(c,n);vec2 w=a.xy+q*rh*(1.+a.w*.35)*b.w;vec2 k=w/res*2.-1.;gl_Position=vec4(k.x,-k.y,0,1);}';
  var FS = '#version 300 es\nprecision highp float;in vec2 q;in vec4 s;in vec2 cs;out vec4 o;' + // s: rang, hạt giống, úp/ngửa, cỡ
    'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'vec2 xo(vec2 v){return vec2(cs.x*v.x+cs.y*v.y,-cs.y*v.x+cs.x*v.y);}vec2 nx(vec2 v){return vec2(cs.x*v.x-cs.y*v.y,cs.y*v.x+cs.x*v.y);}' +
    'float el(vec2 p){float a=.74+.05*sin(s.y*31.);p.x+=.05*sin(p.y*2.+s.y*20.);return length(p/vec2(a,1.));}' +
    'vec3 mau(float r){vec3 c=mix(vec3(.50,.56,.36),vec3(.78,.64,.33),smoothstep(.12,.40,r));c=mix(c,vec3(.60,.37,.18),smoothstep(.42,.64,r));c=mix(c,vec3(.36,.19,.095),smoothstep(.66,.84,r));return mix(c,vec3(.125,.066,.042),smoothstep(.84,1.,r));}' +
    'void main(){vec2 p=xo(q);float d=el(p);float w=fwidth(d);float in_=1.-smoothstep(1.-w,1.+w*.2,d);' +
    'float sd=el(xo(q-vec2(.20,.30)));float bong=.62*(1.-smoothstep(.72,1.42,sd));' +
    'if(in_<.003&&bong<.01)discard;float r=clamp(s.x,0.,1.);float z=sqrt(max(0.,1.-d*d));vec3 n=vec3(p.x*1.5,p.y*.95,z*1.15+.18);' +
    'float tex=no(p*vec2(9.,4.)+s.y*90.)*.6+no(p*22.+s.y*50.)*.4;vec3 c=mau(r)*(.80+.36*tex)*(.88+.24*h(vec2(s.y,3.)));' +
    'if(s.z>.42){float cx=.10*sin(p.y*2.7+s.y*6.)+.03*sin(p.y*7.);float e=p.x-cx;float ren=(1.-smoothstep(.0,.15,abs(e)))*smoothstep(1.02,.80,abs(p.y));n.z+=.55*(1.-ren);n.x+=sign(e)*-1.*ren*1.1;' +
    'float soi=(1.-smoothstep(.02,.055,abs(e)))*smoothstep(.98,.82,abs(p.y));vec3 vo=mix(mau(r)*.55,vec3(.72,.55,.34),smoothstep(.35,.62,r)*(1.-smoothstep(.86,.98,r)));c*=1.-ren*.42;c=mix(c,vo*.85,soi*.85);}' +
    'n.xy+=(tex-.5)*.34;n.xy=nx(n.xy);n=normalize(n);vec3 l=normalize(vec3(-.55,-.72,.78));float df=max(dot(n,l),0.);vec3 hv=normalize(l+vec3(0,0,1));float dau=smoothstep(.72,1.,r);' +
    'float sp=pow(max(dot(n,hv),0.),mix(14.,46.,dau))*mix(.10,.55,dau);vec3 L=c*(.20+1.02*df)+sp*vec3(1.,.95,.88)+c*max(0.,n.y)*.10*vec3(.8,.95,1.);L*=.55+.45*smoothstep(1.02,.62,d);' +
    'float al=max(in_,bong*(1.-in_));o=vec4(L*in_,al);}'; // màu nhân sẵn alpha
  function tao(cv, opt) {
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    ['p', 'a', 'b'].forEach(function (n, i) { gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p); gl.useProgram(p);
    var uR = gl.getUniformLocation(p, 'res'), uH = gl.getUniformLocation(p, 'rh');
    var qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ib);
    [1, 2].forEach(function (i) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    var N = opt.so, S = 0, R = 0, rh = 0, hs = [], D = new Float32Array(N * 8), phut = 0, dong = 2, tay = null;
    for (var i = 0; i < N; i++) { var g = i * 2.39996, k = Math.sqrt((i + .5) / N); hs.push({ x: Math.cos(g) * k * .9, y: Math.sin(g) * k * .9, vx: 0, vy: 0, a: Math.random() * 6.28, va: 0, nay: 0, vn: 0, g: Math.random(), up: Math.random(), co: .9 + Math.random() * .2, lech: (Math.random() - .5) * .07, no: 9 + Math.random() * .9, no2: 11.55 + Math.random() * .5, da: 0 }); }
    hs.sort(function () { return Math.random() - .5; });
    // toạ độ hạt theo đơn vị bán kính khay
    var BK = Math.sqrt(.93 / N);
    function doLai() { var b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.75); S = b.width; cv.width = cv.height = Math.round(S * d); R = cv.width * .5 * .885; rh = R * BK; gl.viewport(0, 0, cv.width, cv.height); dong = 1; }
    function buoc(dt) {
      var o = {}, C = BK * 1.72, i, j, h, key, lim = 1 - BK * .8;
      if (tay && tay.moi) { var tx = tay.x - tay.px, ty = tay.y - tay.py, tl = Math.hypot(tx, ty); for (i = 0; i < N; i++) { h = hs[i]; var t = Math.max(0, Math.min(1, ((h.x - tay.px) * tx + (h.y - tay.py) * ty) / (tl * tl + 1e-6))), ex = h.x - tay.px - tx * t, ey = h.y - tay.py - ty * t, e = Math.hypot(ex, ey), tr = .13; if (e < tr) { var f = (1 - e / tr); h.x += ex / (e + 1e-4) * f * .03; h.y += ey / (e + 1e-4) * f * .03; h.vx += tx * f * 16; h.vy += ty * f * 16; h.va += (ex * ty - ey * tx) * 420 * f; if (Math.random() < .02) h.up = 1 - h.up; } } tay.px = tay.x; tay.py = tay.y; tay.moi = false; dong = Math.max(dong, .8); }
      for (i = 0; i < N; i++) { h = hs[i]; h.x += h.vx * dt; h.y += h.vy * dt; var ma = Math.exp(-dt * 5.5); h.vx *= ma; h.vy *= ma; h.a += h.va * dt; h.va *= ma; if (h.nay > 0 || h.vn > 0) { h.nay += h.vn * dt; h.vn -= 26 * dt; if (h.nay < 0) { h.nay = 0; h.vn = 0; } } }
      for (var lan = 0; lan < 2; lan++) {
        o = new Map();
        for (i = 0; i < N; i++) { h = hs[i]; h.cx = Math.floor((h.x + 1.2) / C); h.cy = Math.floor((h.y + 1.2) / C); key = h.cx * 512 + h.cy; if (o.has(key)) o.get(key).push(i); else o.set(key, [i]); }
        for (i = 0; i < N; i++) { h = hs[i]; for (var a = 0; a < 2; a++) for (var b = a ? -1 : 0; b < 2; b++) { var L = o.get((h.cx + a) * 512 + h.cy + b); if (!L) continue; for (var m = 0; m < L.length; m++) { j = L[m]; if (j === i || (!a && !b && j < i)) continue; var g = hs[j], dx = g.x - h.x, dy = g.y - h.y, dd = dx * dx + dy * dy; if (dd < C * C && dd > 1e-9) { var l = Math.sqrt(dd), k = (C - l) / l * .27; h.x -= dx * k; h.y -= dy * k; g.x += dx * k; g.y += dy * k; } } }
          var rr = Math.hypot(h.x, h.y); if (rr > lim) { h.x *= lim / rr; h.y *= lim / rr; h.vx *= .5; h.vy *= .5; } }
      }
    }
    function ve() {
      for (var i = 0; i < N; i++) { var h = hs[i], k = i * 8; D[k] = cv.width / 2 + h.x * R; D[k + 1] = cv.width / 2 + h.y * R; D[k + 2] = h.a; D[k + 3] = h.nay; D[k + 4] = Math.max(0, phut / 12 + h.lech * Math.min(1, phut / 3)); D[k + 5] = h.g; D[k + 6] = h.up; D[k + 7] = h.co * (.90 + .16 * Math.min(1, phut / 10)); }
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uR, cv.width, cv.width); gl.uniform1f(uH, rh); gl.bufferData(gl.ARRAY_BUFFER, D, gl.DYNAMIC_DRAW); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
    }
    function khung(dt) { if (dong <= 0 && !(tay && tay.moi)) return; buoc(Math.min(dt, .033)); ve(); dong -= dt; }
    function datPhut(t) {
      var d = Math.abs(t - phut), nob = 0; if (!d) return;
      for (var i = 0; i < N; i++) { var h = hs[i]; if (t < 8.8) h.da = 0; if ((t >= h.no && h.da < 1) || (t >= h.no2 && h.da < 2)) { h.da = t >= h.no2 ? 2 : 1; h.vn = 2.6 + Math.random() * 2.4; h.nay = .01; h.va += (Math.random() - .5) * 16; h.vx += (Math.random() - .5) * .7; h.vy += (Math.random() - .5) * .7; nob++; } else { var s = Math.min(1, d * 2.2); h.vx += (Math.random() - .5) * s * .55; h.vy += (Math.random() - .5) * s * .55; h.va += (Math.random() - .5) * s * 7; } }
      phut = t; dong = Math.max(dong, 1.1); if (nob && opt.no) opt.no(nob);
    }
    function cham(e, bat) { var b = cv.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width * 2 - 1) / .885, y = ((e.clientY - b.top) / b.height * 2 - 1) / .885; if (!tay || bat) tay = { px: x, py: y }; tay.x = x; tay.y = y; tay.moi = true; if (opt.khuay) opt.khuay(Math.hypot(x - tay.px, y - tay.py)); }
    cv.addEventListener('pointermove', function (e) { if (e.pointerType !== 'pen' || e.buttons) cham(e); /* iPhone có thể báo pressure = 0 nên không dựa vào nó */ });
    cv.addEventListener('pointerdown', function (e) { cham(e, true); }); cv.addEventListener('pointercancel', function () { tay = null; }); cv.addEventListener('pointerleave', function () { tay = null; }); cv.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') tay = null; });
    doLai(); for (i = 0; i < 40; i++) buoc(.016); ve();
    return { khung: khung, datPhut: datPhut, doLai: doLai };
  }
  window.Khay = { tao: tao };
})();

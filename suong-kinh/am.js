/* ÂM THANH: tắt sẵn, chỉ bật khi khách bấm. Tiếng chim là bản thu thật, còn lại tổng hợp bằng WebAudio. */
(function () {
  'use strict';
  var C, chinh, nen, lua, bat = false, on, ruc, cuoi = 0;
  function mo() {
    C = new (window.AudioContext || window.webkitAudioContext)(); chinh = C.createGain(); chinh.gain.value = 0; chinh.connect(C.destination);
    nen = C.createGain(); nen.gain.value = .0; nen.connect(chinh); lua = C.createGain(); lua.gain.value = 0; lua.connect(chinh);
    on = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); var d = on.getChannelData(0), b = 0; for (var i = 0; i < d.length; i++) { d[i] = Math.random() * 2 - 1; }
    // gió rất khẽ và lửa rì rào
    ruc = C.createBufferSource(); ruc.buffer = on; ruc.loop = true; var f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260; var g = C.createGain(); g.gain.value = .5; ruc.connect(f); f.connect(g); g.connect(lua); ruc.start();
    fetch('media/chim.mp3').then(function (r) { return r.arrayBuffer(); }).then(function (a) { return C.decodeAudioData(a); }).then(function (b) { var s = C.createBufferSource(); s.buffer = b; s.loop = true; s.connect(nen); s.start(); }).catch(function () { });
    (function lach() { if (bat && lua.gain.value > .02) { var n = 1 + Math.random() * 2 | 0; while (n--) tach(.05 + Math.random() * .10, Math.random() * .3, lua); } setTimeout(lach, 90 + Math.random() * 380); })();
  }
  function tach(vol, tre, ra) { // một tiếng "tách" ngắn của hạt nổ
    var s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(), t = C.currentTime + (tre || 0); s.buffer = on; f.type = 'bandpass'; f.frequency.value = 1400 + Math.random() * 2600; f.Q.value = 2.5;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + .022 + Math.random() * .03); s.connect(f); f.connect(g); g.connect(ra || chinh); s.start(t, Math.random() * 1.8, .08);
  }
  window.Am = {
    get bat() { return bat; },
    doi: function () { if (!C) mo(); bat = !bat; C.resume(); chinh.gain.setTargetAtTime(bat ? 1 : 0, C.currentTime, .35); return bat; },
    canh: function (chim, l) { if (!C) return; nen.gain.setTargetAtTime(chim, C.currentTime, .8); lua.gain.setTargetAtTime(l, C.currentTime, .6); },
    no: function (n) { if (!bat) return; n = Math.min(n, 7); while (n--) tach(.16 + Math.random() * .22, Math.random() * .14); },
    kin: function (v) { // ngón tay miết trên kính ướt
      if (!bat || v < 6) return; var t = C.currentTime; if (t - cuoi < .09) return; cuoi = t; var s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(); s.buffer = on; f.type = 'bandpass'; f.Q.value = 7; f.frequency.setValueAtTime(620 + Math.min(v, 60) * 14, t); f.frequency.linearRampToValueAtTime(760 + Math.min(v, 60) * 16, t + .13); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(Math.min(.055, v * .0016), t + .04); g.gain.linearRampToValueAtTime(.0001, t + .16); s.connect(f); f.connect(g); g.connect(chinh); s.start(t, Math.random(), .18);
    },
    xao: function (v) { if (!bat || v < .01) return; var t = C.currentTime; if (t - cuoi < .05) return; cuoi = t; var n = 2; while (n--) tach(.03, Math.random() * .05); },
    giot: function () { if (!bat) return; var o = C.createOscillator(), g = C.createGain(), t = C.currentTime; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(1900, t + .05); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0005, t + .14); o.connect(g); g.connect(chinh); o.start(t); o.stop(t + .15); }
  };
})();

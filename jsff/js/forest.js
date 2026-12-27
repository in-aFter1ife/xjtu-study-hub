/* ============================================================
   写实热带雨林 · 实时丁达尔光影、流动薄雾、微视差与纯离线雨林白噪音引擎 (forest.js)
   - 与 assets/rainforest_day.jpg / rainforest_night.jpg 右上角树冠光源精准对齐
   - 日间：斜射丁达尔阳光柱（screen 混合）+ 斑驳光斑 Bokeh + 流动雨林薄雾 + 水雾光尘/飘叶
   - 夜间：清冷月光光束 + 夜林流雾 + 暖金/翠绿双色呼吸萤火虫
   - 音频彩蛋：Web Audio API 纯离线合成热带雨林微风与细雨声（零外部文件）
   ============================================================ */
(function () {
  'use strict';

  const photoLayer = document.getElementById('forest-photo-layer');
  const canvas = document.getElementById('forest-bg-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let motionEnabled = true;
  let darkMode = false;
  let rafId = null;
  let lastTs = 0;

  // 微视差目标与平滑插值
  let targetPx = 0, targetPy = 0;
  let curPx = 0, curPy = 0;

  // 丁达尔光柱（精确对齐底图右上角 x ≈ 0.72~0.88 树冠透光口，向左下方斜射）
  const godRays = [
    { srcX: 0.72, angle: -0.52, wTop: 48,  wBot: 240, phase: 0.0, speed: 0.24, alpha: 0.20 },
    { srcX: 0.78, angle: -0.42, wTop: 72,  wBot: 310, phase: 1.3, speed: 0.19, alpha: 0.26 },
    { srcX: 0.83, angle: -0.32, wTop: 58,  wBot: 260, phase: 2.7, speed: 0.22, alpha: 0.22 },
    { srcX: 0.88, angle: -0.22, wTop: 42,  wBot: 190, phase: 4.1, speed: 0.27, alpha: 0.16 },
    { srcX: 0.67, angle: -0.62, wTop: 36,  wBot: 200, phase: 5.2, speed: 0.21, alpha: 0.15 }
  ];

  // 斑驳树影散景光晕（Bokeh）
  const bokehs = [];
  // 流动热带薄雾团
  const mistPuffs = [];
  // 飘落热带小叶与晨光微尘
  const leaves = [];
  const motes = [];
  // 夜间萤火虫
  const fireflies = [];

  function initParticles() {
    bokehs.length = 0;
    mistPuffs.length = 0;
    leaves.length = 0;
    motes.length = 0;
    fireflies.length = 0;

    // 14 团柔和树荫光斑（主要分布在中上与右侧光柱路径）
    for (let i = 0; i < 14; i++) {
      bokehs.push({
        x: width * (0.18 + Math.random() * 0.78),
        y: height * (0.06 + Math.random() * 0.72),
        r: 22 + Math.random() * 56,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.45,
        vx: -4 + Math.random() * 8,
        vy: -3 + Math.random() * 6,
        baseAlpha: 0.06 + Math.random() * 0.09
      });
    }

    // 7 层宽幅流动热带薄雾
    for (let i = 0; i < 7; i++) {
      mistPuffs.push({
        x: Math.random() * width,
        y: height * (0.48 + Math.random() * 0.48),
        rx: 260 + Math.random() * 340,
        ry: 90 + Math.random() * 110,
        vx: (i % 2 === 0 ? 1 : -1) * (5 + Math.random() * 8),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.06 + Math.random() * 0.07
      });
    }

    // 14 片细微热带叶影
    const leafPalette = [
      'rgba(104, 178, 114, 0.32)',
      'rgba(62, 138, 84, 0.28)',
      'rgba(186, 206, 112, 0.28)',
      'rgba(232, 208, 128, 0.22)'
    ];
    for (let i = 0; i < 14; i++) {
      leaves.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 6 + Math.random() * 7,
        vx: -14 - Math.random() * 12, // 顺着右上至左下的光风微飘
        vy: 11 + Math.random() * 14,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.7,
        swayAmp: 12 + Math.random() * 18,
        swayFreq: 0.45 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        color: leafPalette[i % leafPalette.length]
      });
    }

    // 36 粒阳光水雾光尘
    for (let i = 0; i < 36; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.4,
        vx: -5 + Math.random() * 10,
        vy: -4 - Math.random() * 7,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.36
      });
    }

    // 36 只热带夜林萤火虫
    for (let i = 0; i < 36; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.8 + Math.random() * 2.5,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.5) * 12,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 1.0 + Math.random() * 1.5,
        hue: Math.random() > 0.24 ? 'gold' : 'mint'
      });
    }
  }

  function resize() {
    if (!canvas || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame(performance.now() * 0.001, 0);
  }

  function drawLeaf(lf, t) {
    ctx.save();
    const swayX = Math.sin(t * lf.swayFreq + lf.phase) * lf.swayAmp;
    ctx.translate(lf.x + swayX, lf.y);
    ctx.rotate(lf.rot + Math.sin(t * lf.swayFreq + lf.phase) * 0.35);
    const s = lf.size;
    ctx.fillStyle = lf.color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.35, s * 0.72, s * 0.55, 0, s);
    ctx.bezierCurveTo(-s * 0.72, s * 0.55, -s * 0.85, -s * 0.35, 0, -s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGodRays(t) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 右上角树冠主光源柔晕
    const sunX = width * 0.79;
    const sunY = height * 0.08;
    const sunPulse = 0.88 + 0.12 * Math.sin(t * 0.45);
    const sunHalo = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, Math.max(width, height) * 0.52);
    if (darkMode) {
      sunHalo.addColorStop(0, `rgba(148, 224, 214, ${(0.18 * sunPulse).toFixed(3)})`);
      sunHalo.addColorStop(0.42, `rgba(74, 152, 146, ${(0.07 * sunPulse).toFixed(3)})`);
      sunHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      sunHalo.addColorStop(0, `rgba(255, 248, 206, ${(0.40 * sunPulse).toFixed(3)})`);
      sunHalo.addColorStop(0.38, `rgba(255, 232, 160, ${(0.14 * sunPulse).toFixed(3)})`);
      sunHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = sunHalo;
    ctx.fillRect(0, 0, width, height);

    // 体积丁达尔光束
    const rayLen = Math.hypot(width, height) * 1.05;
    for (const r of godRays) {
      const breath = 0.62 + 0.38 * Math.sin(t * r.speed + r.phase);
      const sway = Math.sin(t * r.speed * 0.7 + r.phase) * 0.032;
      const sx = width * r.srcX;
      const sy = -30;
      const ang = r.angle + sway;
      const dx = Math.sin(ang);
      const dy = Math.cos(ang);
      const ex = sx + dx * rayLen;
      const ey = sy + dy * rayLen;
      const nx = -dy;
      const ny = dx;

      const grad = ctx.createLinearGradient(sx, sy, ex, ey);
      const a = (darkMode ? r.alpha * 0.52 : r.alpha) * breath;
      if (darkMode) {
        grad.addColorStop(0, `rgba(164, 232, 224, ${a.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(102, 188, 178, ${(a * 0.35).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 249, 212, ${a.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(252, 242, 186, ${(a * 0.42).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx + nx * r.wTop, sy + ny * r.wTop);
      ctx.lineTo(sx - nx * r.wTop, sy - ny * r.wTop);
      ctx.lineTo(ex - nx * r.wBot, ey - ny * r.wBot);
      ctx.lineTo(ex + nx * r.wBot, ey + ny * r.wBot);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMist(t, dt) {
    ctx.save();
    for (const m of mistPuffs) {
      if (dt > 0) {
        m.x += m.vx * dt;
        if (m.x < -m.rx) m.x = width + m.rx;
        if (m.x > width + m.rx) m.x = -m.rx;
      }
      const pulse = 0.72 + 0.28 * Math.sin(t * 0.3 + m.phase);
      const a = (darkMode ? m.alpha * 0.55 : m.alpha) * pulse;
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.scale(1, m.ry / m.rx);
      const g = ctx.createRadialGradient(0, 0, 10, 0, 0, m.rx);
      if (darkMode) {
        g.addColorStop(0, `rgba(118, 192, 174, ${a.toFixed(3)})`);
        g.addColorStop(1, 'rgba(118, 192, 174, 0)');
      } else {
        g.addColorStop(0, `rgba(242, 252, 244, ${(a * 1.25).toFixed(3)})`);
        g.addColorStop(1, 'rgba(242, 252, 244, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, m.rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFrame(t, dt) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // 1. 轻微环境光影融合遮罩（提升四周氛围景深并柔和中心对比）
    const vig = ctx.createRadialGradient(
      width * 0.5, height * 0.45, Math.min(width, height) * 0.2,
      width * 0.5, height * 0.5, Math.max(width, height) * 0.78
    );
    if (darkMode) {
      vig.addColorStop(0, 'rgba(8, 22, 16, 0.14)');
      vig.addColorStop(1, 'rgba(3, 10, 7, 0.46)');
    } else {
      vig.addColorStop(0, 'rgba(240, 248, 238, 0.12)');
      vig.addColorStop(1, 'rgba(14, 42, 28, 0.24)');
    }
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    // 2. 丁达尔光柱（日间金光 / 夜间月光）
    drawGodRays(t);

    // 3. 流动热带薄雾
    drawMist(t, dt);

    // 4. 斑驳树影光斑 Bokeh + 粒子（日间光尘飘叶 / 夜间萤火虫）
    if (!darkMode) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const b of bokehs) {
        if (dt > 0) {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < -b.r) b.x = width + b.r;
          if (b.x > width + b.r) b.x = -b.r;
          if (b.y < -b.r) b.y = height + b.r;
          if (b.y > height + b.r) b.y = -b.r;
        }
        const a = b.baseAlpha * (0.55 + 0.45 * Math.sin(t * b.speed + b.phase));
        const g = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(255, 250, 210, ${a.toFixed(3)})`);
        g.addColorStop(0.65, `rgba(218, 244, 186, ${(a * 0.45).toFixed(3)})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 阳光微尘
      for (const m of motes) {
        if (dt > 0) {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.y < -12) { m.y = height + 12; m.x = Math.random() * width; }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
        }
        const a = m.alpha * (0.55 + 0.45 * Math.sin(t * 1.4 + m.phase));
        ctx.fillStyle = `rgba(255, 244, 188, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 热带飘叶
      for (const lf of leaves) {
        if (dt > 0) {
          lf.x += lf.vx * dt;
          lf.y += lf.vy * dt;
          lf.rot += lf.vrot * dt;
          if (lf.y > height + 30) { lf.y = -24; lf.x = Math.random() * width; }
          if (lf.x < -40) lf.x = width + 30;
        }
        drawLeaf(lf, t);
      }
    } else {
      // 夜间呼吸萤火虫（叠加 screen 更通透）
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const ff of fireflies) {
        if (dt > 0) {
          ff.x += (ff.vx + Math.sin(t * 0.65 + ff.phase) * 8) * dt;
          ff.y += (ff.vy + Math.cos(t * 0.55 + ff.phase) * 7) * dt;
          if (ff.x < -20) ff.x = width + 20;
          if (ff.x > width + 20) ff.x = -20;
          if (ff.y < -20) ff.y = height + 20;
          if (ff.y > height + 20) ff.y = -20;
        }
        const pulse = 0.18 + 0.82 * (0.5 + 0.5 * Math.sin(t * ff.pulseSpeed + ff.phase));
        const rgb = ff.hue === 'gold' ? '255, 218, 108' : '118, 240, 178';
        const halo = ctx.createRadialGradient(ff.x, ff.y, 0.5, ff.x, ff.y, ff.r * 5.6);
        halo.addColorStop(0, `rgba(${rgb}, ${(0.82 * pulse).toFixed(3)})`);
        halo.addColorStop(0.38, `rgba(${rgb}, ${(0.28 * pulse).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.r * 5.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. 平滑更新微视差底图位移
    if (photoLayer && motionEnabled && dt > 0) {
      curPx += (targetPx - curPx) * Math.min(1, dt * 3.2);
      curPy += (targetPy - curPy) * Math.min(1, dt * 3.2);
      photoLayer.style.transform = `translate3d(${curPx.toFixed(1)}px, ${curPy.toFixed(1)}px, 0) scale(1.045)`;
    }
  }

  function loop(ts) {
    if (!motionEnabled || document.hidden) {
      rafId = null;
      return;
    }
    const dt = lastTs ? Math.min((ts - lastTs) * 0.001, 0.06) : 0.016;
    lastTs = ts;
    drawFrame(ts * 0.001, dt);
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!canvas || !ctx) return;
    if (!motionEnabled) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (photoLayer) photoLayer.style.transform = 'translate3d(0, 0, 0) scale(1.02)';
      drawFrame(performance.now() * 0.001, 0);
      return;
    }
    if (!rafId && !document.hidden) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  // ==================== 纯离线 Web Audio 热带雨林微风细雨合成器 ====================
  let audioCtx = null;
  let masterGain = null;
  let soundRunning = false;
  let soundVolume = 0.28;
  let audioNodes = [];

  function startSound() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (soundRunning) return true;

    const sr = audioCtx.sampleRate;
    const len = sr * 4;
    const buf = audioCtx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
      const fade = Math.floor(sr * 0.08);
      for (let i = 0; i < fade; i++) {
        const w = i / fade;
        data[i] *= w;
        data[len - 1 - i] *= w;
      }
    }

    const srcWind = audioCtx.createBufferSource();
    srcWind.buffer = buf;
    srcWind.loop = true;

    // 湿润雨林低频树冠微风
    const windFilter = audioCtx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.7;

    const lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.085;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 150;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);

    // 热带细雨滴落宽叶的柔和沙沙声
    const rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1350;
    rainFilter.Q.value = 0.55;
    const rainGain = audioCtx.createGain();
    rainGain.gain.value = 0.28;

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(soundVolume, audioCtx.currentTime + 0.8);

    srcWind.connect(windFilter);
    windFilter.connect(masterGain);

    srcWind.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);

    masterGain.connect(audioCtx.destination);
    srcWind.start();
    lfo.start();

    audioNodes = [srcWind, lfo, windFilter, rainFilter, rainGain, lfoGain, masterGain];
    soundRunning = true;
    return true;
  }

  function stopSound() {
    if (!soundRunning || !audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    } catch (e) {}
    const toStop = audioNodes.slice();
    audioNodes = [];
    soundRunning = false;
    setTimeout(() => {
      toStop.forEach(n => {
        try { if (typeof n.stop === 'function') n.stop(); } catch (e) {}
        try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (e) {}
      });
    }, 420);
  }

  function setVolume(v) {
    soundVolume = Math.max(0.02, Math.min(0.85, Number(v) || 0.28));
    if (soundRunning && audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(soundVolume, audioCtx.currentTime, 0.08);
    }
  }

  if (canvas && ctx) {
    initParticles();
    resize();
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });
    window.addEventListener('mousemove', (e) => {
      if (!motionEnabled) return;
      const nx = (e.clientX / Math.max(1, width) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, height) - 0.5) * 2;
      targetPx = -nx * 11;
      targetPy = -ny * 7;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && motionEnabled) startLoop();
    });
  }

  window.JSFF_FOREST = {
    setTheme(theme) {
      darkMode = theme === 'dark';
      drawFrame(performance.now() * 0.001, 0);
    },
    setMotion(enabled) {
      motionEnabled = !!enabled;
      startLoop();
    },
    toggleSound() {
      if (soundRunning) {
        stopSound();
        return false;
      }
      return startSound();
    },
    isSoundOn() {
      return soundRunning;
    },
    setVolume
  };
})();

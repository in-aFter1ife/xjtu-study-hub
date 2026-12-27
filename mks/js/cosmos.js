/* ============================================================
   星穹深空写实光影与氛围音引擎 (js/cosmos.js)
   叠加于写实天文台星穹底图之上：
   1. 深空闪烁星群 + 极光/星云体积光束（screen 叠加）
   2. 柔和流星划过 + 微弱星座连线光晕 + 鼠标视差
   3. 纯离线 Web Audio 深空星云低频氛围白噪音
   ============================================================ */
(function () {
  const canvas = document.getElementById('cosmos-bg-canvas');
  const photoLayer = document.getElementById('cosmos-photo-layer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, dpr = 1;
  let running = true;
  let rafId = null;
  let t = 0;

  let targetMx = 0, targetMy = 0, mx = 0, my = 0;
  let stars = [];
  let meteors = [];
  let nebulaBeams = [];
  let nextMeteorAt = 160;

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initEntities();
  }

  function initEntities() {
    stars = [];
    const count = Math.min(110, Math.max(55, Math.floor(W / 15)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.7 + Math.random() * 1.9,
        baseA: 0.22 + Math.random() * 0.58,
        speed: 0.012 + Math.random() * 0.028,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.35 ? 'cyan' : (Math.random() < 0.25 ? 'gold' : 'ice'),
        depth: 0.3 + Math.random() * 0.9
      });
    }

    // 体积星云光束（配合天文台激光与银河走向）
    nebulaBeams = [
      { x0: 0.50, y0: 0.0, x1: 0.14, y1: 0.95, w: 0.24, phase: 0.2, hue: 'blue' },
      { x0: 0.50, y0: 0.0, x1: 0.84, y1: 0.92, w: 0.22, phase: 2.1, hue: 'cyan' },
      { x0: 0.32, y0: 0.0, x1: 0.62, y1: 1.0,  w: 0.26, phase: 4.0, hue: 'violet' }
    ];
    meteors = [];
  }

  function spawnMeteor() {
    const startX = W * (0.15 + Math.random() * 0.75);
    const startY = H * (0.04 + Math.random() * 0.26);
    const angle = (Math.PI * 0.68) + (Math.random() - 0.5) * 0.24;
    const speed = 7 + Math.random() * 5;
    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 75,
      life: 0,
      maxLife: 42 + Math.random() * 24
    });
  }

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    const light = isLight();

    // 平滑鼠标视差
    mx += (targetMx - mx) * 0.05;
    my += (targetMy - my) * 0.05;
    if (photoLayer) {
      photoLayer.style.transform = `translate3d(${(-mx * 10).toFixed(2)}px, ${(-my * 7).toFixed(2)}px, 0) scale(1.045)`;
    }

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 1. 柔和星云/晨曦体积光束
    for (const b of nebulaBeams) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 0.008 + b.phase);
      const sx = b.x0 * W + mx * 14;
      const sy = b.y0 * H - 40;
      const ex = b.x1 * W - mx * 18;
      const ey = b.y1 * H;
      const halfW = b.w * W * 0.5;

      const grad = ctx.createLinearGradient(sx, sy, ex, ey);
      if (light) {
        const a = 0.08 * pulse;
        grad.addColorStop(0, `rgba(255, 244, 214, ${a * 1.4})`);
        grad.addColorStop(0.5, `rgba(170, 218, 255, ${a})`);
        grad.addColorStop(1, 'rgba(170, 218, 255, 0)');
      } else {
        const a = 0.085 * pulse;
        const c0 = b.hue === 'cyan' ? `rgba(56, 224, 212, ${a})`
                 : b.hue === 'violet' ? `rgba(146, 118, 255, ${a * 0.85})`
                 : `rgba(88, 178, 255, ${a})`;
        grad.addColorStop(0, c0);
        grad.addColorStop(0.55, `rgba(62, 136, 228, ${a * 0.45})`);
        grad.addColorStop(1, 'rgba(30, 80, 160, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx - halfW * 0.25, sy);
      ctx.lineTo(sx + halfW * 0.25, sy);
      ctx.lineTo(ex + halfW, ey);
      ctx.lineTo(ex - halfW, ey);
      ctx.closePath();
      ctx.fill();
    }

    // 2. 闪烁深空星点与柔和光晕
    for (const s of stars) {
      const tw = 0.45 + 0.55 * Math.sin(t * s.speed + s.phase);
      const px = s.x + mx * 12 * s.depth;
      const py = s.y + my * 8 * s.depth;
      const alpha = s.baseA * tw * (light ? 0.48 : 0.92);

      const rgb = s.hue === 'cyan' ? '120, 245, 236'
                : s.hue === 'gold' ? '255, 224, 152'
                : '220, 238, 255';

      if (s.r > 1.7) {
        const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 5.2);
        halo.addColorStop(0, `rgba(${rgb}, ${alpha * 0.72})`);
        halo.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 5.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. 偶发流星（深空模式为主）
    if (!light) {
      if (t >= nextMeteorAt && meteors.length < 2) {
        spawnMeteor();
        nextMeteorAt = t + 210 + Math.random() * 260;
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        const ratio = Math.sin((m.life / m.maxLife) * Math.PI);
        const speed = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / speed) * m.len;
        const ty = m.y - (m.vy / speed) * m.len;
        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(225, 248, 255, ${0.88 * ratio})`);
        grad.addColorStop(0.35, `rgba(92, 208, 255, ${0.45 * ratio})`);
        grad.addColorStop(1, 'rgba(92, 208, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }
    }

    ctx.restore();
  }

  function loop() {
    if (!running) return;
    t++;
    drawFrame();
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('mousemove', e => {
    if (!running) return;
    targetMx = (e.clientX / (W || 1) - 0.5) * 2;
    targetMy = (e.clientY / (H || 1) - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('resize', resize);

  // ===== 纯离线 Web Audio 深空星云低频氛围白噪音 =====
  let audioCtx = null, masterGain = null, soundPlaying = false, soundVol = 0.26;

  function startAmbient() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!audioCtx) {
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      // 粉红噪声低通滤波（模拟深空太阳风/柔雾呼吸感）
      const len = audioCtx.sampleRate * 3;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2) * 0.35;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;

      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;

      // 极轻谐波无人机音（柔和专注氛围）
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      osc1.type = 'sine'; osc1.frequency.value = 110;
      osc2.type = 'sine'; osc2.frequency.value = 164.81;
      oscGain.gain.value = 0.06;

      osc1.connect(oscGain);
      osc2.connect(oscGain);
      oscGain.connect(masterGain);

      noise.connect(lp);
      lp.connect(masterGain);

      noise.start();
      osc1.start();
      osc2.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain.gain.setTargetAtTime(soundVol * 0.5, audioCtx.currentTime, 0.4);
    soundPlaying = true;
    return true;
  }

  function stopAmbient() {
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.3);
    }
    soundPlaying = false;
  }

  window.MKS_COSMOS = {
    setRunning(v) {
      running = !!v;
      if (running) {
        if (!rafId) loop();
      } else {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        drawFrame();
      }
    },
    isRunning() { return running; },
    toggleSound() {
      if (soundPlaying) { stopAmbient(); return false; }
      return startAmbient();
    },
    setVolume(v) {
      soundVol = Math.max(0.05, Math.min(0.7, Number(v) || 0.26));
      if (soundPlaying && audioCtx && masterGain) {
        masterGain.gain.setTargetAtTime(soundVol * 0.5, audioCtx.currentTime, 0.15);
      }
    }
  };

  resize();
  loop();
})();

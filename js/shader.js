// ═══════════════════════════════════════════════════════════════
//  Human Upgrade — js/shader.js (V2)
//  GPU WebGL Atmospheric Aurora, Pointer Halo, Touch Ripples,
//  Portal Shockwave & Band-Free Triangular Film-Grain Dithering
// ═══════════════════════════════════════════════════════════════

(function () {
  'use strict';

  const canvas = document.getElementById('shaderCanvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    preserveDrawingBuffer: false
  });

  if (!gl) {
    canvas.style.display = 'none';
    return;
  }

  const VERT_SRC = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;

    uniform float u_time;
    uniform vec2  u_resolution;
    uniform vec2  u_mouse;
    uniform vec3  u_ripples[5];   // xy = pos (0..1), z = birthTime
    uniform int   u_rippleCount;
    uniform vec3  u_warp;         // xy = pos (0..1), z = birthTime
    uniform float u_opacity;
    uniform vec3  u_tint;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(
        0.211324865405187, 0.366025403784439,
        -0.577350269189626, 0.024390243902439
      );
      vec2 i = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
      m = m * m;
      m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x = a0.x * x0.x + h.x * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.87758, 0.47942, -0.47942, 0.87758);
      for (int i = 0; i < 4; i++) {
        v += a * snoise(p);
        p = rot * p * 2.04 + vec2(41.2, 17.7);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution;
      float aspect = u_resolution.x / max(u_resolution.y, 1.0);
      vec2 uvA = vec2(uv.x * aspect, uv.y);

      float t = u_time * 0.11;

      // 1. Ethereal Silk Domain-Warped Aurora Silk
      vec2 q = uvA * 2.1;
      float n1 = fbm(q + vec2(t * 0.42, -t * 0.25));
      float n2 = fbm(q * 1.35 + vec2(n1 * 0.65, t * 0.30));
      float silk = smoothstep(0.05, 0.95, n2 * 0.5 + 0.5);

      // 2. Soft Luminous Cursor Halo
      vec2 mA = vec2(u_mouse.x * aspect, u_mouse.y);
      float mDist = distance(uvA, mA);
      float mouseGlow = smoothstep(0.55, 0.0, mDist) * 0.095;

      // 3. Interactive Expanding Ripples
      float rippleSum = 0.0;
      for (int i = 0; i < 5; i++) {
        if (i >= u_rippleCount) break;
        float age = u_time - u_ripples[i].z;
        if (age < 0.0 || age > 2.6) continue;
        vec2 rp = vec2(u_ripples[i].x * aspect, u_ripples[i].y);
        float d = distance(uvA, rp);
        float rad = age * 0.46;
        float ring = 1.0 - smoothstep(0.0, 0.045, abs(d - rad));
        float fade = 1.0 - smoothstep(0.0, 2.6, age);
        rippleSum += ring * fade * fade;
      }

      // 4. Portal Warp Shockwave Ring
      float warpSum = 0.0;
      float warpAge = u_time - u_warp.z;
      if (warpAge >= 0.0 && warpAge < 1.35) {
        vec2 wp = vec2(u_warp.x * aspect, u_warp.y);
        float wd = distance(uvA, wp);
        float wrad = warpAge * 1.45;
        float wring = 1.0 - smoothstep(0.0, 0.14, abs(wd - wrad));
        float wfade = 1.0 - smoothstep(0.0, 1.35, warpAge);
        warpSum = wring * wfade * 0.45;
      }

      // 5. Micro-stardust shimmer
      vec2 sg = uvA * 38.0;
      float sh = hash12(floor(sg));
      float star = step(0.992, sh) * (0.4 + 0.6 * sin(u_time * 1.8 + sh * 80.0));

      vec3 col = u_tint * (silk * 0.075 + mouseGlow + rippleSum * 0.28 + warpSum * 0.65);
      col += vec3(0.96, 0.90, 0.78) * star * 0.14;

      // Soft edge vignette + triangular film-grain dither (kills 8-bit banding)
      float vig = 1.0 - smoothstep(0.35, 1.05, distance(uv, vec2(0.5)) * 1.15) * 0.55;
      col *= vig;
      float dither = (hash12(gl_FragCoord.xy + fract(u_time)) - hash12(gl_FragCoord.xy + 19.3)) * (1.2 / 255.0);
      col = max(col + dither, vec3(0.0));

      float alpha = clamp((silk * 0.08 + mouseGlow + rippleSum * 0.25 + warpSum * 0.6 + star * 0.12) * u_opacity, 0.0, 0.75);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  function compileShader(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  const vert = compileShader(gl.VERTEX_SHADER, VERT_SRC);
  const frag = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vert || !frag) {
    canvas.style.display = 'none';
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.style.display = 'none';
    return;
  }
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uTime = gl.getUniformLocation(program, 'u_time');
  const uRes = gl.getUniformLocation(program, 'u_resolution');
  const uMouse = gl.getUniformLocation(program, 'u_mouse');
  const uRippleCount = gl.getUniformLocation(program, 'u_rippleCount');
  const uWarp = gl.getUniformLocation(program, 'u_warp');
  const uOpacity = gl.getUniformLocation(program, 'u_opacity');
  const uTint = gl.getUniformLocation(program, 'u_tint');
  const uRipples = Array.from({ length: 5 }, (_, i) => gl.getUniformLocation(program, `u_ripples[${i}]`));

  let ripples = [];
  let warp = { x: 0.5, y: 0.5, time: -10 };
  let globalOpacity = 1.0;
  let targetTint = [0.84, 0.71, 0.46]; // champagne gold home default
  let curTint = [0.84, 0.71, 0.46];
  let targetMouse = [0.5, 0.45];
  let curMouse = [0.5, 0.45];
  const startTime = performance.now() / 1000;
  let running = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const scale = dpr * 0.75;
    canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  function render() {
    if (!running) return;
    const now = performance.now() / 1000 - startTime;

    for (let i = 0; i < 3; i++) curTint[i] += (targetTint[i] - curTint[i]) * 0.06;
    curMouse[0] += (targetMouse[0] - curMouse[0]) * 0.08;
    curMouse[1] += (targetMouse[1] - curMouse[1]) * 0.08;

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, now);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, curMouse[0], curMouse[1]);
    gl.uniform3f(uWarp, warp.x, warp.y, warp.time);
    gl.uniform1f(uOpacity, globalOpacity);
    gl.uniform3f(uTint, curTint[0], curTint[1], curTint[2]);

    ripples = ripples.filter((r) => (now - r.time) < 2.8);
    gl.uniform1i(uRippleCount, Math.min(ripples.length, 5));
    for (let i = 0; i < 5; i++) {
      if (i < ripples.length) {
        gl.uniform3f(uRipples[i], ripples[i].x, ripples[i].y, ripples[i].time);
      } else {
        gl.uniform3f(uRipples[i], 0, 0, -10);
      }
    }

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(render);
  }

  function addRipple(clientX, clientY) {
    const now = performance.now() / 1000 - startTime;
    ripples.push({
      x: clientX / Math.max(window.innerWidth, 1),
      y: 1.0 - clientY / Math.max(window.innerHeight, 1),
      time: now
    });
    if (ripples.length > 5) ripples.shift();
  }

  window.addEventListener('pointermove', (e) => {
    targetMouse[0] = e.clientX / Math.max(window.innerWidth, 1);
    targetMouse[1] = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    addRipple(e.clientX, e.clientY);
  }, { passive: true });

  window.shaderLayer = {
    setOpacity: (val) => { globalOpacity = val; },
    setTint: (r, g, b) => { targetTint = [r, g, b]; },
    addRipple,
    triggerWarp: (clientX, clientY) => {
      const now = performance.now() / 1000 - startTime;
      warp = {
        x: clientX / Math.max(window.innerWidth, 1),
        y: 1.0 - clientY / Math.max(window.innerHeight, 1),
        time: now
      };
    }
  };

  window.shaderTints = {
    home: [0.84, 0.71, 0.46],
    spiritual: [0.48, 0.65, 1.0],
    emotional: [0.78, 0.55, 1.0],
    intellectual: [0.30, 0.89, 0.62],
    physical: [1.0, 0.43, 0.48]
  };

  render();
})();

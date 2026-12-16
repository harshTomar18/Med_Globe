import React, { useEffect, useRef } from 'react';

const MAX_STRANDS = 720; // Supports up to 720 iris fibres, 460 brush, 300 fan, 250 beam
const SEGMENTS = 96;
const BEAD_COUNT = 300;
const BOKEH_COUNT = 30;

// Linear-space gold palette
const COL_HIGHLIGHT = [0.938, 0.813, 0.591]; // #f7e6c4^2
const COL_GOLD = [0.820, 0.551, 0.154];      // #e7bd64^2
const COL_DEEP = [0.418, 0.186, 0.045];      // #a56e36^2
const STAGE_BG_SRGB = [14 / 255, 9 / 255, 4 / 255]; // #0e0904

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Fritsch-Carlson monotone cubic keyframe interpolator with flat end tangents.
 * Never overshoots; plays smoothly forward and in exact reverse.
 */
function createTrack(keys) {
  const n = keys.length;
  const xs = keys.map((k) => k[0]);
  const ys = keys.map((k) => k[1]);
  const ds = new Array(n - 1);
  const ms = new Array(n).fill(0);

  for (let i = 0; i < n - 1; i++) {
    const dx = xs[i + 1] - xs[i];
    ds[i] = dx > 0 ? (ys[i + 1] - ys[i]) / dx : 0;
  }
  for (let i = 1; i < n - 1; i++) {
    if (ds[i - 1] * ds[i] > 0) {
      ms[i] = (ds[i - 1] + ds[i]) * 0.5;
    } else {
      ms[i] = 0;
    }
  }
  // Fritsch-Carlson monotonicity limiter
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(ds[i]) < 1e-9) {
      ms[i] = 0;
      ms[i + 1] = 0;
    } else {
      const a = ms[i] / ds[i];
      const b = ms[i + 1] / ds[i];
      const h = a * a + b * b;
      if (h > 9) {
        const t = 3 / Math.sqrt(h);
        ms[i] = t * a * ds[i];
        ms[i + 1] = t * b * ds[i];
      }
    }
  }

  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * ms[i] + h01 * ys[i + 1] + h11 * h * ms[i + 1];
  };
}

// Piecewise-linear mapping from scroll s (0..18) -> story time tau (3.2..22.6)
const S_MAP = [0, 2.5, 3.0, 10.5, 11.1, 18.0];
const TAU_MAP = [3.2, 5.7, 7.0, 14.5, 15.7, 22.6];

function mapScrollToTau(s) {
  if (s <= S_MAP[0]) return TAU_MAP[0];
  if (s >= S_MAP[S_MAP.length - 1]) return TAU_MAP[TAU_MAP.length - 1];
  for (let i = 0; i < S_MAP.length - 1; i++) {
    if (s <= S_MAP[i + 1]) {
      const t = (s - S_MAP[i]) / (S_MAP[i + 1] - S_MAP[i]);
      return TAU_MAP[i] + t * (TAU_MAP[i + 1] - TAU_MAP[i]);
    }
  }
  return TAU_MAP[TAU_MAP.length - 1];
}

// Story keyframe tracks over tau
const trDolly = createTrack([[3.2, 0], [3.6, 0.5], [4.0, 2.4], [4.4, 3.2], [5.4, 3.5], [7.0, 2.8], [9.5, 1.2], [12.0, 0.0]]);
const trYaw = createTrack([[3.2, 0], [4.2, 0.18], [7.0, 0.12], [9.5, 0.0]]);
const trHeroDrop = createTrack([[3.2, 0], [4.4, 0.25], [7.0, 0.25]]);
const trHeroWave = createTrack([[3.2, 0.012], [4.2, 0.23], [7.0, 0.23], [8.4, 0.06]]);
const trHeroCurl = createTrack([[3.2, 0.0], [4.2, 0.35], [7.0, 0.35]]);
const trHeroWallX = createTrack([[3.2, 0.47], [3.6, 0.48], [4.6, 0.53], [7.0, 0.55]]);
const trHeroBeadAlpha = createTrack([[3.2, 0.65], [3.4, 1.15], [7.2, 1.15], [8.2, 0.0]]);
const trHeroSpreadMul = createTrack([[7.0, 1.0], [8.4, 0.38]]);
const trHeroDensity = createTrack([[7.0, 1.0], [8.4, 0.3], [10.0, 0.3], [11.6, 0.0]]);
const trHeroAlpha = createTrack([[7.0, 1.0], [8.4, 0.75], [9.2, 0.75], [11.6, 0.0]]);
const trHeroShiftX = createTrack([[9.2, 0.0], [11.6, 0.45]]);
const trBokehFade = createTrack([[3.3, 1.0], [4.6, 0.0]]);

// Brush (Beat 3 & 5)
const trBrushReveal = createTrack([[4.15, 0.0], [4.6, 0.18], [4.7, 0.28], [4.85, 0.44], [5.0, 0.56], [5.2, 0.72], [5.5, 0.88], [5.9, 1.0]]);
const trBrushDroop = createTrack([[4.6, 2.2], [7.0, 2.0], [7.6, 0.9], [8.2, 0.2], [9.2, 0.1]]);
const trBrushSpread = createTrack([[4.6, 1.0], [7.0, 1.1], [8.2, 1.8], [9.2, 2.2]]);
const trBrushNodeX = createTrack([[4.6, 0.605], [7.0, 0.60], [9.5, 1.08]]);
const trBrushNodeY = createTrack([[4.6, 0.50], [7.0, 0.50], [9.5, 0.18]]);
const trBrushWidth = createTrack([[4.6, 2.8], [7.0, 2.8], [8.2, 1.9]]);
const trBrushAlpha = createTrack([[4.15, 0.0], [4.3, 1.0], [10.5, 1.0], [12.0, 0.0]]);
const trW2X = createTrack([[8.5, 0.38], [9.05, 0.49], [9.25, 0.52], [9.8, 0.58], [10.5, 0.62], [11.5, 0.70]]);
const trW2BeadAlpha = createTrack([[8.5, 0.0], [8.55, 0.3], [9.0, 1.0], [10.4, 1.0], [11.2, 0.0]]);

// Beam -> Hourglass -> Catmull-Rom Satin Tube (Beat 6, 7, 9, 10)
const trBeamReveal = createTrack([[9.0, 0.0], [9.3, 0.2], [9.6, 0.45], [10.0, 0.8], [10.4, 1.0]]);
const trBeamAnchorX = createTrack([[9.0, 0.52], [9.3, 0.58], [9.8, 0.62], [10.5, 0.66], [11.5, 0.50], [12.5, 0.50]]);
const trBeamRoll = createTrack([[9.0, 0.0], [12.0, -0.35], [12.4, -0.52], [12.8, -0.7], [13.1, -1.15], [13.4, -1.8], [13.7, -2.62], [14.0, -3.1], [14.5, -Math.PI]]);
const trHourglassMorph = createTrack([[12.8, 0.0], [14.2, 1.0]]);
const trHourglassTwist = createTrack([[12.8, 0.6], [14.5, 2.75]]);
const trHourglassRadius = createTrack([[12.8, 0.62], [14.2, 1.15], [15.7, 1.28], [16.4, 0.03]]);
const trBeamWidth = createTrack([[9.0, 1.8], [12.8, 2.2], [14.2, 3.2], [16.0, 2.6]]);
const trTubeMorph = createTrack([[15.9, 0.0], [16.5, 1.0]]);
const trTubeScale = createTrack([[16.0, 0.7], [16.4, 0.82], [16.8, 0.98], [17.2, 1.08], [17.6, 1.22], [18.0, 1.5], [18.4, 1.9]]);
const trTubeZ = createTrack([[16.0, 0.0], [16.5, 0.6], [17.0, 0.9], [17.4, 1.4], [17.9, 3.0], [18.4, 4.4]]);
const trTubeShiftX = createTrack([[16.0, 0.0], [18.4, 0.7]]);
const trTubeTiltX = createTrack([[16.0, 0.0], [18.4, 0.9]]);
const trBeamAlpha = createTrack([[8.95, 0.0], [9.2, 1.0], [18.2, 1.0], [18.6, 0.0]]);

// Iris (Beat 11)
const trIrisAlpha = createTrack([[18.55, 0.0], [18.9, 1.0], [21.5, 0.85], [22.6, 0.65]]);
const trIrisInner = createTrack([[18.6, 0.03], [18.8, 0.04], [19.2, 0.09], [19.6, 0.16], [20.2, 0.32]]);
const trIrisOuter = createTrack([[18.6, 0.05], [18.8, 0.09], [19.2, 0.19], [19.6, 0.45], [20.2, 0.95]]);
const trIrisTilt = createTrack([[18.6, 0.8], [20.2, 0.5]]);
const trIrisY = createTrack([[18.6, 0.5], [20.2, 0.4]]);

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`Shader compile error: ${info}`);
  }
  return sh;
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog);
    gl.deleteProgram(prog);
    throw new Error(`Program link error: ${info}`);
  }
  return prog;
}

function createRenderTarget(gl, width, height, internalFormat, format, type) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, tex, width, height };
}

// Unified GLSL evaluators for Fan, Brush, Beam/Hourglass/Tube, and Iris
const EVAL_GLSL = /* glsl */ `
  vec3 evalFan(
    float s, vec4 s1, vec4 s2, float uTime, float uLength, float uSpread,
    vec2 uOrigin, float uWaveAmp, float uCurl, float uDroop,
    float uHalfW, float uHalfH, float isBrush, float nodeX
  ) {
    float layerPick = s1.y;
    float baseAng = (s1.x - 0.5) * 2.0;
    baseAng = sign(baseAng) * pow(abs(baseAng), 0.72);
    if (layerPick < 0.55) {
      float layerIdx = floor(s1.x * 7.0) - 3.0;
      baseAng = (layerIdx / 3.5) + (s1.z - 0.5) * 0.12;
    }
    float theta0 = baseAng * uSpread * 0.68;

    float az = (s2.x - 0.5) * 1.4;
    if (s2.w < 0.035) az = -0.85 - s2.x * 0.45;

    float lenScale = (0.72 + 0.38 * s1.w) * uLength * uHalfW;
    float ds = lenScale / 20.0;

    vec3 pos = vec3((uOrigin.x - 0.5) * 2.0 * uHalfW, (0.5 - uOrigin.y) * 2.0 * uHalfH, 0.0);

    float freq = 1.6 + s2.y * 2.0;
    float phase = s2.z * 6.28318;
    float speed = 0.65 + s2.w * 0.75;
    float amp = mix(0.06, 0.20, s1.z) * uWaveAmp;
    float s0 = 0.28 + s1.y * 0.28;
    float targetS = clamp(s, 0.0, 1.0);

    for (int i = 0; i < 20; i++) {
      float frac = (float(i) + 0.5) / 20.0;
      if (frac > targetS) break;
      float stepFrac = min(1.0, (targetS - float(i) / 20.0) * 20.0);

      float splitMask = isBrush > 0.5 ? smoothstep(0.18, 0.34, frac) : 1.0;
      float trumpet = 1.0 - exp(-frac / s0);
      float lateBend = 1.0 - exp(-(frac / s0) * (frac / s0));
      float bend = mix(trumpet, lateBend, 0.42);
      float wave = sin(frac * freq * 3.14159 + phase - uTime * speed * 1.4) * amp * smoothstep(0.0, 0.35, frac);
      float droop = -uDroop * frac * frac * splitMask;
      float curl = s1.w * (1.0 - s2.z) * theta0 * 0.55 * s1.x * frac * uCurl * splitMask;

      float ang = max(theta0 * bend * splitMask + wave + droop + curl, -1.62);
      vec3 dir = vec3(-cos(ang) * cos(az * 0.35), sin(ang), sin(az) * 0.55);
      pos += dir * (ds * stepFrac);
    }
    return pos;
  }

  vec3 catmullRom(float t) {
    // 16-point loop: enters low left, loops up, curls down, exits right
    vec3 pts[16];
    pts[0]  = vec3(-2.6, -1.4, -0.4);
    pts[1]  = vec3(-1.9, -1.0, -0.2);
    pts[2]  = vec3(-1.2, -0.2,  0.1);
    pts[3]  = vec3(-0.6,  0.7,  0.4);
    pts[4]  = vec3( 0.0,  1.2,  0.5);
    pts[5]  = vec3( 0.7,  1.1,  0.3);
    pts[6]  = vec3( 1.1,  0.5,  0.0);
    pts[7]  = vec3( 0.9, -0.2, -0.2);
    pts[8]  = vec3( 0.3, -0.6, -0.1);
    pts[9]  = vec3(-0.3, -0.4,  0.2);
    pts[10] = vec3(-0.4,  0.2,  0.5);
    pts[11] = vec3( 0.1,  0.7,  0.6);
    pts[12] = vec3( 0.9,  0.6,  0.3);
    pts[13] = vec3( 1.6,  0.1,  0.0);
    pts[14] = vec3( 2.2, -0.4, -0.2);
    pts[15] = vec3( 2.9, -0.7, -0.5);

    float f = clamp(t, 0.0, 1.0) * 13.0;
    int idx = int(floor(f));
    float u = fract(f);
    vec3 p0 = pts[max(0, idx)];
    vec3 p1 = pts[min(15, idx + 1)];
    vec3 p2 = pts[min(15, idx + 2)];
    vec3 p3 = pts[min(15, idx + 3)];

    float u2 = u * u;
    float u3 = u2 * u;
    return 0.5 * (
      (2.0 * p1) +
      (-p0 + p2) * u +
      (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2 +
      (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
    );
  }

  vec3 evalBeamHourglassTube(
    float s, float idx, vec4 s1, vec4 s2, float uTime,
    float uAnchorX, float uRoll, float uHourglassMorph,
    float uTwist, float uRadius, float uTubeMorph,
    float uTubeScale, float uTubeZ, float uTubeShiftX, float uTubeTiltX,
    float uHalfW, float uHalfH
  ) {
    // 72 evenly ordered angles for clean woven waist
    float orderedAng = (floor(mod(idx, 72.0)) / 72.0) * 6.28318;
    float ang = mix(s1.x * 6.28318, orderedAng, uHourglassMorph);
    float rSeed = mix(0.35 + 0.65 * s1.y, 1.0, uHourglassMorph * 0.85);

    // Horn / Beam
    float hornR = mix(0.04, 0.40, smoothstep(0.0, 0.55, s)) * mix(1.0, 0.22, smoothstep(0.65, 1.0, s));
    float beamX = ((uAnchorX - 0.5) * 2.0 * uHalfW) - s * uHalfW * 1.45;
    vec3 beamPos = vec3(beamX, cos(ang) * hornR * rSeed, sin(ang) * hornR * rSeed);

    // Ruled Hourglass between two rings offset by uTwist
    float ringZ = (s - 0.5) * 2.6;
    float twistAng = ang + (s - 0.5) * uTwist;
    vec3 pA = vec3(cos(ang) * uRadius, sin(ang) * uRadius, -1.3);
    vec3 pB = vec3(cos(ang + uTwist) * uRadius, sin(ang + uTwist) * uRadius, 1.3);
    vec3 hgPos = mix(pA, pB, s);

    vec3 pos = mix(beamPos, hgPos, uHourglassMorph);

    // Roll rotation
    float cr = cos(uRoll);
    float sr = sin(uRoll);
    pos = vec3(pos.x * cr - pos.y * sr, pos.x * sr + pos.y * cr, pos.z);

    // Morph onto Catmull-Rom Tube
    if (uTubeMorph > 0.001) {
      vec3 center = catmullRom(s);
      vec3 tang = normalize(catmullRom(min(1.0, s + 0.015)) - catmullRom(max(0.0, s - 0.015)));
      vec3 up = abs(tang.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 binorm = normalize(cross(tang, up));
      vec3 norm = cross(binorm, tang);
      float tubeR = 0.048 * (0.4 + 0.6 * s1.y);
      float ph = s1.x * 6.28318 + s * 4.0;
      vec3 tubePos = center + (binorm * cos(ph) + norm * sin(ph)) * tubeR;

      // Scale, tilt in X, shift & push toward camera
      tubePos *= uTubeScale;
      float ct = cos(uTubeTiltX);
      float st = sin(uTubeTiltX);
      tubePos = vec3(tubePos.x, tubePos.y * ct - tubePos.z * st, tubePos.y * st + tubePos.z * ct);
      tubePos.x -= uTubeShiftX;
      tubePos.y -= uTubeShiftX * 0.35;
      tubePos.z += uTubeZ;

      pos = mix(pos, tubePos, uTubeMorph);
    }

    return pos;
  }

  vec3 evalIris(
    float s, float idx, vec4 s1, float uTime,
    float uInner, float uOuter, float uTilt, float uIrisY,
    float uHalfW, float uHalfH
  ) {
    float ang = (idx / 720.0) * 6.28318 + (s1.x - 0.5) * 0.04;
    float rVar = 0.86 + 0.24 * s1.y;
    float r = mix(uInner, uOuter * rVar, s) * uHalfH * 1.45;
    float coneZ = (1.0 - s) * 0.35;
    float wave = sin(uTime * 1.4 + ang * 3.0 + s * 4.0) * 0.018 * s;

    vec3 p = vec3(cos(ang) * r, sin(ang) * r + wave, coneZ);
    float ct = cos(uTilt);
    float st = sin(uTilt);
    p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
    p.y += (0.5 - uIrisY) * 2.0 * uHalfH;
    return p;
  }
`;

const STRAND_VS = /* glsl */ `#version 300 es
  precision highp float;

  layout(location = 0) in vec2 aSegSide;
  layout(location = 1) in vec4 aSeed1;
  layout(location = 2) in vec4 aSeed2;
  layout(location = 3) in float aIndex;

  uniform int uMode; // 0 = fan, 1 = brush, 2 = beam/hg/tube, 3 = iris
  uniform float uMaxIndex;
  uniform float uTime;
  uniform float uDPR;
  uniform vec2 uResolution;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uLength;
  uniform float uSpread;
  uniform vec2 uOrigin;
  uniform float uWaveAmp;
  uniform float uCurl;
  uniform float uDroop;
  uniform float uReveal;
  uniform float uDensity;
  uniform float uSettle;
  uniform float uWallX;
  uniform float uDolly;
  uniform float uYaw;
  uniform vec2 uParallax;
  uniform float uWidth;
  uniform float uDof;
  uniform float uFocusOffset;
  uniform float uShiftX;
  uniform float uMasterAlpha;

  // Mode 2 & 3 uniforms
  uniform float uAnchorX;
  uniform float uRoll;
  uniform float uHourglassMorph;
  uniform float uTwist;
  uniform float uRadius;
  uniform float uTubeMorph;
  uniform float uTubeScale;
  uniform float uTubeZ;
  uniform float uTubeShiftX;
  uniform float uTubeTiltX;
  uniform float uIrisInner;
  uniform float uIrisOuter;
  uniform float uIrisTilt;
  uniform float uIrisY;

  out float vCross;
  out float vAlpha;
  out float vT;
  out float vSatin;

  ${EVAL_GLSL}

  vec3 evalMode(float s) {
    if (uMode == 0 || uMode == 1) {
      return evalFan(s, aSeed1, aSeed2, uTime, uLength, uSpread, uOrigin, uWaveAmp, uCurl, uDroop, uHalfW, uHalfH, float(uMode), uOrigin.x);
    } else if (uMode == 2) {
      return evalBeamHourglassTube(s, aIndex, aSeed1, aSeed2, uTime, uAnchorX, uRoll, uHourglassMorph, uTwist, uRadius, uTubeMorph, uTubeScale, uTubeZ, uTubeShiftX, uTubeTiltX, uHalfW, uHalfH);
    } else {
      return evalIris(s, aIndex, aSeed1, uTime, uIrisInner, uIrisOuter, uIrisTilt, uIrisY, uHalfW, uHalfH);
    }
  }

  vec4 projectWorld(vec3 wp, out float camDepth) {
    vec3 p = wp;
    p.x += uParallax.x + uShiftX;
    p.y += uParallax.y;

    float cy = cos(uYaw);
    float sy = sin(uYaw);
    vec3 camPos = vec3(0.0, 0.0, 6.0 - uDolly);
    vec3 rel = p - camPos;
    vec3 rot = vec3(rel.x * cy - rel.z * sy, rel.y, rel.x * sy + rel.z * cy);
    camDepth = max(0.35, -rot.z);
    float f = 1.0 / tan(radians(30.0) * 0.5);
    float aspect = uResolution.x / max(1.0, uResolution.y);
    return vec4((rot.x * f / aspect) / camDepth, (rot.y * f) / camDepth, (camDepth - 0.1) / 50.0, 1.0);
  }

  void main() {
    if (aIndex >= uMaxIndex || (aIndex / uMaxIndex) > uDensity || uMasterAlpha <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0;
      return;
    }

    float seg = aSegSide.x;
    float side = aSegSide.y;
    float s = seg * uReveal;
    float eps = 0.012;

    vec3 p0 = evalMode(s);
    vec3 pPrev = evalMode(max(0.0, s - eps));
    vec3 pNext = evalMode(min(1.0, s + eps));

    float wDepth, wPrev, wNext;
    vec4 ndc = projectWorld(p0, wDepth);
    vec4 ndcPrev = projectWorld(pPrev, wPrev);
    vec4 ndcNext = projectWorld(pNext, wNext);

    vec2 screenDir = normalize((ndcNext.xy - ndcPrev.xy) * uResolution + vec2(1e-5));
    vec2 screenNorm = vec2(-screenDir.y, screenDir.x);

    float focus = 6.0 - uDolly * 0.9 + uFocusOffset;
    float baseWidth = uWidth * uDPR * (6.0 / wDepth) * (0.55 + 0.9 * aSeed1.z);
    float dofBlur = abs(wDepth - focus) * uDof * uDPR;
    float finalWidth = baseWidth + dofBlur;
    float dofAlpha = baseWidth / max(0.001, finalWidth);

    float tipFade = 1.0 - smoothstep(0.94, 1.0, seg);
    float rootFade = smoothstep(0.0, 0.05, seg);

    float wallDim = 1.0;
    if (uMode == 0 || uMode == 1) {
      float screenX = ndc.x * 0.5 + 0.5;
      float raggedWall = uWallX + (aSeed2.y - 0.5) * 0.035;
      wallDim = mix(1.0, mix(0.30, 1.0, smoothstep(raggedWall - 0.03, raggedWall + 0.015, screenX)), uSettle);
    }

    // Satin tube shading (1.5x center -> 0.12x rim)
    float satin = 1.0;
    if (uMode == 2 && uTubeMorph > 0.01) {
      float ph = aSeed1.x * 6.28318;
      float rim = pow(abs(cos(ph)), 2.0);
      satin = mix(1.0, mix(0.12, 1.5, rim), uTubeMorph);
    } else if (uMode == 3) {
      // Iris brightness falloff along fibre (1.1 -> 0.7)
      satin = mix(1.1, 0.7, seg);
    }

    vec2 offsetNdc = (screenNorm * side * finalWidth) / uResolution;
    gl_Position = vec4(ndc.xy + offsetNdc, 0.0, 1.0);

    vCross = side;
    vT = seg;
    vSatin = satin;
    vAlpha = tipFade * rootFade * dofAlpha * wallDim * uMasterAlpha * (0.55 + 0.65 * aSeed1.y);
  }
`;

const STRAND_FS = /* glsl */ `#version 300 es
  precision highp float;

  in float vCross;
  in float vAlpha;
  in float vT;
  in float vSatin;

  uniform vec3 uHighlight;
  uniform vec3 uGold;
  uniform vec3 uDeep;

  out vec4 fragColor;

  void main() {
    if (vAlpha <= 0.001) discard;
    float x = vCross * 1.45;
    float body = exp(-x * x * 2.4);
    float core = exp(-x * x * 14.0);

    vec3 baseCol = mix(uGold, uDeep, smoothstep(0.25, 0.98, vT));
    vec3 col = (baseCol * body + uHighlight * core * 0.95) * vSatin;

    float alpha = vAlpha * (body * 0.42 + core * 0.58);
    fragColor = vec4(col * alpha, alpha);
  }
`;

const BEAD_VS = /* glsl */ `#version 300 es
  precision highp float;

  layout(location = 0) in vec4 aSeed1;
  layout(location = 1) in vec4 aSeed2;
  layout(location = 2) in float aIndex;

  uniform int uMode;
  uniform float uTime;
  uniform float uDPR;
  uniform vec2 uResolution;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uLength;
  uniform float uSpread;
  uniform vec2 uOrigin;
  uniform float uWaveAmp;
  uniform float uCurl;
  uniform float uDroop;
  uniform float uWallX;
  uniform float uBeadAlpha;
  uniform float uDolly;
  uniform float uYaw;
  uniform vec2 uParallax;

  out float vBright;
  out float vIsDisc;

  ${EVAL_GLSL}

  vec2 toScreen(vec3 wp, out float camDepth) {
    vec3 p = wp + vec3(uParallax, 0.0);
    float cy = cos(uYaw);
    float sy = sin(uYaw);
    vec3 camPos = vec3(0.0, 0.0, 6.0 - uDolly);
    vec3 rel = p - camPos;
    vec3 rot = vec3(rel.x * cy - rel.z * sy, rel.y, rel.x * sy + rel.z * cy);
    camDepth = max(0.35, -rot.z);
    float f = 1.0 / tan(radians(30.0) * 0.5);
    float aspect = uResolution.x / max(1.0, uResolution.y);
    return vec2((rot.x * f / aspect) / camDepth, (rot.y * f) / camDepth);
  }

  void main() {
    if (uBeadAlpha <= 0.005) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vBright = 0.0;
      return;
    }

    float idxNorm = aIndex / ${BEAD_COUNT.toFixed(1)};
    float raggedWall = uWallX + (aSeed2.y - 0.5) * 0.035 - 0.008;
    float chosenS = 0.45;

    if (idxNorm < 0.62) {
      float bestDiff = 99.0;
      for (int i = 0; i < 28; i++) {
        float s = float(i) / 27.0;
        vec3 wp = evalFan(s, aSeed1, aSeed2, uTime, uLength, uSpread, uOrigin, uWaveAmp, uCurl, uDroop, uHalfW, uHalfH, float(uMode), uOrigin.x);
        float d;
        vec2 ndc = toScreen(wp, d);
        float sx = ndc.x * 0.5 + 0.5;
        float diff = abs(sx - raggedWall);
        if (diff < bestDiff) {
          bestDiff = diff;
          chosenS = s;
        }
      }
    } else {
      chosenS = 0.25 + fract(aSeed1.w + uTime * 0.04) * 0.45;
    }

    vec3 wp = evalFan(chosenS, aSeed1, aSeed2, uTime, uLength, uSpread, uOrigin, uWaveAmp, uCurl, uDroop, uHalfW, uHalfH, float(uMode), uOrigin.x);
    float camDepth;
    vec2 ndc = toScreen(wp, camDepth);
    ndc.x += (aSeed2.z - 0.5) * 0.012;

    float narrowFactor = mix(0.68, 1.0, min(1.0, uResolution.x / 900.0));
    float baseSize = min(13.0, (3.0 + aSeed1.z * aSeed1.z * 10.0) * (6.0 / camDepth)) * narrowFactor;
    float isDisc = step(0.93, aSeed2.w) * step(idxNorm, 0.62);
    float finalSize = isDisc > 0.5 ? min(110.0, baseSize * 7.0) : baseSize;

    gl_Position = vec4(ndc, 0.0, 1.0);
    gl_PointSize = finalSize * uDPR;
    float twinkle = 0.78 + 0.22 * sin(uTime * (2.2 + aSeed2.x * 3.0) + aSeed1.x * 20.0);
    vBright = (0.7 + 1.2 * aSeed1.y) * twinkle * uBeadAlpha;
    vIsDisc = isDisc;
  }
`;

const BEAD_FS = /* glsl */ `#version 300 es
  precision highp float;
  in float vBright;
  in float vIsDisc;
  uniform vec3 uHighlight;
  uniform vec3 uGold;
  out vec4 fragColor;

  void main() {
    if (vBright <= 0.001) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;
    if (vIsDisc > 0.5) {
      float disc = smoothstep(1.0, 0.15, sqrt(r2));
      float a = disc * 0.16 * vBright;
      fragColor = vec4(uGold * a, a);
    } else {
      float glow = exp(-r2 * 4.5);
      float core = exp(-r2 * 16.0);
      vec3 col = uGold * glow + uHighlight * core;
      float a = (glow * 0.6 + core * 0.4) * vBright;
      fragColor = vec4(col * a, a);
    }
  }
`;

const BOKEH_VS = /* glsl */ `#version 300 es
  precision highp float;
  layout(location = 0) in vec4 aBokeh;
  uniform float uTime;
  uniform float uDPR;
  uniform float uBokehAlpha;
  uniform float uScrollParallax;
  uniform vec2 uParallax;
  out float vAlpha;

  void main() {
    float x = fract(aBokeh.x - uTime * 0.006 - uScrollParallax * 0.08) * 2.2 - 1.1;
    float y = (aBokeh.y * 2.0 - 1.0) + sin(uTime * 0.35 + aBokeh.w) * 0.06;
    x += uParallax.x * 0.18;
    y += uParallax.y * 0.14;
    gl_Position = vec4(x, y, 0.0, 1.0);
    gl_PointSize = (10.0 + aBokeh.z * aBokeh.z * 150.0) * uDPR;
    vAlpha = 0.42 * uBokehAlpha * (0.55 + 0.45 * sin(uTime * 0.6 + aBokeh.w));
  }
`;

const BOKEH_FS = /* glsl */ `#version 300 es
  precision highp float;
  in float vAlpha;
  uniform vec3 uGold;
  out vec4 fragColor;
  void main() {
    if (vAlpha <= 0.001) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r = length(uv);
    if (r > 1.0) discard;
    float disc = smoothstep(1.0, 0.55, r) * (0.75 + 0.25 * smoothstep(0.0, 0.85, r));
    float a = disc * vAlpha;
    fragColor = vec4(uGold * a, a);
  }
`;

const QUAD_VS = /* glsl */ `#version 300 es
  precision highp float;
  out vec2 vUv;
  void main() {
    vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
    vUv = pos * 0.5 + 0.5;
    gl_Position = vec4(pos, 0.0, 1.0);
  }
`;

const BLUR_FS = /* glsl */ `#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uDir;
  out vec4 fragColor;
  void main() {
    float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
    vec3 result = texture(uTex, vUv).rgb * weights[0];
    for (int i = 1; i < 5; i++) {
      vec2 off = uDir * float(i);
      result += texture(uTex, vUv + off).rgb * weights[i];
      result += texture(uTex, vUv - off).rgb * weights[i];
    }
    fragColor = vec4(result, 1.0);
  }
`;

const COMPOSITE_FS = /* glsl */ `#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uSharp;
  uniform sampler2D uBlur4;
  uniform sampler2D uBlur8;
  uniform vec3 uStageBg;
  out vec4 fragColor;
  void main() {
    vec3 c = texture(uSharp, vUv).rgb + texture(uBlur4, vUv).rgb * 0.26 + texture(uBlur8, vUv).rgb * 0.34;
    vec3 mapped = 1.0 - exp(-c * 0.95);
    vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
    fragColor = vec4(clamp(uStageBg + srgb, 0.0, 1.0), 1.0);
  }
`;

export default function EnergyFibresCanvas({ trackRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFloat = !!gl.getExtension('EXT_color_buffer_float');
    const internalFmt = hasFloat ? gl.RGBA16F : gl.RGBA8;
    const texType = hasFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;

    const strandProg = createProgram(gl, STRAND_VS, STRAND_FS);
    const beadProg = createProgram(gl, BEAD_VS, BEAD_FS);
    const bokehProg = createProgram(gl, BOKEH_VS, BOKEH_FS);
    const blurProg = createProgram(gl, QUAD_VS, BLUR_FS);
    const compositeProg = createProgram(gl, QUAD_VS, COMPOSITE_FS);

    // Geometry buffers for up to MAX_STRANDS (720)
    const segVerts = new Float32Array((SEGMENTS + 1) * 2 * 2);
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      segVerts[i * 4 + 0] = t;
      segVerts[i * 4 + 1] = -1;
      segVerts[i * 4 + 2] = t;
      segVerts[i * 4 + 3] = 1;
    }

    const seed1Data = new Float32Array(MAX_STRANDS * 4);
    const seed2Data = new Float32Array(MAX_STRANDS * 4);
    const indexData = new Float32Array(MAX_STRANDS);
    for (let i = 0; i < MAX_STRANDS; i++) {
      seed1Data[i * 4 + 0] = hash(i * 1.13 + 0.1);
      seed1Data[i * 4 + 1] = hash(i * 2.71 + 0.3);
      seed1Data[i * 4 + 2] = hash(i * 4.19 + 0.7);
      seed1Data[i * 4 + 3] = hash(i * 5.83 + 1.1);
      seed2Data[i * 4 + 0] = hash(i * 7.31 + 1.9);
      seed2Data[i * 4 + 1] = hash(i * 9.07 + 2.3);
      seed2Data[i * 4 + 2] = hash(i * 11.43 + 3.1);
      seed2Data[i * 4 + 3] = hash(i * 13.17 + 3.7);
      indexData[i] = i;
    }

    const strandVao = gl.createVertexArray();
    gl.bindVertexArray(strandVao);
    const segBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, segBuf);
    gl.bufferData(gl.ARRAY_BUFFER, segVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const s1Buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, s1Buf);
    gl.bufferData(gl.ARRAY_BUFFER, seed1Data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);

    const s2Buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, s2Buf);
    gl.bufferData(gl.ARRAY_BUFFER, seed2Data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(2, 1);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ARRAY_BUFFER, indexData, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(3, 1);

    const beadVao = gl.createVertexArray();
    gl.bindVertexArray(beadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, s1Buf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, s2Buf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, idxBuf);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);

    const bokehData = new Float32Array(BOKEH_COUNT * 4);
    for (let i = 0; i < BOKEH_COUNT; i++) {
      bokehData[i * 4 + 0] = hash(i * 17.3 + 5.1);
      bokehData[i * 4 + 1] = hash(i * 19.7 + 6.3);
      bokehData[i * 4 + 2] = hash(i * 23.1 + 7.9);
      bokehData[i * 4 + 3] = hash(i * 29.3 + 8.7) * Math.PI * 2;
    }
    const bokehVao = gl.createVertexArray();
    gl.bindVertexArray(bokehVao);
    const bokehBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bokehBuf);
    gl.bufferData(gl.ARRAY_BUFFER, bokehData, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    const quadVao = gl.createVertexArray();
    gl.bindVertexArray(null);

    let rtSharp = null, rtBlur4A = null, rtBlur4B = null, rtBlur8A = null, rtBlur8B = null;
    const freeTargets = () => {
      [rtSharp, rtBlur4A, rtBlur4B, rtBlur8A, rtBlur8B].forEach((rt) => {
        if (!rt) return;
        gl.deleteFramebuffer(rt.fbo);
        gl.deleteTexture(rt.tex);
      });
    };

    let dpr = 1, w = 1, h = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor((rect.width || window.innerWidth) * dpr));
      h = Math.max(1, Math.floor((rect.height || window.innerHeight) * dpr));
      canvas.width = w;
      canvas.height = h;
      freeTargets();
      const w4 = Math.max(1, Math.floor(w / 4));
      const h4 = Math.max(1, Math.floor(h / 4));
      const w8 = Math.max(1, Math.floor(w / 8));
      const h8 = Math.max(1, Math.floor(h / 8));
      rtSharp = createRenderTarget(gl, w, h, internalFmt, gl.RGBA, texType);
      rtBlur4A = createRenderTarget(gl, w4, h4, internalFmt, gl.RGBA, texType);
      rtBlur4B = createRenderTarget(gl, w4, h4, internalFmt, gl.RGBA, texType);
      rtBlur8A = createRenderTarget(gl, w8, h8, internalFmt, gl.RGBA, texType);
      rtBlur8B = createRenderTarget(gl, w8, h8, internalFmt, gl.RGBA, texType);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const targetMouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    let sSm = 0;

    const host = trackRef?.current || canvas.closest('.hero-sticky-stage') || window;
    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetMouse.y = Math.max(-1, Math.min(1, -(((e.clientY - rect.top) / rect.height) * 2 - 1)));
    };
    const onPointerLeave = () => {
      targetMouse.x = 0;
      targetMouse.y = 0;
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = null;
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const smoothstep = (e0, e1, x) => {
      const t = clamp01((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };

    const setCommonStrandUniforms = (p, halfW, halfH, dolly, yaw, px, py) => {
      gl.uniform1f(gl.getUniformLocation(p, 'uDPR'), dpr);
      gl.uniform2f(gl.getUniformLocation(p, 'uResolution'), w, h);
      gl.uniform1f(gl.getUniformLocation(p, 'uHalfW'), halfW);
      gl.uniform1f(gl.getUniformLocation(p, 'uHalfH'), halfH);
      gl.uniform1f(gl.getUniformLocation(p, 'uDolly'), dolly);
      gl.uniform1f(gl.getUniformLocation(p, 'uYaw'), yaw);
      gl.uniform2f(gl.getUniformLocation(p, 'uParallax'), px, py);
      gl.uniform3fv(gl.getUniformLocation(p, 'uHighlight'), COL_HIGHLIGHT);
      gl.uniform3fv(gl.getUniformLocation(p, 'uGold'), COL_GOLD);
      gl.uniform3fv(gl.getUniformLocation(p, 'uDeep'), COL_DEEP);
    };

    const render = (now) => {
      rafId = requestAnimationFrame(render);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = prefersReducedMotion ? 5.0 : (now - startTime) / 1000;

      // Scroll s = scrollY / K (K = 0.22 * innerHeight), runs 0..18 across the Hero track
      const K = Math.max(1, 0.22 * window.innerHeight);
      const trackEl = trackRef?.current;
      const trackScrollable = trackEl ? Math.max(1, trackEl.offsetHeight - window.innerHeight) : 18 * K;
      const targetS = Math.max(0, Math.min(18, (window.scrollY / trackScrollable) * 18));

      if (prefersReducedMotion) {
        sSm = targetS;
      } else {
        const expFollow = 1 - Math.exp(-dt / 0.15);
        sSm = targetS + (sSm - targetS) * (1 - expFollow);
        smoothMouse.x += (targetMouse.x - smoothMouse.x) * (1 - Math.exp(-dt / 0.12));
        smoothMouse.y += (targetMouse.y - smoothMouse.y) * (1 - Math.exp(-dt / 0.12));
      }

      const tau = mapScrollToTau(sSm);
      const aspect = w / h;
      const isPortrait = aspect < 1.0 || w / dpr <= 820;
      const halfH = 6.0 * Math.tan((30 * Math.PI) / 360);
      const halfW = halfH * aspect;

      // Intro growth (0.2s -> 2.1s)
      const introLen =
        elapsed < 0.2 ? 0 :
        elapsed < 0.4 ? 0.26 * smoothstep(0.2, 0.4, elapsed) :
        elapsed < 0.6 ? 0.26 + 0.17 * smoothstep(0.4, 0.6, elapsed) :
        elapsed < 1.0 ? 0.43 + 0.29 * smoothstep(0.6, 1.0, elapsed) :
        elapsed < 1.5 ? 0.72 + 0.18 * smoothstep(1.0, 1.5, elapsed) :
        0.9 + 0.1 * smoothstep(1.5, 2.1, elapsed);
      const introDensity = 0.3 + 0.7 * smoothstep(0.3, 2.0, elapsed);
      const settle = smoothstep(1.9, 3.0, elapsed);

      const dolly = trDolly(tau);
      const yaw = trYaw(tau) + smoothMouse.x * 0.06;
      const px = smoothMouse.x * 0.14;
      const py = smoothMouse.y * 0.10;
      const uTimeVal = prefersReducedMotion ? 0.0 : elapsed;

      gl.bindFramebuffer(gl.FRAMEBUFFER, rtSharp.fbo);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      gl.useProgram(strandProg);
      gl.bindVertexArray(strandVao);
      gl.uniform1f(gl.getUniformLocation(strandProg, 'uTime'), uTimeVal);
      setCommonStrandUniforms(strandProg, halfW, halfH, dolly, yaw, px, py);

      // --- BEAT 0/1: Hero Fan (300 strands) ---
      const heroAlpha = trHeroAlpha(tau);
      if (heroAlpha > 0.01) {
        const heroLen = (isPortrait ? 3.15 : 2.1) * introLen;
        const heroSpread = (isPortrait ? 1.74 : 2.05) * trHeroSpreadMul(tau);
        const heroOriginY = (isPortrait ? 0.36 : 0.55) + trHeroDrop(tau);
        const heroWave = (1.0 + trHeroWave(tau) * 4.5);
        const heroWallX = trHeroWallX(tau);

        gl.uniform1i(gl.getUniformLocation(strandProg, 'uMode'), 0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMaxIndex'), 300.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uLength'), heroLen);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uSpread'), heroSpread);
        gl.uniform2f(gl.getUniformLocation(strandProg, 'uOrigin'), 1.0, heroOriginY);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWaveAmp'), heroWave);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uCurl'), trHeroCurl(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDroop'), 0.18);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uReveal'), 1.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDensity'), introDensity * trHeroDensity(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uSettle'), settle);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWallX'), heroWallX);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWidth'), 1.85);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDof'), 1.65);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uFocusOffset'), 0.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uShiftX'), trHeroShiftX(tau) * halfW);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMasterAlpha'), heroAlpha);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, 300);
      }

      // --- BEAT 3 & 5: The Brush (460 strands) ---
      const brushAlpha = trBrushAlpha(tau);
      if (brushAlpha > 0.01) {
        const bLen = (isPortrait ? 1.95 : 1.3);
        const bSpread = (isPortrait ? 0.85 : 1.0) * trBrushSpread(tau);
        const bNodeX = trBrushNodeX(tau);
        const bNodeY = trBrushNodeY(tau);
        gl.uniform1i(gl.getUniformLocation(strandProg, 'uMode'), 1);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMaxIndex'), 460.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uLength'), bLen);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uSpread'), bSpread);
        gl.uniform2f(gl.getUniformLocation(strandProg, 'uOrigin'), bNodeX, bNodeY);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWaveAmp'), 1.25);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uCurl'), 0.45);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDroop'), trBrushDroop(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uReveal'), trBrushReveal(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDensity'), 1.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uSettle'), smoothstep(8.5, 9.05, tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWallX'), trW2X(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWidth'), trBrushWidth(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDof'), 1.5);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uFocusOffset'), (1.0 - smoothstep(7.0, 8.0, tau)) * 2.8);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uShiftX'), 0.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMasterAlpha'), brushAlpha);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, 460);
      }

      // --- BEAT 6, 7, 9, 10: Beam -> Hourglass -> Catmull-Rom Satin Tube (250 strands) ---
      const beamAlpha = trBeamAlpha(tau);
      if (beamAlpha > 0.01) {
        const hgMorph = trHourglassMorph(tau);
        const dofTwist = Math.exp(-Math.pow((tau - 13.35) / 0.35, 2.0)) * 9.0;
        const scaleMobile = isPortrait ? 0.68 : 1.0;

        gl.uniform1i(gl.getUniformLocation(strandProg, 'uMode'), 2);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMaxIndex'), 250.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uReveal'), trBeamReveal(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDensity'), 1.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWidth'), trBeamWidth(tau) * mix(1.0, 0.8, hgMorph));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDof'), 1.4);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uFocusOffset'), dofTwist);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uShiftX'), 0.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMasterAlpha'), beamAlpha);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uAnchorX'), trBeamAnchorX(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uRoll'), trBeamRoll(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uHourglassMorph'), hgMorph);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTwist'), trHourglassTwist(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uRadius'), trHourglassRadius(tau) * scaleMobile);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTubeMorph'), trTubeMorph(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTubeScale'), trTubeScale(tau) * scaleMobile);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTubeZ'), trTubeZ(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTubeShiftX'), trTubeShiftX(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uTubeTiltX'), trTubeTiltX(tau));
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, 250);
      }

      // --- BEAT 11: Radial Iris (720 fibres) ---
      const irisAlpha = trIrisAlpha(tau);
      if (irisAlpha > 0.01) {
        const irisScale = isPortrait ? 0.7 : 1.0;
        gl.uniform1i(gl.getUniformLocation(strandProg, 'uMode'), 3);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMaxIndex'), 720.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uReveal'), 1.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDensity'), 1.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uWidth'), 1.6);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uDof'), 1.1);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uFocusOffset'), 0.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uShiftX'), 0.0);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uMasterAlpha'), irisAlpha);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uIrisInner'), trIrisInner(tau) * irisScale);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uIrisOuter'), trIrisOuter(tau) * irisScale);
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uIrisTilt'), trIrisTilt(tau));
        gl.uniform1f(gl.getUniformLocation(strandProg, 'uIrisY'), trIrisY(tau));
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, 720);
      }

      // --- Particle Wall Beads (W1 & W2) ---
      const w1BeadA = smoothstep(2.0, 2.9, elapsed) * trHeroBeadAlpha(tau);
      const w2BeadA = trW2BeadAlpha(tau);

      if (w1BeadA > 0.01 || w2BeadA > 0.01) {
        gl.useProgram(beadProg);
        gl.bindVertexArray(beadVao);
        gl.uniform1f(gl.getUniformLocation(beadProg, 'uTime'), uTimeVal);
        setCommonStrandUniforms(beadProg, halfW, halfH, dolly, yaw, px, py);

        if (w1BeadA > 0.01) {
          gl.uniform1i(gl.getUniformLocation(beadProg, 'uMode'), 0);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uLength'), (isPortrait ? 3.15 : 2.1) * introLen);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uSpread'), (isPortrait ? 1.74 : 2.05) * trHeroSpreadMul(tau));
          gl.uniform2f(gl.getUniformLocation(beadProg, 'uOrigin'), 1.0, (isPortrait ? 0.36 : 0.55) + trHeroDrop(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uWaveAmp'), 1.0 + trHeroWave(tau) * 4.5);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uCurl'), trHeroCurl(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uDroop'), 0.18);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uWallX'), trHeroWallX(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uBeadAlpha'), w1BeadA);
          gl.drawArrays(gl.POINTS, 0, BEAD_COUNT);
        }

        if (w2BeadA > 0.01) {
          gl.uniform1i(gl.getUniformLocation(beadProg, 'uMode'), 1);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uLength'), isPortrait ? 1.95 : 1.3);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uSpread'), (isPortrait ? 0.85 : 1.0) * trBrushSpread(tau));
          gl.uniform2f(gl.getUniformLocation(beadProg, 'uOrigin'), trBrushNodeX(tau), trBrushNodeY(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uWaveAmp'), 1.25);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uCurl'), 0.45);
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uDroop'), trBrushDroop(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uWallX'), trW2X(tau));
          gl.uniform1f(gl.getUniformLocation(beadProg, 'uBeadAlpha'), w2BeadA);
          gl.drawArrays(gl.POINTS, 0, BEAD_COUNT);
        }
      }

      // --- Bokeh Discs ---
      const bokehA = smoothstep(0.9, 1.8, elapsed) * trBokehFade(tau);
      if (bokehA > 0.01) {
        gl.useProgram(bokehProg);
        gl.bindVertexArray(bokehVao);
        gl.uniform1f(gl.getUniformLocation(bokehProg, 'uTime'), uTimeVal);
        gl.uniform1f(gl.getUniformLocation(bokehProg, 'uDPR'), dpr);
        gl.uniform1f(gl.getUniformLocation(bokehProg, 'uBokehAlpha'), bokehA);
        gl.uniform1f(gl.getUniformLocation(bokehProg, 'uScrollParallax'), sSm / 18.0);
        gl.uniform2f(gl.getUniformLocation(bokehProg, 'uParallax'), px, py);
        gl.uniform3fv(gl.getUniformLocation(bokehProg, 'uGold'), COL_GOLD);
        gl.drawArrays(gl.POINTS, 0, BOKEH_COUNT);
      }

      gl.disable(gl.BLEND);

      // 2. Two-level separable 9-tap Gaussian blur (1/4 & 1/8)
      gl.useProgram(blurProg);
      gl.bindVertexArray(quadVao);
      const runBlurPass = (srcTex, dstRt, dirX, dirY) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, dstRt.fbo);
        gl.viewport(0, 0, dstRt.width, dstRt.height);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, srcTex);
        gl.uniform1i(gl.getUniformLocation(blurProg, 'uTex'), 0);
        gl.uniform2f(gl.getUniformLocation(blurProg, 'uDir'), dirX / dstRt.width, dirY / dstRt.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      runBlurPass(rtSharp.tex, rtBlur4A, 1.4, 0.0);
      runBlurPass(rtBlur4A.tex, rtBlur4B, 0.0, 1.4);
      runBlurPass(rtBlur4B.tex, rtBlur4A, 1.4, 0.0);
      runBlurPass(rtBlur4A.tex, rtBlur4B, 0.0, 1.4);

      runBlurPass(rtBlur4B.tex, rtBlur8A, 1.6, 0.0);
      runBlurPass(rtBlur8A.tex, rtBlur8B, 0.0, 1.6);
      runBlurPass(rtBlur8B.tex, rtBlur8A, 1.6, 0.0);
      runBlurPass(rtBlur8A.tex, rtBlur8B, 0.0, 1.6);

      // 3. Final composite
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, w, h);
      gl.useProgram(compositeProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rtSharp.tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, 'uSharp'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, rtBlur4B.tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, 'uBlur4'), 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, rtBlur8B.tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, 'uBlur8'), 2);
      gl.uniform3fv(gl.getUniformLocation(compositeProg, 'uStageBg'), STAGE_BG_SRGB);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      freeTargets();
      gl.deleteVertexArray(strandVao);
      gl.deleteVertexArray(beadVao);
      gl.deleteVertexArray(bokehVao);
      gl.deleteVertexArray(quadVao);
      gl.deleteBuffer(segBuf);
      gl.deleteBuffer(s1Buf);
      gl.deleteBuffer(s2Buf);
      gl.deleteBuffer(idxBuf);
      gl.deleteBuffer(bokehBuf);
      gl.deleteProgram(strandProg);
      gl.deleteProgram(beadProg);
      gl.deleteProgram(bokehProg);
      gl.deleteProgram(blurProg);
      gl.deleteProgram(compositeProg);
    };
  }, [trackRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

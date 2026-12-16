import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import fallbackHeroImg from '../../assets/hero-medical-billing-3d.jpg';
import './Hero3DScene.css';

/**
 * Creates a rounded rectangle THREE.Shape centered at (0, 0).
 */
function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Creates a stylized shield THREE.Shape centered at (0, 0).
 */
function createShieldShape(width, height) {
  const w = width / 2;
  const h = height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(0, h);
  shape.bezierCurveTo(w * 0.55, h, w, h * 0.72, w, h * 0.45);
  shape.bezierCurveTo(w, -h * 0.15, w * 0.55, -h * 0.68, 0, -h);
  shape.bezierCurveTo(-w * 0.55, -h * 0.68, -w, -h * 0.15, -w, h * 0.45);
  shape.bezierCurveTo(-w, h * 0.72, -w * 0.55, h, 0, h);
  return shape;
}

/**
 * Generates a crisp procedural CanvasTexture for the RCM analytics tablet screen.
 */
function createDashboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  // Deep glassmorphic panel background
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 680);
  bgGrad.addColorStop(0, '#0B1D4D');
  bgGrad.addColorStop(0.5, '#0F2766');
  bgGrad.addColorStop(1, '#071438');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 680);

  // Subtle grid lines
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1.5;
  for (let x = 64; x < 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  for (let y = 64; y < 680; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top header bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.beginPath();
  ctx.roundRect(44, 40, 936, 76, 18);
  ctx.fill();

  // Status dot + Header title
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(84, 78, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 26px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText('RCM REVENUE ANALYTICS', 112, 87);

  // Clean Claim Pill
  ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
  ctx.beginPath();
  ctx.roundRect(710, 56, 240, 44, 22);
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.font = '700 22px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText('98.4% CLEAN CLAIM', 732, 86);

  // Left card placeholder (underneath 3D bars)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.roundRect(44, 144, 460, 290, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Right card (underneath 3D donut)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.roundRect(528, 144, 452, 290, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.stroke();

  // Bottom 3 metric cards
  const metrics = [
    { label: 'ICD-10 / CPT CODING', value: '100% VERIFIED', color: '#38BDF8' },
    { label: 'AR RECOVERY', value: '+38% FASTER', color: '#34D399' },
    { label: 'HIPAA COMPLIANCE', value: 'AUDIT READY', color: '#60A5FA' },
  ];

  metrics.forEach((m, idx) => {
    const x = 44 + idx * 320;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.beginPath();
    ctx.roundRect(x, 462, 296, 174, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText(m.label, x + 24, 514);

    ctx.fillStyle = m.color;
    ctx.font = '800 28px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText(m.value, x + 24, 566);

    // Mini progress bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.roundRect(x + 24, 596, 248, 10, 5);
    ctx.fill();

    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.roundRect(x + 24, 596, 210, 10, 5);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates a crisp procedural CanvasTexture for the floating Claim Document.
 */
function createClaimDocTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 380;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 380, 480);
  grad.addColorStop(0, '#F8FAFC');
  grad.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 380, 480);

  // Header strip
  ctx.fillStyle = '#1D4ED8';
  ctx.fillRect(0, 0, 380, 76);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText('CLAIM #EDI-837', 32, 48);

  // Skeleton form lines
  const rows = [120, 168, 216, 264, 312, 360];
  rows.forEach((y, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#94A3B8' : '#CBD5E1';
    ctx.beginPath();
    ctx.roundRect(32, y, i % 2 === 0 ? 290 : 210, 18, 9);
    ctx.fill();
  });

  // Approved stamp bar
  ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
  ctx.beginPath();
  ctx.roundRect(32, 405, 190, 42, 12);
  ctx.fill();
  ctx.fillStyle = '#059669';
  ctx.font = '800 20px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText('APPROVED', 58, 433);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function Hero3DScene({ heroSectionRef }) {
  const mountRef = useRef(null);
  const [webglFailed] = useState(() => !supportsWebGL());

  useEffect(() => {
    if (webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;

    let renderer;
    let scene;
    let camera;
    let pmremGenerator;
    let envRT;
    let animFrameId = null;

    // Disposables registry for clean unmount
    const disposables = [];

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isLowPower;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'hero-3d-canvas';

    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);

    // Studio environment reflections
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Lighting setup: ambient + directional key + cyan rim + emerald accent
    const ambientLight = new THREE.AmbientLight(0x93c5fd, 0.65);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xbfdbfe, 0x020617, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 7, 6);
    keyLight.castShadow = !isLowPower;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.1);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    const emeraldAccent = new THREE.PointLight(0x10b981, 2.0, 9);
    emeraldAccent.position.set(2.8, 2.2, 2.5);
    scene.add(emeraldAccent);

    // Root scene group controlled by cursor rotation & scale
    const sceneRoot = new THREE.Group();
    scene.add(sceneRoot);

    // Parallax layer groups
    const centerLayer = new THREE.Group();
    const midLayer = new THREE.Group();
    const foregroundLayer = new THREE.Group();
    sceneRoot.add(centerLayer, midLayer, foregroundLayer);

    // --- LAYER 1: Central Frosted-Glass RCM Analytics Console ---
    const tabletGroup = new THREE.Group();
    tabletGroup.rotation.set(-0.42, -0.35, 0.14);
    centerLayer.add(tabletGroup);

    const frameShape = createRoundedRectShape(3.6, 2.45, 0.2);
    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    frameGeo.center();
    disposables.push(frameGeo);

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      metalness: 0.55,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    disposables.push(frameMat);

    const tabletFrame = new THREE.Mesh(frameGeo, frameMat);
    tabletFrame.castShadow = true;
    tabletFrame.receiveShadow = true;
    tabletGroup.add(tabletFrame);

    // Screen surface
    const screenTex = createDashboardTexture();
    disposables.push(screenTex);
    const screenGeo = new THREE.PlaneGeometry(3.32, 2.2);
    const screenMat = new THREE.MeshPhysicalMaterial({
      map: screenTex,
      roughness: 0.15,
      metalness: 0.05,
      clearcoat: 0.9,
      emissive: 0x0a1c4d,
      emissiveMap: screenTex,
      emissiveIntensity: 0.42,
    });
    disposables.push(screenGeo, screenMat);

    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.115;
    tabletGroup.add(screenMesh);

    // 3D Extruded Revenue Bars rising from the screen
    const barHeights = [0.42, 0.65, 0.52, 0.92];
    const barColors = [0x38bdf8, 0x2563eb, 0x0ea5e9, 0x10b981];
    const barMeshes = [];

    barHeights.forEach((h, i) => {
      const bGeo = new THREE.BoxGeometry(0.2, h, 0.2);
      const bMat = new THREE.MeshPhysicalMaterial({
        color: barColors[i],
        emissive: barColors[i],
        emissiveIntensity: 0.35,
        roughness: 0.18,
        metalness: 0.25,
        transmission: 0.22,
        clearcoat: 1.0,
      });
      disposables.push(bGeo, bMat);

      const bar = new THREE.Mesh(bGeo, bMat);
      bar.position.set(-1.18 + i * 0.32, 0.12, 0.12 + h / 2);
      bar.rotation.x = Math.PI / 2;
      bar.castShadow = true;
      bar.userData.baseZ = 0.12 + h / 2;
      bar.userData.phase = i * 0.8;
      tabletGroup.add(bar);
      barMeshes.push(bar);
    });

    // 3D Donut Ring floating above right side of screen
    const donutGeo = new THREE.TorusGeometry(0.36, 0.09, 24, 48);
    const donutMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      metalness: 0.45,
      roughness: 0.18,
      clearcoat: 1.0,
    });
    disposables.push(donutGeo, donutMat);

    const donutMesh = new THREE.Mesh(donutGeo, donutMat);
    donutMesh.position.set(0.82, 0.16, 0.26);
    tabletGroup.add(donutMesh);

    // --- LAYER 2: Mid-Depth Floating Shield & Approved Claim Card ---
    // HIPAA Security Shield (Left-Top)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(-1.85, 0.95, 0.75);
    shieldGroup.rotation.set(0.08, 0.32, -0.08);
    midLayer.add(shieldGroup);

    const shieldShape = createShieldShape(0.95, 1.12);
    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    shieldGeo.center();
    disposables.push(shieldGeo);

    const shieldMat = new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.32,
      roughness: 0.14,
      metalness: 0.3,
      transmission: 0.32,
      clearcoat: 1.0,
    });
    disposables.push(shieldMat);

    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.castShadow = true;
    shieldGroup.add(shieldMesh);

    // Medical Cross on Shield
    const crossMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.1,
    });
    const crossVGeo = new THREE.BoxGeometry(0.14, 0.46, 0.06);
    const crossHGeo = new THREE.BoxGeometry(0.46, 0.14, 0.06);
    disposables.push(crossMat, crossVGeo, crossHGeo);

    const crossV = new THREE.Mesh(crossVGeo, crossMat);
    const crossH = new THREE.Mesh(crossHGeo, crossMat);
    crossV.position.z = 0.13;
    crossH.position.z = 0.13;
    shieldGroup.add(crossV, crossH);

    // Floating Approved Claim Document (Right-Top)
    const claimGroup = new THREE.Group();
    claimGroup.position.set(1.88, 1.02, 0.6);
    claimGroup.rotation.set(0.1, -0.35, 0.06);
    midLayer.add(claimGroup);

    const claimShape = createRoundedRectShape(0.95, 1.2, 0.09);
    const claimGeo = new THREE.ExtrudeGeometry(claimShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    claimGeo.center();
    const claimMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 0.8,
    });
    disposables.push(claimGeo, claimMat);

    const claimBody = new THREE.Mesh(claimGeo, claimMat);
    claimBody.castShadow = true;
    claimGroup.add(claimBody);

    const claimTex = createClaimDocTexture();
    const claimFaceGeo = new THREE.PlaneGeometry(0.9, 1.15);
    const claimFaceMat = new THREE.MeshStandardMaterial({
      map: claimTex,
      roughness: 0.35,
    });
    disposables.push(claimTex, claimFaceGeo, claimFaceMat);

    const claimFace = new THREE.Mesh(claimFaceGeo, claimFaceMat);
    claimFace.position.z = 0.048;
    claimGroup.add(claimFace);

    // Emerald Checkmark Sphere Badge on Claim Document
    const badgeGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.07, 32);
    const badgeMat = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.2,
      clearcoat: 1.0,
    });
    disposables.push(badgeGeo, badgeMat);

    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.rotation.x = Math.PI / 2;
    badgeMesh.position.set(0.32, -0.4, 0.12);
    claimGroup.add(badgeMesh);

    // --- LAYER 3: Foreground Medical Capsule & Orbital Data Ring ---
    const capsuleGroup = new THREE.Group();
    capsuleGroup.position.set(-1.35, -1.25, 1.15);
    capsuleGroup.rotation.set(0.4, 0.25, -0.65);
    foregroundLayer.add(capsuleGroup);

    const capTopGeo = new THREE.CapsuleGeometry(0.18, 0.22, 16, 24);
    const capTopMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.25,
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 1.0,
    });
    const capRingGeo = new THREE.TorusGeometry(0.185, 0.025, 16, 32);
    const capRingMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.15,
      metalness: 0.8,
    });
    disposables.push(capTopGeo, capTopMat, capRingGeo, capRingMat);

    const capsuleMesh = new THREE.Mesh(capTopGeo, capTopMat);
    const capsuleRing = new THREE.Mesh(capRingGeo, capRingMat);
    capsuleRing.rotation.x = Math.PI / 2;
    capsuleGroup.add(capsuleMesh, capsuleRing);

    // Orbital Data Ring around the centerpiece
    const orbitGeo = new THREE.TorusGeometry(2.65, 0.014, 12, 96);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.38,
    });
    disposables.push(orbitGeo, orbitMat);

    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.set(1.18, 0.28, 0);
    foregroundLayer.add(orbitRing);

    // Subtle glowing data nodes on the orbit
    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    disposables.push(nodeGeo, nodeMat);

    const orbitNodes = [];
    for (let i = 0; i < 3; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.userData.angle = (i * Math.PI * 2) / 3;
      foregroundLayer.add(node);
      orbitNodes.push(node);
    }

    // Subtle atmospheric micro-particles
    const particleCount = isLowPower ? 14 : 26;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(particleGeo, particleMat);

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- INTERACTION STATE (Zero React re-renders) ---
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let targetScale = 1.0;
    let currentScale = 1.0;
    let isHovering = false;

    const getInteractionHost = () =>
      heroSectionRef?.current || container.closest('.hero-section') || container;

    const updateMouseFromClient = (clientX, clientY) => {
      const host = getInteractionHost();
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.x = Math.max(-1, Math.min(1, nx));
      targetMouse.y = Math.max(-1, Math.min(1, ny));
      targetScale = 1.035;
      isHovering = true;
    };

    const handlePointerMove = (e) => {
      updateMouseFromClient(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      targetMouse.x = 0;
      targetMouse.y = 0;
      targetScale = 1.0;
      isHovering = false;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updateMouseFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const hostElement = getInteractionHost();
    hostElement.addEventListener('pointermove', handlePointerMove, { passive: true });
    hostElement.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    hostElement.addEventListener('touchmove', handleTouchMove, { passive: true });
    hostElement.addEventListener('touchend', handlePointerLeave, { passive: true });

    // Responsive resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 9.1 : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth damped interpolation (lerp)
      const ease = isHovering ? 0.065 : 0.045;
      currentMouse.x += (targetMouse.x - currentMouse.x) * ease;
      currentMouse.y += (targetMouse.y - currentMouse.y) * ease;
      currentScale += (targetScale - currentScale) * 0.06;

      const tiltStrength = prefersReducedMotion ? 0.08 : 1.0;

      // Multi-axis rotation following cursor
      sceneRoot.rotation.y = currentMouse.x * 0.34 * tiltStrength;
      sceneRoot.rotation.x = -currentMouse.y * 0.22 * tiltStrength;
      sceneRoot.scale.setScalar(currentScale);

      // Subtle camera movement
      camera.position.x += (currentMouse.x * 0.28 * tiltStrength - camera.position.x) * 0.05;
      camera.position.y += (0.35 + currentMouse.y * 0.18 * tiltStrength - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Depth-based parallax across layers
      centerLayer.position.x = currentMouse.x * 0.16 * tiltStrength;
      centerLayer.position.y = currentMouse.y * 0.12 * tiltStrength;

      midLayer.position.x = currentMouse.x * 0.38 * tiltStrength;
      midLayer.position.y = currentMouse.y * 0.28 * tiltStrength;

      foregroundLayer.position.x = currentMouse.x * 0.56 * tiltStrength;
      foregroundLayer.position.y = currentMouse.y * 0.4 * tiltStrength;

      // Idle floating animations
      if (!prefersReducedMotion) {
        tabletGroup.position.y = Math.sin(elapsed * 1.1) * 0.07;
        shieldGroup.position.y = 0.95 + Math.sin(elapsed * 1.4 + 1.0) * 0.1;
        shieldGroup.rotation.y = 0.32 + Math.sin(elapsed * 0.8) * 0.06;
        claimGroup.position.y = 1.02 + Math.sin(elapsed * 1.3 + 2.2) * 0.1;
        claimGroup.rotation.y = -0.35 + Math.cos(elapsed * 0.7) * 0.06;
        capsuleGroup.position.y = -1.25 + Math.sin(elapsed * 1.6 + 0.5) * 0.08;
        capsuleGroup.rotation.z = -0.65 + Math.sin(elapsed * 0.9) * 0.08;

        donutMesh.rotation.z = elapsed * 0.35;

        barMeshes.forEach((bar) => {
          const pulse = 1 + Math.sin(elapsed * 1.8 + bar.userData.phase) * 0.06;
          bar.scale.y = pulse;
        });

        // Orbiting data nodes
        orbitNodes.forEach((node) => {
          const a = node.userData.angle + elapsed * 0.45;
          const r = 2.65;
          const localVec = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0);
          localVec.applyEuler(orbitRing.rotation);
          node.position.copy(localVec);
        });

        particles.rotation.y = elapsed * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      hostElement.removeEventListener('pointermove', handlePointerMove);
      hostElement.removeEventListener('pointerleave', handlePointerLeave);
      hostElement.removeEventListener('touchmove', handleTouchMove);
      hostElement.removeEventListener('touchend', handlePointerLeave);

      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') item.dispose();
      });
      if (envRT) envRT.dispose();
      if (pmremGenerator) pmremGenerator.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [heroSectionRef, webglFailed]);

  if (webglFailed) {
    return (
      <img
        src={fallbackHeroImg}
        alt="Med Globe Healthcare Solutions 3D Medical Billing and Revenue Cycle Management"
        className="hero-group-image"
        style={{ borderRadius: '20px' }}
      />
    );
  }

  return (
    <div ref={mountRef} className="hero-3d-stage" aria-label="Interactive 3D Medical Billing Dashboard">
      <div className="hero-3d-ambient-glow" aria-hidden="true" />
    </div>
  );
}

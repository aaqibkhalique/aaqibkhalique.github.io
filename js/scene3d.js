/**
 * Aaqib Khalique — Interactive 3D Architectural System Sculpture (Three.js)
 *
 * Represents Aaqib's end-to-end engineering philosophy:
 * UI → API → Database → AI & External Services
 *
 * Features:
 * - Layered precision rings, translucent glass orbital planes & amber core
 * - Animated real-time SignalR/API pulse particles along curved trajectories
 * - Scroll-choreographed depth, angle, and lighting transitions
 * - Smooth pointer parallax + WebGL fallback + prefers-reduced-motion respect
 */

import * as THREE from 'three';

const canvas = document.getElementById('bg-canvas');

function initScene() {
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompact = window.innerWidth < 960;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    // WebGL unavailable — graceful CSS radial lighting fallback stays active
    canvas.style.display = 'none';
    return;
  }

  const maxDpr = isCompact ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060e18, 0.042);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.35, isCompact ? 10.6 : 8.4);

  // Studio Three-Point Lighting (Navy · Teal · Warm Amber)
  const ambient = new THREE.AmbientLight(0x88b4c9, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0x2dd4bf, 2.2);
  keyLight.position.set(6, 5, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.5);
  rimLight.position.set(-7, -3, 4);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xf59e0b, 2.8, 12, 1.6);
  coreLight.position.set(0, 0, 0);

  const tealPulseLight = new THREE.PointLight(0x14b8a6, 2.2, 15, 1.5);
  tealPulseLight.position.set(2.8, 1.8, 2.5);
  scene.add(tealPulseLight);

  // Master sculptural group positioned harmoniously behind the hero portrait
  const sculpture = new THREE.Group();
  sculpture.position.set(isCompact ? 0.35 : 2.85, isCompact ? -1.15 : 0.08, isCompact ? -3.6 : -1.15);
  sculpture.add(coreLight);
  scene.add(sculpture);

  // Shared refined materials
  const matTealMetal = new THREE.MeshStandardMaterial({
    color: 0x14b8a6,
    metalness: 0.78,
    roughness: 0.24,
    emissive: 0x052e2b,
    emissiveIntensity: 0.65,
  });

  const matDarkMetal = new THREE.MeshStandardMaterial({
    color: 0x10253c,
    metalness: 0.85,
    roughness: 0.28,
  });

  const matAmberCore = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.4,
    roughness: 0.22,
    emissive: 0xd97706,
    emissiveIntensity: isCompact ? 0.78 : 1.05,
  });

  const matGlassPlate = new THREE.MeshPhysicalMaterial({
    color: 0x164e63,
    metalness: 0.15,
    roughness: 0.18,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
  });

  const matWireTeal = new THREE.MeshBasicMaterial({
    color: 0x2dd4bf,
    wireframe: true,
    transparent: true,
    opacity: isCompact ? 0.14 : 0.18,
  });

  const matLineAmber = new THREE.LineBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.42,
  });

  const matLineTeal = new THREE.LineBasicMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.3,
  });

  // 1. Central AI / Engineering Core (icosahedron + precision amber heart)
  const coreGroup = new THREE.Group();
  const coreGeo = new THREE.OctahedronGeometry(0.58, 0);
  const coreMesh = new THREE.Mesh(coreGeo, matAmberCore);
  coreGroup.add(coreMesh);

  const cageGeo = new THREE.IcosahedronGeometry(1.12, 1);
  const cageMesh = new THREE.Mesh(cageGeo, matWireTeal);
  coreGroup.add(cageMesh);

  const innerHaloGeo = new THREE.TorusGeometry(0.95, 0.022, 16, 80);
  const innerHalo = new THREE.Mesh(innerHaloGeo, matTealMetal);
  innerHalo.rotation.x = Math.PI / 2.2;
  coreGroup.add(innerHalo);

  sculpture.add(coreGroup);

  // 2. Three Precision Gyroscopic Architecture Rings (API / Service / Data Layers)
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.036, 20, 120), matTealMetal);
  ring1.rotation.set(Math.PI / 3.1, 0.3, 0);
  sculpture.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.028, 18, 128), matDarkMetal);
  ring2.rotation.set(-Math.PI / 4.2, Math.PI / 5, 0.2);
  sculpture.add(ring2);

  // Dashed outer telemetry ring using LineLoop segments
  const outerRingPts = [];
  const segs = 96;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    outerRingPts.push(new THREE.Vector3(Math.cos(a) * 3.15, Math.sin(a) * 3.15, 0));
  }
  const outerRingGeo = new THREE.BufferGeometry().setFromPoints(outerRingPts);
  const outerRing = new THREE.LineLoop(outerRingGeo, matLineTeal);
  outerRing.rotation.set(Math.PI / 2.5, -0.35, 0.25);
  sculpture.add(outerRing);

  // 3. Layered Translucent Glass Planes (UI → API → DB Stack Metaphor)
  const layerGroup = new THREE.Group();
  const planeGeo = new THREE.BoxGeometry(1.75, 0.035, 1.75);
  const edgeGeo = new THREE.EdgesGeometry(planeGeo);
  [-1.35, 0, 1.35].forEach((yOffset, idx) => {
    const layer = new THREE.Group();
    const plate = new THREE.Mesh(planeGeo, matGlassPlate);
    const edges = new THREE.LineSegments(edgeGeo, idx === 1 ? matLineAmber : matLineTeal);
    layer.add(plate, edges);
    layer.position.y = yOffset * 0.85;
    layer.rotation.y = idx * (Math.PI / 10);
    layerGroup.add(layer);
  });
  layerGroup.rotation.set(0.28, -0.4, -0.22);
  sculpture.add(layerGroup);

  // 4. Real-Time Orbiting Signal Nodes & Fiber Arcs (SignalR / FCM / AI flow)
  const nodeGroup = new THREE.Group();
  const nodeGeo = new THREE.SphereGeometry(0.06, 16, 16);
  const nodeCount = 12;
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    const isAmber = i % 3 === 0;
    const mat = new THREE.MeshStandardMaterial({
      color: isAmber ? 0xfbbf24 : 0x2dd4bf,
      emissive: isAmber ? 0xd97706 : 0x0d9488,
      emissiveIntensity: 1.05,
      roughness: 0.25,
    });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    const radius = 1.9 + (i % 3) * 0.56;
    const speed = (0.25 + (i % 4) * 0.08) * (i % 2 === 0 ? 1 : -1);
    const tilt = (i / nodeCount) * Math.PI;
    const phase = (i / nodeCount) * Math.PI * 2;
    nodeGroup.add(mesh);
    nodes.push({ mesh, radius, speed, tilt, phase });
  }
  sculpture.add(nodeGroup);

  // 5. Ambient Deep-Space Architectural Depth Dust (subtle, sparse, non-cluttered)
  const starCount = isCompact ? 110 : 220;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const cTeal = new THREE.Color(0x2dd4bf);
  const cSlate = new THREE.Color(0x94a3b8);
  const cAmber = new THREE.Color(0xf59e0b);

  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 24;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 22;
    starPositions[i * 3 + 2] = -Math.random() * 14 - 2.2;

    const r = Math.random();
    const col = r < 0.12 ? cAmber : r < 0.45 ? cTeal : cSlate;
    starColors[i * 3] = col.r;
    starColors[i * 3 + 1] = col.g;
    starColors[i * 3 + 2] = col.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: isCompact ? 0.048 : 0.044,
    vertexColors: true,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Interaction state (smooth spring-damped pointer & scroll)
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollProgress = 0;
  let targetScroll = 0;
  let rafId = null;
  let isTabHidden = false;
  const clock = new THREE.Clock();

  function updateScrollTarget() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    targetScroll = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
  }

  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const compact = w < 960;
    camera.aspect = w / h;
    camera.position.z = compact ? 10.6 : 8.4;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2));
    renderer.setSize(w, h);
    updateScrollTarget();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    isTabHidden = document.hidden;
    if (!isTabHidden && !prefersReducedMotion && !rafId) {
      clock.getDelta();
      animate();
    }
  });

  function renderFrame(t) {
    // Smooth interpolation
    pointer.x += (pointer.tx - pointer.x) * 0.055;
    pointer.y += (pointer.ty - pointer.y) * 0.055;
    scrollProgress += (targetScroll - scrollProgress) * 0.06;

    const compact = window.innerWidth < 960;

    // Choreographed sculpture travel across scroll sections — stays clear of hero copy
    const baseX = compact ? 0.35 : 2.85 - Math.sin(scrollProgress * Math.PI * 1.1) * 3.85;
    const baseY = compact ? -1.25 - scrollProgress * 0.45 : 0.08 - (scrollProgress - 0.35) * 0.5;
    const baseZ = compact ? -3.6 - scrollProgress * 1.4 : -1.15 - Math.sin(scrollProgress * Math.PI) * 2.0;

    sculpture.position.x = baseX + pointer.x * 0.32;
    sculpture.position.y = baseY + pointer.y * 0.24 + Math.sin(t * 0.65) * 0.1;
    sculpture.position.z = baseZ;

    // Subtle overall fade scale as user explores deep sections
    const scaleVal = compact ? 0.72 - scrollProgress * 0.1 : 0.94 - scrollProgress * 0.14;
    sculpture.scale.setScalar(scaleVal);

    // Core & layer choreography
    coreGroup.rotation.y = t * 0.22 + scrollProgress * Math.PI * 1.4;
    coreGroup.rotation.x = Math.sin(t * 0.35) * 0.25 + pointer.y * 0.22;

    ring1.rotation.z = t * 0.18 + scrollProgress * 1.8;
    ring1.rotation.y = 0.3 + pointer.x * 0.32;

    ring2.rotation.x = -Math.PI / 4.2 + t * 0.12 + scrollProgress * 1.1;
    ring2.rotation.y = Math.PI / 5 - t * 0.09;

    outerRing.rotation.z = 0.25 - t * 0.06;

    layerGroup.rotation.y = -0.4 + t * 0.08 + pointer.x * 0.25;
    layerGroup.rotation.x = 0.28 + Math.sin(t * 0.4) * 0.08 + pointer.y * 0.18;

    // Animate real-time signal nodes along orbits
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const angle = n.phase + t * n.speed;
      n.mesh.position.set(
        Math.cos(angle) * n.radius,
        Math.sin(angle * 1.0) * Math.sin(n.tilt) * n.radius * 0.72,
        Math.sin(angle) * Math.cos(n.tilt) * n.radius
      );
    }

    // Subtle breathing glow on core light (gentler on mobile for text clarity)
    coreLight.intensity = (compact ? 1.55 : 2.1) + Math.sin(t * 1.8) * 0.4;

    // Ambient starfield parallax
    stars.rotation.y = t * 0.012 + pointer.x * 0.04;
    stars.rotation.x = scrollProgress * 0.22 + pointer.y * 0.03;

    renderer.render(scene, camera);
  }

  function animate() {
    if (isTabHidden) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(animate);
    renderFrame(clock.getElapsedTime());
  }

  updateScrollTarget();
  if (prefersReducedMotion) {
    renderFrame(0.6);
  } else {
    animate();
  }
}

initScene();

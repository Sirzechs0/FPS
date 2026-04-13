/* ============================================================
   FILMING PASCIAN STORIES — Three.js Scene
   ============================================================ */

(function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // ─── Setup ───────────────────────────────────────────────
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 5);

  // ─── Lighting ─────────────────────────────────────────────
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0xd4af37, 2, 15);
  pointLight1.position.set(3, 3, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xffffff, 1, 10);
  pointLight2.position.set(-3, -2, 2);
  scene.add(pointLight2);

  // ─── Particle Field (Film Grain) ──────────────────────────
  const particleCount = 1800;
  const positions = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const alphas = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    sizes[i]  = Math.random() * 2 + 0.5;
    alphas[i] = Math.random();
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const particleMat = new THREE.PointsMaterial({
    color: 0xd4af37,
    size: 0.025,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.4,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ─── Film Strip Ribbons ────────────────────────────────────
  function createFilmStrip(x, y, z, rotZ) {
    const group = new THREE.Group();

    // Main strip body
    const stripGeo = new THREE.BoxGeometry(3.5, 0.5, 0.02);
    const stripMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.3,
      roughness: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const strip = new THREE.Mesh(stripGeo, stripMat);
    group.add(strip);

    // Perforation holes
    for (let i = -3; i <= 3; i++) {
      const holeGeo = new THREE.BoxGeometry(0.12, 0.18, 0.025);
      const holeMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
      const holeTop = new THREE.Mesh(holeGeo, holeMat);
      const holeBot = new THREE.Mesh(holeGeo, holeMat);
      holeTop.position.set(i * 0.48, 0.16, 0.01);
      holeBot.position.set(i * 0.48, -0.16, 0.01);
      group.add(holeTop, holeBot);
    }

    // Frame placeholders on strip
    for (let i = -2; i <= 2; i++) {
      const frameGeo = new THREE.PlaneGeometry(0.38, 0.22);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.1,
        roughness: 1,
        side: THREE.DoubleSide,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(i * 0.56, 0, 0.015);
      group.add(frame);
    }

    group.position.set(x, y, z);
    group.rotation.z = rotZ;
    return group;
  }

  const strips = [];
  const stripConfigs = [
    [-1, 1.2, 0, 0.15],
    [0.5, -0.8, -1, -0.1],
    [-0.8, -1.8, -0.5, 0.25],
    [1.2, 0.5, -1.5, -0.2],
  ];
  stripConfigs.forEach(([x, y, z, r]) => {
    const s = createFilmStrip(x, y, z, r);
    scene.add(s);
    strips.push(s);
  });

  // ─── Aperture / Lens Ring ─────────────────────────────────
  const ringGeo = new THREE.TorusGeometry(1.1, 0.04, 16, 80);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.9,
    roughness: 0.1,
    transparent: true,
    opacity: 0.7,
  });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.position.set(2.5, 1, -2);
  scene.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(0.7, 0.025, 16, 60);
  const ring2 = new THREE.Mesh(ringGeo2, new THREE.MeshStandardMaterial({
    color: 0xaaaaaa, metalness: 0.8, roughness: 0.2, transparent: true, opacity: 0.5,
  }));
  ring2.position.set(-2.5, -1, -1.5);
  scene.add(ring2);

  // ─── Floating Camera Body ─────────────────────────────────
  const cameraGroup = new THREE.Group();

  // Camera body
  const bodyGeo = new THREE.BoxGeometry(0.9, 0.6, 0.4);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x111111, metalness: 0.5, roughness: 0.5,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  cameraGroup.add(body);

  // Lens
  const lensGeo = new THREE.CylinderGeometry(0.22, 0.26, 0.4, 32);
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x222222, metalness: 0.8, roughness: 0.1,
  });
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.z = 0.35;
  cameraGroup.add(lens);

  // Lens glass
  const glassGeo = new THREE.CircleGeometry(0.18, 32);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x1a3050, metalness: 1, roughness: 0, transparent: true, opacity: 0.85,
    envMapIntensity: 1,
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.z = 0.56;
  cameraGroup.add(glass);

  // Gold ring around lens
  const lensRingGeo = new THREE.TorusGeometry(0.2, 0.018, 8, 32);
  const lensRingMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37, metalness: 0.9, roughness: 0.1,
  });
  const lensRing = new THREE.Mesh(lensRingGeo, lensRingMat);
  lensRing.position.z = 0.55;
  cameraGroup.add(lensRing);

  cameraGroup.position.set(-2.5, 0.8, 0);
  scene.add(cameraGroup);

  // ─── Grid Floor (subtle) ──────────────────────────────────
  const gridHelper = new THREE.GridHelper(20, 20, 0x1a1a1a, 0x111111);
  gridHelper.position.y = -3;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.3;
  scene.add(gridHelper);

  // ─── Mouse Interaction ────────────────────────────────────
  const mouse = { x: 0, y: 0 };
  let targetMouseX = 0, targetMouseY = 0;

  window.addEventListener('mousemove', e => {
    targetMouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ─── Resize ───────────────────────────────────────────────
  const resizeObserver = new ResizeObserver(() => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  resizeObserver.observe(canvas);

  // ─── Animation Loop ────────────────────────────────────────
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t  = clock.getElapsedTime();
    const dt = clock.getDelta ? 0.016 : 0.016;

    // Smooth mouse
    mouse.x += (targetMouseX - mouse.x) * 0.04;
    mouse.y += (targetMouseY - mouse.y) * 0.04;

    // Camera gentle sway
    camera.position.x = mouse.x * 0.5;
    camera.position.y = -mouse.y * 0.3;
    camera.lookAt(scene.position);

    // Particles drift
    particles.rotation.y = t * 0.03;
    particles.rotation.x = t * 0.01;

    // Film strips float
    strips.forEach((s, i) => {
      s.position.y += Math.sin(t * 0.6 + i * 1.3) * 0.0015;
      s.rotation.z  = stripConfigs[i][3] + Math.sin(t * 0.4 + i) * 0.04;
    });

    // Rings rotate
    ring1.rotation.y = t * 0.5;
    ring1.rotation.x = t * 0.3;
    ring2.rotation.y = -t * 0.4;
    ring2.rotation.z = t * 0.2;

    // Camera float
    cameraGroup.position.y = 0.8 + Math.sin(t * 0.7) * 0.12;
    cameraGroup.rotation.y = mouse.x * 0.3 + Math.sin(t * 0.3) * 0.08;
    cameraGroup.rotation.x = -mouse.y * 0.2;

    // Light pulse
    pointLight1.intensity = 2 + Math.sin(t * 1.5) * 0.4;

    renderer.render(scene, camera);
  }

  animate();
})();
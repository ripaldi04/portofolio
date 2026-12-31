export function setupKit(desk) {
  const { THREE, renderer } = desk;

  /* ---------- dasar ---------- */
  desk.vec3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const LIME = (desk.LIME = 0xb6f569);
  desk.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const scene = (desk.scene = new THREE.Scene());
  scene.background = new THREE.Color(0x0b1714);
  scene.fog = new THREE.Fog(0x0b1714, 17, 44);
  desk.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const buildReflections = (desk.buildReflections = () => {
    const e = new THREE.Scene();
    e.background = new THREE.Color(0x14231f);
    const pl = (c, w, h, x, y, z) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: c,
          side: 2,
        }),
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      e.add(m);
    };
    pl(0xffd9a0, 5, 4, -6, 6, 3);
    pl(0x9fc4e0, 5, 4, 6, 5, 6);
    pl(0xb6f569, 6, 1.5, 0, 1, -8);
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(e, 0.04).texture;
  });
  buildReflections();
  const standard = (desk.standard = (c, o) =>
    new THREE.MeshStandardMaterial({
      color: c,
      roughness: 0.6,
      metalness: 0,
      envMapIntensity: 0.55,
      ...o,
    }));
  desk.materials = {
    dark: standard(0x1b2423, {
      roughness: 0.45,
    }),
    black: standard(0x0d1212, {
      roughness: 0.35,
    }),
    metal: standard(0xaab4b0, {
      metalness: 0.8,
      roughness: 0.32,
    }),
    cream: standard(0xefe6cf),
    lime: standard(0x9fdc52),
    led: new THREE.MeshBasicMaterial({
      color: LIME,
      toneMapped: false,
    }),
    leaf: standard(0x3f8a4a, {
      roughness: 0.55,
      side: 2,
    }),
    leaf2: standard(0x2d6b3c, {
      roughness: 0.55,
      side: 2,
    }),
    clay: standard(0xc46a42),
    coffee: standard(0x3a1d0e, {
      roughness: 0.12,
    }),
  };
  const group = (desk.group = (p, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  });
  const addMesh = (desk.addMesh = (p, geo, m, x = 0, y = 0, z = 0, sh = true) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = sh;
    o.receiveShadow = true;
    p.add(o);
    return o;
  });
  const roundedPanel = (desk.roundedPanel = (w, h, r, d, b = 0.015) => {
    const s = new THREE.Shape(),
      x = w / 2 - b,
      y = h / 2 - b;
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y);
    s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r);
    s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y);
    s.quadraticCurveTo(-x, y, -x, y - r);
    s.lineTo(-x, -y + r);
    s.quadraticCurveTo(-x, -y, -x + r, -y);
    return new THREE.ExtrudeGeometry(s, {
      depth: d,
      bevelEnabled: b > 0,
      bevelSize: b,
      bevelThickness: b,
      bevelSegments: 3,
      curveSegments: 6,
    });
  });
  desk.slab = (p, w, d, r, h, m, x, y, z) => {
    const o = addMesh(p, roundedPanel(w, d, r, h), m, x, y, z);
    o.rotation.x = -Math.PI / 2;
    return o;
  };
  // papan rebah
  desk.cylinder = (a, b, h, n = 40, open = false) =>
    new THREE.CylinderGeometry(a, b, h, n, 1, open);
  desk.box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const textures = [];
  const canvasTexture = (desk.canvasTexture = (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d", {
      willReadFrequently: true,
    });
    f(x, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.redraw = () => {
      f(x, w, h);
      t.needsUpdate = true;
    };
    textures.push(t);
    return t;
  });
  // pasang ulang semua gambar bila sempat hilang
  desk.redrawTextures = () => {
    textures.forEach((t) => t.redraw());
    desk.shadowTime = 2;
  };
  desk.loadBitmap = async (u, n = 3) => {
    for (;;)
      try {
        const q = await fetch(u);
        if (!q.ok) throw 0;
        return await createImageBitmap(await q.blob());
      } catch (e) {
        if (!--n) throw e;
        await new Promise((f) => setTimeout(f, 800));
      }
  };
  desk.seed = 11;
  const random = (desk.random = () => (desk.seed = (desk.seed * 16807) % 2147483647) / 2147483647);
  desk.woodTexture = (a, b) =>
    canvasTexture(1024, 512, (x, w, h) => {
      x.fillStyle = a;
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 150; i++) {
        x.strokeStyle = b;
        x.globalAlpha = 0.05 + random() * 0.16;
        x.lineWidth = 0.6 + random() * 2.4;
        const y = random() * h,
          k = random() * 14;
        x.beginPath();
        x.moveTo(0, y);
        x.bezierCurveTo(w * 0.3, y + k, w * 0.6, y - k, w, y + k * 0.4);
        x.stroke();
      }
      x.globalAlpha = 1;
    });
  const glowTexture = (c) =>
    canvasTexture(256, 256, (x) => {
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, c + ",.9)");
      g.addColorStop(0.4, c + ",.32)");
      g.addColorStop(1, c + ",0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 256, 256);
    });
  desk.addGlow = (p, c, w, h, x, y, z, o) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: glowTexture(c),
        transparent: true,
        opacity: o,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    );
    m.position.set(x, y, z);
    p.add(m);
    return m;
  };
  desk.updaters = [];
  const hotspots = (desk.hotspots = {});
  desk.addHotspot = (k, x, y, z) => {
    const g = group(scene, x, y, z);
    g.userData = {
      k,
      y,
      up: 0,
    };
    return (hotspots[k] = g);
  };
}

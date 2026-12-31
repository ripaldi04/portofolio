export function setupRoom(desk) {
  const {
    THREE,
    scene,
    standard,
    materials,
    group,
    addMesh,
    slab,
    cylinder,
    box,
    canvasTexture,
    random,
    woodTexture,
    addGlow,
  } = desk;

  /* ---------- ruangan ---------- */
  {
    const wt = canvasTexture(512, 512, (x, w, h) => {
      x.fillStyle = "#2c5145";
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) {
        x.fillStyle = random() > 0.5 ? "#ffffff" : "#000000";
        x.globalAlpha = 0.018;
        x.fillRect(random() * w, random() * h, 3, 3);
      }
      x.globalAlpha = 1;
    });
    wt.wrapS = wt.wrapT = 1000;
    wt.repeat.set(8, 4);
    addMesh(
      scene,
      new THREE.PlaneGeometry(60, 24),
      standard(0xffffff, {
        map: wt,
        roughness: 0.95,
      }),
      0,
      6,
      -2,
      false,
    );
    // panel kayu bawah dinding
    addMesh(scene, box(60, 0.14, 0.1), standard(0x203d34), 0, 0.62, -1.95, false);
    const ft = woodTexture("#6b442c", "#2e1a0e");
    ft.wrapS = ft.wrapT = 1000;
    ft.repeat.set(6, 5);
    const f = addMesh(
      scene,
      new THREE.PlaneGeometry(60, 34),
      standard(0xffffff, {
        map: ft,
        roughness: 0.7,
      }),
      0,
      -3.1,
      12,
      false,
    );
    f.rotation.x = -Math.PI / 2;
    addMesh(scene, box(60, 0.3, 0.1), standard(0x203d34), 0, -2.95, -1.93, false);
    addMesh(
      scene,
      cylinder(4.6, 4.6, 0.06, 90),
      standard(0x48685a, {
        roughness: 1,
      }),
      0.4,
      -3.06,
      2.4,
      false,
    );
    const r2 = addMesh(
      scene,
      new THREE.TorusGeometry(4.1, 0.06, 6, 90),
      standard(0x7fae55, {
        roughness: 1,
      }),
      0.4,
      -3.03,
      2.4,
      false,
    );
    r2.rotation.x = Math.PI / 2;
    r2.scale.z = 0.3;
  }
  /* jendela malam */
  {
    const g = group(scene, -2.95, 3.05, -1.96);
    const night = canvasTexture(512, 640, (x, w, h) => {
      const s = x.createLinearGradient(0, 0, 0, h);
      s.addColorStop(0, "#0f2347");
      s.addColorStop(1, "#3d6188");
      x.fillStyle = s;
      x.fillRect(0, 0, w, h);
      desk.seed = 5;
      x.fillStyle = "#fff";
      for (let i = 0; i < 60; i++) {
        x.globalAlpha = 0.3 + random() * 0.6;
        x.fillRect(random() * w, random() * h * 0.6, 2, 2);
      }
      x.globalAlpha = 1;
      x.fillStyle = "#fdf3cf";
      x.beginPath();
      x.arc(370, 130, 46, 0, 7);
      x.fill();
      x.fillStyle = "#142a4d";
      x.beginPath();
      x.arc(348, 118, 40, 0, 7);
      x.fill();
      [
        ["#24456c", 300, 0.8],
        ["#152c49", 380, 1],
      ].forEach(([c, y0, a]) => {
        for (let bx = -10; bx < w;) {
          const bw = 46 + random() * 56,
            bh = h - y0 - random() * 130 + 60;
          x.fillStyle = c;
          x.fillRect(bx, h - bh, bw, bh);
          x.fillStyle = "#ffd27a";
          for (let wy = h - bh + 14; wy < h - 8; wy += 20)
            for (let wx = bx + 8; wx < bx + bw - 10; wx += 15)
              if (random() > 0.6) {
                x.globalAlpha = a * (0.4 + random() * 0.6);
                x.fillRect(wx, wy, 7, 9);
              }
          x.globalAlpha = 1;
          bx += bw + 3;
        }
      });
    });
    addMesh(
      g,
      new THREE.PlaneGeometry(2, 2.5),
      new THREE.MeshBasicMaterial({
        map: night,
      }),
      0,
      0,
      0.02,
      false,
    );
    const fr = standard(0xe8dfc6);
    [
      [0, 1.29, 2.24, 0.12],
      [0, -1.29, 2.24, 0.12],
      [0, 0, 2, 0.07],
    ].forEach(([x, y, w, h]) => addMesh(g, box(w, h, 0.14), fr, x, y, 0.06));
    [
      [-1.06, 0.12],
      [1.06, 0.12],
      [0, 0.06],
    ].forEach(([x, w]) => addMesh(g, box(w, 2.6, 0.14), fr, x, 0, 0.06));
    addMesh(g, box(2.5, 0.1, 0.34), fr, 0, -1.38, 0.14);
  }
  /* ---------- meja ---------- */
  {
    const t = woodTexture("#c18452", "#5b3016");
    slab(
      scene,
      7.6,
      3.1,
      0.12,
      0.14,
      standard(0xffffff, {
        map: t,
        roughness: 0.48,
      }),
      0,
      -0.155,
      0.1,
    );
    t.wrapS = t.wrapT = 1000;
    t.repeat.set(0.13, 0.32);
    [
      [-3.5, -1.1],
      [3.5, -1.1],
      [-3.5, 1.3],
      [3.5, 1.3],
    ].forEach(([x, z]) => addMesh(scene, box(0.14, 2.9, 0.14), materials.dark, x, -1.62, z));
    addMesh(scene, box(1.7, 2.2, 2.2), standard(0x31574b), 2.45, -1.3, 0.05);
    [-0.65, 0.05, 0.75].forEach((d) => {
      addMesh(scene, box(1.56, 0.62, 0.05), standard(0x3d6b5c), 2.45, -1.28 - d, 1.17);
      addMesh(scene, box(0.5, 0.05, 0.06), materials.metal, 2.45, -1.1 - d, 1.22);
    });
    addMesh(scene, box(7.2, 0.04, 0.04), materials.led, 0, 0.03, -1.42, false);
    addGlow(scene, "rgba(182,245,105", 10.5, 3.4, 0, 0.5, -1.88, 0.5);
  }
}

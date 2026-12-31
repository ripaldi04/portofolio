export function setupCoffee(desk) {
  const { THREE, standard, materials, addMesh, cylinder, canvasTexture, updaters, addHotspot } =
    desk;

  /* kopi */
  desk.sipCount = 0;
  let coffeeLevel = 1;
  desk.coffeeTarget = 1;
  {
    const g = addHotspot("kopi", 2.02, 0, 0.82),
      w = standard(0xf2ead6, {
        roughness: 0.3,
      });
    addMesh(g, cylinder(0.44, 0.36, 0.035), standard(0x7a4a2a), 0, 0.018, 0);
    const pr = [
      [0, 0.04],
      [0.2, 0.04],
      [0.255, 0.09],
      [0.27, 0.25],
      [0.275, 0.52],
      [0.25, 0.52],
      [0.24, 0.12],
      [0, 0.1],
    ].map((p) => new THREE.Vector2(...p));
    addMesh(g, new THREE.LatheGeometry(pr, 48), w);
    const hd = addMesh(g, new THREE.TorusGeometry(0.135, 0.036, 14, 32), w, 0.32, 0.3, 0);
    hd.scale.y = 1.15;
    addMesh(g, cylinder(0.277, 0.274, 0.07, 48, true), materials.lime, 0, 0.3, 0);
    const cf = addMesh(g, new THREE.CircleGeometry(0.248, 40), materials.coffee, 0, 0.45, 0, false);
    cf.rotation.x = -Math.PI / 2;
    const crema = addMesh(
      g,
      new THREE.RingGeometry(0.2, 0.246, 40),
      standard(0xa8703c, {
        roughness: 0.4,
      }),
      0,
      0.452,
      0,
      false,
    );
    crema.rotation.x = -Math.PI / 2;
    const st = canvasTexture(128, 128, (x) => {
      const q = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      q.addColorStop(0, "rgba(255,250,240,.6)");
      q.addColorStop(1, "rgba(255,250,240,0)");
      x.fillStyle = q;
      x.fillRect(0, 0, 128, 128);
    });
    for (let i = 0; i < 9; i++) {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: st,
          transparent: true,
          depthWrite: false,
          opacity: 0,
        }),
      );
      g.add(s);
      updaters.push((t) => {
        const k = (t * 0.2 + i / 9) % 1;
        s.position.set(
          Math.sin(k * 5 + i) * 0.09 * k * 1.8,
          0.5 + k * 1.25,
          Math.cos(k * 4 + i * 2) * 0.05,
        );
        s.scale.setScalar(0.16 + k * 0.42);
        s.material.opacity = Math.sin(k * Math.PI) * 0.3 * coffeeLevel;
      });
    }
    updaters.push((t, dt) => {
      coffeeLevel += (desk.coffeeTarget - coffeeLevel) * Math.min(1, dt * 3);
      cf.position.y = 0.14 + 0.31 * coffeeLevel;
      crema.position.y = cf.position.y + 0.003;
      const r = 0.9 + 0.1 * coffeeLevel;
      cf.scale.setScalar(r);
      crema.scale.setScalar(r);
    });
  }
}

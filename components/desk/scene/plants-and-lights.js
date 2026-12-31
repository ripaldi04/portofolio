export function setupPlantsAndLights(desk) {
  const { THREE, LIME, scene, materials, group, addMesh, cylinder, updaters } = desk;

  /* tanaman */
  {
    const pot = (x, y, z, s, n) => {
      const g = group(scene, x, y, z);
      g.scale.setScalar(s);
      addMesh(g, cylinder(0.42, 0.32, 0.66), materials.clay, 0, 0.33, 0);
      addMesh(g, cylinder(0.46, 0.46, 0.12), materials.clay, 0, 0.64, 0);
      const lf = new THREE.Shape();
      lf.moveTo(0, 0);
      lf.bezierCurveTo(0.34, 0.3, 0.3, 0.85, 0, 1.25);
      lf.bezierCurveTo(-0.3, 0.85, -0.34, 0.3, 0, 0);
      const ge = new THREE.ShapeGeometry(lf, 10),
        q = ge.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const v = q.getY(i);
        q.setZ(i, -v * v * 0.34 + Math.abs(q.getX(i)) * 0.35);
      }
      ge.computeVertexNormals();
      for (let i = 0; i < n; i++) {
        const l = group(g, 0, 0.6, 0);
        l.rotation.y = i * 2.4;
        const m = addMesh(l, ge, i % 2 ? materials.leaf : materials.leaf2, 0, 0, 0.06);
        m.rotation.x = 0.25 + (i / n) * 0.95;
        m.scale.setScalar(0.75 + (1 - i / n) * 0.75);
        updaters.push((t) => (m.rotation.z = Math.sin(t * 0.7 + i) * 0.03));
      }
    };
    pot(5.1, -3.1, -0.6, 1.75, 13);
    pot(-3.72, 1.72, -1.72, 0.3, 9);
  }

  /* ---------- cahaya ---------- */
  const skyLight = (desk.skyLight = new THREE.HemisphereLight(0xbfd8e6, 0x5a3d28, 0.55));
  const moonLight = (desk.moonLight = new THREE.DirectionalLight(0xa9c8ff, 0.75));
  const fillLight = (desk.fillLight = new THREE.PointLight(0xffd3a0, 26, 22, 1.5));
  const monitorLight = new THREE.PointLight(0xa8e8cc, 9, 6, 1.7);
  const ledLeft = new THREE.PointLight(LIME, 9, 7, 1.6);
  const ledRight = new THREE.PointLight(LIME, 9, 7, 1.6);
  moonLight.position.set(5, 8, 9);
  fillLight.position.set(1.5, 5.2, 5.5);
  monitorLight.position.set(0, 1.5, 0.5);
  ledLeft.position.set(-2.2, 0.35, -1.5);
  ledRight.position.set(2.2, 0.35, -1.5);
  scene.add(skyLight, moonLight, fillLight, monitorLight, ledLeft, ledRight);
}

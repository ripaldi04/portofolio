import { PROFILE } from "../content";

export function setupDeskItems(desk) {
  const {
    THREE,
    reducedMotion,
    vec3,
    scene,
    standard,
    materials,
    group,
    addMesh,
    roundedPanel,
    slab,
    cylinder,
    box,
    canvasTexture,
    addGlow,
    addHotspot,
  } = desk;

  /* papan nama, di antara monitor dan keyboard */
  {
    const g = group(scene, 0, 0, -0.02);
    addMesh(
      g,
      box(2.34, 0.07, 0.3),
      standard(0x6b3f22, {
        roughness: 0.5,
      }),
      0,
      0.035,
      0,
    );
    const h = group(g, 0, 0.06, 0.03);
    h.rotation.x = -0.2;
    addMesh(
      h,
      roundedPanel(2.24, 0.44, 0.04, 0.035),
      standard(0xc9a14a, {
        metalness: 0.75,
        roughness: 0.35,
      }),
      0,
      0.22,
      -0.03,
    );
    const t = canvasTexture(1290, 234, (x, w, h) => {
      x.fillStyle = "#10241d";
      x.fillRect(0, 0, w, h);
      x.textAlign = "center";
      x.fillStyle = "#f6f0de";
      x.font = '800 104px "Schibsted Grotesk",sans-serif';
      x.fillText(PROFILE.name, w / 2, 112);
      x.fillStyle = "#b6f569";
      x.font = '700 58px "Schibsted Grotesk",sans-serif';
      x.fillText(PROFILE.role, w / 2, 190);
    });
    document.fonts?.ready.then(() => t.redraw());
    addMesh(
      h,
      new THREE.PlaneGeometry(2.15, 0.39),
      standard(0xffffff, {
        map: t,
        roughness: 0.6,
        emissive: 0xffffff,
        emissiveMap: t,
        emissiveIntensity: 0.45,
      }),
      0,
      0.22,
      0.024,
      false,
    );
  }
  /* keyboard & mouse */
  {
    slab(scene, 2.1, 0.72, 0.08, 0.05, materials.dark, 0, 0.02, 0.62);
    const k = [materials.cream, standard(0x3a4a46), materials.lime],
      kg = roundedPanel(0.115, 0.115, 0.02, 0.03, 0.008);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 14; c++) {
        const o = addMesh(
          scene,
          kg,
          (r === 0 && c === 0) || (r === 2 && c === 13) ? k[2] : c < 1 || c > 12 ? k[1] : k[0],
          -0.93 + c * 0.143,
          0.09,
          0.37 + r * 0.15,
          false,
        );
        o.rotation.x = -Math.PI / 2;
      }
    const m = addMesh(
      scene,
      new THREE.SphereGeometry(0.17, 28, 18),
      materials.cream,
      1.42,
      0.03,
      0.66,
    );
    m.scale.set(0.8, 0.55, 1.25);
    addMesh(scene, box(0.02, 0.02, 0.1), materials.dark, 1.42, 0.125, 0.55);
  }
  /* lampu meja */
  desk.lampOn = 1;
  desk.lampLevel = reducedMotion ? 1 : 0;
  const lampLight = (desk.lampLight = new THREE.SpotLight(0xffc880, 150, 16, 0.92, 0.65, 1.7));
  const lampBulb = (desk.lampBulb = new THREE.MeshBasicMaterial({
    color: 0xffe2ae,
    toneMapped: false,
  }));
  desk.lampHalo = undefined;
  {
    const g = addHotspot("lampu", -3.05, 0, -0.75),
      y = standard(0xe2a63a, {
        roughness: 0.4,
      });
    addMesh(g, cylinder(0.36, 0.4, 0.08), y, 0, 0.04, 0);
    const bar = (a, b) => {
      const d = b.clone().sub(a),
        o = addMesh(g, cylinder(0.035, 0.035, d.length(), 12), materials.metal);
      o.position.copy(a).addScaledVector(d, 0.5);
      o.quaternion.setFromUnitVectors(vec3(0, 1, 0), d.normalize());
    };
    bar(vec3(0, 0.06, 0), vec3(-0.3, 1.15, 0));
    bar(vec3(-0.3, 1.15, 0), vec3(0.42, 2.02, 0.2));
    addMesh(g, new THREE.SphereGeometry(0.07, 16, 12), y, -0.3, 1.15, 0);
    const h = group(g, 0.5, 2, 0.24);
    h.rotation.set(0.5, 0, 0.5);
    addMesh(
      h,
      cylinder(0.13, 0.4, 0.42, 40, true),
      standard(0xe2a63a, {
        side: 2,
        roughness: 0.4,
      }),
      0,
      -0.1,
      0,
    );
    addMesh(h, cylinder(0.13, 0.13, 0.1), y, 0, 0.14, 0);
    addMesh(h, new THREE.SphereGeometry(0.15, 20, 14), lampBulb, 0, -0.16, 0, false);
    lampLight.position.set(-2.4, 2, -0.35);
    lampLight.target.position.set(-0.55, 0, 0.75);
    lampLight.castShadow = true;
    lampLight.shadow.mapSize.set(1024, 1024);
    lampLight.shadow.bias = -0.0006;
    lampLight.shadow.normalBias = 0.03;
    lampLight.shadow.radius = 5;
    scene.add(lampLight, lampLight.target);
    desk.lampHalo = addGlow(g, "rgba(255,190,110", 3.4, 3.4, 0.55, 1.9, 0.32, 0.42);
  }
}

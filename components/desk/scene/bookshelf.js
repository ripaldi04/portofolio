import { SKILLS } from "../content";

export function setupBookshelf(desk) {
  const {
    THREE,
    standard,
    materials,
    group,
    addMesh,
    roundedPanel,
    box,
    canvasTexture,
    updaters,
    addHotspot,
  } = desk;

  // Deretan buku. Judulnya dari SKILLS di content.ts; di sini hanya tebal, tinggi, warna sampul, dan warna tulisan.
  const BOOK_SPECS = (desk.BOOK_SPECS = []);
  desk.hoveredBook = -1;
  {
    const g = addHotspot("keahlian", 2.66, 0, -0.72),
      B = [
        [0.25, 1.3, "#8cc63f", "#0b1206"],
        [0.27, 1.42, "#d9822b", "#1c0e02"],
        [0.24, 1.22, "#2b6c9b", "#f3f1e7"],
        [0.25, 1.36, "#efe6cf", "#20302a"],
        [0.23, 1.18, "#b5432c", "#fbeee0"],
        [0.26, 1.3, "#2f7a55", "#f3f1e7"],
      ];
    let x = -B.reduce((n, b) => n + b[0] + 0.012, 0) / 2;
    const paper = standard(0xf4ecd8, {
      roughness: 0.9,
    });
    B.forEach(([t, h, c, ink], i) => {
      const n = SKILLS[i].title,
        b = group(g, x + t / 2, 0, 0),
        m = standard(c, {
          roughness: 0.55,
        });
      x += t + 0.012;
      b.userData.b = i;
      const bi =
        BOOK_SPECS.push({
          x: 2.66 + b.position.x,
          t,
          h,
          c,
          ink,
        }) - 1;
      addMesh(b, roundedPanel(t, h, 0.045, 0.03, 0.012), m, 0, h / 2, 0.44);
      [-1, 1].forEach((q) => addMesh(b, box(0.024, h, 0.92), m, q * (t / 2 - 0.012), h / 2, -0.01));
      addMesh(b, box(t - 0.05, h - 0.07, 0.86), paper, 0, h / 2, -0.01);
      const W = Math.round(t * 900),
        H = Math.round(h * 900),
        k = canvasTexture(W, H, (q, w, y) => {
          q.fillStyle = c;
          q.fillRect(0, 0, w, y);
          q.fillStyle = ink;
          [46, 66, y - 54, y - 74].forEach((v) => q.fillRect(18, v, w - 36, 8));
          q.save();
          q.translate(w / 2, y / 2);
          q.rotate(Math.PI / 2);
          q.textAlign = "center";
          q.textBaseline = "middle";
          q.font = "800 " + Math.round(w * 0.6) + 'px "Schibsted Grotesk",sans-serif';
          q.fillText(n, 0, 6, y - 200);
          q.restore();
        });
      BOOK_SPECS[bi].k = k;
      document.fonts?.ready.then(() => k.redraw());
      addMesh(
        b,
        new THREE.PlaneGeometry(t - 0.035, h - 0.035),
        standard(0xffffff, {
          map: k,
          roughness: 0.6,
          emissive: 0xffffff,
          emissiveMap: k,
          emissiveIntensity: 0.12,
        }),
        0,
        h / 2,
        0.486,
        false,
      );
      updaters.push((_, dt) => {
        const to = i === desk.hoveredBook ? 0.12 : 0;
        b.visible = !(i === desk.loadedBook && desk.bookProgress > 0);
        b.position.z += (to - b.position.z) * (1 - Math.exp(-dt * 8));
      });
    });
    [-1, 1].forEach((q) => {
      addMesh(g, box(0.03, 0.8, 0.6), materials.metal, q * (-x - 0.005) * -1, 0.4, 0);
      addMesh(g, box(0.3, 0.02, 0.6), materials.metal, q * (x - 0.12), 0.011, 0);
    });
  }
}

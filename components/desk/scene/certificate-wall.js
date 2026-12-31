import { CERTIFICATES } from "../content";

// posisi dan ukuran bingkai di dinding: x, y, lebar, tinggi
const FRAMES = [
  [-0.64, 0.56, 1.32, 0.88],
  [0.894, 0.56, 1.232, 0.88],
  [-0.95, -0.4, 0.7, 0.5],
  [0.003, -0.4, 0.706, 0.5],
  [1.058, -0.4, 0.904, 0.5],
];

export function setupCertificateWall(desk) {
  const {
    THREE,

    standard,
    materials,
    addMesh,
    roundedPanel,
    canvasTexture,
    loadBitmap,
    addHotspot,
  } = desk;
  desk.FRAMES = FRAMES;

  /* bingkai sertifikat */
  {
    const g = addHotspot("sertifikat", 2.62, 3.28, -1.93);
    FRAMES.forEach(([x, y, w, h], i) => {
      const fr = addMesh(
        g,
        roundedPanel(w + 0.12, h + 0.12, 0.02, 0.05),
        i % 2 ? materials.black : standard(0xb98752),
        x,
        y,
        0,
      );
      let im = null;
      const t = canvasTexture(1024, Math.round((1024 * h) / w), (c, W, H) => {
        c.fillStyle = "#f4eee0";
        c.fillRect(0, 0, W, H);
        if (im) c.drawImage(im, 0, 0, W, H);
      });
      const m = addMesh(
        g,
        new THREE.PlaneGeometry(w, h),
        standard(0xffffff, {
          map: t,
          emissive: 0xffffff,
          emissiveMap: t,
          emissiveIntensity: 0.22,
          roughness: 0.6,
        }),
        x,
        y,
        0.07,
        false,
      );
      fr.userData.c = m.userData.c = i;
      loadBitmap(CERTIFICATES[i].image)
        .then((b) => {
          im = b;
          t.redraw();
        })
        .catch(() => {});
    });
  }
}

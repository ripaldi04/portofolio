import { PROFILE } from "../content";

export function setupNotebook(desk) {
  const {
    THREE,
    standard,
    materials,
    addMesh,
    slab,
    cylinder,
    canvasTexture,
    loadBitmap,
    addHotspot,
  } = desk;

  /* buku catatan */
  let photo = null;
  desk.notebookTexture = undefined;
  desk.notebookBlank = false;
  desk.notebookMaterial = undefined;
  {
    const g = addHotspot("profil", -1.95, 0, 0.78);
    g.rotation.y = 0.2;
    slab(g, 1.62, 1.1, 0.05, 0.03, standard(0x35513a), 0, 0.015, 0);
    const pg = canvasTexture(1536, 1020, (x, w, h) => {
      x.setTransform(1.5, 0, 0, 1.5, 0, 0);
      w = 1024;
      h = 680;
      x.clearRect(0, 0, w, h);
      x.fillStyle = "#f6f0de";
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "#a9bfc9";
      x.lineWidth = 2;
      for (let y = 120; y < h - 30; y += 44) {
        x.beginPath();
        x.moveTo(40, y);
        x.lineTo(w - 40, y);
        x.stroke();
      }
      const s = x.createLinearGradient(w / 2 - 50, 0, w / 2 + 50, 0);
      s.addColorStop(0, "rgba(60,40,20,0)");
      s.addColorStop(0.5, "rgba(60,40,20,.4)");
      s.addColorStop(1, "rgba(60,40,20,0)");
      x.fillStyle = s;
      x.fillRect(w / 2 - 50, 0, 100, h);
      if (desk.notebookBlank) return;
      const hand = 'Caveat,"Segoe Print",cursive',
        rot = (a, b, t, f) => {
          x.save();
          x.translate(a, b);
          x.rotate(t);
          f();
          x.restore();
        };
      x.textAlign = "left";
      x.fillStyle = "#22332b";
      x.font = "700 62px " + hand;
      x.fillText(PROFILE.name, 46, 506);
      x.fillStyle = "#2f7a55";
      x.font = "700 43px " + hand;
      x.fillText(PROFILE.role, 49, 566);
      [
        [74, -0.05],
        [270, 0.035],
      ].forEach(([y, t], i) =>
        rot(318, y, t, () => {
          x.fillStyle = "#c0512c";
          x.font = "700 97px " + hand;
          x.fillText(PROFILE.stats[i].value, 0, 70);
          x.fillStyle = "#2f5a45";
          x.font = "700 38px " + hand;
          x.fillText(PROFILE.stats[i].label[0], 0, 112);
          x.fillText(PROFILE.stats[i].label[1], 0, 148);
        }),
      );
      x.fillStyle = "#22332b";
      x.font = "700 77px " + hand;
      x.fillText("Tentang saya", 568, 112);
      x.font = '500 21px "Schibsted Grotesk",sans-serif';
      let ty = 186;
      PROFILE.about.forEach((q) => {
        let l = "";
        for (const m of q.split(" ")) {
          if (x.measureText(l + m).width > 408) {
            x.fillText(l, 568, ty);
            ty += 34;
            l = "";
          }
          l += m + " ";
        }
        x.fillText(l, 568, ty);
        ty += 52;
      });
      [
        ["#c9ee8f", "#1d3010", "Lihat CV", 664, -0.044],
        ["#ffd76e", "#3a2a00", "Hubungi saya", 880, 0.035],
      ].forEach(([c, k, n, cx, t]) =>
        rot(cx, 572, t, () => {
          x.shadowColor = "rgba(0,0,0,.3)";
          x.shadowBlur = 9;
          x.fillStyle = c;
          x.fillRect(-96, -64, 192, 128);
          x.shadowBlur = 0;
          x.fillStyle = k;
          x.textAlign = "center";
          x.font = "700 43px " + hand;
          x.fillText(n, 0, 14);
        }),
      );
      if (photo) {
        x.save();
        x.translate(46, 64);
        x.rotate(-0.044);
        x.fillStyle = "#fff";
        x.shadowColor = "rgba(0,0,0,.3)";
        x.shadowBlur = 12;
        const fh = (210 * photo.height) / photo.width;
        x.fillRect(0, 0, 230, fh + 46);
        x.shadowBlur = 0;
        x.drawImage(photo, 10, 10, 210, fh);
        x.fillStyle = "rgba(226,166,58,.8)";
        x.fillRect(64, -16, 97, 28);
        x.restore();
      }
    });
    desk.notebookTexture = pg;
    const p = addMesh(
      g,
      new THREE.PlaneGeometry(1.54, 1.02),
      (desk.notebookMaterial = standard(0xffffff, {
        map: pg,
        roughness: 0.9,
        emissive: 0xffffff,
        emissiveMap: pg,
        emissiveIntensity: 0,
      })),
      0,
      0.068,
      0,
      false,
    );
    p.rotation.x = -Math.PI / 2;
    const pen = addMesh(g, cylinder(0.026, 0.026, 0.8, 12), materials.lime, 1, 0.05, 0.05);
    pen.rotation.set(Math.PI / 2, 0, 0.3);
  }
  loadBitmap(PROFILE.photo)
    .then((b) => {
      photo = b;
      desk.notebookTexture.redraw();
    })
    .catch(() => {});
  document.fonts?.ready.then(() => desk.notebookTexture.redraw());
}

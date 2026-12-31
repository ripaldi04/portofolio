export function setupPhone(desk) {
  const { THREE, materials, group, addMesh, roundedPanel, box, canvasTexture, addHotspot } = desk;

  /* HP */
  desk.phoneScreen = undefined;
  desk.phoneTexture = undefined;
  {
    const g = addHotspot("kontak", 3.34, 0, 0.66);
    g.rotation.y = -0.35;
    addMesh(g, box(0.42, 0.06, 0.34), materials.metal, 0, 0.03, -0.05);
    const h = group(g, 0, 0.05, 0);
    h.rotation.x = -0.3;
    addMesh(h, roundedPanel(0.55, 1.05, 0.115, 0.045), materials.metal, 0, 0.54, 0);
    addMesh(
      h,
      roundedPanel(0.525, 1.025, 0.105, 0.01, 0.008),
      materials.black,
      0,
      0.54,
      0.056,
      false,
    );
    [
      [0.283, 0.68, 0.13],
      [-0.283, 0.72, 0.08],
      [-0.283, 0.6, 0.08],
    ].forEach(([x, y, l]) => addMesh(h, box(0.014, l, 0.022), materials.metal, x, y, 0.022, false));
    // layar dengan sudut membulat: di luar lengkungan, tekstur transparan
    const s = canvasTexture(600, 1238, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      x.save();
      x.beginPath();
      x.roundRect(1, 1, w - 2, h - 2, 104);
      x.clip();
      const q = x.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, "#1f5a45");
      q.addColorStop(1, "#0c211b");
      x.fillStyle = q;
      x.fillRect(0, 0, w, h);
      const f = (n, k) => (x.font = k + " " + n + 'px "Schibsted Grotesk",sans-serif'),
        d = new Date(),
        j = String(d.getHours()).padStart(2, "0") + "." + String(d.getMinutes()).padStart(2, "0");
      x.fillStyle = "#050808";
      x.beginPath();
      x.roundRect(w / 2 - 78, 34, 156, 46, 23);
      x.fill();
      x.fillStyle = "#f3f1e7";
      x.textAlign = "left";
      f(32, 700);
      x.fillText(j, 72, 70);
      x.fillRect(w - 122, 46, 44, 22);
      x.fillRect(w - 76, 52, 5, 10);
      x.textAlign = "center";
      f(150, 800);
      x.fillText(j, w / 2, 350);
      f(36, 500);
      x.fillText(
        d.toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
        }),
        w / 2,
        190,
      );
      [
        ["#b6f569", "Pesan dari Ripaldi", "Halo! Ada yang bisa saya bantu?"],
        ["#f3f1e7", "CV", "Buka file PDF"],
      ].forEach(([c, t, u], i) => {
        const y = 520 + i * 186;
        x.fillStyle = c;
        x.beginPath();
        x.roundRect(44, y, w - 88, 158, 44);
        x.fill();
        x.fillStyle = "#0b1206";
        x.textAlign = "left";
        f(44, 800);
        x.fillText(t, 84, y + 68);
        f(31, 500);
        x.fillText(u, 84, y + 118);
      });
      [
        ["#f3f1e7", 204],
        ["#0b1714", 396],
      ].forEach(([c, cx]) => {
        x.fillStyle = c;
        x.beginPath();
        x.roundRect(cx - 48, 1010, 96, 96, 27);
        x.fill();
      });
      x.lineWidth = 7;
      x.lineJoin = x.lineCap = "round";
      x.strokeStyle = "#14231d";
      x.strokeRect(178, 1040, 52, 37);
      x.beginPath();
      x.moveTo(178, 1042);
      x.lineTo(204, 1062);
      x.lineTo(230, 1042);
      x.stroke();
      x.strokeStyle = "#b6f569";
      x.beginPath();
      x.moveTo(382, 1042);
      x.lineTo(366, 1058);
      x.lineTo(382, 1074);
      x.moveTo(410, 1042);
      x.lineTo(426, 1058);
      x.lineTo(410, 1074);
      x.stroke();
      x.fillStyle = "#f3f1e7";
      x.beginPath();
      x.roundRect(w / 2 - 90, h - 42, 180, 10, 5);
      x.fill();
      x.restore();
    });
    document.fonts?.ready.then(() => s.redraw());
    desk.phoneTexture = s;
    desk.phoneScreen = addMesh(
      h,
      new THREE.PlaneGeometry(0.488, 0.988),
      new THREE.MeshBasicMaterial({
        map: s,
        toneMapped: false,
        transparent: true,
      }),
      0,
      0.54,
      0.078,
      false,
    );
  }
}

import { CODE_LINES } from "../content";

export function setupMonitor(desk) {
  const {
    reducedMotion,
    THREE,
    tokenize,
    WALLPAPER,
    vec3,
    materials,
    addMesh,
    roundedPanel,
    cylinder,
    box,
    canvasTexture,
    addGlow,
    updaters,
    addHotspot,
  } = desk;

  /* monitor */
  let monitorMode = "code";
  let cursorHidden = false;
  const CODE_LENGTH = CODE_LINES.reduce((n, l) => n + l.length + 1, 0);
  let typedCount = reducedMotion ? CODE_LENGTH : 70;
  const SCREEN_WIDTH = (desk.SCREEN_WIDTH = 3.36);
  const SCREEN_HEIGHT = (desk.SCREEN_HEIGHT = 2.1);
  const SCREEN_CENTER = (desk.SCREEN_CENTER = vec3(0, 1.62, -0.86));
  let screenTexture;
  {
    const g = addHotspot("karya", 0, 0, 0);
    addMesh(g, cylinder(0.62, 0.66, 0.06), materials.dark, 0, 0.03, -0.95);
    addMesh(g, box(0.24, 0.9, 0.12), materials.dark, 0, 0.45, -1.1);
    addMesh(
      g,
      roundedPanel(SCREEN_WIDTH + 0.16, SCREEN_HEIGHT + 0.16, 0.07, 0.1),
      materials.black,
      SCREEN_CENTER.x,
      SCREEN_CENTER.y,
      SCREEN_CENTER.z - 0.125,
    );
    screenTexture = canvasTexture(896, 560, (x, w, h) => {
      x.setTransform(w / 1344, 0, 0, h / 840, 0, 0);
      w = 1344;
      h = 840;
      const sans = '"Schibsted Grotesk",sans-serif',
        mono = '"JetBrains Mono",monospace';
      if (monitorMode === "desk") {
        x.fillStyle = "#0d251e";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#b6f569";
        x.beginPath();
        x.arc(1010, 250, 92, 0, 7);
        x.fill();
        WALLPAPER.forEach(([c, d]) => {
          x.fillStyle = c;
          x.fill(new Path2D(d));
        });
        x.fillStyle = "#081511";
        x.fillRect(0, 0, w, 68);
        x.fillRect(0, h - 66, w, 66);
        x.fillStyle = "#f3f1e7";
        x.font = "800 21px " + sans;
        x.fillText("Komputer Ripaldi", 230, 42);
        [
          ["#b6f569", "Fullstack"],
          ["#f0b04e", "WordPress"],
          ["#f5f3ea", "Tentang saya"],
          ["#0b1815", "ripaldi.ts"],
        ].forEach(([c, n], i) => {
          const y = 100 + i * 130;
          x.fillStyle = c;
          x.beginPath();
          x.roundRect(56, y, 62, 50, 8);
          x.fill();
          x.fillStyle = "#f3f1e7";
          x.font = "500 18px " + sans;
          x.textAlign = "center";
          x.fillText(n, 87, y + 78);
          x.textAlign = "left";
        });
        return;
      }
      x.fillStyle = "#0b1815";
      x.fillRect(0, 0, w, h);
      x.fillStyle = "#081511";
      x.fillRect(0, 0, w, 64);
      x.fillStyle = "#b9c6bd";
      x.font = "500 22px " + mono;
      x.fillText("ripaldi.ts", 30, 40);
      x.font = "500 30px " + mono;
      const cw = x.measureText("m").width;
      let left = typedCount;
      CODE_LINES.forEach((l, i) => {
        if (left < 0) return;
        const y = 116 + i * 42;
        x.fillStyle = "#4d6a5e";
        x.textAlign = "right";
        x.fillText(i + 1, 30 + cw * 2, y);
        x.textAlign = "left";
        let cx = 30 + cw * 4;
        for (const [t, c] of tokenize(l)) {
          if (left <= 0) break;
          const u = t.slice(0, left);
          x.fillStyle = c;
          x.fillText(u, cx, y);
          cx += u.length * cw;
          left -= u.length;
        }
        if (left <= 0 && !(typedCount >= CODE_LENGTH && cursorHidden)) {
          x.fillStyle = "#b6f569";
          x.fillRect(cx + 2, y - 27, cw * 0.55, 35);
          left = -1;
        } else if (left <= 0) left = -1;
        else left -= 1;
      });
    });
    let nx = 0,
      hold = 0;
    updaters.push((t, dt) => {
      if (desk.view) {
        if (monitorMode === "code" && desk.flightProgress >= 1 && desk.view === "karya") {
          monitorMode = "desk";
          screenTexture.redraw();
        }
        return;
      }
      if (monitorMode === "desk") {
        if (desk.flightProgress < 1) return;
        monitorMode = "code";
        typedCount = reducedMotion ? CODE_LENGTH : 0;
        screenTexture.redraw();
      }
      if (reducedMotion || (nx -= dt) > 0) return;
      if (typedCount < CODE_LENGTH) {
        typedCount = Math.min(CODE_LENGTH, typedCount + 6);
        nx = 0.25;
        hold = 0;
      } else {
        cursorHidden = !cursorHidden;
        nx = 0.8;
        if ((hold += 0.8) > 9) typedCount = 0;
      }
      screenTexture.redraw();
    });
    addMesh(
      g,
      new THREE.PlaneGeometry(SCREEN_WIDTH, SCREEN_HEIGHT),
      new THREE.MeshBasicMaterial({
        map: screenTexture,
        toneMapped: false,
      }),
      SCREEN_CENTER.x,
      SCREEN_CENTER.y,
      SCREEN_CENTER.z,
      false,
    );
    document.fonts?.ready.then(() => screenTexture.redraw());
    addGlow(g, "rgba(150,220,190", 6.6, 4.6, 0, 1.65, -1.7, 0.34);
  }
}

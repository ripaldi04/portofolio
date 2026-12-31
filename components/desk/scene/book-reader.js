import { PROFILE, SKILLS } from "../content";

export function setupBookReader(desk) {
  const {
    THREE,
    reducedMotion,
    vec3,
    clamp,
    scene,
    standard,
    group,
    addMesh,
    box,
    canvasTexture,
    updaters,
    BOOK_SPECS,
  } = desk;

  /* buku yang sedang dibaca: tertarik dari rak, berputar, lalu sampulnya terbuka */
  desk.wantedBook = -1;
  desk.loadedBook = -1;
  desk.bookProgress = 0;
  desk.bookPage = 0;
  const READING_POINT = (desk.READING_POINT = vec3(2.6, 1.78, 1.15));
  const PAGE_WIDTH = (desk.PAGE_WIDTH = 0.87);
  const PAGE_HEIGHT = (desk.PAGE_HEIGHT = 1.23);
  const reader = group(scene);
  reader.visible = false;
  let loadReader;
  {
    const mc = standard(0xffffff, {
        roughness: 0.55,
      }),
      paper = standard(0xf4ecd8, {
        roughness: 0.9,
      }),
      bx = box(1, 1, 1);
    const line = canvasTexture(620, 876, (x, w, h) => {
      x.fillStyle = "#f8f2e1";
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "#c9d6d2";
      x.lineWidth = 2;
      for (let y = 150; y < h - 30; y += 46) {
        x.beginPath();
        x.moveTo(36, y);
        x.lineTo(w - 36, y);
        x.stroke();
      }
    });
    const pm = standard(0xffffff, {
      map: line,
      roughness: 0.95,
      emissive: 0xffffff,
      emissiveMap: line,
      emissiveIntensity: 0.46,
    });
    const covers = SKILLS.map((q, i) => {
      const t = canvasTexture(560, 800, (x, w, h) => {
        const b = BOOK_SPECS[i];
        x.fillStyle = b.c;
        x.fillRect(0, 0, w, h);
        x.strokeStyle = b.ink;
        x.lineWidth = 7;
        x.strokeRect(34, 34, w - 68, h - 68);
        x.fillStyle = b.ink;
        x.textAlign = "center";
        x.font = '800 88px "Schibsted Grotesk",sans-serif';
        x.fillText(q.title, w / 2, h * 0.42);
        x.fillRect(w / 2 - 60, h * 0.42 + 44, 120, 9);
        x.font = '500 34px "Schibsted Grotesk",sans-serif';
        x.fillText(PROFILE.name, w / 2, h - 92);
      });
      document.fonts?.ready.then(() => t.redraw());
      return t;
    });
    const back = addMesh(reader, bx, mc),
      pr = addMesh(reader, bx, paper),
      fr = addMesh(reader, new THREE.PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT), pm, 0, 0, 0, false),
      sg0 = group(reader),
      sp = addMesh(sg0, bx, mc),
      st = addMesh(
        sg0,
        new THREE.PlaneGeometry(1, 1),
        standard(0xffffff, {
          roughness: 0.6,
        }),
        -0.013,
        0,
        0,
        false,
      ),
      hg = group(reader),
      front = addMesh(hg, bx, mc),
      pl = addMesh(hg, bx, paper),
      fl = addMesh(hg, new THREE.PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT), pm, 0, 0, 0, false),
      cv = addMesh(
        hg,
        new THREE.PlaneGeometry(0.88, 1.26),
        standard(0xffffff, {
          roughness: 0.6,
        }),
        0,
        0,
        0,
        false,
      );
    fl.rotation.y = Math.PI;
    st.rotation.y = -Math.PI / 2;
    loadReader = (i) => {
      const { t, c } = BOOK_SPECS[i],
        T2 = t / 2;
      mc.color.set(c);
      cv.material.map = covers[i];
      cv.material.needsUpdate = true;
      back.scale.set(0.93, 1.3, 0.022);
      back.position.set(0.465, 0, -T2 + 0.011);
      pr.scale.set(PAGE_WIDTH, PAGE_HEIGHT, T2 - 0.02);
      pr.position.set(PAGE_WIDTH / 2, 0, -T2 / 2);
      fr.position.set(PAGE_WIDTH / 2, 0, 0.004);
      front.scale.set(0.93, 1.3, 0.022);
      front.position.set(0.465, 0, T2 - 0.011);
      pl.scale.set(PAGE_WIDTH, PAGE_HEIGHT, T2 - 0.02);
      pl.position.set(PAGE_WIDTH / 2, 0, T2 / 2);
      fl.position.set(PAGE_WIDTH / 2, 0, -0.004);
      cv.position.set(0.465, 0, T2 + 0.002);
      sp.scale.set(0.022, 1.3, t);
      st.scale.set(t - 0.035, 1.265, 1);
      st.material.map = BOOK_SPECS[i].k;
      st.material.needsUpdate = true;
    };
    const sg = (a, b) => {
      const x = clamp((desk.bookProgress - a) / (b - a));
      return x * x * (3 - 2 * x);
    };
    updaters.push((_, dt) => {
      const o = desk.bookProgress;
      if (desk.wantedBook !== desk.loadedBook) {
        desk.bookProgress = reducedMotion ? 0 : Math.max(0, desk.bookProgress - dt / 0.75);
        if (!desk.bookProgress) {
          desk.loadedBook = desk.wantedBook;
          if (desk.loadedBook >= 0) loadReader(desk.loadedBook);
        }
      } else if (desk.loadedBook >= 0 && desk.bookProgress < 1)
        desk.bookProgress = reducedMotion ? 1 : Math.min(1, desk.bookProgress + dt / 1.5);
      reader.visible = desk.loadedBook >= 0 && desk.bookProgress > 0;
      if (o !== desk.bookProgress) desk.shadowTime = Math.max(desk.shadowTime, 0.4);
      if (!reader.visible) return;
      const b = BOOK_SPECS[desk.loadedBook],
        m = sg(0, 0.68),
        q = sg(0.34, 0.7),
        w = sg(0.66, 1),
        f = 1 + (b.h / 1.3 - 1) * (1 - m);
      reader.scale.setScalar(f);
      reader.position.set(
        b.x + (READING_POINT.x - 0.465 * (1 - w) - b.x) * m,
        b.h / 2 + (READING_POINT.y - b.h / 2) * m + Math.sin(m * Math.PI) * 0.12,
        -0.25 + (READING_POINT.z + 0.25) * m,
      );
      reader.rotation.y = (Math.PI / 2) * (1 - q);
      hg.rotation.y = -Math.PI * w;
      sg0.rotation.y = (-Math.PI / 2) * w;
      sg0.position.z = (-b.t / 2) * w;
    });
  }
}

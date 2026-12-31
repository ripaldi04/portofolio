import { SKILLS } from "../content";

export function setupSkillBooks(desk) {
  const { $, $$, THREE, navigate, camera, BOOK_SPECS, READING_POINT, PAGE_WIDTH, PAGE_HEIGHT } =
    desk;

  const skillsPanel = (desk.skillsPanel = $("#keahlian"));
  const updateBookFlipLabel = () => {
    $("#kb-flip").textContent = desk.bookPage ? "Lihat isi" : "Lihat bukti";
  };
  $("#kspots").innerHTML = SKILLS.map(
    (q, i) => `<button type="button" id="kspot-${i}" aria-label="Buka buku ${q.title}"></button>`,
  ).join("");
  const bookButtons = $$("#kspots button");
  bookButtons.forEach((b, i) => {
    b.onclick = () => openBook(i);
    b.onpointerenter = b.onfocus = () => {
      desk.hoveredBook = i;
      desk.shadowTime = 1;
    };
    b.onpointerleave = b.onblur = () => {
      desk.hoveredBook = -1;
      desk.shadowTime = 1;
    };
  });
  const openBook = (desk.openBook = (i) => {
    const first = desk.wantedBook < 0;
    desk.wantedBook = (i + SKILLS.length) % SKILLS.length;
    desk.bookPage = 0;
    updateBookFlipLabel();
    desk.hoveredBook = -1;
    const q = SKILLS[desk.wantedBook];
    skillsPanel.classList.remove("read");
    skillsPanel.classList.add("open");
    $("#k-back").textContent = "Lihat semua";
    $("#kb-txt").textContent = q.title;
    $("#kl").innerHTML =
      `<div class="in"><h3 tabindex="-1">${q.title}</h3><p>${q.description}</p><ul class="tl">${q.technologies.map((t) => `<li>${t}</li>`).join("")}</ul>${q.also ? `<p class="also">${q.also}</p>` : ""}</div>`;
    $("#kr").innerHTML =
      `<div class="in"><h3>Dipakai di</h3>${q.usedIn.map((u) => `<div class="ev"><b>${u.name}</b><p>${u.detail}</p>${u.open ? `<button type="button" data-go="${u.open}">${u.open === "wp" ? "Buka folder" : "Buka proyek"}</button>` : ""}</div>`).join("")}</div>`;
    desk.flyTo(first ? 1.35 : 0.6);
  });
  desk.closeBook = () => {
    if (desk.view !== "keahlian" || desk.wantedBook < 0) return false;
    const i = desk.wantedBook;
    desk.wantedBook = -1;
    skillsPanel.classList.remove("open", "read");
    $("#k-back").textContent = "Kembali ke meja";
    desk.flyTo(1);
    bookButtons[i].focus({
      preventScroll: true,
    });
    desk.hoveredBook = -1;
    return true;
  };
  $("#kb-prev").onclick = () => openBook(desk.wantedBook - 1);
  $("#kb-next").onclick = () => openBook(desk.wantedBook + 1);
  const turnBookPage = (h) => {
    if (desk.isWide || h === desk.bookPage || desk.wantedBook < 0) return;
    desk.bookPage = h;
    updateBookFlipLabel();
    desk.flyTo(0.5);
  };
  $("#kb-flip").onclick = () => turnBookPage(1 - desk.bookPage);
  $("#ksheet").onclick = (e) => {
    const b = e.target.closest("[data-go]");
    if (b) {
      desk.entryMode = "open:" + b.dataset.go;
      navigate("karya");
    }
  };
  {
    let sx = 0,
      sy = 0;
    $("#ksheet").addEventListener(
      "touchstart",
      (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      {
        passive: true,
      },
    );
    $("#ksheet").addEventListener(
      "touchend",
      (e) => {
        const c = e.changedTouches[0],
          a = c.clientX - sx;
        if (Math.abs(a) > 45 && Math.abs(a) > Math.abs(c.clientY - sy) * 1.4)
          turnBookPage(a < 0 ? 1 : 0);
      },
      {
        passive: true,
      },
    );
  }
  const corner = new THREE.Vector3();
  desk.layoutBook = () => {
    if (desk.wantedBook < 0) {
      BOOK_SPECS.forEach((b, i) => {
        let x0 = 1e9,
          y0 = 1e9,
          x1 = -1e9,
          y1 = -1e9;
        for (const X of [-1, 1])
          for (const Y of [0, 1]) {
            corner.set(b.x + (X * b.t) / 2, Y * b.h, -0.24).project(camera);
            const x = (corner.x * 0.5 + 0.5) * desk.viewWidth,
              y = (-corner.y * 0.5 + 0.5) * desk.viewHeight;
            x0 = Math.min(x0, x);
            x1 = Math.max(x1, x);
            y0 = Math.min(y0, y);
            y1 = Math.max(y1, y);
          }
        Object.assign(bookButtons[i].style, {
          left: x0 + "px",
          top: y0 + "px",
          width: x1 - x0 + "px",
          height: y1 - y0 + "px",
        });
      });
      return;
    }
    const k = desk.viewHeight / (2 * desk.HALF_FOV_TAN * (desk.current.eye.z - READING_POINT.z)),
      w = 2 * PAGE_WIDTH * k,
      h = PAGE_HEIGHT * k;
    Object.assign($("#ksheet").style, {
      left:
        desk.viewWidth / 2 +
        (READING_POINT.x - desk.current.eye.x) * k -
        desk.current.ox * desk.viewWidth -
        w / 2 +
        "px",
      top:
        desk.viewHeight / 2 -
        (READING_POINT.y - desk.current.eye.y) * k -
        desk.current.oy * desk.viewHeight -
        h / 2 +
        "px",
      width: w + "px",
      height: h + "px",
    });
  };
}

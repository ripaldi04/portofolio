import { CODE_LINES, PROJECTS, WORDPRESS_SITES, PROFILE } from "../content";

export function setupDesktop(desk) {
  const { $, reducedMotion } = desk;

  const escapeHtml = (s) => s.replace(/&/g, "&amp;");
  /* ---------- panel & navigasi ---------- */
  const svgIcon = (b, c = "#fff", bg) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true">${bg ? `<rect x="3" y="3" width="42" height="42" rx="11" fill="${bg}"/>` : ""}<g fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
  const folderIcon = (a, b) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12a4 4 0 0 1 4-4h10l5 5h17a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="${a}"/><path d="M4 20h40v16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="${b}"/></svg>`;
  // ikon per proyek; proyek baru tanpa ikon sendiri memakai "project"
  const ICONS = {
    project: svgIcon(
      '<rect x="10" y="12" width="28" height="24" rx="3"/><path d="M10 19h28"/>',
      "#fff",
      "#2f7a55",
    ),
    fs: folderIcon("#7fb53a", "#b6f569"),
    wp: folderIcon("#b9761d", "#f0b04e"),
    me: svgIcon(
      '<path d="M14 7h14l8 8v26H14z" fill="#f5f3ea" stroke="#f5f3ea"/><circle cx="25" cy="22" r="4" stroke="#2f7a55"/><path d="M18 35c1-6 13-6 14 0" stroke="#2f7a55"/>',
    ),
    code: svgIcon('<path d="M17 18l-6 6 6 6M31 18l6 6-6 6M27 14l-6 20"/>', "#b6f569", "#0b1815"),
    hris: svgIcon(
      '<circle cx="19" cy="19" r="5"/><path d="M10 35c1-9 17-9 18 0M30 15a5 5 0 0 1 0 9M33 28c3 1 5 3 5 7"/>',
      "#fff",
      "#1f6fd6",
    ),
    uqibla: svgIcon(
      '<path d="M24 15c-4-3-9-3-13-2v20c4-1 9-1 13 2 4-3 9-3 13-2V13c-4-1-9-1-13 2zM24 15v20"/>',
      "#fff",
      "#d9661f",
    ),
    pelestari: svgIcon(
      '<path d="M13 37V12h14v25M27 21h9v16M10 37h29M18 18h4M18 24h4M18 30h4M31 27h1M31 32h1"/>',
      "#fff",
      "#0f7a5a",
    ),
    bisnis: svgIcon(
      '<path d="M24 11v26M17 37h14M12 16h24M12 16l-4 10h8zM36 16l-4 10h8z"/>',
      "#3a2a00",
      "#e3b93a",
    ),
    sales: svgIcon(
      '<rect x="10" y="13" width="28" height="19" rx="3"/><path d="M21 18l7 4.500-7 4.500zM17 37h14"/>',
      "#fff",
      "#a3163a",
    ),
    umroh: svgIcon(
      '<path d="M11 20l13-6 13 6v14l-13 5-13-5zM11 25l13 6 13-6M24 31v8"/>',
      "#ffd86b",
      "#22282c",
    ),
  };
  const tokenize = (desk.tokenize = (l) =>
    [
      ...l.matchAll(
        /"[^"]*"|\b(?:const|function|export|default)\b|\b\d+\b|[A-Za-z_]+(?=:)|[A-Za-z_]+(?=\()|[A-Za-z_]+|\s+|./g,
      ),
    ].map((m) => {
      const t = m[0],
        n = l[m.index + t.length];
      return [
        t,
        t[0] === '"'
          ? "#b6f569"
          : /^(const|function|export|default)$/.test(t)
            ? "#ff9f5a"
            : /^\d/.test(t)
              ? "#ffd86b"
              : n === ":"
                ? "#8fd6c4"
                : n === "("
                  ? "#f0c987"
                  : /^\w/.test(t)
                    ? "#f3f1e7"
                    : "#8ea69b",
      ];
    }));
  const codeHTML = `<div class="code">${CODE_LINES.map(
    (l) =>
      `<div>${tokenize(l)
        .map(([t, c]) => `<i style="color:${c}">${t}</i>`)
        .join("")}</div>`,
  ).join("")}</div>`;
  const WALLPAPER = (desk.WALLPAPER = [
    ["#134034", "M0 470C260 380 420 560 700 470S1130 330 1344 430V840H0z"],
    ["#1b5a45", "M0 610C220 520 480 690 760 600S1180 520 1344 590V840H0z"],
    ["#2b7a55", "M0 730C300 660 520 790 800 725S1210 680 1344 715V840H0z"],
  ]);
  $("#desk").insertAdjacentHTML(
    "afterbegin",
    `<svg viewBox="0 0 1344 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1344" height="840" fill="#0d251e"/><circle cx="1010" cy="250" r="92" fill="#b6f569"/>${WALLPAPER.map(([c, d]) => `<path d="${d}" fill="${c}"/>`).join("")}</svg>`,
  );
  const iconButton = (k, n, x = "") =>
    `<button class="ic" type="button" data-open="${k}">${ICONS[k] || ICONS.project}<span>${n}${x}</span></button>`;
  $("#icons").innerHTML = [
    ["fs", "Fullstack"],
    ["wp", "WordPress"],
    ["me", "Tentang saya"],
    ["code", "ripaldi.ts"],
  ]
    .map(([k, n]) => `<li>${iconButton(k, n)}</li>`)
    .join("");
  const windows = [];
  let topLayer = 1;
  // urutan buka; .z menentukan yang paling depan
  const projectHtml = (p) =>
    `<div class="case"><img src="${p.image}" alt="${escapeHtml(p.imageAlt)}"><div><h4>${escapeHtml(p.title)}</h4><p class="kind">${p.kind}</p><p>${p.description}</p>${p.link ? `<div class="row"><a class="btn" href="${p.link}" target="_blank" rel="noopener noreferrer">Kunjungi situs</a></div>` : ""}<p class="tech">${p.technologies}</p></div><ul>${p.features.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
  const WINDOW_TYPES = {
    fs: () => [
      "Fullstack",
      [15, 5, 68, 82],
      `<div class="grid">${PROJECTS.map((p) => iconButton(p.id, escapeHtml(p.title), `<small>${p.kind}</small>`)).join("")}</div>`,
    ],
    wp: () => [
      "WordPress",
      [22, 9, 58, 80],
      `<ul class="wp">${WORDPRESS_SITES.map((w) => `<li><img src="${w.image}" alt="" loading="lazy"><div><b>${w.title}</b><span>${w.description}</span></div></li>`).join("")}</ul>`,
    ],
    me: () => [
      "Tentang saya",
      [28, 12, 54, 62],
      `<div class="me"><img src="${PROFILE.photo}" alt="${PROFILE.name}"><div>${PROFILE.short.map((x) => `<p>${x}</p>`).join("")}<div class="row"><a class="btn alt" href="#profil">Profil lengkap</a></div></div></div>`,
    ],
    code: () => ["ripaldi.ts", [24, 7, 60, 84], codeHTML],
  };
  PROJECTS.forEach(
    (p, i) =>
      (WINDOW_TYPES[p.id] = () => [
        escapeHtml(p.title),
        [13 + (i % 3) * 2.2, 2 + (i % 3) * 2.6, 80, 90],
        projectHtml(p),
      ]),
  );
  const topWindow = (desk.topWindow = () =>
    windows.reduce((a, b) => (!a || +b.style.zIndex > +a.style.zIndex ? b : a), null));
  const renderTaskbar = () => {
    const t = topWindow();
    windows.forEach((w) => w.classList.toggle("top", w === t));
    $("#task").innerHTML = windows.length
      ? windows
          .map(
            (w) =>
              `<button type="button" data-win="${w.dataset.k}"${w === t ? ' aria-current="true"' : ""}>${w.dataset.t}</button>`,
          )
          .join("")
      : "<span>Klik folder untuk membuka isinya</span>";
  };
  const bringToFront = (w) => {
    if (w !== topWindow() || !w.classList.contains("top")) {
      w.style.zIndex = ++topLayer;
      renderTaskbar();
    }
  };
  const closeWindow = (desk.closeWindow = (w, f = true) => {
    windows.splice(windows.indexOf(w), 1);
    w.remove();
    renderTaskbar();
    if (f)
      (
        topWindow()?.querySelector("h3") ||
        $(`#icons [data-open="${w.dataset.k}"]`) ||
        $("#t-karya")
      ).focus({
        preventScroll: true,
      });
  });
  const openWindow = (desk.openWindow = (k, f = true) => {
    let w = windows.find((x) => x.dataset.k === k);
    if (!w) {
      const [t, [x, y, a, b], h] = WINDOW_TYPES[k]();
      w = document.createElement("section");
      w.className = "win";
      w.dataset.k = k;
      w.dataset.t = t;
      w.setAttribute("role", "group");
      w.setAttribute("aria-label", t);
      w.style.cssText = `left:${x}%;top:${y}%;width:${a}%;height:${b}%`;
      w.innerHTML = `<header><h3 tabindex="-1">${t}</h3><button class="mx" type="button" aria-label="Perbesar atau kecilkan jendela"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="12" height="12" rx="2"/></svg></button><button class="cl" type="button" aria-label="Tutup ${t}"><svg viewBox="0 0 16 16" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg></button></header><div class="wb" tabindex="0">${h}</div>`;
      $("#desk").append(w);
      windows.push(w);
    }
    w.style.zIndex = ++topLayer;
    renderTaskbar();
    if (f)
      w.querySelector("h3").focus({
        preventScroll: true,
      });
  });
  $("#karya").addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"),
      t = e.target.closest("[data-win]"),
      w = e.target.closest(".win");
    if (o) return openWindow(o.dataset.open);
    if (t) return openWindow(t.dataset.win);
    if (!w) return;
    if (e.target.closest(".cl")) closeWindow(w);
    else if (e.target.closest(".mx")) w.classList.toggle("max");
  });
  $("#desk").addEventListener("dblclick", (e) => {
    if (e.target.closest(".win>header") && !e.target.closest("button"))
      e.target.closest(".win").classList.toggle("max");
  });
  $("#desk").addEventListener("pointerdown", (e) => {
    const w = e.target.closest(".win");
    if (!w) return;
    bringToFront(w);
    const h = e.target.closest(".win>header");
    if (
      !h ||
      e.target.closest("button") ||
      w.classList.contains("max") ||
      innerWidth <= 820 ||
      e.button
    )
      return;
    const D = $("#desk"),
      dx = e.clientX - w.offsetLeft,
      dy = e.clientY - w.offsetTop;
    h.setPointerCapture(e.pointerId);
    const mv = (v) => {
      w.style.left =
        Math.min(D.clientWidth - 90, Math.max(90 - w.offsetWidth, v.clientX - dx)) + "px";
      w.style.top = Math.min(D.clientHeight - 46, Math.max(0, v.clientY - dy)) + "px";
    };
    h.addEventListener("pointermove", mv);
    const end = () => {
      h.removeEventListener("pointermove", mv);
    };
    h.addEventListener("pointerup", end, {
      once: true,
    });
    h.addEventListener("pointercancel", end, {
      once: true,
    });
  });
  /* cara masuk: 'boot' lewat monitor, 'boot-fs' lewat tombol sambutan, 'fs' langsung ke folder */
  desk.entryMode = "fs";
  desk.bootTimers = [];
  desk.startDesktop = (m) => {
    $("#karya").classList.add("here");
    desk.bootTimers.forEach(clearTimeout);
    desk.bootTimers = [];
    const ed = $("#ed");
    ed.hidden = true;
    ed.className = "ed";
    [...windows].forEach((w) => closeWindow(w, false));
    renderTaskbar();
    if (m.startsWith("open:")) {
      openWindow(m.slice(5), false);
      return;
    }
    if (m === "fs" || reducedMotion) {
      if (m !== "boot") openWindow("fs", false);
      return;
    }
    ed.innerHTML = '<div class="tab">ripaldi.ts</div>' + codeHTML;
    ed.hidden = false;
    desk.bootTimers = [
      setTimeout(
        () =>
          ed.insertAdjacentHTML(
            "beforeend",
            `<div class="run"><p>npm run build</p><div class="go"></div><p class="ok">Build berhasil. ${PROJECTS.length + WORDPRESS_SITES.length} proyek siap dibuka.</p></div>`,
          ),
        450,
      ),
      setTimeout(() => ed.classList.add("out"), 1950),
      setTimeout(() => {
        ed.hidden = true;
        if (m === "boot-fs") openWindow("fs");
      }, 2380),
    ];
  };
  $("#ed").onclick = () => {
    const m = desk.entryMode;
    desk.bootTimers.forEach(clearTimeout);
    $("#ed").hidden = true;
    if (m === "boot-fs" && !windows.length) openWindow("fs");
  };
  renderTaskbar();
}

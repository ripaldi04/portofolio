import { CERTIFICATES } from "../content";

export function setupCertificateViewer(desk) {
  const { $, $$, FRAMES, HALF_FOV_TAN, WALL_CENTER, certificateShot, current, applyShot } = desk;

  const certificatePanel = (desk.certificatePanel = $("#sertifikat"));
  const placeOnWall = (el, [x, y, w, h], m = 0) => {
    const k = desk.viewHeight / (2 * HALF_FOV_TAN * (current.eye.z - WALL_CENTER.z)),
      cx =
        desk.viewWidth / 2 + (WALL_CENTER.x + x - current.eye.x) * k - current.ox * desk.viewWidth,
      cy =
        desk.viewHeight / 2 -
        (WALL_CENTER.y + y - current.eye.y) * k -
        current.oy * desk.viewHeight,
      a = (w + m) * k,
      b = (h + m) * k;
    Object.assign(el.style, {
      left: cx - a / 2 + "px",
      top: cy - b / 2 + "px",
      width: a + "px",
      height: b + "px",
    });
  };
  $("#spots").innerHTML = CERTIFICATES.map(
    (c, i) =>
      `<button type="button" id="spot-${i}" aria-label="Lihat sertifikat ${c.title}"></button>`,
  ).join("");
  const frameButtons = $$("#spots button");
  frameButtons.forEach((b, i) => (b.onclick = () => openCertificate(i)));
  desk.layoutCertificates = () => {
    if (desk.certificateIndex < 0) frameButtons.forEach((b, i) => placeOnWall(b, FRAMES[i], 0.12));
    else placeOnWall($("#cimg"), FRAMES[desk.certificateIndex]);
  };
  const openCertificate = (desk.openCertificate = (i) => {
    desk.certificateIndex = (i + CERTIFICATES.length) % CERTIFICATES.length;
    desk.certificateZoomed = false;
    const c = CERTIFICATES[desk.certificateIndex];
    $("#cimg").src = c.image;
    $("#cimg").alt = "Sertifikat " + c.title;
    $("#c-txt").innerHTML = `<b>${c.title}</b><span>${c.issuer}</span><em>${c.date}</em>`;
    $("#c-back").textContent = "Lihat semua";
    certificatePanel.classList.remove("zoom");
    certificatePanel.classList.add("one", "mv");
    desk.flyTo(0.9);
    $("#c-next").focus({
      preventScroll: true,
    });
  });
  const zoomCertificate = (on) => {
    desk.certificateZoomed = on;
    desk.panX = desk.panY = 0;
    certificatePanel.classList.toggle("zoom", on);
    desk.flyTo(0.45);
  };
  desk.stepBackCertificate = (esc) => {
    if (desk.view !== "sertifikat" || desk.certificateIndex < 0) return false;
    if (esc && desk.certificateZoomed) {
      zoomCertificate(false);
      return true;
    }
    const i = desk.certificateIndex;
    desk.certificateIndex = -1;
    desk.certificateZoomed = false;
    certificatePanel.classList.remove("one", "zoom", "mv");
    $("#c-back").textContent = "Kembali ke meja";
    desk.flyTo(0.8);
    frameButtons[i].focus({
      preventScroll: true,
    });
    return true;
  };
  $("#c-prev").onclick = () => openCertificate(desk.certificateIndex - 1);
  $("#c-next").onclick = () => openCertificate(desk.certificateIndex + 1);
  desk.on(window, "keydown", (e) => {
    if (desk.view !== "sertifikat" || desk.certificateIndex < 0) return;
    if (e.key === "ArrowLeft") openCertificate(desk.certificateIndex - 1);
    if (e.key === "ArrowRight") openCertificate(desk.certificateIndex + 1);
  });
  {
    let a = null;
    const im = $("#cimg");
    im.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      im.setPointerCapture(e.pointerId);
      a = {
        x: e.clientX,
        y: e.clientY,
        qx: desk.panX,
        qy: desk.panY,
        m: false,
      };
    });
    im.addEventListener("pointermove", (e) => {
      if (!a) return;
      const dx = e.clientX - a.x,
        dy = e.clientY - a.y;
      if (Math.hypot(dx, dy) > 8) a.m = true;
      if (a.m && desk.certificateZoomed && desk.flightProgress >= 1) {
        const k = desk.viewHeight / (2 * HALF_FOV_TAN * (current.eye.z - WALL_CENTER.z));
        desk.panX = a.qx - dx / k;
        desk.panY = a.qy + dy / k;
        desk.flightTo = certificateShot();
        applyShot(desk.flightTo);
      }
    });
    im.addEventListener("pointerup", (e) => {
      if (!a) return;
      const dx = e.clientX - a.x,
        m = a.m;
      a = null;
      if (!m) zoomCertificate(!desk.certificateZoomed);
      else if (!desk.certificateZoomed && Math.abs(dx) > 45)
        openCertificate(desk.certificateIndex + (dx < 0 ? 1 : -1));
    });
    im.addEventListener("pointercancel", () => (a = null));
  }
}

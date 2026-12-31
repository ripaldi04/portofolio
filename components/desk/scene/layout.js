export function setupLayout(desk) {
  const {
    $,
    reducedMotion,
    showView,
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
    setHover,
    HALF_FOV_TAN,
    resize,
    NOTEBOOK_CENTER,
    NOTEBOOK_RIGHT,
    NOTEBOOK_UP,
    shotFor,
    current,
    applyShot,
    updateFlipLabel,
  } = desk;

  // teks HTML mengikuti posisi halaman buku di layar
  desk.layoutNotebook = () => {
    const k = desk.viewHeight / (2 * HALF_FOV_TAN * (current.eye.y - current.look.y)),
      d = NOTEBOOK_CENTER.clone().sub(current.look),
      x = desk.viewWidth / 2 + d.dot(NOTEBOOK_RIGHT) * k,
      y = desk.viewHeight / 2 - d.dot(NOTEBOOK_UP) * k,
      w = 1.54 * k,
      h = 1.02 * k;
    Object.assign($("#sheet").style, {
      left: x - w / 2 + "px",
      top: y - h / 2 + "px",
      width: w + "px",
      height: h + "px",
    });
  };
  const placeDesktop = () => {
    const k = $("#karya");
    if (!desk.isWide) {
      Object.assign(k.style, {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        width: "auto",
        height: "auto",
      });
      return;
    }
    const s = shotFor("karya"),
      hh = (SCREEN_HEIGHT / (2 * HALF_FOV_TAN * s.eye.distanceTo(s.look))) * desk.viewHeight,
      ww = (hh * SCREEN_WIDTH) / SCREEN_HEIGHT,
      cx = desk.viewWidth / 2,
      cy = desk.viewHeight / 2 - s.oy * desk.viewHeight;
    Object.assign(k.style, {
      left: cx - ww / 2 + "px",
      top: cy - hh / 2 + "px",
      width: ww + "px",
      height: hh + "px",
      right: "auto",
      bottom: "auto",
    });
  };
  const refreshShot = () => {
    desk.flightTo = shotFor(desk.view);
    if (desk.flightProgress >= 1) applyShot(desk.flightTo);
    placeDesktop();
  };
  const flyTo = (desk.flyTo = (d) => {
    desk.flightDuration = d;
    desk.flightFrom = {
      look: current.look.clone(),
      eye: current.eye.clone(),
      up: current.up.clone(),
      ox: current.ox,
      oy: current.oy,
    };
    desk.flightTo = shotFor(desk.view);
    desk.flightProgress = reducedMotion ? 1 : 0;
    if (reducedMotion) applyShot(desk.flightTo);
  });
  desk.onView = () => {
    desk.phoneTexture.redraw();
    desk.wantedBook = -1;
    desk.bookPage = 0;
    desk.notebookPage = 0;
    desk.certificateIndex = -1;
    desk.certificateZoomed = false;
    $("#c-back").textContent = "Kembali ke meja";
    updateFlipLabel();
    if (desk.notebookBlank) {
      desk.notebookBlank = false;
      desk.notebookTexture.redraw();
    }
    flyTo(1.15);
    setHover("");
    desk.wantedBook = -1;
    desk.hoveredBook = -1;
    $("#k-back").textContent = "Kembali ke meja";
    $("#gl").style.cursor = "";
  };
  desk.on(window, "resize", () => {
    resize();
    refreshShot();
  });
  resize();
  refreshShot();
  showView(location.hash.slice(1));
  if (desk.view) {
    desk.flightProgress = 1;
    applyShot(desk.flightTo);
  }
}

export function setupCamera(desk) {
  const {
    renderer,
    FRAMES,
    vec3,
    clamp,
    camera,
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
    SCREEN_CENTER,
    READING_POINT,
    PAGE_WIDTH,
  } = desk;

  /* ---------- kamera ---------- */
  desk.viewWidth = 1;
  desk.viewHeight = 1;
  desk.isWide = true;
  desk.pointerX = 0;
  desk.pointerY = 0;
  desk.parallaxX = 0;
  desk.parallaxY = 0;
  const HALF_FOV_TAN = (desk.HALF_FOV_TAN = Math.tan((16 * Math.PI) / 180));
  desk.resize = () => {
    desk.viewWidth = innerWidth;
    desk.viewHeight = innerHeight;
    desk.isWide = desk.viewWidth > 820;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, desk.isWide ? 1.75 : 1.5));
    renderer.setSize(desk.viewWidth, desk.viewHeight, false);
    camera.aspect = desk.viewWidth / desk.viewHeight;
    desk.shadowTime = 1;
  };
  // jarak agar benda selebar w dan setinggi h muat di bagian layar yang kosong
  const fitDistance = (w, h, uw, uh) =>
    Math.max(
      w / (((2 * HALF_FOV_TAN * desk.viewWidth) / desk.viewHeight) * uw),
      h / (2 * HALF_FOV_TAN * uh),
    );
  const NOTEBOOK_CENTER = (desk.NOTEBOOK_CENTER = vec3(-1.95, 0.068, 0.78));
  const NOTEBOOK_RIGHT = (desk.NOTEBOOK_RIGHT = vec3(Math.cos(0.2), 0, -Math.sin(0.2)));
  const NOTEBOOK_UP = (desk.NOTEBOOK_UP = vec3(-Math.sin(0.2), 0, -Math.cos(0.2)));
  const WORLD_UP = (desk.WORLD_UP = vec3(0, 1, 0));
  desk.notebookPage = 0;
  desk.flightDuration = 1.15;
  // sertifikat: kamera lurus menghadap dinding, jadi gambar HTML pas menutupi bingkai
  desk.certificateIndex = -1;
  desk.certificateZoomed = false;
  desk.panX = 0;
  desk.panY = 0;
  const WALL_CENTER = (desk.WALL_CENTER = vec3(2.62, 3.28, -1.86));
  const certificateShot = (desk.certificateShot = () => {
    const all = desk.certificateIndex < 0,
      [x, y, w, h] = all ? [0.105, 0.175] : FRAMES[desk.certificateIndex],
      d = all
        ? desk.isWide
          ? fitDistance(3.2, 1.98, 0.94, 0.93)
          : fitDistance(3.08, 2, 0.98, 0.8)
        : (desk.isWide
            ? fitDistance(w + 0.2, h + 0.2, 0.92, 0.8)
            : fitDistance(w + 0.1, h + 0.1, 0.97, 0.7)) /
          (desk.certificateZoomed ? (desk.isWide ? 1.7 : 2.4) : 1),
      lift = all ? (desk.isWide ? 0.25 : 2) : desk.isWide || desk.certificateZoomed ? 0 : 0.35,
      k = desk.viewHeight / (2 * HALF_FOV_TAN * d);
    if (desk.certificateZoomed) {
      const a = Math.max(0, (w + 0.1 - desk.viewWidth / k) / 2),
        b = Math.max(0, (h + 0.1 - (desk.viewHeight - 150) / k) / 2);
      desk.panX = clamp(desk.panX, -a, a);
      desk.panY = clamp(desk.panY, -b, b);
    } else desk.panX = desk.panY = 0;
    const l = vec3(
      WALL_CENTER.x + x + desk.panX,
      WALL_CENTER.y + y + desk.panY + lift,
      WALL_CENTER.z,
    );
    return {
      look: l,
      eye: l.clone().add(vec3(0, 0, d)),
      ox: 0,
      oy: (lift * k) / desk.viewHeight + (all ? 0 : desk.isWide ? 0.03 : 0.05),
    };
  });
  desk.phoneScreen.updateWorldMatrix(true, false);
  const phoneCenter = vec3();
  const phoneRight = vec3();
  const phoneUp = vec3();
  const phoneNormal = vec3();
  desk.phoneScreen.matrixWorld.extractBasis(phoneRight, phoneUp, phoneNormal);
  phoneCenter.setFromMatrixPosition(desk.phoneScreen.matrixWorld);
  desk.shotFor = (v) => {
    if (v === "karya")
      return {
        look: SCREEN_CENTER.clone(),
        eye: SCREEN_CENTER.clone().add(
          vec3(
            0,
            0,
            fitDistance(
              SCREEN_WIDTH,
              SCREEN_HEIGHT,
              desk.isWide ? 0.93 : 1.5,
              desk.isWide ? 0.91 : 1,
            ),
          ),
        ),
        ox: 0,
        oy: 0,
      };
    if (v === "profil") {
      const l = NOTEBOOK_CENTER.clone().addScaledVector(
        NOTEBOOK_RIGHT,
        desk.isWide ? 0 : desk.notebookPage ? 0.385 : -0.385,
      );
      return {
        look: l,
        eye: l
          .clone()
          .add(
            vec3(
              0,
              desk.isWide
                ? fitDistance(1.74, 1.16, 0.94, 0.93)
                : fitDistance(0.79, 1.06, 0.98, 0.8),
              0,
            ),
          ),
        up: NOTEBOOK_UP.clone(),
        ox: 0,
        oy: 0,
      };
    }
    if (v === "keahlian") {
      if (desk.wantedBook < 0) {
        const l = vec3(2.7, 0.7, -0.3);
        return {
          look: l,
          eye: vec3(-0.42, 0.62, 1)
            .normalize()
            .multiplyScalar(
              desk.isWide ? fitDistance(2.1, 1.75, 0.8, 0.8) : fitDistance(2.05, 1.75, 0.95, 0.6),
            )
            .add(l),
          ox: 0,
          oy: 0,
        };
      }
      const l = READING_POINT.clone();
      if (!desk.isWide) l.x += desk.bookPage ? PAGE_WIDTH / 2 : -PAGE_WIDTH / 2;
      return {
        look: l,
        eye: l
          .clone()
          .add(
            vec3(
              0,
              0,
              desk.isWide
                ? fitDistance(2.05, 1.42, 0.93, 0.84)
                : fitDistance(0.96, 1.4, 0.98, 0.74),
            ),
          ),
        ox: 0,
        oy: desk.isWide ? 0.045 : 0.03,
      };
    }
    if (v === "sertifikat") return certificateShot();
    if (v === "kontak")
      return {
        look: phoneCenter.clone(),
        eye: phoneCenter
          .clone()
          .addScaledVector(
            phoneNormal,
            desk.isWide ? fitDistance(0.7, 1.12, 0.9, 0.95) : fitDistance(0.56, 1.09, 0.97, 0.96),
          ),
        up: phoneUp.clone(),
        ox: 0,
        oy: 0,
      };
    const look = desk.isWide ? vec3(0.12, 1.52, -0.4) : vec3(0.12, 1.5, -0.3);
    return {
      look,
      eye: vec3(0.16, 0.3, 1)
        .normalize()
        .multiplyScalar(
          desk.isWide ? fitDistance(9.1, 6.3, 0.96, 0.95) : fitDistance(8, 6.4, 0.99, 0.9),
        )
        .add(look),
      ox: 0,
      oy: desk.isWide ? 0 : 0.02,
    };
  };
  const current = (desk.current = {
    look: vec3(),
    eye: vec3(),
    up: vec3(0, 1, 0),
    ox: 0,
    oy: 0,
  });
  desk.flightFrom = null;
  desk.flightTo = null;
  desk.flightProgress = 1;
  desk.applyShot = (s) => {
    current.look.copy(s.look);
    current.eye.copy(s.eye);
    current.up.copy(s.up || WORLD_UP);
    current.ox = s.ox;
    current.oy = s.oy;
  };
}

export function setupLoop(desk) {
  const {
    reducedMotion,
    $,
    renderer,
    startDesktop,
    vec3,
    clamp,
    scene,
    camera,
    buildReflections,
    redrawTextures,
    updaters,
    hotspots,
    lampLight,
    lampBulb,
    skyLight,
    moonLight,
    fillLight,
    labels,
    skillsPanel,
    layoutBook,
    HALF_FOV_TAN,
    WORLD_UP,
    current,
    certificatePanel,
    layoutCertificates,
    layoutNotebook,
  } = desk;

  let lastFrame = performance.now();
  let time = 0;
  const scratch = vec3();
  const offset = vec3();
  const frame = (now) => {
    if (desk.stopped) return;
    requestAnimationFrame(frame);
    const dt = Math.max(0, Math.min(0.05, (now - lastFrame) / 1000));
    lastFrame = now;
    if (document.hidden) return;
    if (!reducedMotion) time += dt;
    if (desk.flightProgress < 1) {
      desk.flightProgress = Math.min(1, desk.flightProgress + dt / desk.flightDuration);
      const e =
        desk.flightProgress < 0.5
          ? 4 * desk.flightProgress ** 3
          : 1 - (-2 * desk.flightProgress + 2) ** 3 / 2;
      current.look.lerpVectors(desk.flightFrom.look, desk.flightTo.look, e);
      current.eye.lerpVectors(desk.flightFrom.eye, desk.flightTo.eye, e);
      current.up.lerpVectors(desk.flightFrom.up, desk.flightTo.up || WORLD_UP, e).normalize();
      current.ox = desk.flightFrom.ox + (desk.flightTo.ox - desk.flightFrom.ox) * e;
      current.oy = desk.flightFrom.oy + (desk.flightTo.oy - desk.flightFrom.oy) * e;
    }
    const q = 1 - Math.exp(-dt * 5);
    desk.parallaxX += (desk.pointerX - desk.parallaxX) * q;
    desk.parallaxY += (desk.pointerY - desk.parallaxY) * q;
    const am =
      desk.view === "karya" ||
      desk.view === "profil" ||
      desk.view === "sertifikat" ||
      desk.view === "kontak" ||
      (desk.view === "keahlian" && desk.wantedBook >= 0)
        ? 0
        : desk.view
          ? 0.03
          : 0.07;
    offset
      .copy(current.eye)
      .sub(current.look)
      .applyAxisAngle(scratch.set(0, 1, 0), -desk.parallaxX * am);
    offset.y += -desk.parallaxY * am * 3;
    camera.position.copy(offset.add(current.look));
    camera.up.copy(current.up);
    camera.lookAt(current.look);
    camera.setViewOffset(
      desk.viewWidth,
      desk.viewHeight,
      current.ox * desk.viewWidth,
      current.oy * desk.viewHeight,
      desk.viewWidth,
      desk.viewHeight,
    );
    camera.updateMatrixWorld();
    // lampu menyala dengan sedikit kedip di awal
    desk.lampLevel +=
      ((now > 500 ? desk.lampOn : 0) - desk.lampLevel) *
      (reducedMotion ? 1 : 1 - Math.exp(-dt * 6));
    const fl = reducedMotion || now > 1500 ? 1 : Math.sin(now * 0.05) > -0.3 ? 1 : 0.35,
      I = desk.lampLevel * fl;
    lampLight.intensity = 62 * I;
    fillLight.intensity = 5 + 21 * I;
    skyLight.intensity = 0.2 + 0.35 * I;
    moonLight.intensity = 0.32 + 0.43 * I;
    lampBulb.color.setRGB(0.25 + 0.75 * I, 0.22 + 0.66 * I, 0.18 + 0.5 * I);
    desk.lampHalo.material.opacity = 0.42 * I;
    for (const k in hotspots) {
      const g = hotspots[k],
        u = g.userData,
        t = k === desk.hoveredLabel ? 1 : 0;
      u.up += (t - u.up) * (1 - Math.exp(-dt * 10));
      if (k === "karya") g.position.z = u.up * 0.06;
      else if (k === "sertifikat") g.position.z = -1.93 + u.up * 0.1;
      else g.position.y = u.y + u.up * 0.09;
    }
    if (
      desk.view === "karya" &&
      desk.flightProgress >= 1 &&
      !$("#karya").classList.contains("here")
    )
      startDesktop(desk.entryMode);
    if (desk.view === "profil") {
      layoutNotebook();
      if (desk.flightProgress >= 1 && !$("#profil").classList.contains("here")) {
        desk.notebookBlank = true;
        desk.notebookTexture.redraw();
        $("#profil").classList.add("here");
        $("#t-profil").focus({
          preventScroll: true,
        });
      }
    }
    if (desk.view === "kontak") {
      const k = desk.viewHeight / (2 * HALF_FOV_TAN * current.eye.distanceTo(current.look)),
        w = 0.488 * k,
        h = 0.988 * k;
      Object.assign($("#scr").style, {
        left: (desk.viewWidth - w) / 2 + "px",
        top: (desk.viewHeight - h) / 2 + "px",
        width: w + "px",
        height: h + "px",
        borderRadius: w * 0.173 + "px",
      });
      if (desk.flightProgress >= 1 && !$("#kontak").classList.contains("here")) {
        $("#kontak").classList.add("here");
        $("#t-kontak").focus({
          preventScroll: true,
        });
      }
    }
    if (desk.view === "keahlian") {
      layoutBook();
      if (desk.flightProgress >= 1 && !skillsPanel.classList.contains("here")) {
        skillsPanel.classList.add("here");
        if (desk.wantedBook < 0)
          $("#t-keahlian").focus({
            preventScroll: true,
          });
      }
      if (
        desk.wantedBook >= 0 &&
        desk.wantedBook === desk.loadedBook &&
        desk.bookProgress >= 1 &&
        desk.flightProgress >= 1 &&
        !skillsPanel.classList.contains("read")
      ) {
        skillsPanel.classList.add("read");
        $("#kl h3").focus({
          preventScroll: true,
        });
      }
    }
    if (desk.view === "sertifikat") {
      layoutCertificates();
      if (desk.flightProgress >= 1) {
        certificatePanel.classList.remove("mv");
        if (!certificatePanel.classList.contains("here")) {
          certificatePanel.classList.add("here");
          $("#t-sertifikat").focus({
            preventScroll: true,
          });
        }
      }
    }
    desk.notebookMaterial.emissiveIntensity +=
      ((desk.view === "profil" ? 0.8 * (1 - desk.lampLevel) : 0) -
        desk.notebookMaterial.emissiveIntensity) *
      Math.min(1, dt * 5);
    for (const f of updaters) f(time, dt);
    if (desk.shadowTime > 0) {
      desk.shadowTime -= dt;
      renderer.shadowMap.needsUpdate = true;
    }
    if (!desk.view)
      for (const l of labels) {
        scratch.copy(l.p).project(camera);
        const w = l.b.offsetWidth / 2;
        l.b.style.transform = `translate(${clamp((scratch.x * 0.5 + 0.5) * desk.viewWidth, w + 4, desk.viewWidth - w - 4) - w}px,${(-scratch.y * 0.5 + 0.5) * desk.viewHeight - 22}px)`;
      }
    if (
      desk.ready &&
      desk.view === "karya" &&
      desk.flightProgress >= 1 &&
      desk.isWide &&
      desk.shadowTime <= 0
    )
      return;
    renderer.render(scene, camera);
    if (!desk.ready) {
      desk.ready = true;
      document.body.classList.add("ready");
    }
  };
  requestAnimationFrame(frame);
  $("#gl").addEventListener("webglcontextrestored", () =>
    setTimeout(() => {
      buildReflections();
      redrawTextures();
    }, 0),
  );
  desk.on(document, "visibilitychange", () => {
    if (!document.hidden) redrawTextures();
  });
}

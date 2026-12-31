export function setupPicking(desk) {
  const {
    THREE,
    $,
    reducedMotion,
    navigate,
    showToast,
    camera,
    hotspots,
    setHover,
    toggleLamp,
    openBook,
  } = desk;

  const activate = (desk.activate = (k) => {
    if (k === "lampu") return toggleLamp();
    if (k === "kopi") {
      desk.sipCount++;
      if (desk.sipCount % 4 === 0) {
        desk.coffeeTarget = 1;
        showToast("Kopi diisi ulang. Lanjut ngoding.");
      } else {
        desk.coffeeTarget = 1 - ((desk.sipCount % 4) / 3) * 0.92;
        showToast(
          ["", "Seruput pertama.", "Masih hangat.", "Habis! Klik lagi untuk isi ulang."][
            desk.sipCount % 4
          ],
        );
      }
      return;
    }
    desk.entryMode = "boot";
    navigate(k);
  });
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pickedCertificate = -1;
  let pickedBook = -1;
  const pick = (e) => {
    pointer.set((e.clientX / desk.viewWidth) * 2 - 1, 1 - (e.clientY / desk.viewHeight) * 2);
    raycaster.setFromCamera(pointer, camera);
    const h = raycaster
      .intersectObjects(Object.values(hotspots), true)
      .find(
        (h) => h.object.type === "Mesh" && h.object.material.blending !== THREE.AdditiveBlending,
      );
    pickedCertificate = h?.object.userData.c ?? -1;
    let o = h?.object;
    pickedBook = -1;
    while (o && !o.userData.k) {
      if (o.userData.b >= 0) pickedBook = o.userData.b;
      o = o.parent;
    }
    return o?.userData.k || "";
  };
  $("#gl").addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!reducedMotion) {
      desk.pointerX = (e.clientX / desk.viewWidth) * 2 - 1;
      desk.pointerY = (e.clientY / desk.viewHeight) * 2 - 1;
    }
    if (!desk.view) setHover(pick(e));
    else if (desk.view === "keahlian" && desk.wantedBook < 0) {
      pick(e);
      if (pickedBook !== desk.hoveredBook) {
        desk.hoveredBook = pickedBook;
        desk.shadowTime = 1;
      }
      $("#gl").style.cursor = pickedBook >= 0 ? "pointer" : "";
    } else if (desk.view === "sertifikat") {
      pick(e);
      $("#gl").style.cursor = pickedCertificate >= 0 ? "pointer" : "";
    }
  });
  $("#gl").addEventListener("click", (e) => {
    if (desk.view) {
      if (desk.view === "keahlian") {
        if (desk.wantedBook >= 0) desk.closeBook();
        else {
          pick(e);
          if (pickedBook >= 0) openBook(pickedBook);
          else navigate("");
        }
        return;
      }
      if (desk.view === "sertifikat") {
        if (desk.certificateIndex >= 0) {
          pick(e);
          if (pickedCertificate >= 0 && pickedCertificate !== desk.certificateIndex)
            desk.openCertificate(pickedCertificate);
          else desk.stepBackCertificate();
          return;
        }
      }
      navigate("");
      return;
    }
    const k = pick(e),
      b = pickedBook;
    if (k) activate(k);
    if (k === "keahlian" && b >= 0) openBook(b);
  });
}

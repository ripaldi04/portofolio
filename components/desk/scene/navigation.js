export function setupNavigation(desk) {
  const { $, $$, topWindow, closeWindow, openWindow } = desk;

  // mundur satu langkah di dinding sertifikat
  const views = ["karya", "profil", "keahlian", "sertifikat", "kontak"];
  desk.view = "";
  desk.onView = () => {};
  let lastFocus = null;
  const showView = (desk.showView = (v) => {
    if (!views.includes(v)) v = "";
    if (v === desk.view) return;
    if (!desk.view) lastFocus = document.activeElement;
    desk.view = v;
    $("#karya").classList.remove("here");
    $("#profil").classList.remove("here");
    $("#keahlian").classList.remove("here", "open", "read");
    $("#kontak").classList.remove("here");
    desk.toggleChat(false);
    $("#sertifikat").classList.remove("here", "one", "zoom", "mv");
    if (v !== "karya") {
      desk.bootTimers.forEach(clearTimeout);
      $("#ed").hidden = true;
    }
    document.body.classList.toggle("in", !!v && !desk.flat);
    views.forEach((x) => $("#" + x).classList.toggle("show", x === v));
    if (v && !desk.flat)
      setTimeout(
        () =>
          desk.view === v &&
          $("#t-" + v).focus({
            preventScroll: true,
          }),
        900,
      );
    else if (lastFocus?.focus)
      lastFocus.focus({
        preventScroll: true,
      });
    desk.onView(v);
  });
  const navigate = (desk.navigate = (v) => {
    if (desk.flat) {
      (v ? $("#" + v) : document.body).scrollIntoView();
      return;
    }
    try {
      history.replaceState(null, "", "#" + (v || "meja"));
    } catch {}
    showView(v);
  });
  desk.on(document, "click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      e.preventDefault();
      const v = a.hash.slice(1);
      if (v === "karya" && desk.view === "karya") {
        $("#ed").hidden = true;
        desk.bootTimers.forEach(clearTimeout);
        return openWindow("fs");
      }
      desk.entryMode = a.dataset.how || "fs";
      navigate(v === "meja" ? "" : v);
    }
    if (e.target.closest(".back") && !desk.stepBackCertificate() && !desk.closeBook()) navigate("");
  });
  desk.on(window, "keydown", (e) => {
    if (e.key === "Escape" && desk.view) {
      const t = desk.view === "karya" && topWindow();
      if (t) closeWindow(t);
      else if (desk.view === "kontak" && !$("#chat").hidden) $("#ch-back").click();
      else if (!desk.stepBackCertificate(true) && !desk.closeBook()) navigate("");
    }
  });
  desk.on(window, "hashchange", () => showView(location.hash.slice(1)));
  const updateClock = () => {
    const d = new Date(),
      t = d.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
    $("#clock").textContent = t;
    $$(".pc").forEach((e) => (e.textContent = t));
    $(".pd").textContent = d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };
  updateClock();
  desk.every(updateClock, 15000);
}

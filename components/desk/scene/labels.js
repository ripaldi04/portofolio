export function setupLabels(desk) {
  const { $, vec3 } = desk;

  /* ---------- label ---------- */
  const labels = (desk.labels = [
    ["karya", "Karya", 0, 2.98, -0.8],
    ["profil", "Profil", -1.95, 0.3, 0.98],
    ["keahlian", "Keahlian", 2.55, 1.72, -0.4],
    ["sertifikat", "Sertifikat", 2.62, 3.36, -1.8],
    ["kontak", "Kontak", 3.34, 1.3, 0.66],
    ["kopi", "Kopi", 2.02, 0.0, 1.42],
  ].map(([k, n, x, y, z]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.id = "tag-" + k;
    b.innerHTML = `<span>${n}</span>`;
    $("#tags").append(b);
    b.onclick = () => desk.activate(k);
    b.onpointerenter = () => setHover(k);
    b.onpointerleave = () => setHover("");
    b.onfocus = () => setHover(k);
    b.onblur = () => setHover("");
    return {
      k,
      b,
      p: vec3(x, y, z),
    };
  }));
  desk.hoveredLabel = "";
  const setHover = (desk.setHover = (k) => {
    if (k === desk.hoveredLabel) return;
    desk.hoveredLabel = k;
    labels.forEach((l) => l.b.classList.toggle("on", l.k === k));
    $("#gl").style.cursor = k ? "pointer" : "";
    desk.shadowTime = 1.2;
  });
  desk.shadowTime = 3;
  const toggleLamp = (desk.toggleLamp = () => {
    desk.lampOn = 1 - desk.lampOn;
    $("#lamp").textContent = desk.lampOn ? "Matikan lampu" : "Nyalakan lampu";
    $("#lamp").setAttribute("aria-pressed", !!desk.lampOn);
    desk.shadowTime = 1.5;
  });
  $("#lamp").onclick = toggleLamp;
}

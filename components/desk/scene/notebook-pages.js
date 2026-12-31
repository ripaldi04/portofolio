export function setupNotebookPages(desk) {
  const { $ } = desk;

  const updateFlipLabel = (desk.updateFlipLabel = () => {
    $("#flip").textContent = desk.notebookPage ? "Halaman sebelumnya" : "Halaman berikutnya";
  });
  const turnNotebook = (h) => {
    if (desk.isWide || h === desk.notebookPage || desk.view !== "profil") return;
    desk.notebookPage = h;
    updateFlipLabel();
    desk.flyTo(0.55);
  };
  $("#flip").onclick = () => turnNotebook(1 - desk.notebookPage);
  {
    let sx = 0,
      sy = 0;
    $("#sheet").addEventListener(
      "touchstart",
      (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      {
        passive: true,
      },
    );
    $("#sheet").addEventListener(
      "touchend",
      (e) => {
        const c = e.changedTouches[0],
          a = c.clientX - sx;
        if (Math.abs(a) > 45 && Math.abs(a) > Math.abs(c.clientY - sy) * 1.4)
          turnNotebook(a < 0 ? 1 : 0);
      },
      {
        passive: true,
      },
    );
  }
}

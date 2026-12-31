import * as THREE from "three";
import { setupBookReader } from "./book-reader";
import { setupBookshelf } from "./bookshelf";
import { setupCamera } from "./camera";
import { setupCertificateViewer } from "./certificate-viewer";
import { setupCertificateWall } from "./certificate-wall";
import { setupChat } from "./chat";
import { setupCoffee } from "./coffee";
import { setupDeskItems } from "./desk-items";
import { setupDesktop } from "./desktop";
import { setupKit } from "./kit";
import { setupLabels } from "./labels";
import { setupLayout } from "./layout";
import { setupLoop } from "./loop";
import { setupMonitor } from "./monitor";
import { setupNavigation } from "./navigation";
import { setupNotebook } from "./notebook";
import { setupNotebookPages } from "./notebook-pages";
import { setupPhone } from "./phone";
import { setupPicking } from "./picking";
import { setupPlantsAndLights } from "./plants-and-lights";
import { setupRoom } from "./room";
import { setupSkillBooks } from "./skill-books";

const FONTS = [
  '400 16px "Schibsted Grotesk"',
  '500 16px "Schibsted Grotesk"',
  '700 16px "Schibsted Grotesk"',
  '800 16px "Schibsted Grotesk"',
  '500 16px "JetBrains Mono"',
  "700 16px Caveat",
];

/**
 * Menyalakan meja 3D. Semua bagian berbagi satu objek "desk": bagian yang lebih dulu
 * dipasang menaruh alat dan statusnya di sana, lalu dipakai bagian berikutnya.
 * Karena itu urutan pemasangan di bawah ini penting.
 * Mengembalikan fungsi untuk mematikan meja.
 */
export function startDesk() {
  const cleanups = [];
  const desk = {
    THREE,
    renderer: null,
    flat: false, // true bila perangkat tidak mendukung WebGL: tampil sebagai halaman biasa
    stopped: false,
    ready: false,
    reducedMotion: matchMedia("(prefers-reduced-motion:reduce)").matches,
    $: (q) => document.querySelector(q),
    $$: (q) => [...document.querySelectorAll(q)],
    on(target, type, handler) {
      target.addEventListener(type, handler);
      cleanups.push(() => target.removeEventListener(type, handler));
    },
    every(handler, ms) {
      const id = setInterval(handler, ms);
      cleanups.push(() => clearInterval(id));
    },
    // diganti oleh skill-books.js dan certificate-viewer.js; true berarti "sudah mundur satu langkah"
    closeBook: () => false,
    stepBackCertificate: () => false,
  };
  const stop = () => {
    desk.stopped = true;
    cleanups.forEach((f) => f());
    desk.bootTimers?.forEach(clearTimeout);
    desk.renderer?.dispose();
    document.body.classList.remove("in", "flat", "ready");
  };

  setupDesktop(desk);
  setupNavigation(desk);
  setupChat(desk);

  try {
    desk.renderer = new THREE.WebGLRenderer({
      canvas: desk.$("#gl"),
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    desk.flat = true;
    document.body.classList.add("flat");
    desk.startDesktop("fs");
    const target = location.hash.slice(1);
    if (target) document.getElementById(target)?.scrollIntoView();
    return stop;
  }

  setupKit(desk);
  setupRoom(desk);
  setupMonitor(desk);
  setupDeskItems(desk);
  setupNotebook(desk);
  setupCoffee(desk);
  setupBookshelf(desk);
  setupBookReader(desk);
  setupCertificateWall(desk);
  setupPhone(desk);
  setupPlantsAndLights(desk);
  setupLabels(desk);
  setupSkillBooks(desk);
  setupPicking(desk);
  setupCamera(desk);
  setupNotebookPages(desk);
  setupCertificateViewer(desk);
  setupLayout(desk);
  setupLoop(desk);

  // tulisan di benda 3D digambar ulang setelah semua huruf selesai dimuat
  Promise.allSettled(FONTS.map((f) => document.fonts.load(f))).then(() => {
    if (!desk.stopped) desk.redrawTextures();
  });
  return stop;
}

"use client";

import { useEffect, useState } from "react";

/**
 * Three.js dan kode 3D baru diunduh setelah halaman tampil,
 * jadi tampilan pertama tidak menunggu berkas yang besar.
 */
export function DeskStarter() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;

    import("./scene")
      .then(({ startDesk }) => {
        if (!cancelled) stop = startDesk();
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div id="loading" role="status">
      <b>Muhammad Ripaldi</b>
      <span>
        {failed ? "Meja 3D gagal dimuat. Silakan buka versi biasa." : "Menyiapkan meja kerja…"}
      </span>
    </div>
  );
}

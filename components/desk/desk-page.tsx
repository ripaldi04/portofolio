import Image from "next/image";
import { CERTIFICATES, CONTACT, PROFILE, SKILLS } from "./content";
import { DeskStarter } from "./desk-starter";

function LineIcon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

/**
 * Kerangka HTML meja 3D. Isinya diatur dan ditempelkan ke benda 3D oleh kode di scene/,
 * yang mencari elemen lewat id. Jangan mengganti id tanpa menyesuaikan kode di sana.
 */
export function DeskPage() {
  return (
    <>
      <canvas id="gl" aria-hidden />
      <div id="nama">
        <h1>{PROFILE.name}</h1>
        <p>{PROFILE.role}</p>
      </div>
      <div id="tags" />
      <button id="lamp" type="button" aria-pressed="true">
        Matikan lampu
      </button>
      {/* Halaman klasik memakai layout sendiri, jadi dibuka dengan muat ulang penuh. */}
      <a id="classic" href="/klasik">
        Versi biasa
      </a>
      <div id="toast" role="status" />
      <section className="panel" id="karya" aria-labelledby="t-karya">
        <div className="bar">
          <button className="back" type="button">
            Kembali ke meja
          </button>
          <h2 id="t-karya" tabIndex={-1}>
            Komputer Ripaldi
          </h2>
          <time id="clock"></time>
        </div>
        <div className="desk" id="desk">
          <ul className="icons" id="icons"></ul>
        </div>
        <div className="task" id="task" role="group" aria-label="Jendela yang terbuka"></div>
        <div className="ed" id="ed" hidden aria-hidden></div>
      </section>

      <section className="panel" id="profil" aria-labelledby="t-profil">
        <button className="back" type="button">
          Kembali ke meja
        </button>
        <div id="sheet">
          <div className="pg kiri">
            <Image
              src={PROFILE.photo}
              alt={`${PROFILE.name} di depan monitor kerjanya`}
              width={749}
              height={865}
            />
            {PROFILE.stats.map((stat, i) => (
              <p className={`note n${i + 1}`} key={stat.value}>
                <b>{stat.value}</b>
                {stat.label.join(" ")}
              </p>
            ))}
            <p className="nm">{PROFILE.name}</p>
            <p className="rl">{PROFILE.role}</p>
          </div>
          <div className="pg kanan">
            <h2 id="t-profil" tabIndex={-1}>
              Tentang saya
            </h2>
            {PROFILE.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <div className="memo">
              <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
                Lihat CV
              </a>
              <a href="#kontak">Hubungi saya</a>
            </div>
          </div>
        </div>
        <button className="btn" id="flip" type="button">
          Halaman berikutnya
        </button>
      </section>

      <section className="panel" id="keahlian" aria-labelledby="t-keahlian">
        <button className="back" type="button" id="k-back">
          Kembali ke meja
        </button>
        <h2 id="t-keahlian" tabIndex={-1}>
          Keahlian saya
        </h2>
        <ul className="skills">
          {SKILLS.map((skill) => (
            <li key={skill.title}>
              <b>{skill.title}</b>
              {skill.description}
              <em>{skill.technologies.join(", ")}</em>
            </li>
          ))}
        </ul>
        <div id="kspots"></div>
        <div id="ksheet">
          <div className="pg" id="kl"></div>
          <div className="pg" id="kr"></div>
        </div>
        <div id="kbar">
          <button className="btn alt" id="kb-prev" type="button">
            Sebelumnya
          </button>
          <p id="kb-txt" role="status"></p>
          <button className="btn" id="kb-flip" type="button">
            Lihat bukti
          </button>
          <button className="btn alt" id="kb-next" type="button">
            Berikutnya
          </button>
        </div>
      </section>

      <section className="panel" id="sertifikat" aria-labelledby="t-sertifikat">
        <button className="back" type="button" id="c-back">
          Kembali ke meja
        </button>
        <h2 id="t-sertifikat" tabIndex={-1}>
          Sertifikat
        </h2>
        <ul className="certs" id="certs">
          {CERTIFICATES.map((c) => (
            <li key={c.title}>
              <Image
                src={c.image}
                alt={`Sertifikat ${c.title}`}
                width={600}
                height={420}
                style={{ height: "auto" }}
              />
              <b>{c.title}</b>
              <small>
                {c.issuer}. {c.date}
              </small>
            </li>
          ))}
        </ul>
        <div id="spots"></div>
        {/* Gambarnya diganti oleh scene/certificate-viewer.js saat bingkai dipilih. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="cimg" alt="" draggable={false} />
        <div id="ccap">
          <button className="btn alt" id="c-prev" type="button">
            Sebelumnya
          </button>
          <p id="c-txt" role="status"></p>
          <button className="btn alt" id="c-next" type="button">
            Berikutnya
          </button>
        </div>
      </section>

      <section className="panel" id="kontak" aria-labelledby="t-kontak">
        <button className="back" type="button">
          Kembali ke meja
        </button>
        <h2 id="t-kontak" tabIndex={-1}>
          Kontak
        </h2>
        <div id="scr">
          <div className="st" aria-hidden>
            <span className="pc"></span>
            <i></i>
            <u></u>
          </div>
          <div id="lock">
            <p className="pd"></p>
            <p className="pt pc"></p>
            <button className="nt" id="n-chat" type="button">
              <LineIcon d="M4 5h16v11H10l-4 4v-4H4z" />
              <span>
                <b>Pesan dari Ripaldi</b>Halo! Ada yang bisa saya bantu?
              </span>
            </button>
            <a className="nt cv" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
              <LineIcon d="M7 3h7l4 4v14H7zM10 12h5M10 16h5" />
              <span>
                <b>CV</b>Buka file PDF
              </span>
            </a>
            <div id="mail" hidden>
              <b>{CONTACT.email}</b>
              <div>
                <button type="button" id="m-copy">
                  Salin
                </button>
                <a href={`mailto:${CONTACT.email}`}>Tulis email</a>
              </div>
            </div>
            <div className="ap">
              <button type="button" id="a-mail" aria-expanded="false">
                <LineIcon d="M3 6h18v12H3zM3 7l9 7 9-7" />
                <span>Email</span>
              </button>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                <LineIcon d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div id="chat" hidden>
            <div className="ch">
              <button type="button" id="ch-back" aria-label="Kembali ke layar kunci">
                <LineIcon d="M15 5l-7 7 7 7" />
              </button>
              <Image src={PROFILE.photo} alt="" width={96} height={111} />
              <p>
                <b tabIndex={-1} id="ch-t">
                  Ripaldi
                </b>
                Balasan otomatis
              </p>
            </div>
            <a className="dw" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              Langsung ke WhatsApp
            </a>
            <div id="log" role="log"></div>
            <div id="opt"></div>
          </div>
        </div>
      </section>

      <DeskStarter />
    </>
  );
}

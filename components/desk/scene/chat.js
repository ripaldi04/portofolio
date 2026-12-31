import { CONTACT, REPLIES } from "../content";

export function setupChat(desk) {
  const { $, reducedMotion } = desk;

  let chatTimers = [];
  const chatLog = $("#log");
  const chatOptions = $("#opt");
  const addBubble = (t, c = "") => {
    const b = document.createElement("p");
    b.className = "bb " + c;
    b.textContent = t;
    chatLog.append(b);
    chatLog.scrollTop = 1e5;
  };
  const typeThenSay = (t, then) => {
    const y = document.createElement("p");
    y.className = "bb ty";
    y.setAttribute("aria-hidden", "true");
    y.innerHTML = "<i></i><i></i><i></i>";
    chatLog.append(y);
    chatLog.scrollTop = 1e5;
    chatTimers.push(
      setTimeout(
        () => {
          y.remove();
          addBubble(t);
          then();
        },
        reducedMotion ? 0 : 1100,
      ),
    );
  };
  const showReplies = () => {
    chatOptions.innerHTML = REPLIES.map(
      (q, i) => `<button type="button" data-q="${i}">${q.choice}</button>`,
    ).join("");
  };
  const toggleChat = (desk.toggleChat = (on) => {
    chatTimers.forEach(clearTimeout);
    chatTimers = [];
    $("#lock").hidden = on;
    $("#chat").hidden = !on;
    $("#mail").hidden = true;
    $("#a-mail").setAttribute("aria-expanded", false);
    chatLog.innerHTML = chatOptions.innerHTML = "";
    if (on) {
      $("#ch-t").focus({
        preventScroll: true,
      });
      typeThenSay("Halo, saya Ripaldi. Ada yang bisa saya bantu?", showReplies);
    }
  });
  $("#n-chat").onclick = () => toggleChat(true);
  $("#ch-back").onclick = () => {
    toggleChat(false);
    $("#n-chat").focus({
      preventScroll: true,
    });
  };
  chatOptions.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.q === undefined) {
      chatOptions.innerHTML = "";
      typeThenSay("Boleh. Mau membicarakan apa?", showReplies);
      return;
    }
    const q = REPLIES[b.dataset.q];
    chatOptions.innerHTML = "";
    addBubble(q.choice, "my");
    typeThenSay(q.answer, () => {
      chatOptions.innerHTML = `<a href="${CONTACT.whatsapp}?text=${encodeURIComponent(q.whatsapp)}" target="_blank" rel="noopener noreferrer">Lanjut ke WhatsApp</a><small>Pesannya sudah terisi, tinggal tekan kirim.</small><button type="button" class="sm">Pilih balasan lain</button>`;
      chatLog.scrollTop = 1e5;
    });
  };
  $("#a-mail").onclick = () => {
    const h = ($("#mail").hidden = !$("#mail").hidden);
    $("#a-mail").setAttribute("aria-expanded", !h);
  };
  $("#m-copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      $("#m-copy").textContent = "Tersalin";
    } catch {
      $("#m-copy").textContent = "Tahan alamatnya";
    }
    setTimeout(() => ($("#m-copy").textContent = "Salin"), 2000);
  };
  let toastTimer;
  desk.showToast = (s) => {
    $("#toast").textContent = s;
    $("#toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("#toast").classList.remove("on"), 2200);
  };
}

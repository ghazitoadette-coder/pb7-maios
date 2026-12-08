const SCENES = [
  {
    id: 1,
    badge: "🎾🌈",
    title: "Di Tempat Tenis: Barang Warna-Warni",
    desc: "Kamu berada di salah satu tempat tenis dan melihat ada salah satu barang yang kelihatan warna-warni.",
    quote: ""Eh, di tempat tenis itu kok ada barang yang kelihatan warna-warni?""
  },
  {
    id: 2,
    badge: "🔦🎈📌",
    title: "Senter HP: Ternyata Balon, Konstruksi & Banyak Paku",
    desc: "Kamu bawa HP lalu menyenterinya—ternyata itu balon! Di dekatnya ada konstruksi dan banyak banget paku.",
    quote: ""Coba aku senterin pakai HP... ternyata itu balon! Ada konstruksi dan banyak banget paku.""
  },
  {
    id: 3,
    badge: "🗣️1️⃣:0️⃣",
    title: "Teguran & Alasan Bohong (Poin 1 vs 0)",
    desc: "Kamu bilang: "Eh, mau diapain? Mau meletusin?" Dijawab: "Jangan itu punya adik aku." Padahal bohong! Sekarang poin satu sama nol.",
    quote: ""Eh, mau diapain? Mau meletusin?" — "Jangan itu punya adik aku." (Padahal bohong! Poin 1 lawan 0)"
  },
  {
    id: 4,
    badge: "🚨🛟🎈",
    title: "Meletusin Balon Ilegal Kena Omel di Penjara & Diselamatkan",
    desc: "Yang meletusin balon ilegal tersebut langsung kena omel di penjara, dan balonnya berhasil diselamatkan!",
    quote: ""Yang meletusin balon ilegal kena omel di penjara, dan balonnya diselamatkan!""
  },
  {
    id: 5,
    badge: "🔑📱",
    title: "Lihat Kode & Masukin ke Aplikasi",
    desc: "Kamu melihat ada kode, lalu memasukkan kodenya di salah satu aplikasi.",
    quote: ""Ada kodenya! Masukin kodenya di aplikasi.""
  },
  {
    id: 6,
    badge: "✅🏆",
    title: "Status Terpasang & Tamat Situs MAIOS",
    desc: "Muncul tulisan: status terpasang. Anda berhasil menamatkan situs MAIOS.",
    quote: ""status terpasang. Anda berhasil menamatkan situs MAIOS.""
  }
];

const INTERVAL_MS = 3000;
const MAIOS_CODE = "MAIOS-TENIS-1POIN-TAMAT";

let sceneIdx = 0;
let elapsedMs = 0;
let isPaused = false;
let lastTick = performance.now();

const els = {
  sceneCounter: document.getElementById("sceneCounter"),
  scoreVal: document.getElementById("scoreVal"),
  autoModeVal: document.getElementById("autoModeVal"),
  maiosStatusVal: document.getElementById("maiosStatusVal"),
  sceneBadge: document.getElementById("sceneBadge"),
  sceneTitle: document.getElementById("sceneTitle"),
  sceneDesc: document.getElementById("sceneDesc"),
  quoteBox: document.getElementById("quoteBox"),
  timerFill: document.getElementById("timerFill"),
  toggleAutoBtn: document.getElementById("toggleAutoBtn"),
  replayBtn: document.getElementById("replayBtn"),
  useFoundCodeBtn: document.getElementById("useFoundCodeBtn"),
  codeInput: document.getElementById("codeInput"),
  applyCodeBtn: document.getElementById("applyCodeBtn"),
  installedBanner: document.getElementById("installedBanner")
};

function renderScene() {
  const s = SCENES[sceneIdx];
  els.sceneCounter.textContent = `${s.id} / ${SCENES.length}`;
  els.sceneBadge.textContent = s.badge;
  els.sceneTitle.textContent = s.title;
  els.sceneDesc.textContent = s.desc;
  els.quoteBox.textContent = s.quote;
}

function replayStory() {
  sceneIdx = 0;
  elapsedMs = 0;
  isPaused = false;
  els.toggleAutoBtn.textContent = "⏸️ Jeda Auto (3s)";
  els.autoModeVal.textContent = "Aktif (Tiap 3 Detik)";
  renderScene();
}

function tick(now) {
  const dt = now - lastTick;
  lastTick = now;

  if (!isPaused) {
    elapsedMs += dt;
    if (elapsedMs >= INTERVAL_MS) {
      elapsedMs = 0;
      if (sceneIdx < SCENES.length - 1) {
        sceneIdx += 1;
      } else {
        sceneIdx = 0;
      }
      renderScene();
    }
  }

  const pct = Math.min(100, Math.max(0, (elapsedMs / INTERVAL_MS) * 100));
  els.timerFill.style.width = `${pct.toFixed(1)}%`;

  requestAnimationFrame(tick);
}

els.toggleAutoBtn.addEventListener("click", () => {
  isPaused = !isPaused;
  els.toggleAutoBtn.textContent = isPaused ? "▶️ Lanjut Auto (3s)" : "⏸️ Jeda Auto (3s)";
  els.autoModeVal.textContent = isPaused ? "Dijeda" : "Aktif (Tiap 3 Detik)";
});

els.replayBtn.addEventListener("click", replayStory);

els.useFoundCodeBtn.addEventListener("click", () => {
  els.codeInput.value = MAIOS_CODE;
});

els.applyCodeBtn.addEventListener("click", () => {
  const typed = els.codeInput.value.trim();
  if (!typed) {
    els.installedBanner.style.display = "block";
    els.installedBanner.innerHTML = "<p style='color:var(--gold);'>Masukkan kodenya dulu di kolom input.</p>";
    return;
  }
  els.maiosStatusVal.textContent = "Terpasang (Tamat)";
  els.installedBanner.style.display = "block";
  els.installedBanner.innerHTML = `
    <h3>status terpasang. Anda berhasil menamatkan situs MAIOS.</h3>
    <p style="margin-top:6px;color:var(--muted);">Kode terpasang: <strong>${typed}</strong></p>
  `;
});

renderScene();
requestAnimationFrame(tick);

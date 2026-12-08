const box = document.getElementById("pb7Updates");
const FALLBACK = [
  {
    version: "PB7 - Auto-Narasi 3 Detik, Replay Cerita, Tempat Tenis & Tamat MAIOS",
    date: "2026-12-08",
    badge: "PB7 Terbaru",
    notes: [
      "Sistem narasi otomatis berganti setiap 3 detik, bisa diulang kapan saja agar tidak kelewatan.",
      "Tempat tenis, senter HP balon warna-warni, konstruksi & banyak paku, poin 1 lawan 0, kena omel di penjara, balon diselamatkan, masukin kode di aplikasi, status terpasang & tamat situs MAIOS."
    ]
  }
];

async function init() {
  let list = FALLBACK;
  try {
    const r = await fetch("data/updates.json");
    if (r.ok) list = await r.json();
  } catch (_) {}

  box.innerHTML = list.map((item) => `
    <section class="doc-card">
      <h2>${item.version} <span class="badge-pb7">${item.badge}</span></h2>
      <p><strong>Tanggal:</strong> ${item.date}</p>
      <ul>${item.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
    </section>
  `).join("");
}

init();

// =============================================================
// Indikator 1 & 8: Vue Component + Property Template
// Komponen reusable `app-navbar` dengan prop `aktif` (custom element)
// =============================================================
const AppNavbar = {
  name: "AppNavbar",
  props: {
    aktif: {
      type: String,
      default: "beranda",
      validator: (v) => ["beranda", "stok", "tracking"].includes(v)
    }
  },
  template: /* html */ `
    <nav class="topnav">
      <a href="index.html" class="brand">
        <img src="assets/sitta.png" alt="SITTA" />
        <span>SITTA Praktik 3</span>
      </a>
      <div class="topnav-links">
        <a href="index.html"   :class="{ active: aktif === 'beranda'  }"><i class="fa-solid fa-house"></i> Beranda</a>
        <a href="stok.html"    :class="{ active: aktif === 'stok'     }"><i class="fa-solid fa-box"></i> Stok Bahan Ajar</a>
        <a href="tracking.html":class="{ active: aktif === 'tracking' }"><i class="fa-solid fa-truck"></i> Tracking DO</a>
      </div>
    </nav>
  `
};
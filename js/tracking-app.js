// =============================================================
// Tugas Praktik 3 — Halaman Tracking DO
// Mendemonstrasikan: AppNavbar + TrackingTimeline (komponen),
// $filters (rupiah, tanggalPanjang, upper), v-for name-based
// index (daftarPerStatus), keyboard handler via window (Esc reset),
// 2 watcher aktif, v-if/v-else-if/v-else/v-show, v-bind.
// =============================================================

const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      database:            trackingDB,
      query:               "",
      sudahMencari:        false,
      hasil:               null,
      panelRiwayatTerbuka: true,
      riwayatPencarian:    JSON.parse(localStorage.getItem("riwayatDO") || "[]"),
      stepList:            ["Diproses", "Dalam Perjalanan", "Diterima"]
    };
  },

  // ── Indikator 4: Computed Property ──────────────────────────
  computed: {
    // Validasi format DO via regex
    isQueryValid() {
      return /^DO\d{4}-\d{4}$/i.test(this.query.trim());
    },

    // Index tahapan aktif berdasar status DO
    stepAktifIndex() {
      if (!this.hasil) return -1;
      const s = (this.hasil.status || "").toLowerCase();
      if (s.includes("diterima"))                            return 2;
      if (s.includes("perjalanan") || s.includes("dikirim")) return 1;
      return 0;
    },

    // Riwayat perjalanan dibalik (terbaru di atas)
    perjalananTerbalik() {
      if (!this.hasil) return [];
      return [...this.hasil.perjalanan].reverse();
    },

    // Indikator 6 — v-for NAME-BASED index:
    // kelompokkan semua DO berdasar status → { "Diproses": [...], ... }
    daftarPerStatus() {
      const peta = { Diproses: [], "Dalam Perjalanan": [], Diterima: [] };
      Object.values(this.database).forEach((d) => {
        if (peta[d.status]) peta[d.status].push(d);
      });
      return peta;
    }
  },

  // ── Indikator 4: Methods ─────────────────────────────────────
  methods: {
    cari() {
      this.sudahMencari = true;
      const key  = this.query.trim().toUpperCase();
      if (!this.isQueryValid) {
        this.hasil = false;
        return;
      }
      const data = this.database[key];
      this.hasil = data ? { ...data } : false;
    },
    reset() {
      this.query        = "";
      this.hasil        = null;
      this.sudahMencari = false;
    },
    tandaiSelesai() {
      if (!this.hasil) return;
      this.hasil.status = "Diterima";
      this.hasil.perjalanan = [
        ...this.hasil.perjalanan,
        {
          waktu:      new Date().toLocaleString("id-ID"),
          keterangan: "Ditandai diterima manual oleh petugas"
        }
      ];
    },
    pakaiRiwayat(no) {
      this.query = no;
      this.cari();
    },
    hapusRiwayat() {
      this.riwayatPencarian = [];
      localStorage.removeItem("riwayatDO");
    },

    // ── FIX: Keyboard handler via window — Esc untuk reset ──────
    // Dipasang di window sehingga selalu aktif tanpa perlu fokus div
    handleKeyboard(e) {
      if (e.key === "Escape") this.reset();
    }
  },

  // ── Lifecycle hooks ──────────────────────────────────────────
  mounted() {
    window.addEventListener("keydown", this.handleKeyboard);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeyboard);
  },

  // ── Indikator 5: WATCHERS (2 watcher aktif) ──────────────────
  watch: {
    // Watcher 1: pantau perubahan query
    // → auto-cari jika format valid; reset state jika dikosongkan
    query(nilaiBaru) {
      if (!nilaiBaru.trim()) {
        this.hasil        = null;
        this.sudahMencari = false;
        return;
      }
      // Auto-cari saat format sudah lengkap (tanpa harus tekan Enter)
      if (/^DO\d{4}-\d{4}$/i.test(nilaiBaru.trim())) {
        this.cari();
      }
    },

    // Watcher 2: pantau hasil pencarian
    // → simpan ke riwayat (max 5) jika berhasil menemukan DO
    hasil(nilaiBaru) {
      if (nilaiBaru && typeof nilaiBaru === "object") {
        const no = nilaiBaru.nomorDO;
        if (!this.riwayatPencarian.find((r) => r.nomorDO === no)) {
          this.riwayatPencarian.unshift({
            nomorDO: no,
            nama:    nilaiBaru.nama,
            waktu:   new Date().toLocaleString("id-ID")
          });
          this.riwayatPencarian = this.riwayatPencarian.slice(0, 5);
          localStorage.setItem("riwayatDO", JSON.stringify(this.riwayatPencarian));
        }
      }
    }
  }
});

// Indikator 7: filter global
app.config.globalProperties.$filters = SittaFilters;

// Indikator 1 & 8: custom element
app.component("app-navbar",        AppNavbar);
app.component("tracking-timeline", TrackingTimeline);

app.mount("#app");

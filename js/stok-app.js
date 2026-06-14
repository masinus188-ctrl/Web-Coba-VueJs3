// =============================================================
// Tugas Praktik 3 — Halaman Stok Bahan Ajar
// Indikator yang diterapkan di file ini:
//  1. Organisasi Vue Component + Template (AppNavbar, StokRingkasan,
//     StokCard, ModalDetail diregistrasi sebagai custom element).
//  2. Display data: mustaches, v-text, v-html.
//  3. Conditional: v-if / v-else-if / v-else / v-show.
//  4. Data binding: v-bind (:class, :disabled), v-model, computed, methods.
//  5. Watcher: 4 watcher (query, filterUpbjj, form.qty, stok).
//  6. v-for: zero-based (stokTampil) & name-based index (statistikPerUpbjj).
//  7. Filter: $filters.rupiah, $filters.upper, $filters.tanggalPanjang.
//  8. Custom element + Property Template via komponen + props.
//  + Event handler mouse (@click) & keyboard via window.addEventListener
//    (Ctrl+K fokus pencarian, Esc tutup modal) — reliabel tanpa tabindex.
// =============================================================

const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      upbjjList,
      kategoriList,
      stok: JSON.parse(JSON.stringify(stokAwal)),

      query:              "",
      filterUpbjj:        "Semua",
      filterKategori:     "Semua",
      sortBy:             "judul",
      panelFilterTerbuka: false,

      // Modal detail
      modalShow: false,
      modalItem: null,

      // Tanggal hari ini (JS Date methods)
      hariIni: new Date(),

      form: {
        kode:        "",
        judul:       "",
        kategori:    "MK Wajib",
        upbjj:       "Jakarta",
        lokasiRak:   "",
        harga:       0,
        qty:         0,
        safety:      10,
        catatanHTML: ""
      },
      formError:   "",
      pesanInfo:   "",
      pesanKosong: ""
    };
  },

  // ── Indikator 4: Computed Property ──────────────────────────
  computed: {
    stokTampil() {
      const q = this.query.trim().toLowerCase();
      let hasil = this.stok.filter((item) => {
        const cocokQuery =
          !q ||
          item.judul.toLowerCase().includes(q) ||
          item.kode.toLowerCase().includes(q);
        const cocokUpbjj =
          this.filterUpbjj === "Semua" || item.upbjj === this.filterUpbjj;
        const cocokKategori =
          this.filterKategori === "Semua" || item.kategori === this.filterKategori;
        return cocokQuery && cocokUpbjj && cocokKategori;
      });
      hasil.sort((a, b) => {
        if (this.sortBy === "qty")   return b.qty   - a.qty;
        if (this.sortBy === "harga") return b.harga - a.harga;
        return a.judul.localeCompare(b.judul);
      });
      return hasil;
    },

    totalNilaiStok() {
      return this.stok.reduce((t, it) => t + it.qty * it.harga, 0);
    },
    jumlahMenipis() {
      return this.stok.filter((it) => it.qty > 0 && it.qty < it.safety).length;
    },
    jumlahHabis() {
      return this.stok.filter((it) => it.qty === 0).length;
    },

    // Indikator 6 — v-for NAME-BASED index:
    // objek { UPBJJ: jumlahItem } untuk ditampilkan di template
    statistikPerUpbjj() {
      const peta = {};
      this.upbjjList.forEach((u) => (peta[u] = 0));
      this.stok.forEach((it) => {
        if (peta[it.upbjj] !== undefined) peta[it.upbjj]++;
      });
      return peta;
    },

    formIsValid() {
      const f = this.form;
      return (
        f.kode.trim().length   >= 3 &&
        f.judul.trim().length  >= 3 &&
        Number(f.qty)   >= 0  &&
        Number(f.harga)  > 0  &&
        f.lokasiRak.trim().length > 0
      );
    },

    // Tanggal hari ini sudah diformat via filter
    tanggalIni() {
      return this.$filters.tanggalPanjang(this.hariIni);
    }
  },

  // ── Indikator 4: Methods ─────────────────────────────────────
  methods: {
    togglePanelFilter() {
      this.panelFilterTerbuka = !this.panelFilterTerbuka;
    },
    resetFilter() {
      this.query          = "";
      this.filterUpbjj    = "Semua";
      this.filterKategori = "Semua";
      this.sortBy         = "judul";
    },
    resetForm() {
      this.form = {
        kode: "", judul: "", kategori: "MK Wajib", upbjj: "Jakarta",
        lokasiRak: "", harga: 0, qty: 0, safety: 10, catatanHTML: ""
      };
      this.formError = "";
    },
    tambahStok() {
      if (!this.formIsValid) {
        this.formError =
          "Mohon lengkapi data: kode & judul min 3 karakter, harga > 0, lokasi rak wajib diisi.";
        return;
      }
      const kodeBaru = this.form.kode.trim().toUpperCase();
      if (this.stok.some((s) => s.kode.toUpperCase() === kodeBaru)) {
        this.formError = "Kode bahan ajar sudah terdaftar.";
        return;
      }
      this.stok.unshift({
        ...this.form,
        kode:      kodeBaru,
        judul:     this.form.judul.trim(),
        lokasiRak: this.form.lokasiRak.trim(),
        harga:     Number(this.form.harga),
        qty:       Number(this.form.qty),
        safety:    Number(this.form.safety),
        cover:     ""
      });
      this.pesanInfo = `Bahan ajar "${this.form.judul}" berhasil ditambahkan.`;
      this.resetForm();
      setTimeout(() => (this.pesanInfo = ""), 3000);
    },
    hapusStok(kode) {
      if (!confirm("Hapus bahan ajar ini?")) return;
      this.stok = this.stok.filter((s) => s.kode !== kode);
    },
    tambahQty(item, delta) {
      const baru = item.qty + delta;
      if (baru < 0) return;
      item.qty = baru;
    },

    // ── Modal handlers ──────────────────────────────────────────
    bukaDetail(item) {
      this.modalItem = item;
      this.modalShow = true;
    },
    tutupDetail() {
      this.modalShow = false;
    },

    // ── FIX: Keyboard handler via window (reliabel, tidak bergantung focus div) ──
    // Menangani Ctrl+K (fokus pencarian) & Esc (tutup modal)
    handleKeyboard(e) {
      // Ctrl+K / Cmd+K → fokus input pencarian
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (this.$refs.inputCari) this.$refs.inputCari.focus();
      }
      // Escape → tutup modal (jika sedang terbuka)
      if (e.key === "Escape" && this.modalShow) {
        this.tutupDetail();
      }
    }
  },

  // ── Lifecycle hooks ──────────────────────────────────────────
  mounted() {
    // Pasang keyboard shortcut global ke window (bukan div — supaya selalu aktif)
    window.addEventListener("keydown", this.handleKeyboard);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeyboard);
  },

  // ── Indikator 5: WATCHERS (4 watcher aktif) ──────────────────
  watch: {
    // Watcher 1: pantau query pencarian
    query(nilaiBaru) {
      if (nilaiBaru.trim() && this.stokTampil.length === 0) {
        this.pesanKosong = `Tidak ditemukan hasil untuk "${nilaiBaru}".`;
      } else {
        this.pesanKosong = "";
      }
    },

    // Watcher 2: pantau perubahan filter UPBJJ → reset query
    filterUpbjj(nilaiBaru, nilaiLama) {
      if (nilaiBaru !== nilaiLama && this.query) {
        this.query     = "";
        this.pesanInfo = `Pencarian direset karena UPBJJ berubah ke "${nilaiBaru}".`;
        setTimeout(() => (this.pesanInfo = ""), 2500);
      }
    },

    // Watcher 3: pantau field qty di form (cegah nilai negatif)
    "form.qty"(nilaiBaru) {
      if (Number(nilaiBaru) < 0) {
        this.form.qty  = 0;
        this.formError = "Jumlah stok tidak boleh negatif.";
      } else {
        if (this.formError === "Jumlah stok tidak boleh negatif.") this.formError = "";
      }
    },

    // Watcher 4: pantau array stok — tutup modal otomatis jika item dihapus
    stok(nilai) {
      if (
        this.modalShow &&
        this.modalItem &&
        !nilai.find((s) => s.kode === this.modalItem.kode)
      ) {
        this.tutupDetail();
      }
    }
  }
});

// Indikator 7: registrasi filter global (Vue 3 — via globalProperties)
app.config.globalProperties.$filters = SittaFilters;

// Indikator 1 & 8: registrasi komponen sebagai custom element
app.component("app-navbar",     AppNavbar);
app.component("stok-ringkasan", StokRingkasan);
app.component("stok-card",      StokCard);
app.component("modal-detail",   ModalDetail);

app.mount("#app");

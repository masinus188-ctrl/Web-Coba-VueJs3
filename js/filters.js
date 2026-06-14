// =============================================================
// Tugas Praktik 3 — Indikator 7: Filter (formatting data teks)
// -------------------------------------------------------------
// Vue 3 menghapus syntax `{{ value | filter }}`. Pola pengganti
// yang dianjurkan resmi: register fungsi formatter sebagai
// global property `$filters`, lalu panggil di template sebagai
// `{{ $filters.rupiah(nilai) }}`.
// =============================================================

const SittaFilters = {
  // Format Rupiah
  rupiah(n) {
    const angka = Number(n || 0);
    return "Rp " + angka.toLocaleString("id-ID");
  },

  // UPPERCASE
  upper(s) {
    return String(s ?? "").toUpperCase();
  },

  // Capitalize tiap kata
  kapital(s) {
    return String(s ?? "")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  },

  // Potong teks panjang + ellipsis
  potong(s, max = 40) {
    const t = String(s ?? "");
    return t.length > max ? t.slice(0, max - 1) + "…" : t;
  },

  // Tanggal panjang (memakai JS Date methods — referensi w3schools)
  tanggalPanjang(input) {
    if (!input) return "-";
    const d = new Date(input);
    if (isNaN(d.getTime())) return String(input);
    const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const bulan = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    return `${hari[d.getDay()]}, ${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
  },

  // Jam:Menit
  jam(input) {
    if (!input) return "";
    const d = new Date(input);
    if (isNaN(d.getTime())) return "";
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  },

  // Plural sederhana ID
  plural(n, satuan) {
    const x = Number(n || 0);
    return `${x} ${satuan}${x > 1 ? "" : ""}`; // bahasa Indonesia tidak pakai 's'
  }
};

// Helper agar bisa dipakai global: app.config.globalProperties.$filters = SittaFilters
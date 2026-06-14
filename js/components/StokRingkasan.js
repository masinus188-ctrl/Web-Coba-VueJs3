// Komponen ringkasan stok — menerima props (Property Template)
const StokRingkasan = {
  name: "StokRingkasan",
  props: {
    total:    { type: Number, required: true },
    menipis:  { type: Number, required: true },
    habis:    { type: Number, required: true },
    nilai:    { type: Number, required: true }
  },
  template: /* html */ `
    <section class="ringkasan">
      <div class="ringkasan-item">
        <span class="ringkasan-label">Total Item</span>
        <span class="ringkasan-nilai">{{ total }}</span>
      </div>
      <div class="ringkasan-item" :class="{ warn: menipis > 0 }">
        <span class="ringkasan-label">Menipis</span>
        <span class="ringkasan-nilai">{{ menipis }}</span>
      </div>
      <div class="ringkasan-item" :class="{ danger: habis > 0 }">
        <span class="ringkasan-label">Habis</span>
        <span class="ringkasan-nilai">{{ habis }}</span>
      </div>
      <div class="ringkasan-item">
        <span class="ringkasan-label">Nilai Stok</span>
        <span class="ringkasan-nilai">{{ $filters.rupiah(nilai) }}</span>
      </div>
    </section>
  `
};
// Komponen Modal Popup — Indikator 8 (custom element + property template)
// Pola modal mengacu w3schools howto_css_modals + popup_form.
// Keyboard: tombol Esc menutup modal (@keyup.esc di parent).
const ModalDetail = {
  name: "ModalDetail",
  props: {
    show: { type: Boolean, default: false },
    item: { type: Object, default: null }
  },
  emits: ["close"],
  template: /* html */ `
    <transition name="modal">
      <div v-if="show" class="modal-overlay" @click.self="$emit('close')" role="dialog" aria-modal="true">
        <div class="modal-box">
          <header class="modal-head">
            <h2>Detail Bahan Ajar</h2>
            <button class="modal-close" @click="$emit('close')" aria-label="Tutup">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </header>
          <div class="modal-body" v-if="item">
            <div class="modal-cover">
              <img v-if="item.cover" :src="'assets/' + item.cover" :alt="item.judul" />
              <i v-else class="fa-solid fa-book fa-3x"></i>
            </div>
            <div class="modal-info">
              <h3>{{ item.judul }}</h3>
              <table class="modal-table">
                <tbody>
                  <tr><th>Kode</th><td>{{ $filters.upper(item.kode) }}</td></tr>
                  <tr><th>Kategori</th><td>{{ item.kategori }}</td></tr>
                  <tr><th>UPBJJ</th><td>{{ item.upbjj }}</td></tr>
                  <tr><th>Lokasi Rak</th><td>{{ item.lokasiRak }}</td></tr>
                  <tr><th>Harga</th><td>{{ $filters.rupiah(item.harga) }}</td></tr>
                  <tr><th>Jumlah Stok</th><td>{{ item.qty }}</td></tr>
                  <tr><th>Safety Stock</th><td>{{ item.safety }}</td></tr>
                  <tr><th>Nilai Total</th><td>{{ $filters.rupiah(item.qty * item.harga) }}</td></tr>
                  <tr><th>Catatan</th><td><span v-html="item.catatanHTML"></span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <footer class="modal-foot">
            <small><kbd>Esc</kbd> untuk menutup</small>
            <button class="btn btn-primary" @click="$emit('close')">Tutup</button>
          </footer>
        </div>
      </div>
    </transition>
  `
};
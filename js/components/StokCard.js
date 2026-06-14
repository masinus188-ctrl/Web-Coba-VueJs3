// Komponen card bahan ajar — Property Template + emit events ke parent
const StokCard = {
  name: "StokCard",
  props: {
    item: { type: Object, required: true }
  },
  emits: ["tambah", "kurang", "hapus", "detail"],
  computed: {
    status() {
      if (this.item.qty === 0) return "habis";
      if (this.item.qty < this.item.safety) return "menipis";
      return "aman";
    }
  },
  template: /* html */ `
    <article class="card-stok">
      <div class="card-cover" @click="$emit('detail', item)" style="cursor:pointer">
        <img v-if="item.cover" :src="'assets/' + item.cover" :alt="item.judul" />
        <i v-else class="fa-solid fa-book fa-3x"></i>
      </div>
      <div class="card-body">
        <h3>{{ item.judul }}</h3>
        <div class="card-meta">
          <span class="kode">{{ $filters.upper(item.kode) }}</span>
          <span
            class="badge"
            :class="{
              'badge-danger':  status === 'habis',
              'badge-warning': status === 'menipis',
              'badge-success': status === 'aman'
            }"
          >
            <template v-if="status === 'habis'">Habis</template>
            <template v-else-if="status === 'menipis'">Menipis ({{ item.qty }})</template>
            <template v-else>Aman ({{ item.qty }})</template>
          </span>
        </div>
        <div class="card-info">
          <div><strong>Kategori:</strong> {{ item.kategori }}</div>
          <div><strong>UPBJJ:</strong> {{ item.upbjj }} &middot; Rak {{ item.lokasiRak }}</div>
          <div><strong>Harga:</strong> {{ $filters.rupiah(item.harga) }}</div>
          <div><strong>Safety stock:</strong> {{ item.safety }}</div>
          <div class="catatan"><em>Catatan:</em> <span v-html="item.catatanHTML"></span></div>
        </div>
        <div class="card-actions">
          <button class="btn btn-sm"            @click="$emit('detail', item)" title="Detail"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn btn-sm"            @click="$emit('tambah', item)" title="Tambah Qty"><i class="fa-solid fa-plus"></i></button>
          <button class="btn btn-sm"            @click="$emit('kurang', item)" :disabled="item.qty === 0" title="Kurangi Qty"><i class="fa-solid fa-minus"></i></button>
          <button class="btn btn-sm btn-danger" @click="$emit('hapus',  item.kode)" title="Hapus"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    </article>
  `
};
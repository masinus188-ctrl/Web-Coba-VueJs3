// Komponen timeline progress DO (Property Template + v-for + v-if/v-else-if/v-else)
const TrackingTimeline = {
  name: "TrackingTimeline",
  props: {
    steps:      { type: Array,  required: true },
    aktifIndex: { type: Number, required: true }
  },
  computed: {
    persen() {
      if (this.aktifIndex < 0) return 0;
      return ((this.aktifIndex + 1) / this.steps.length) * 100;
    }
  },
  template: /* html */ `
    <div class="progress-wrap">
      <div class="progress-steps">
        <div
          v-for="(step, idx) in steps"
          :key="step"
          class="step"
          :class="{ active: idx <= aktifIndex, done: idx < aktifIndex }"
        >
          <div class="step-icon">
            <i v-if="idx === 0"        class="fa-solid fa-box"></i>
            <i v-else-if="idx === 1"   class="fa-solid fa-truck"></i>
            <i v-else                  class="fa-solid fa-house-circle-check"></i>
          </div>
          <div class="step-label">{{ step }}</div>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" :style="{ width: persen + '%' }"></div>
      </div>
    </div>
  `
};
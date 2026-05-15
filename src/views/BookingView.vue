<template>
  <div v-if="hospital && department && doctor" class="page booking-page">
    <!-- Header -->
    <div class="booking-header">
      <button class="back-btn white-back" @click="$router.back()">← Orqaga</button>
      <h2 class="header-title">Joyni bron qilish</h2>
    </div>

    <!-- Progress -->
    <div class="progress-bar">
      <div
          v-for="(step, i) in steps"
          :key="i"
          :class="{ active: currentStep === i, done: currentStep > i }"
          class="progress-step"
      >
        <div class="step-dot">{{ currentStep > i ? '✓' : i + 1 }}</div>
        <span class="step-label">{{ step }}</span>
      </div>
    </div>

    <!-- Step 1: Doctor & Bed type -->
    <div v-if="currentStep === 0" class="section slide-up">
      <div class="selected-info-card">
        <div class="doc-avatar-lg">{{ doctor.avatar }}</div>
        <div>
          <p class="selected-doc-name">{{ doctor.name }}</p>
          <p class="selected-doc-spec">{{ doctor.specialization }}</p>
          <p class="selected-dept">{{ department.name }} · {{ hospital.name }}</p>
        </div>
      </div>

      <div class="divider"></div>

      <h3 style="margin-bottom: 12px">Palata turini tanlang</h3>
      <div class="bed-options">
        <div
            v-for="bt in bedOptions"
            :key="bt.type"
            :class="{ selected: selectedBedType === bt.type }"
            class="bed-option"
            @click="selectedBedType = bt.type"
        >
          <div class="bed-opt-icon">{{ bt.icon }}</div>
          <div class="bed-opt-info">
            <p class="bed-opt-name">{{ bt.name }}</p>
            <p class="bed-opt-price">{{ bt.price }}</p>
            <p class="bed-opt-desc">{{ bt.desc }}</p>
          </div>
          <div :class="{ active: selectedBedType === bt.type }" class="radio-dot"></div>
        </div>
      </div>

      <button class="btn btn-primary btn-full" style="margin-top: 20px" @click="nextStep">
        Davom etish →
      </button>
    </div>

    <!-- Step 2: Date & Time -->
    <div v-if="currentStep === 1" class="section slide-up">
      <h3 style="margin-bottom: 14px">Sana tanlang</h3>

      <div class="date-scroll scroll-row" style="margin-bottom: 20px">
        <div
            v-for="date in availableDates"
            :key="date.value"
            :class="{ active: selectedDate === date.value }"
            class="date-chip"
            @click="selectedDate = date.value"
        >
          <span class="date-day">{{ date.dayName }}</span>
          <span class="date-num">{{ date.dayNum }}</span>
          <span class="date-month">{{ date.month }}</span>
        </div>
      </div>

      <div v-if="selectedDate">
        <h3 style="margin-bottom: 12px">Vaqt tanlang</h3>
        <div v-if="timeSlots.length > 0" class="time-grid">
          <button
              v-for="slot in timeSlots"
              :key="slot.time"
              :class="{
              active: selectedTime === slot.time,
              unavailable: !slot.available
            }"
              :disabled="!slot.available"
              class="time-slot"
              @click="selectedTime = slot.time"
          >
            {{ slot.time }}
            <span v-if="!slot.available" class="slot-status">Band</span>
          </button>
        </div>
        <div v-else class="empty-state" style="padding: 30px">
          <p>Bu sana uchun bo'sh vaqt yo'q</p>
        </div>
      </div>

      <div v-else class="no-date-msg">
        <p>Yuqoridan sana tanlang 👆</p>
      </div>

      <div class="step-btns">
        <button class="btn btn-secondary" @click="currentStep--">← Orqaga</button>
        <button
            :disabled="!selectedDate || !selectedTime"
            class="btn btn-primary"
            @click="nextStep"
        >Davom etish →
        </button>
      </div>
    </div>

    <!-- Step 3: Patient info -->
    <div v-if="currentStep === 2" class="section slide-up">
      <h3 style="margin-bottom: 16px">Bemor ma'lumotlari</h3>

      <div class="form-stack">
        <div class="input-group">
          <label class="input-label">To'liq ism *</label>
          <input v-model="form.patientName" class="input" placeholder="Familiya Ism Sharif"/>
        </div>

        <div class="input-group">
          <label class="input-label">Telefon raqam *</label>
          <input v-model="form.patientPhone" class="input" placeholder="+998 90 123 45 67" type="tel"/>
        </div>

        <div class="input-group">
          <label class="input-label">Yosh *</label>
          <input v-model.number="form.patientAge" class="input" max="120" min="1" placeholder="Yoshingizni kiriting"
                 type="number"/>
        </div>

        <div class="input-group">
          <label class="input-label">Qo'shimcha ma'lumot (ixtiyoriy)</label>
          <textarea v-model="form.notes" class="input" placeholder="Kasallik tarixi, alergiyalar..." rows="3"
                    style="resize: none"></textarea>
        </div>
      </div>

      <!-- Summary -->
      <div class="booking-summary">
        <h3 style="margin-bottom: 12px">Bron xulosasi</h3>
        <div class="summary-row"><span>Kasalxona</span><span>{{ hospital.name }}</span></div>
        <div class="summary-row"><span>Bo'lim</span><span>{{ department.name }}</span></div>
        <div class="summary-row"><span>Shifokor</span><span>{{ doctor.name }}</span></div>
        <div class="summary-row"><span>Palata turi</span><span>{{ selectedBedLabel }}</span></div>
        <div class="summary-row"><span>Sana</span><span>{{ formatDate(selectedDate) }}</span></div>
        <div class="summary-row highlight"><span>Vaqt</span><span>🕐 {{ selectedTime }}</span></div>
      </div>

      <div class="step-btns">
        <button class="btn btn-secondary" @click="currentStep--">← Orqaga</button>
        <button
            :disabled="!canSubmit"
            class="btn btn-primary"
            @click="submitBooking"
        >✓ Tasdiqlash
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {hospitals} from '../data/hospitals'
import {useBookingStore} from '../stores/booking'
import type {BedType} from '../types'

const route = useRoute()
const router = useRouter()
const store = useBookingStore()

const hospital = hospitals.find(h => h.id === route.params.hospitalId)
const department = hospital?.departments.find(d => d.id === route.params.departmentId)
const doctor = department?.doctors.find(d => d.id === route.params.doctorId)

const steps = ['Palata', 'Vaqt', 'Ma\'lumot']
const currentStep = ref(0)

const selectedBedType = ref<BedType>('standard')
const selectedDate = ref('')
const selectedTime = ref('')

const form = ref({
  patientName: store.user?.name || '',
  patientPhone: store.user?.phone || '',
  patientAge: 0,
  notes: ''
})

const bedOptions = [
  {
    type: 'standard' as BedType,
    icon: '🛏️',
    name: 'Standart palata',
    price: '150,000 so\'m/kun',
    desc: '2-4 kishilik, asosiy jihozlar'
  },
  {
    type: 'vip' as BedType,
    icon: '🌟',
    name: 'VIP palata',
    price: '450,000 so\'m/kun',
    desc: '1 kishilik, alohida hammon va TV'
  },
  {
    type: 'intensive' as BedType,
    icon: '⚕️',
    name: 'Kuzatuv palatasi',
    price: '300,000 so\'m/kun',
    desc: 'Tibbiy kuzatuv ostida'
  },
]

const selectedBedLabel = computed(() =>
    bedOptions.find(b => b.type === selectedBedType.value)?.name || ''
)

// Generate next 7 available days from doctor's schedule
const availableDates = computed(() => {
  if (!doctor) return []
  const daysMap: Record<string, string[]> = {}
  doctor.schedule.forEach(s => {
    daysMap[s.day] = s.slots.filter(sl => sl.available).map(sl => sl.time)
  })
  return doctor.schedule.map(s => {
    const d = new Date(s.day)
    return {
      value: s.day,
      dayName: d.toLocaleDateString('uz-UZ', {weekday: 'short'}),
      dayNum: d.getDate().toString(),
      month: d.toLocaleDateString('uz-UZ', {month: 'short'}),
      hasSlots: s.slots.some(sl => sl.available)
    }
  }).filter(d => d.hasSlots)
})

const timeSlots = computed(() => {
  if (!selectedDate.value || !doctor) return []
  const day = doctor.schedule.find(s => s.day === selectedDate.value)
  return day?.slots || []
})

function nextStep() {
  selectedTime.value = ''
  if (currentStep.value === 1) selectedDate.value = ''
  currentStep.value++
}

const canSubmit = computed(() =>
    form.value.patientName.trim() &&
    form.value.patientPhone.trim() &&
    form.value.patientAge > 0
)

function submitBooking() {
  if (!hospital || !department || !doctor || !canSubmit.value) return

  const booking = store.createBooking({
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    departmentId: department.id,
    departmentName: department.name,
    doctorId: doctor.id,
    doctorName: doctor.name,
    patientName: form.value.patientName,
    patientPhone: form.value.patientPhone,
    patientAge: form.value.patientAge,
    date: selectedDate.value,
    time: selectedTime.value,
    bedType: selectedBedType.value,
    notes: form.value.notes
  })

  router.replace('/booking-success/' + booking.id)
}

function formatDate(dateStr: string) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('uz-UZ', {day: 'numeric', month: 'long', year: 'numeric'})
}
</script>

<style scoped>
.booking-header {
  background: linear-gradient(135deg, #0057FF, #003DB5);
  padding: 48px 20px 20px;
  color: white;
}

.white-back {
  color: rgba(255, 255, 255, 0.9) !important;
  margin-bottom: 8px;
}

.header-title {
  color: white;
  font-size: 22px;
  font-weight: 800;
}

/* Progress */
.progress-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 16px 20px;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  position: relative;
  flex: 1;
}

.progress-step::before {
  content: '';
  position: absolute;
  top: 14px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: var(--border);
  z-index: 0;
}

.progress-step:last-child::before {
  display: none;
}

.step-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--border);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  z-index: 1;
  transition: all 0.3s;
}

.progress-step.active .step-dot {
  background: var(--primary);
  color: white;
  box-shadow: 0 0 0 4px var(--primary-light);
}

.progress-step.done .step-dot {
  background: var(--accent);
  color: white;
}

.step-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
}

.progress-step.active .step-label {
  color: var(--primary);
}

.progress-step.done .step-label {
  color: var(--accent);
}

/* Selected doctor card */
.selected-info-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: var(--primary-light);
  border-radius: var(--radius-md);
  border: 1.5px solid rgba(0, 87, 255, 0.15);
  margin-bottom: 16px;
}

.doc-avatar-lg {
  width: 52px;
  height: 52px;
  background: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
}

.selected-doc-name {
  font-size: 16px;
  font-weight: 700;
}

.selected-doc-spec {
  font-size: 13px;
  color: var(--primary);
  font-weight: 600;
}

.selected-dept {
  font-size: 12px;
  color: var(--text-secondary);
}

/* Bed options */
.bed-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bed-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
}

.bed-option.selected {
  border-color: var(--primary);
  background: var(--primary-light);
}

.bed-opt-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.bed-opt-info {
  flex: 1;
}

.bed-opt-name {
  font-size: 15px;
  font-weight: 600;
}

.bed-opt-price {
  font-size: 13px;
  color: var(--primary);
  font-weight: 600;
}

.bed-opt-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.radio-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--border);
  transition: all 0.2s;
  flex-shrink: 0;
}

.radio-dot.active {
  border-color: var(--primary);
  background: var(--primary);
  box-shadow: inset 0 0 0 4px white;
}

/* Date chips */
.date-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 14px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
  min-width: 58px;
}

.date-chip.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.date-day {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.7;
  text-transform: uppercase;
}

.date-num {
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}

.date-month {
  font-size: 11px;
  opacity: 0.7;
}

/* Time grid */
.time-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.time-slot {
  padding: 12px 8px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono), sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.time-slot:active {
  transform: scale(0.96);
}

.time-slot.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.time-slot.unavailable {
  background: var(--bg-input);
  border-color: transparent;
  color: var(--text-muted);
  cursor: not-allowed;
}

.slot-status {
  font-size: 10px;
  font-family: var(--font) sans-serif;
  opacity: 0.6;
}

.no-date-msg {
  text-align: center;
  color: var(--text-muted);
  padding: 30px;
  font-size: 14px;
}

/* Form */
.form-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

/* Summary */
.booking-summary {
  background: var(--bg-input);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  font-size: 14px;
  border-bottom: 1px solid var(--border);
}

.summary-row:last-child {
  border-bottom: none;
}

.summary-row span:first-child {
  color: var(--text-secondary);
}

.summary-row span:last-child {
  font-weight: 600;
  max-width: 200px;
  text-align: right;
  font-size: 13px;
}

.summary-row.highlight span:last-child {
  color: var(--primary);
  font-size: 15px;
}

/* Step buttons */
.step-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 8px;
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
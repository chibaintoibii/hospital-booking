<template>
  <div class="success-page">
    <div class="success-content">
      <div class="success-anim">
        <div class="check-circle">✓</div>
      </div>

      <h1 class="success-title">Bron tasdiqlandi!</h1>
      <p class="success-sub">Sizning joyingiz muvaffaqiyatli band qilindi</p>

      <div v-if="booking" class="booking-card slide-up">
        <div class="bk-id">
          <span class="bk-id-label">Bron raqami</span>
          <span class="bk-id-val">{{ booking.id.toUpperCase() }}</span>
        </div>

        <div class="divider"></div>

        <div class="bk-row">
          <span class="bk-label">🏥 Kasalxona</span>
          <span class="bk-val">{{ booking.hospitalName }}</span>
        </div>
        <div class="bk-row">
          <span class="bk-label">🏢 Bo'lim</span>
          <span class="bk-val">{{ booking.departmentName }}</span>
        </div>
        <div class="bk-row">
          <span class="bk-label">👨‍⚕️ Shifokor</span>
          <span class="bk-val">{{ booking.doctorName }}</span>
        </div>
        <div class="bk-row">
          <span class="bk-label">📅 Sana</span>
          <span class="bk-val">{{ formatDate(booking.date) }}</span>
        </div>
        <div class="bk-row highlight">
          <span class="bk-label">🕐 Vaqt</span>
          <span class="bk-val">{{ booking.time }}</span>
        </div>
        <div class="bk-row">
          <span class="bk-label">🛏️ Palata</span>
          <span class="bk-val">{{ bedTypeLabel(booking.bedType) }}</span>
        </div>
        <div class="bk-row">
          <span class="bk-label">👤 Bemor</span>
          <span class="bk-val">{{ booking.patientName }}</span>
        </div>

        <div class="divider"></div>

        <div class="status-row">
          <span class="badge badge-success">✓ Tasdiqlangan</span>
          <span class="bk-time">{{ formatTime(booking.createdAt) }}</span>
        </div>
      </div>

      <div class="action-btns">
        <button class="btn btn-primary btn-full" @click="$router.push('/my-bookings')">
          📋 Bronlarimni ko'rish
        </button>
        <button class="btn btn-secondary btn-full" @click="$router.push('/')">
          🏠 Bosh sahifaga qaytish
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {useBookingStore} from '../stores/booking'
import type {BedType} from '../types'

const route = useRoute()
const store = useBookingStore()

const booking = computed(() =>
    store.bookings.find(b => b.id === route.params.bookingId)
)

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('uz-UZ', {day: 'numeric', month: 'long', year: 'numeric'})
}

function formatTime(isoStr: string) {
  const d = new Date(isoStr)
  return d.toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'short'
  }) + ' ' + d.toLocaleTimeString('uz-UZ', {hour: '2-digit', minute: '2-digit'})
}

function bedTypeLabel(type: BedType) {
  const map = {standard: 'Standart palata', vip: 'VIP palata', intensive: 'Kuzatuv palatasi'}
  return map[type]
}
</script>

<style scoped>
.success-page {
  min-height: 100dvh;
  background: linear-gradient(160deg, #E8F4FF 0%, #F4F7FF 60%, #E8FFF6 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 50px 20px 40px;
}

.success-content {
  width: 100%;
  max-width: 390px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.success-anim {
  animation: fadeIn 0.5s ease both;
}

.check-circle {
  width: 90px;
  height: 90px;
  background: linear-gradient(135deg, var(--accent), #00A87A);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 42px;
  color: white;
  box-shadow: 0 8px 32px rgba(0, 200, 150, 0.35);
  animation: checkPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}

@keyframes checkPop {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.success-title {
  font-size: 26px;
  font-weight: 800;
  text-align: center;
  color: var(--text-primary);
}

.success-sub {
  font-size: 15px;
  color: var(--text-secondary);
  text-align: center;
  margin-top: -12px;
}

.booking-card {
  width: 100%;
  background: white;
  border-radius: var(--radius-xl);
  padding: 20px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border);
}

.bk-id {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.bk-id-label {
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 600;
  text-transform: uppercase;
}

.bk-id-val {
  font-family: var(--font-mono), sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
}

.bk-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 0;
  font-size: 14px;
  border-bottom: 1px solid var(--border);
}

.bk-row:last-of-type {
  border-bottom: none;
}

.bk-label {
  color: var(--text-secondary);
}

.bk-val {
  font-weight: 600;
  max-width: 180px;
  text-align: right;
  font-size: 13px;
}

.bk-row.highlight .bk-val {
  color: var(--primary);
  font-size: 16px;
}

.status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
}

.bk-time {
  font-size: 12px;
  color: var(--text-muted);
}

.action-btns {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
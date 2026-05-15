<template>
  <div :class="'status-' + booking.status" class="booking-card">
    <div class="bk-header">
      <div class="bk-hospital">
        <span class="bk-hosp-name">{{ booking.hospitalName }}</span>
        <span :class="statusBadge" class="badge">{{ statusLabel }}</span>
      </div>
      <p class="bk-id">{{ booking.id.toUpperCase() }}</p>
    </div>

    <div class="bk-body">
      <div class="bk-info-row">
        <span class="bi-icon">🏢</span>
        <span>{{ booking.departmentName }}</span>
      </div>
      <div class="bk-info-row">
        <span class="bi-icon">👨‍⚕️</span>
        <span>{{ booking.doctorName }}</span>
      </div>
      <div class="bk-info-row highlight">
        <span class="bi-icon">📅</span>
        <span>{{ formatDate(booking.date) }} · {{ booking.time }}</span>
      </div>
      <div class="bk-info-row">
        <span class="bi-icon">🛏️</span>
        <span>{{ bedTypeLabel }}</span>
      </div>
      <div class="bk-info-row">
        <span class="bi-icon">👤</span>
        <span>{{ booking.patientName }}</span>
      </div>
    </div>

    <div v-if="booking.status === 'confirmed'" class="bk-footer">
      <button class="btn btn-danger" style="flex:1; padding: 10px" @click="$emit('cancel', booking.id)">
        ✕ Bekor qilish
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import type {Booking} from '../types'

const props = defineProps<{ booking: Booking }>()
defineEmits(['cancel'])

const statusLabel = computed(() => {
  const map = {pending: 'Kutilmoqda', confirmed: 'Tasdiqlangan', cancelled: 'Bekor qilindi', completed: 'Tugallandi'}
  return map[props.booking.status]
})

const statusBadge = computed(() => {
  const map = {
    pending: 'badge-warning',
    confirmed: 'badge-success',
    cancelled: 'badge-danger',
    completed: 'badge-primary'
  }
  return map[props.booking.status]
})

const bedTypeLabel = computed(() => {
  const map = {standard: 'Standart palata', vip: 'VIP palata', intensive: 'Kuzatuv palatasi'}
  return map[props.booking.bedType]
})

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('uz-UZ', {day: 'numeric', month: 'long'})
}
</script>

<style scoped>
.booking-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--border);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.booking-card.status-confirmed {
  border-left: 4px solid var(--accent);
}

.booking-card.status-pending {
  border-left: 4px solid var(--warning);
}

.booking-card.status-cancelled {
  border-left: 4px solid var(--danger);
  opacity: 0.7;
}

.booking-card.status-completed {
  border-left: 4px solid var(--primary);
}

.bk-header {
  padding: 14px 14px 10px;
  border-bottom: 1px solid var(--border);
}

.bk-hospital {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.bk-hosp-name {
  font-size: 14px;
  font-weight: 700;
  flex: 1;
  margin-right: 8px;
}

.bk-id {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono), sans-serif;
}

.bk-body {
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.bk-info-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}

.bk-info-row.highlight {
  font-weight: 600;
  color: var(--primary);
  font-size: 14px;
}

.bi-icon {
  font-size: 14px;
  flex-shrink: 0;
}

.bk-footer {
  padding: 10px 14px 14px;
  display: flex;
  gap: 10px;
}
</style>
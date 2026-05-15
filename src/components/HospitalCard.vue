<template>
  <div class="hospital-card" @click="$router.push('/hospital/' + hospital.id)">
    <div class="card-left">
      <div class="hosp-emoji">{{ hospital.image }}</div>
    </div>
    <div class="card-body">
      <div class="card-header-row">
        <h3 class="hosp-name">{{ hospital.name }}</h3>
        <div class="stars">⭐ {{ hospital.rating }}</div>
      </div>
      <p class="hosp-address">📍 {{ hospital.city }}, {{ hospital.address }}</p>
      <div class="hosp-tags">
        <span v-for="spec in hospital.specializations.slice(0, 2)" :key="spec" class="chip">{{ spec }}</span>
      </div>
      <div class="hosp-footer">
        <span :class="{ 'beds-low': hospital.availableBeds < 10 }" class="beds-info">
          🛏️ {{ hospital.availableBeds }} bo'sh o'rin
        </span>
        <span class="book-btn">Bron qilish →</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {Hospital} from '../types'

defineProps<{ hospital: Hospital }>()
</script>

<style scoped>
.hospital-card {
  display: flex;
  gap: 14px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: 16px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all 0.2s;
}

.hospital-card:active {
  transform: scale(0.98);
  box-shadow: var(--shadow-md);
}

.hosp-emoji {
  width: 54px;
  height: 54px;
  background: var(--primary-light);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
}

.card-body {
  flex: 1;
  min-width: 0;
}

.card-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.hosp-name {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
  flex: 1;
  min-width: 0;
  white-space: normal;
}

.stars {
  font-size: 12px;
  white-space: nowrap;
  flex-shrink: 0;
}

.hosp-address {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.hosp-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.hosp-tags .chip {
  padding: 3px 8px;
  font-size: 11px;
  background: var(--primary-light);
  border-color: transparent;
  color: var(--primary);
}

.hosp-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.beds-info {
  font-size: 12px;
  color: var(--accent);
  font-weight: 600;
}

.beds-low {
  color: var(--warning);
}

.book-btn {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
}
</style>
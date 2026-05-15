<template>
  <div class="page">
    <div class="page-header">
      <h2>Kasalxonalar</h2>
      <div class="search-input-wrap">
        <span>🔍</span>
        <input
            v-model="search"
            class="search-input"
            placeholder="Kasalxona, shahar yoki ixtisoslik..."
        />
        <button v-if="search" @click="search = ''" class="clear-btn">✕</button>
      </div>
    </div>

    <div class="section" style="padding-bottom: 0; padding-top: 12px;">
      <div class="scroll-row">
        <button
            v-for="city in cities"
            :key="city"
            class="chip"
            :class="{ active: selectedCity === city }"
            @click="selectedCity = selectedCity === city ? '' : city"
        >
          {{ city }}
        </button>
      </div>
    </div>

    <div class="section">
      <p class="result-count" v-if="filtered.length > 0">
        {{ filtered.length }} ta natija topildi
      </p>

      <div class="hospitals-list" v-if="filtered.length > 0">
        <HospitalCard
            v-for="(h, i) in filtered"
            :key="h.id"
            :hospital="h"
            :style="{ animationDelay: i * 0.06 + 's' }"
            class="fade-in"
        />
      </div>

      <div class="empty-state" v-else>
        <div class="empty-icon">🔍</div>
        <h3>Natija topilmadi</h3>
        <p>Boshqa kalit so'z bilan urinib ko'ring</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { hospitals } from '../data/hospitals'
import HospitalCard from '../components/HospitalCard.vue'

const search = ref('')
const selectedCity = ref('')

const cities = [...new Set(hospitals.map(h => h.city))]

const filtered = computed(() => {
  let list = hospitals
  if (selectedCity.value) {
    list = list.filter(h => h.city === selectedCity.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(h =>
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.specializations.some(s => s.toLowerCase().includes(q))
    )
  }
  return list
})
</script>

<style scoped>
.page-header {
  padding: 48px 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-input);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 11px 14px;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-family: var(--font);
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
}

.search-input::placeholder { color: var(--text-muted); }

.clear-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 14px;
  padding: 0;
}

.result-count {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 14px;
}

.hospitals-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
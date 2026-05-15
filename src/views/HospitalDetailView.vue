<template>
  <div v-if="hospital" class="page">
    <!-- Hero -->
    <div class="hospital-hero">
      <button class="back-btn white-back" @click="$router.back()">← Orqaga</button>
      <div class="hero-emoji">{{ hospital.image }}</div>
      <h1 class="hero-name">{{ hospital.name }}</h1>
      <p class="hero-addr">📍 {{ hospital.city }}, {{ hospital.address }}</p>
      <div class="hero-meta">
        <span class="stars">⭐ {{ hospital.rating }}</span>
        <span class="divider-dot">·</span>
        <span>{{ hospital.workingHours }}</span>
        <span class="divider-dot">·</span>
        <span :class="hospital.availableBeds > 10 ? 'text-green' : 'text-orange'">
          🛏️ {{ hospital.availableBeds }} bo'sh
        </span>
      </div>
    </div>

    <!-- Quick info -->
    <div class="section" style="padding-top: 16px; padding-bottom: 0">
      <div class="info-cards">
        <div class="info-card">
          <div class="info-icon">📞</div>
          <div>
            <p class="info-label">Telefon</p>
            <a :href="'tel:' + hospital.phone" class="info-val">{{ hospital.phone }}</a>
          </div>
        </div>
        <div class="info-card">
          <div class="info-icon">🛏️</div>
          <div>
            <p class="info-label">Jami o'rin</p>
            <p class="info-val">{{ hospital.totalBeds }} ta</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Bed types -->
    <div class="section" style="padding-bottom: 0">
      <h2 style="margin-bottom: 12px">Palata turlari</h2>
      <div class="bed-types">
        <div v-for="bt in bedTypes" :key="bt.type" class="bed-type">
          <span class="bed-icon">{{ bt.icon }}</span>
          <div>
            <p class="bed-name">{{ bt.name }}</p>
            <p class="bed-price">{{ bt.price }}</p>
          </div>
          <span v-if="bt.available" class="badge badge-success">Bo'sh</span>
          <span v-else class="badge badge-danger">Band</span>
        </div>
      </div>
    </div>

    <!-- Departments -->
    <div class="section">
      <h2 style="margin-bottom: 14px">Bo'limlar va shifokorlar</h2>

      <div class="departments">
        <div
            v-for="dept in hospital.departments"
            :key="dept.id"
            class="dept-section"
        >
          <div class="dept-header" @click="toggleDept(dept.id)">
            <div class="dept-title">
              <span class="dept-icon">{{ dept.icon }}</span>
              <span class="dept-name">{{ dept.name }}</span>
            </div>
            <span class="dept-count">{{ dept.doctors.length }} shifokor</span>
            <span :class="{ open: openDepts.includes(dept.id) }" class="dept-arrow">›</span>
          </div>

          <div v-if="openDepts.includes(dept.id)" class="dept-doctors">
            <div
                v-for="doc in dept.doctors"
                :key="doc.id"
                class="doctor-card"
                @click="selectDoctor(dept, doc)"
            >
              <div class="doc-avatar">{{ doc.avatar }}</div>
              <div class="doc-info">
                <p class="doc-name">{{ doc.name }}</p>
                <p class="doc-spec">{{ doc.specialization }}</p>
                <p class="doc-exp">{{ doc.experience }} yillik tajriba</p>
              </div>
              <div class="doc-right">
                <div class="stars">⭐ {{ doc.rating }}</div>
                <button class="book-small-btn">Bron →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="empty-state">
    <div class="empty-icon">🏥</div>
    <h3>Topilmadi</h3>
  </div>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {hospitals} from '../data/hospitals'
import type {Department, Doctor} from '../types'

const route = useRoute()
const router = useRouter()

const hospital = hospitals.find(h => h.id === route.params.id)
const openDepts = ref<string[]>(hospital?.departments.slice(0, 1).map(d => d.id) || [])

const bedTypes = [
  {type: 'standard', icon: '🛏️', name: 'Standart palata', price: '150,000 so\'m/kun', available: true},
  {type: 'vip', icon: '🌟', name: 'VIP palata', price: '450,000 so\'m/kun', available: true},
  {type: 'intensive', icon: '⚕️', name: 'Reanimatsiya', price: 'Shifokor bilan', available: false},
]

function toggleDept(id: string) {
  const i = openDepts.value.indexOf(id)
  if (i >= 0) openDepts.value.splice(i, 1)
  else openDepts.value.push(id)
}

function selectDoctor(dept: Department, doc: Doctor) {
  router.push(`/booking/${hospital!.id}/${dept.id}/${doc.id}`)
}
</script>

<style scoped>
.hospital-hero {
  background: linear-gradient(160deg, #0057FF 0%, #003DB5 100%);
  padding: 52px 20px 24px;
  color: white;
}

.white-back {
  color: rgba(255, 255, 255, 0.9) !important;
  margin-bottom: 16px;
}

.hero-emoji {
  font-size: 48px;
  margin-bottom: 12px;
  display: block;
}

.hero-name {
  font-size: 20px;
  font-weight: 800;
  color: white;
  margin-bottom: 6px;
  line-height: 1.3;
}

.hero-addr {
  font-size: 13px;
  opacity: 0.8;
  margin-bottom: 12px;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  opacity: 0.9;
  flex-wrap: wrap;
}

.divider-dot {
  opacity: 0.5;
}

.text-green {
  color: #4ADE80;
}

.text-orange {
  color: #FBBA72;
}

/* Info cards */
.info-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.info-icon {
  font-size: 24px;
}

.info-label {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 500;
}

.info-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
}

/* Bed types */
.bed-types {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bed-type {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.bed-icon {
  font-size: 24px;
}

.bed-name {
  font-size: 14px;
  font-weight: 600;
}

.bed-price {
  font-size: 12px;
  color: var(--text-secondary);
}

.bed-type .badge {
  margin-left: auto;
}

/* Departments */
.departments {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dept-section {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.dept-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  cursor: pointer;
}

.dept-title {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.dept-icon {
  font-size: 20px;
}

.dept-name {
  font-size: 15px;
  font-weight: 600;
}

.dept-count {
  font-size: 12px;
  color: var(--text-muted);
}

.dept-arrow {
  font-size: 20px;
  color: var(--text-muted);
  transition: transform 0.2s;
  display: inline-block;
}

.dept-arrow.open {
  transform: rotate(90deg);
}

.dept-doctors {
  border-top: 1px solid var(--border);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.doctor-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-input);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s;
}

.doctor-card:active {
  transform: scale(0.98);
}

.doc-avatar {
  width: 44px;
  height: 44px;
  background: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}

.doc-info {
  flex: 1;
}

.doc-name {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 2px;
}

.doc-spec {
  font-size: 12px;
  color: var(--text-secondary);
}

.doc-exp {
  font-size: 11px;
  color: var(--text-muted);
}

.doc-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.book-small-btn {
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font) sans-serif;
  cursor: pointer;
  white-space: nowrap;
}
</style>
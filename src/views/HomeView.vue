<template>
  <div class="page home-page">
    <!-- Header -->
    <div class="home-header">
      <div class="header-top">
        <div>
          <p class="greeting">Xush kelibsiz 👋</p>
          <h1 class="user-name">{{ store.user?.name || 'Mehmon' }}</h1>
        </div>
        <router-link class="avatar-btn" to="/profile">
          <span>{{ userInitials }}</span>
        </router-link>
      </div>

      <!-- Search bar -->
      <div class="search-bar" @click="goToSearch">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">Kasalxona yoki shifokor qidirish...</span>
      </div>
    </div>

    <!-- Stats cards -->
    <div class="section" style="padding-bottom: 0">
      <div class="stats-row">
        <div class="stat-card stat-blue">
          <div class="stat-icon">🏥</div>
          <div class="stat-num">{{ hospitals.length }}</div>
          <div class="stat-label">Kasalxona</div>
        </div>
        <div class="stat-card stat-green">
          <div class="stat-icon">🛏️</div>
          <div class="stat-num">{{ totalAvailableBeds }}</div>
          <div class="stat-label">Bo'sh o'rin</div>
        </div>
        <div class="stat-card stat-orange">
          <div class="stat-icon">📋</div>
          <div class="stat-num">{{ store.activeBookings.length }}</div>
          <div class="stat-label">Aktiv bron</div>
        </div>
      </div>
    </div>

    <!-- Active booking alert -->
    <div v-if="store.activeBookings.length > 0" class="section" style="padding-bottom: 0;">
      <div class="active-booking-card fade-in" @click="$router.push('/my-bookings')">
        <div class="active-booking-header">
          <span class="pulse-dot"></span>
          <span class="active-label">Aktiv bron mavjud</span>
        </div>
        <div class="active-booking-info">
          <p class="booking-hospital">{{ store.activeBookings[0].hospitalName }}</p>
          <p class="booking-detail">{{ store.activeBookings[0].departmentName }} •
            {{ formatDate(store.activeBookings[0].date) }}</p>
          <p class="booking-time">🕐 {{ store.activeBookings[0].time }}</p>
        </div>
        <div class="active-booking-arrow">›</div>
      </div>
    </div>

    <!-- Quick categories -->
    <div class="section" style="padding-bottom: 0">
      <div class="section-title">
        <h2>Bo'limlar</h2>
      </div>
      <div class="categories-grid">
        <div
            v-for="cat in categories"
            :key="cat.name"
            class="cat-item"
            @click="$router.push('/hospitals?dept=' + cat.name)"
        >
          <div class="cat-icon">{{ cat.icon }}</div>
          <span class="cat-name">{{ cat.name }}</span>
        </div>
      </div>
    </div>

    <!-- Featured hospitals -->
    <div class="section">
      <div class="section-title">
        <h2>Tavsiya etilgan</h2>
        <router-link class="see-all" to="/hospitals">Barchasi →</router-link>
      </div>
      <div class="hospitals-list">
        <HospitalCard
            v-for="(h, i) in featuredHospitals"
            :key="h.id"
            :hospital="h"
            :style="{ animationDelay: i * 0.08 + 's' }"
            class="fade-in"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import {useRouter} from 'vue-router'
import {useBookingStore} from '../stores/booking.ts'
import {hospitals} from '../data/hospitals'
import HospitalCard from '../components/HospitalCard.vue'

const router = useRouter()
const store = useBookingStore()

const userInitials = computed(() => {
  if (!store.user?.name) return '?'
  return store.user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
})

const totalAvailableBeds = computed(() =>
    hospitals.reduce((sum, h) => sum + h.availableBeds, 0)
)

const featuredHospitals = computed(() =>
    [...hospitals].sort((a, b) => b.rating - a.rating).slice(0, 3)
)

const categories = [
  {icon: '❤️', name: 'Kardiologiya'},
  {icon: '🧠', name: 'Nevrologiya'},
  {icon: '🦴', name: 'Ortopediya'},
  {icon: '👶', name: 'Pediatriya'},
  {icon: '👁️', name: 'Oftalmologiya'},
  {icon: '💊', name: 'Endokrinologiya'},
  {icon: '🔬', name: 'Jarrohlik'},
  {icon: '🩺', name: 'Onkologiya'},
]

function goToSearch() {
  router.push('/hospitals')
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('uz-UZ', {day: 'numeric', month: 'long'})
}
</script>

<style scoped>
.home-header {
  background: linear-gradient(145deg, #0057FF 0%, #003DB5 100%);
  padding: 52px 20px 24px;
  color: white;
}

.header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 18px;
}

.greeting {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 4px;
}

.user-name {
  font-size: 24px;
  font-weight: 800;
  color: white;
}

.avatar-btn {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 16px;
  text-decoration: none;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  padding: 12px 16px;
  cursor: pointer;
}

.search-icon {
  font-size: 16px;
}

.search-placeholder {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

/* Stats */
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: -20px;
}

.stat-card {
  border-radius: var(--radius-md);
  padding: 14px 10px;
  text-align: center;
  box-shadow: var(--shadow-md);
}

.stat-blue {
  background: var(--primary);
  color: white;
}

.stat-green {
  background: var(--accent);
  color: white;
}

.stat-orange {
  background: var(--warning);
  color: white;
}

.stat-icon {
  font-size: 22px;
  margin-bottom: 6px;
}

.stat-num {
  font-size: 22px;
  font-weight: 800;
}

.stat-label {
  font-size: 11px;
  font-weight: 500;
  opacity: 0.85;
}

/* Active booking */
.active-booking-card {
  background: linear-gradient(135deg, #E8F0FF 0%, #F0F8FF 100%);
  border: 1.5px solid var(--primary-light);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.active-booking-card:active {
  transform: scale(0.98);
}

.active-booking-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;
  flex-shrink: 0;
}

.active-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--accent);
}

.active-booking-info {
  flex: 1;
}

.booking-hospital {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.booking-detail {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.booking-time {
  font-size: 13px;
  color: var(--primary);
  font-weight: 600;
}

.active-booking-arrow {
  font-size: 24px;
  color: var(--primary);
  font-weight: 300;
}

/* Categories */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.cat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 6px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
}

.cat-item:active {
  transform: scale(0.95);
  background: var(--primary-light);
  border-color: var(--primary);
}

.cat-icon {
  font-size: 26px;
}

.cat-name {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
}

/* Hospital list */
.hospitals-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
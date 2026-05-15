<template>
  <div class="page">
    <div class="page-header">
      <h2>Mening bronlarim</h2>
    </div>

    <!-- Tabs -->
    <div class="tabs-bar">
      <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="{ active: activeTab === tab.id }"
          class="tab-btn"
          @click="activeTab = tab.id"
      >
        {{ tab.label }}
        <span v-if="tab.count > 0" class="tab-count">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Active bookings -->
    <div v-if="activeTab === 'active'" class="section">
      <div v-if="store.activeBookings.length > 0" class="bookings-list">
        <BookingCard
            v-for="(b, i) in store.activeBookings"
            :key="b.id"
            :booking="b"
            :style="{ animationDelay: i * 0.08 + 's' }"
            class="fade-in"
            @cancel="cancelBooking"
        />
      </div>
      <div v-else class="empty-state">
        <div class="empty-icon">📋</div>
        <h3>Aktiv bron yo'q</h3>
        <p>Kasalxona qidirish va joyingizni band qiling</p>
        <router-link class="btn btn-primary" style="margin-top: 8px" to="/hospitals">
          Kasalxona tanlash →
        </router-link>
      </div>
    </div>

    <!-- Past bookings -->
    <div v-if="activeTab === 'past'" class="section">
      <div v-if="store.pastBookings.length > 0" class="bookings-list">
        <BookingCard
            v-for="(b, i) in store.pastBookings"
            :key="b.id"
            :booking="b"
            :style="{ animationDelay: i * 0.08 + 's' }"
            class="fade-in"
        />
      </div>
      <div v-else class="empty-state">
        <div class="empty-icon">🗂️</div>
        <h3>Tarix mavjud emas</h3>
        <p>Tugallangan yoki bekor qilingan bronlar shu yerda ko'rinadi</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useBookingStore} from '../stores/booking.ts'
import BookingCard from "../components/BookingCard.vue";

const store = useBookingStore()
const activeTab = ref('active')

const tabs = computed(() => [
  {id: 'active', label: 'Aktiv', count: store.activeBookings.length},
  {id: 'past', label: 'Tarix', count: store.pastBookings.length},
])

function cancelBooking(id: string) {
  if (confirm('Bronni bekor qilmoqchimisiz?')) {
    store.cancelBooking(id)
  }
}
</script>

<style scoped>
.page-header {
  padding: 48px 20px 12px;
}

.tabs-bar {
  display: flex;
  padding: 0 20px 12px;
  gap: 8px;
  border-bottom: 1px solid var(--border);
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 18px;
  background: var(--bg-input);
  border: 2px solid var(--border);
  border-radius: 100px;
  font-family: var(--font), sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.tab-count {
  background: rgba(255, 255, 255, 0.25);
  border-radius: 10px;
  padding: 1px 6px;
  font-size: 11px;
}

.tab-btn:not(.active) .tab-count {
  background: var(--primary-light);
  color: var(--primary);
}

.bookings-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
<template>
  <div id="app-root">
    <router-view v-slot="{ Component }">
      <transition mode="out-in" name="page-slide">
        <component :is="Component" :key="$route.path"/>
      </transition>
    </router-view>

    <nav v-if="showNav" class="bottom-nav">
      <router-link class="nav-item" exact-active-class="active" to="/">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">Bosh sahifa</span>
      </router-link>
      <router-link active-class="active" class="nav-item" to="/hospitals">
        <span class="nav-icon">🏥</span>
        <span class="nav-label">Kasalxonalar</span>
      </router-link>
      <router-link active-class="active" class="nav-item" to="/my-bookings">
        <span class="nav-icon">📋</span>
        <span class="nav-label">Bronlarim</span>
        <span v-if="activeCount > 0" class="nav-badge">{{ activeCount }}</span>
      </router-link>
      <router-link active-class="active" class="nav-item" to="/profile">
        <span class="nav-icon">👤</span>
        <span class="nav-label">Profil</span>
      </router-link>
    </nav>
  </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {useBookingStore} from './stores/booking'

const route = useRoute()
const store = useBookingStore()

const hideNavRoutes = ['/login', '/booking-success']
const showNav = computed(() =>
    !hideNavRoutes.some(r => route.path.startsWith(r)) &&
    !route.path.startsWith('/booking/')
)

const activeCount = computed(() => store.activeBookings.length)
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: var(--nav-height);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 8px;
  z-index: 100;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 6px 16px;
  text-decoration: none;
  color: var(--text-muted);
  border-radius: var(--radius-md);
  transition: all 0.2s;
  position: relative;
  min-width: 64px;
}

.nav-item.active {
  color: var(--primary);
}

.nav-item.active .nav-icon {
  transform: scale(1.1);
}

.nav-icon {
  font-size: 22px;
  line-height: 1;
  transition: transform 0.2s;
}

.nav-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.nav-badge {
  position: absolute;
  top: 2px;
  right: 8px;
  background: var(--danger);
  color: white;
  font-size: 10px;
  font-weight: 700;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Page transitions */
.page-slide-enter-active,
.page-slide-leave-active {
  transition: all 0.25s ease;
}

.page-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
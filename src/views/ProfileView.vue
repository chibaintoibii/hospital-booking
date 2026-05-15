<template>
  <div class="page">
    <!-- Profile header -->
    <div class="profile-hero">
      <div class="profile-avatar">{{ userInitials }}</div>
      <h2 v-if="store.user" class="profile-name">{{ store.user.name }}</h2>
      <p v-if="store.user" class="profile-phone">{{ store.user.phone }}</p>
      <p v-else class="profile-guest">Tizimga kirmagan</p>
    </div>

    <!-- Stats -->
    <div class="section" style="padding-bottom: 0">
      <div class="profile-stats">
        <div class="pstat">
          <div class="pstat-num">{{ store.bookings.length }}</div>
          <div class="pstat-label">Jami bron</div>
        </div>
        <div class="pstat">
          <div class="pstat-num">{{ store.activeBookings.length }}</div>
          <div class="pstat-label">Aktiv</div>
        </div>
        <div class="pstat">
          <div class="pstat-num">{{ store.pastBookings.length }}</div>
          <div class="pstat-label">Tarix</div>
        </div>
      </div>
    </div>

    <!-- Edit profile form -->
    <div v-if="!editing" class="section">
      <div class="menu-list">
        <div class="menu-item" @click="editing = true">
          <span class="menu-icon">✏️</span>
          <span class="menu-label">Ma'lumotlarni tahrirlash</span>
          <span class="menu-arrow">›</span>
        </div>
        <router-link class="menu-item" to="/my-bookings">
          <span class="menu-icon">📋</span>
          <span class="menu-label">Bronlarim</span>
          <span v-if="store.activeBookings.length > 0" class="menu-badge">{{ store.activeBookings.length }}</span>
          <span class="menu-arrow">›</span>
        </router-link>
        <router-link class="menu-item" to="/hospitals">
          <span class="menu-icon">🏥</span>
          <span class="menu-label">Kasalxonalar</span>
          <span class="menu-arrow">›</span>
        </router-link>
        <div v-if="store.user" class="menu-item danger" @click="handleLogout">
          <span class="menu-icon">🚪</span>
          <span class="menu-label">Chiqish</span>
          <span class="menu-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- Edit form -->
    <div v-if="editing" class="section">
      <div class="edit-header">
        <h3>Ma'lumotlarni tahrirlash</h3>
        <button class="cancel-edit" @click="editing = false">✕</button>
      </div>
      <div class="form-stack">
        <div class="input-group">
          <label class="input-label">To'liq ism *</label>
          <input v-model="editForm.name" class="input" placeholder="Familiya Ism Sharif"/>
        </div>
        <div class="input-group">
          <label class="input-label">Telefon *</label>
          <input v-model="editForm.phone" class="input" placeholder="+998 90 123 45 67" type="tel"/>
        </div>
        <div class="input-group">
          <label class="input-label">Email (ixtiyoriy)</label>
          <input v-model="editForm.email" class="input" placeholder="email@example.com" type="email"/>
        </div>
        <button :disabled="!editForm.name || !editForm.phone" class="btn btn-primary btn-full" @click="saveProfile">
          💾 Saqlash
        </button>
      </div>
    </div>

    <!-- App info -->
    <div class="section">
      <div class="app-info">
        <div class="app-logo">🏥</div>
        <p class="app-name">MedBron</p>
        <p class="app-ver">Versiya 1.0.0 · MVP</p>
        <p class="app-copy">© 2025 Statsionar davolanish muassasalarida joyni onlayn bron qilish tizimi</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useRouter} from 'vue-router'
import {useBookingStore} from '../stores/booking'

const store = useBookingStore()
const router = useRouter()

const editing = ref(false)

const editForm = ref({
  name: store.user?.name || '',
  phone: store.user?.phone || '',
  email: store.user?.email || ''
})

const userInitials = computed(() => {
  if (!store.user?.name) return '👤'
  return store.user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
})

function saveProfile() {
  if (!editForm.value.name || !editForm.value.phone) return
  store.setUser({
    id: store.user?.id || `u_${Date.now()}`,
    name: editForm.value.name,
    phone: editForm.value.phone,
    email: editForm.value.email
  })
  editing.value = false
}

function handleLogout() {
  if (confirm('Tizimdan chiqmoqchimisiz?')) {
    store.logout()
    router.push('/login')
  }
}
</script>

<style scoped>
.profile-hero {
  background: linear-gradient(145deg, #0057FF, #003DB5);
  padding: 52px 20px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: white;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border: 3px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.profile-name {
  font-size: 20px;
  font-weight: 800;
  color: white;
}

.profile-phone {
  font-size: 14px;
  opacity: 0.8;
}

.profile-guest {
  font-size: 14px;
  opacity: 0.7;
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: -20px;
}

.pstat {
  background: white;
  border-radius: var(--radius-md);
  padding: 16px 10px;
  text-align: center;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border);
}

.pstat-num {
  font-size: 26px;
  font-weight: 800;
  color: var(--primary);
}

.pstat-label {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 600;
}

/* Menu */
.menu-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
  color: var(--text-primary);
}

.menu-item:active {
  transform: scale(0.98);
}

.menu-item.danger {
  color: var(--danger);
}

.menu-icon {
  font-size: 20px;
}

.menu-label {
  flex: 1;
  font-size: 15px;
  font-weight: 500;
}

.menu-arrow {
  font-size: 20px;
  color: var(--text-muted);
}

.menu-badge {
  background: var(--danger);
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 10px;
}

/* Edit form */
.edit-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.cancel-edit {
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-muted);
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* App info */
.app-info {
  text-align: center;
  padding: 20px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
}

.app-logo {
  font-size: 36px;
  margin-bottom: 8px;
}

.app-name {
  font-size: 18px;
  font-weight: 800;
  color: var(--primary);
}

.app-ver {
  font-size: 12px;
  color: var(--text-muted);
  margin: 4px 0;
}

.app-copy {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 8px;
  line-height: 1.5;
}
</style>
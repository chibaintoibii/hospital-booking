<template>
  <div class="login-page">
    <div class="login-hero">
      <div class="app-icon">🏥</div>
      <h1 class="app-title">MedBron</h1>
      <p class="app-tagline">Statsionar davolanish muassasalarida joyni onlayn bron qilish</p>
    </div>

    <div class="login-form slide-up">
      <h2 style="margin-bottom: 6px">Kirish</h2>
      <p class="form-sub" style="margin-bottom: 20px">Davom etish uchun ma'lumotlaringizni kiriting</p>

      <div class="form-stack">
        <div class="input-group">
          <label class="input-label">To'liq ism *</label>
          <input v-model="form.name" class="input" placeholder="Familiya Ism Sharif"/>
        </div>
        <div class="input-group">
          <label class="input-label">Telefon raqam *</label>
          <input v-model="form.phone" class="input" placeholder="+998 90 123 45 67" type="tel"/>
        </div>
        <div class="input-group">
          <label class="input-label">Email (ixtiyoriy)</label>
          <input v-model="form.email" class="input" placeholder="email@example.com" type="email"/>
        </div>

        <button
            :disabled="!form.name.trim() || !form.phone.trim()"
            class="btn btn-primary btn-full"
            style="margin-top: 8px"
            @click="handleLogin"
        >
          ✓ Tizimga kirish
        </button>

        <button class="btn btn-secondary btn-full" @click="$router.push('/')">
          Mehmon sifatida davom etish
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {useBookingStore} from '../stores/booking'

const router = useRouter()
const store = useBookingStore()

const form = ref({name: '', phone: '', email: ''})

function handleLogin() {
  if (!form.value.name.trim() || !form.value.phone.trim()) return
  store.setUser({
    id: `u_${Date.now()}`,
    name: form.value.name.trim(),
    phone: form.value.phone.trim(),
    email: form.value.email.trim()
  })
  router.push('/')
}
</script>

<style scoped>
.login-page {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.login-hero {
  background: linear-gradient(160deg, #0057FF 0%, #003DB5 100%);
  padding: 70px 30px 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: white;
  flex-shrink: 0;
}

.app-icon {
  font-size: 64px;
  margin-bottom: 16px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2));
}

.app-title {
  font-size: 34px;
  font-weight: 800;
  color: white;
  margin-bottom: 10px;
}

.app-tagline {
  font-size: 15px;
  opacity: 0.85;
  max-width: 280px;
  line-height: 1.5;
}

.login-form {
  background: white;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: 30px 24px;
  flex: 1;
  margin-top: -20px;
}

.form-sub {
  font-size: 14px;
  color: var(--text-secondary);
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
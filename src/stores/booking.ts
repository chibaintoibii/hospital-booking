import {defineStore} from 'pinia'
import {computed, ref} from 'vue'
import type {Booking, User} from '../types'

export const useBookingStore = defineStore('bookings', () => {
    const bookings = ref<Booking[]>(loadBookings())
    const user = ref<User | null>(loadUser())

    function loadBookings(): Booking[] {
        try {
            const data = localStorage.getItem('hospital_bookings')
            return data ? JSON.parse(data) : []
        } catch {
            return []
        }
    }

    function loadUser(): User | null {
        try {
            const data = localStorage.getItem('hospital_user')
            return data ? JSON.parse(data) : null
        } catch {
            return null
        }
    }

    function saveBookings() {
        localStorage.setItem('hospital_bookings', JSON.stringify(bookings.value))
    }

    function saveUser() {
        localStorage.setItem('hospital_user', JSON.stringify(user.value))
    }

    function createBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) {
        const newBooking: Booking = {
            ...booking,
            id: `bk_${Date.now()}`,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        }
        bookings.value.unshift(newBooking)
        saveBookings()
        return newBooking
    }

    function cancelBooking(id: string) {
        const booking = bookings.value.find(b => b.id === id)
        if (booking) {
            booking.status = 'cancelled'
            saveBookings()
        }
    }

    function setUser(userData: User) {
        user.value = userData
        saveUser()
    }

    function logout() {
        user.value = null
        localStorage.removeItem('hospital_user')
    }

    const activeBookings = computed(() =>
        bookings.value.filter(b => b.status === 'confirmed' || b.status === 'pending')
    )

    const pastBookings = computed(() =>
        bookings.value.filter(b => b.status === 'cancelled' || b.status === 'completed')
    )

    return {
        bookings,
        user,
        activeBookings,
        pastBookings,
        createBooking,
        cancelBooking,
        setUser,
        logout
    }
})
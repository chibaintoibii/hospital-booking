import {createRouter, createWebHashHistory} from 'vue-router'
import BookingView from '../views/BookingView.vue'
import BookingSuccessView from '../views/BookingSuccessView.vue'
import MyBookingsView from '../views/MyBookingsView.vue'
import ProfileView from '../views/ProfileView.vue'
import LoginView from '../views/LoginView.vue'
import HomeView from "../views/HomeView.vue";
import HospitalsView from "../views/HospitalsView.vue";
import HospitalDetailView from "../views/HospitalDetailView.vue";

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', component: HomeView },
        { path: '/hospitals', component: HospitalsView },
        { path: '/hospital/:id', component: HospitalDetailView },
        { path: '/booking/:hospitalId/:departmentId/:doctorId', component: BookingView },
        { path: '/booking-success/:bookingId', component: BookingSuccessView },
        { path: '/my-bookings', component: MyBookingsView },
        { path: '/profile', component: ProfileView },
        { path: '/login', component: LoginView },
    ]
})

export default router
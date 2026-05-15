export interface Hospital {
    id: string
    name: string
    address: string
    city: string
    phone: string
    specializations: string[]
    image: string
    rating: number
    totalBeds: number
    availableBeds: number
    departments: Department[]
    workingHours: string
}

export interface Department {
    id: string
    name: string
    icon: string
    doctors: Doctor[]
}

export interface Doctor {
    id: string
    name: string
    specialization: string
    experience: number
    rating: number
    avatar: string
    schedule: DaySchedule[]
}

export interface DaySchedule {
    day: string
    slots: TimeSlot[]
}

export interface TimeSlot {
    time: string
    available: boolean
}

export interface Booking {
    id: string
    hospitalId: string
    hospitalName: string
    departmentId: string
    departmentName: string
    doctorId: string
    doctorName: string
    patientName: string
    patientPhone: string
    patientAge: number
    date: string
    time: string
    bedType: BedType
    status: BookingStatus
    createdAt: string
    notes?: string
}

export type BedType = 'standard' | 'vip' | 'intensive'
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface User {
    id: string
    name: string
    phone: string
    email?: string
    birthDate?: string
}
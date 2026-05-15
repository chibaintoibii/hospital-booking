import type {Hospital} from '../types'

export const hospitals: Hospital[] = [
    {
        id: 'h1',
        name: 'Respublika Ixtisoslashtirilgan Jarrohlik Markazi',
        address: 'Mirzo Ulugbek ko\'chasi, 78',
        city: 'Toshkent',
        phone: '+998 71 264-48-00',
        specializations: ['Jarrohlik', 'Kardiologiya', 'Nevrologiya', 'Ortopediya'],
        image: '🏥',
        rating: 4.8,
        totalBeds: 320,
        availableBeds: 47,
        workingHours: 'Kun va tun (24/7)',
        departments: [
            {
                id: 'd1',
                name: 'Kardiologiya',
                icon: '❤️',
                doctors: [
                    {
                        id: 'doc1',
                        name: 'Alisher Karimov',
                        specialization: 'Kardiolog',
                        experience: 15,
                        rating: 4.9,
                        avatar: 'AK',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-04',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    },
                    {
                        id: 'doc2',
                        name: 'Malika Yusupova',
                        specialization: 'Kardiolog-aritmolog',
                        experience: 10,
                        rating: 4.7,
                        avatar: 'MY',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd2',
                name: 'Nevrologiya',
                icon: '🧠',
                doctors: [
                    {
                        id: 'doc3',
                        name: 'Bobur Rashidov',
                        specialization: 'Nevrolog',
                        experience: 12,
                        rating: 4.8,
                        avatar: 'BR',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd3',
                name: 'Ortopediya',
                icon: '🦴',
                doctors: [
                    {
                        id: 'doc4',
                        name: 'Sarvar Toshmatov',
                        specialization: 'Ortoped-travmatolog',
                        experience: 18,
                        rating: 4.9,
                        avatar: 'ST',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd4',
                name: 'Jarrohlik',
                icon: '🔬',
                doctors: [
                    {
                        id: 'doc5',
                        name: 'Nodira Hasanova',
                        specialization: 'Umumiy jarroх',
                        experience: 20,
                        rating: 4.95,
                        avatar: 'NH',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                            {
                                day: '2025-06-04',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'h2',
        name: 'Ibn Sino nomidagi Milliy Tibbiyot Markazi',
        address: 'Farg\'ona yo\'li, 1',
        city: 'Toshkent',
        phone: '+998 71 150-62-00',
        specializations: ['Onkologiya', 'Endokrinologiya', 'Urologiya', 'Ginekologiya'],
        image: '🏨',
        rating: 4.7,
        totalBeds: 450,
        availableBeds: 63,
        workingHours: 'Kun va tun (24/7)',
        departments: [
            {
                id: 'd5',
                name: 'Endokrinologiya',
                icon: '💊',
                doctors: [
                    {
                        id: 'doc6',
                        name: 'Zulfiya Nazarova',
                        specialization: 'Endokrinolog',
                        experience: 14,
                        rating: 4.8,
                        avatar: 'ZN',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd6',
                name: 'Onkologiya',
                icon: '🩺',
                doctors: [
                    {
                        id: 'doc7',
                        name: 'Ulugbek Mirzayev',
                        specialization: 'Onkolog',
                        experience: 22,
                        rating: 4.9,
                        avatar: 'UM',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                            {
                                day: '2025-06-04',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd7',
                name: 'Ginekologiya',
                icon: '👩‍⚕️',
                doctors: [
                    {
                        id: 'doc8',
                        name: 'Dilnoza Qodirov',
                        specialization: 'Ginekolog',
                        experience: 11,
                        rating: 4.75,
                        avatar: 'DQ',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'h3',
        name: 'Samarqand Viloyat Ko\'p Tarmoqli Tibbiyot Markazi',
        address: 'Mirzo Ulugbek ko\'chasi, 18',
        city: 'Samarqand',
        phone: '+998 66 233-10-10',
        specializations: ['Terapiya', 'Pediatriya', 'Stomatologiya', 'Oftalmologiya'],
        image: '🏛️',
        rating: 4.6,
        totalBeds: 280,
        availableBeds: 31,
        workingHours: 'Du-Sha: 08:00-20:00',
        departments: [
            {
                id: 'd8',
                name: 'Pediatriya',
                icon: '👶',
                doctors: [
                    {
                        id: 'doc9',
                        name: 'Barno Xolmatova',
                        specialization: 'Pediatr',
                        experience: 9,
                        rating: 4.85,
                        avatar: 'BX',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd9',
                name: 'Oftalmologiya',
                icon: '👁️',
                doctors: [
                    {
                        id: 'doc10',
                        name: 'Jahongir Salimov',
                        specialization: 'Oftalmolog',
                        experience: 16,
                        rating: 4.7,
                        avatar: 'JS',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-04',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'h4',
        name: 'Farg\'ona Viloyat Kardiologiya Markazi',
        address: 'Al-Farg\'oniy ko\'chasi, 24',
        city: 'Farg\'ona',
        phone: '+998 73 244-55-66',
        specializations: ['Kardiologiya', 'Reabilitatsiya', 'Funksional Diagnostika'],
        image: '❤️',
        rating: 4.75,
        totalBeds: 180,
        availableBeds: 22,
        workingHours: 'Kun va tun (24/7)',
        departments: [
            {
                id: 'd10',
                name: 'Kardiologiya',
                icon: '💗',
                doctors: [
                    {
                        id: 'doc11',
                        name: 'Mansur Ergashev',
                        specialization: 'Interventsion kardiolog',
                        experience: 17,
                        rating: 4.92,
                        avatar: 'ME',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: true}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: false}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            },
            {
                id: 'd11',
                name: 'Reabilitatsiya',
                icon: '🏃',
                doctors: [
                    {
                        id: 'doc12',
                        name: 'Feruza Alieva',
                        specialization: 'Reabilitolog',
                        experience: 8,
                        rating: 4.65,
                        avatar: 'FA',
                        schedule: [
                            {
                                day: '2025-06-02',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: false
                                }, {time: '11:00', available: true}, {time: '14:00', available: true}, {
                                    time: '15:00',
                                    available: false
                                }]
                            },
                            {
                                day: '2025-06-03',
                                slots: [{time: '09:00', available: true}, {
                                    time: '10:00',
                                    available: true
                                }, {time: '11:00', available: false}, {time: '14:00', available: false}, {
                                    time: '15:00',
                                    available: true
                                }]
                            },
                        ]
                    }
                ]
            }
        ]
    }
]
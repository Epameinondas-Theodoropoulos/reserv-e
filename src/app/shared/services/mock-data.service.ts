import { Availability } from "../models/Availability.model"
import { DetailType, StoreTypeIdEnum } from "../models/enums.model"
import { ListingStore } from "../models/ListingStore.model"
import { ListingStores } from "../models/listingStores.model"
import { RecentReservations } from "../models/RecentReservations.model"
import { Reservation } from "../models/Reservation.model"
import { Reservations } from "../models/Reservations.model"
import { ReviewResp } from "../models/Review.model"

export let ValidReservations: Reservation = {
    id: 1,
    comment: 'Mia wraia vradia',
    companyId: 1,
    couponcode:  '123f45',
    dealId: 0,
    discount: null,
    fullname: 'Epameinondas Theodoropoulos',
    people: 6,
    phone: '+306970665991',
    pointsburned: 2000,
    price: 80,
    quantity: 1,
    wishDate: new Date()
}

export let CancelledReservations: Reservation = {
    id: 1,
    comment: null,
    companyId: 1,
    couponcode:  '123f45',
    dealId: 1,
    discount: null,
    fullname: 'Kwstas Theofanis',
    people: 6,
    phone: '+306970665992',
    pointsburned: 2000,
    price: 80,
    quantity: 1,
    wishDate: new Date()
}

export let storesTabStores: ListingStores[] = [
    {
        id: 1,
        name: 'Mylos',
        city: 'Πετρούπολη',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: 1,
        minimumReservationPrice: 70,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.clubs,
        isOpen: true
    },
    {
        id: 5,
        name: 'Ηλύσια Πεδία',
        city: 'Ζωγράφου',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: 9,
        minimumReservationPrice: 10,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.rakadika,
        isOpen: true
    },
    {
        id: 2,
        name: 'Jojo',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.clubs,
        isOpen: false
    },
    {
        id: 3,
        name: 'Voodoo',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.clubs,
        isOpen: true
    },
    // {
    //     id: 4,
    //     name: 'Dirty Blonde',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: false,
    //     attachmentId: 7,
    //     minimumReservationPrice: 64,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Why Sleep',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 6787,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: 7,
    //     minimumReservationPrice: 65,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    // {
    //     id: 6,
    //     name: 'Kolasi',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 123,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: 7,
    //     minimumReservationPrice: 66,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // }
]

export let FilteredStores: ListingStores[] = [
    // {
    //     id: 1,
    //     name: 'Mylos',
    //     city: 'Πετρούπολη',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: 1,
    //     minimumReservationPrice: 70,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Ηλύσια Πεδία',
    //     city: 'Ζωγράφου',
    //     stars: 4.5,
    //     starsCount: 2345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: 9,
    //     minimumReservationPrice: 10,
    //     minimumReservationPersons: 5,
    //     storeType: 2,
    //     isOpen: true
    // },
    {
        id: 2,
        name: 'Jojo',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: false
    },
    {
        id: 3,
        name: 'Voodoo',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true
    },
    // {
    //     id: 4,
    //     name: 'Dirty Blonde',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: false,
    //     attachmentId: 7,
    //     minimumReservationPrice: 64,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Why Sleep',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 6787,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: 7,
    //     minimumReservationPrice: 65,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    // {
    //     id: 6,
    //     name: 'Kolasi',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 123,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: 7,
    //     minimumReservationPrice: 66,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // }
]

export let storePageStore: ListingStore[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailType.entairainment
            },
            {
                stars: 3.8,
                type: DetailType.service
            },
            {
                stars: 4.7,
                type: DetailType.place
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        lastReservations: [
            {
                bottles: 3,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 5,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 4,
                persons: 11,
                offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
            },

        ],
        weeklySchedule: [
            {
                day: 2,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        quantity: 3

                    },
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 81.1,
                dayTimes: []
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 5

                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 4

                    }
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 82.1,
                dayTimes: []
            }
        ]
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailType.entairainment
            },
            {
                stars: 3.8,
                type: DetailType.service
            },
            {
                stars: 4.7,
                type: DetailType.place
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        lastReservations: [
            {
                bottles: 3,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 5,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 4,
                persons: 11,
                offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
            },

        ],
        weeklySchedule: [
            {
                day: 2,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        quantity: 3

                    },
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 81.1,
                dayTimes: []
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 5

                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 4

                    }
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 82.1,
                dayTimes: []
            }
        ]
    }, 
    {
        id: 3,
        storeType: StoreTypeIdEnum.rakadika,
        name: 'Ηλύσια Πεδία',  
        attachmentId: 9,
        bannerId: 10, 
        isFavourite: false,
        stars: 4.5,
        starsCount: 2345,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailType.entairainment
            },
            {
                stars: 3.8,
                type: DetailType.service
            },
            {
                stars: 4.7,
                type: DetailType.place
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71'
        },
        lastReservations: [
            {
                bottles: 0,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 0,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 0,
                persons: 8,
                offerDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
            },

        ],
        weeklySchedule: [
            {
                day: 2,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 4,
                        price: 8,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'

                    },
                ],
                eventName: 'Τα τρώμε όλα',
                musics: [] ,
                person: 6,
                price: 10,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '50'
                    },
                ]
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'

                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'

                    }
                ],
                eventName: 'Το έντεχνο το Live',
                musics: [] ,
                person: 6,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                ]
            }
        ]
    },     
    {
        id: 4,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailType.entairainment
            },
            {
                stars: 3.8,
                type: DetailType.service
            },
            {
                stars: 4.7,
                type: DetailType.place
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        lastReservations: [
            {
                bottles: 3,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 5,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 4,
                persons: 11,
                offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
            },

        ],
        weeklySchedule: [
            {
                day: 2,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        quantity: 3

                    },
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 81.1,
                dayTimes: []
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 5

                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        quantity: 4

                    }
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 82.1,
                dayTimes: []
            }
        ]
    }, 
    {
        id: 5,
        storeType: StoreTypeIdEnum.rakadika,
        name: 'Ηλύσια Πεδία',  
        attachmentId: 9,
        bannerId: 10, 
        isFavourite: false,
        stars: 4.5,
        starsCount: 2345,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailType.entairainment
            },
            {
                stars: 3.8,
                type: DetailType.service
            },
            {
                stars: 4.7,
                type: DetailType.place
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71'
        },
        lastReservations: [
            {
                bottles: 0,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 0,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 0,
                persons: 8,
                offerDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
            },

        ],
        weeklySchedule: [
            {
                day: 2,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 4,
                        price: 8,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'

                    },
                ],
                eventName: 'Τα τρώμε όλα',
                musics: [] ,
                person: 6,
                price: 10,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '50'
                    },
                ]
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'

                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'

                    }
                ],
                eventName: 'Το έντεχνο το Live',
                musics: [] ,
                person: 6,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                ]
            }
        ]
    },  
]

export let mockRecentReservations: RecentReservations[] = [
    {
        id: 1,
        name: 'Mylos',
        companyAttachmentId: 1,
        companyId: 1
    },
    {
        id: 2,
        name: 'Voodoo',
        companyAttachmentId: 2,
        companyId: 2
    }
]


export let  ReservationsValidMock: Reservations[] = [
    {
        id: 1,
        dealId: 0,
        cancelled: false,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: '',
        companyId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 8,
        phone: '6934534567',
        pointsburned: 0,
        price: 140,
        quantity: 2,
        storeName: 'Mylos-1',
        storeType: 1,
        wishDate: new Date('2021-11-28'),
        companyAttachmentId: 1,
        companyBannerId: 1
    },
    {
        id: 2,
        dealId: 1,
        cancelled: false,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: '',
        companyId: 2,
        couponcode: '',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 10,
        phone: '6934534567',
        pointsburned: 0,
        price: 140,
        quantity: 2,
        storeName: 'Mylos-2',
        storeType: 1,
        wishDate: new Date('2021-11-21'),
        companyAttachmentId: 1,
        companyBannerId: 1
    },
    {
        id: 3,
        dealId: 1,
        cancelled: false,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71'
        },
        comment: '',
        companyId: 5,
        couponcode: '',
        discount: '10',
        fullname: 'Επαμεινώνδας Θεοδωρόπουλος',
        people: 8,
        phone: '6934534567',
        pointsburned: 0,
        price: 80,
        quantity: 0,
        storeName: 'Ηλύσια Πεδία',
        storeType: 2,
        wishDate: new Date('2021-11-23'),
        companyAttachmentId: 9,
        companyBannerId: 10
        
    },
    {
        id: 4,
        dealId: 1,
        cancelled: false,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: '',
        companyId: 4,
        couponcode: '',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 10,
        phone: '6934534567',
        pointsburned: 0,
        price: 240,
        quantity: 2,
        storeName: 'Mpouzoukia-4',
        storeType: 3,
        wishDate: new Date('2021-11-23'),
        companyAttachmentId: 1,
        companyBannerId: 1
    },
]

export let ReservationsCancelMock: Reservations[] = [
    {
        id: 5,
        dealId: 1,
        cancelled: true,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: '',
        companyId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 8,
        phone: '6934534567',
        pointsburned: 0,
        price: 140,
        quantity: 2,
        storeName: 'Mylos-1 - Canceled',
        storeType: 1,
        wishDate: new Date('2021-06-28T23:30:00'),
        companyAttachmentId: 1,
        companyBannerId: 1
        
    },
    {
        id: 6,
        dealId: 1,
        cancelled: true,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: '',
        companyId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 10,
        phone: '6934534567',
        pointsburned: 0,
        price: 140,
        quantity: 2,
        storeName: 'Mylos-2 - Canceled',
        storeType: 1,
        wishDate: new Date('2021-06-21'),
        companyAttachmentId: 1,
        companyBannerId: 1
    },
//     {
//         id: 3,
//         address: {
//             address: 'Αδελφών Πιερράκου 50',
//             city: 'Ζωγράφου',
//             postalCode: '157 71'
//         },
//         comment: '',
//         companyId: 5,
//         couponcode: '',
//         discount: '10',
//         fullname: 'Επαμεινώνδας Θεοδωρόπουλος',
//         people: 8,
//         phone: '6934534567',
//         pointsburned: 0,
//         price: 80,
//         quantity: 0,
//         storeName: 'Ηλύσια Πεδία - Canceled',
//         storeType: 2,
//         wishDate: new Date('2021-06-20T19:30:00'),
//         companyAttachmentId: 9,
//         companyBannerId: 10
        
//     },
//     {
//         id: 4,
//         address: {
//             address: 'Κώστα Βάρναλη 67',
//             city: 'Πετρούπολη',
//             postalCode: '13123'
//         },
//         comment: '',
//         companyId: 4,
//         couponcode: '',
//         discount: '',
//         fullname: 'Epameinondas Theodoropoulos',
//         people: 10,
//         phone: '6934534567',
//         pointsburned: 0,
//         price: 240,
//         quantity: 2,
//         storeName: 'Mpouzoukia-4 - Canceled',
//         storeType: 3,
//         wishDate: new Date('2021-06-20'),
//         companyAttachmentId: 1,
//         companyBannerId: 1
//     },
]

export let ExistingReview: ReviewResp[] = [
    {
        header: {
            companyid:  4,
            reservationid: 4,
            comment: 'Πολυ ωραιο μερος',
            createdate:new Date('2021-11-20') ,
            averageStars: 4.5
        },
        detail: [
            {
                stars: 4,
                type: DetailType.entairainment
            },
            {
                stars: 5,
                type: DetailType.place
            },
            {
                stars: 4,
                type: DetailType.service
            }
        ]
    }
]


// export let AvailabilityRakadikaStep2: Availability[] = [
//     {
//         availability: true,
//         date: 
//     }
// ]

export let SearchListingStores: ListingStores[] = [
    {
        id: 1,
        name: 'Mylos',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 5,
        hasParties: false,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 61,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true
    },
    {
        id: 2,
        name: 'Jojo',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: false
    },
    {
        id: 3,
        name: 'Voodoo',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true
    },
    {
        id: 4,
        name: 'Dirty Blonde',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: false,
        attachmentId: 7,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true
    },
    {
        id: 5,
        name: 'Why Sleep',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 6787,
        hasParties: false,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 65,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: false
    },
    {
        id: 6,
        name: 'Kolasi',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 123,
        hasParties: true,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 66,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true
    }
]
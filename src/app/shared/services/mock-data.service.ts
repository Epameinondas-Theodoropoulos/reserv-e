import { Availability, DealsAvailability } from "../models/Availability.model"
import { DetailsType } from "../models/DetailsType.model"
import { DetailType, StoreTypeIdEnum } from "../models/enums.model"
import { ListingStore } from "../models/ListingStore.model"
import { ListingStores } from "../models/listingStores.model"
import { RecentReservations } from "../models/RecentReservations.model"
import { Reservation } from "../models/Reservation.model"
import { Reservations } from "../models/Reservations.model"
import { ReviewReservationResp, ReviewResp } from "../models/Review.model"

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
        id: 3,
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
        id: 4,
        name: 'Voodoo Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: 7,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.liveStages,
        isOpen: true
    },
    {
        id: 5,
        name: 'Αλχημιστης',
        city: 'Πετρούπολη',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: false,
        attachmentId: 7,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.bar,
        isOpen: true
    },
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

export let StorePageStoreMock: ListingStore[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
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
                day: 0,
                isOpen: true,
                hasEvent: true,
                deals: [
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
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
                    },
                ]
            },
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
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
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
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        discount: '0'
                    },
                ]
            }
        ]
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos 2',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: false,
        maxPeople: 21,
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
                day: 0,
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
                eventName: 'Τα σπάμε όλα την Κυριακή',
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
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
                    },
                ]
            },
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
                eventName: 'Τα σπάμε όλα την Τρίτη',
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
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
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
                eventName: 'Τα σπάμε όλα την Παρασκευή',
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
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        discount: '0'
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        discount: '0'
                    },
                ]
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
        storeOpen: true,
        maxPeople: 15,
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
        storeType: StoreTypeIdEnum.liveStages,
        name: 'Voodoo Live stage',  
        attachmentId: 9,
        bannerId: 10, 
        isFavourite: false,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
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
                hasEvent: false,
                deals: [
                    {
                        id: 1,
                        maxPeople: 4,
                        price: 8,
                        description: 'First table'

                    },
                ],
                eventName: 'Kiamos Live',
                musics: [] ,
                person: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '21',
                        minutes: '00',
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
                        description: 'Prwti seira'

                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: 'Deuteri seira'

                    }
                ],
                eventName: 'Terzis Live',
                musics: [] ,
                person: 6,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                    },
                    {
                        hours: '18',
                        minutes: '30'
                    },
                    {
                        hours: '22',
                        minutes: '00'
                    },
                ]
            }
        ]
    },     
    {
        id: 5,
        storeType: StoreTypeIdEnum.bar,
        name: 'Αλχημιστής',  
        attachmentId: 7,
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 22,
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
                day: 4,
                isOpen: true,
                hasEvent: false,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στο 1 μπουκάλι δώρο 2 ορεκτικά της επιλογής σας',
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
                person: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                    {
                        hours: '12',
                        minutes: '00'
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
                eventName: 'Jazz βραδιά',
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                person: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                
                ]
            }
        ]
    },       
    // {
    //     id: 5,
    //     storeType: StoreTypeIdEnum.bar,
    //     name: 'Mylos 3',  
    //     attachmentId: 7,
    //     bannerId: 7, 
    //     isFavourite: true,
    //     stars: 4.5,
    //     starsCount: 2345,
    //     reviewsDetail: [
    //         {
    //             stars: 5,
    //             type: DetailType.entairainment
    //         },
    //         {
    //             stars: 3.8,
    //             type: DetailType.service
    //         },
    //         {
    //             stars: 4.7,
    //             type: DetailType.place
    //         }
    //     ],
    //     address: {
    //         address: 'Κώστα Βάρναλη 67',
    //         city: 'Πετρούπολη',
    //         postalCode: '13123'
    //     },
    //     lastReservations: [
    //         {
    //             bottles: 3,
    //             persons: 10,
    //             offerDescription: null
                
    //         },
    //         {
    //             bottles: 5,
    //             persons: 12,
    //             offerDescription: null
    //         },
    //         {
    //             bottles: 4,
    //             persons: 11,
    //             offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
    //         },

    //     ],
    //     weeklySchedule: [
    //         {
    //             day: 2,
    //             isOpen: true,
    //             hasEvent: true,
    //             deals: [
    //                 {
    //                     id: 1,
    //                     maxPeople: 12,
    //                     price: 240,
    //                     description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
    //                     quantity: 3

    //                 },
    //             ],
    //             eventName: 'Τα σπάμε όλα',
    //             musics: [
    //                 {
    //                     id: 1,
    //                     name: 'Mainstream Ελληνικα'
    //                 },
    //                 {
    //                     id: 2,
    //                     name: 'Λαικα'
    //                 },
    //                 {
    //                     id: 3,
    //                     name: 'Τσιφτετέλια'
    //                 }
    //             ] ,
    //             person: 6,
    //             price: 81.1,
    //             dayTimes: []
    //         },
    //         {
    //             day: 5,
    //             isOpen: true,
    //             hasEvent: true,
    //             deals: [
    //                 {
    //                     id: 1,
    //                     maxPeople: 12,
    //                     price: 240,
    //                     description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
    //                     quantity: 5

    //                 },
    //                 {
    //                     id: 2,
    //                     maxPeople: 12,
    //                     price: 320,
    //                     description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
    //                     quantity: 4

    //                 }
    //             ],
    //             eventName: 'Τα σπάμε όλα',
    //             musics: [
    //                 {
    //                     id: 1,
    //                     name: 'Mainstream Ελληνικα'
    //                 },
    //                 {
    //                     id: 2,
    //                     name: 'Λαικα'
    //                 },
    //                 {
    //                     id: 3,
    //                     name: 'Τσιφτετέλια'
    //                 }
    //             ] ,
    //             person: 6,
    //             price: 82.1,
    //             dayTimes: [
    //                 {
    //                     hours: '22',
    //                     minutes: '00',
    //                     discount: '0'
    //                 },
    //                 {
    //                     hours: '22',
    //                     minutes: '30',
    //                     discount: '0'
    //                 },
    //                 {
    //                     hours: '23',
    //                     minutes: '00',
    //                     discount: '0'
    //                 },
    //                 {
    //                     hours: '23',
    //                     minutes: '30',
    //                     discount: '0'
    //                 },
    //                 {
    //                     hours: '12',
    //                     minutes: '30',
    //                     discount: '0'
    //                 },
    //                 {
    //                     hours: '12',
    //                     minutes: '00',
    //                     discount: '0'
    //                 },
                
    //             ]
    //         }
    //     ]
    // }, 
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

export let ReservationsValidMock: Reservations[] = [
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
        companyBannerId: 1,
        pointswon: 250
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
        companyBannerId: 1,
        pointswon: 250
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
        companyBannerId: 10,
        pointswon: 250
        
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
        comment: 'Ηταν πολύ ωραία η βραδιά',
        companyId: 4,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 10,
        phone: '6934534567',
        pointsburned: 0,
        price: 240,
        quantity: 2,
        storeName: 'Mpouzoukia-4 kai kapou allou',
        storeType: 3,
        wishDate: new Date('2021-11-23'),
        companyAttachmentId: 1,
        companyBannerId: 1,
        pointswon: 250
    },,
    {
        id: 5,
        dealId: 1,
        cancelled: false,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        comment: 'Ηταν πολύ ωραία η βραδιά',
        companyId: 4,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Epameinondas Theodoropoulos',
        people: 10,
        phone: '6934534567',
        pointsburned: 0,
        price: 240,
        quantity: 2,
        storeName: 'Bar 1',
        storeType: 4,
        wishDate: new Date('2021-11-23'),
        companyAttachmentId: 1,
        companyBannerId: 1,
        pointswon: 250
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
        companyBannerId: 1,
        pointswon: 0
        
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
        companyBannerId: 1,
        pointswon: 0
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
//         companyBannerId: 10,
        // pointswon: 0
        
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
//         companyBannerId: 1,
        // pointswon: 0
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

export let UserReviews: {data: ReviewResp[]} = {
    data: [
        {
            header: {
                companyid:  4,
                reservationid: 4,
                comment: 'Πολυ ωραιο μερος 1',
                createdate: new Date('2021-11-20') ,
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
        },
        {
            header: {
                companyid:  1,
                reservationid: 2,
                comment: 'Πολυ ωραιο μερος 2',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.6
            },
            detail: [
                {
                    stars: 3,
                    type: DetailType.entairainment
                },
                {
                    stars: 3,
                    type: DetailType.place
                },
                {
                    stars: 4,
                    type: DetailType.service
                }
            ]
        },
        {
            header: {
                companyid:  2,
                reservationid: 2,
                comment: 'Πολυ ωραιο μερος 3',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.8
            },
            detail: [
                {
                    stars: 2,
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
        },
    ]
}


export let UserReviewReservationArray: ReviewReservationResp[] = [
    {
        review: {
            header: {
                companyid: 4,
                averageStars: 4.5,
                comment: 'Πολυ ωραιο μερος 1',
                createdate: new Date('2021-11-20'),
                reservationid: 4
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
        },
        reservation: {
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
            storeName: 'Mpouzoukia-4 kai kapou allou',
            storeType: 3,
            wishDate: new Date('2021-11-23'),
            companyAttachmentId: 1,
            companyBannerId: 1,
            pointswon: 250,
            id: 4,
            dealId: 1
        }
    },
    {
        review: {
            header: {
                companyid:  1,
                reservationid: 2,
                comment: 'Πολυ ωραιο μερος 2',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.6
            },
            detail: [
                {
                    stars: 3,
                    type: DetailType.entairainment
                },
                {
                    stars: 3,
                    type: DetailType.place
                },
                {
                    stars: 4,
                    type: DetailType.service
                }
            ]
        },
        reservation: {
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
            companyBannerId: 1,
            pointswon: 250
        }
    },
    {
        review: {
            header: {
                companyid:  2,
                reservationid: 2,
                comment: 'Πολυ ωραιο μερος 3',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.8
            },
            detail: [
                {
                    stars: 2,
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
        },
        reservation: {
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
            companyBannerId: 1,
            pointswon: 250
        }
    },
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

export let PointsConfiguration = [
    {
        companytype: 0,
        text: 'Πρώτη κράτηση',
        value: 300
    },
    {
        companytype: 0,
        text: 'Επόμενες κρατήσεις',
        value: 250
    },
    {
        companytype: 0,
        text: 'Κριτική',
        value: 20
    },
    {
        companytype: 1,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        companytype: 1,
        text: 'Κερδίζετε 2 μπουκάλια',
        value: 3000
    },
    {
        companytype: 1,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        companytype: 1,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        companytype: 3,
        text: 'Κερδίζετε ένα απλό μπουκάλι της επιλογή σας',
        value: 4000
    },
    {
        companytype: 3,
        text: 'Κερδίζετε 2 γύρες σφηνάκια',
        value: 3000
    },
    {
        companytype: 3,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        companytype: 3,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        companytype: 2,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        companytype: 2,
        text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
        value: 3000
    },
    {
        companytype: 2,
        text: 'Έχετε δώρο μία ποικιλία μεγάλη',
        value: 2000
    },
    {
        companytype: 2,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
];

export let DetailTypes: DetailsType[] = [
    {
        "code":1, //number
         "name":"Διασκέδαση", //string
         "description":"mpla mpla blou", //string
    },
    {
        "code":2, //number
        "name":"Εξυπηρέτηση", //string
        "description":"mpla mpla blou", //string
    },
    {
        "code":3, //number
        "name":"Χώρος", //string
        "description":"mpla mpla blou", //string
    }
];

export let StepDealsAvailability: DealsAvailability = {
    availability: (Math.floor(Math.random() * 6) + 18) > 9 ? true : false,
    dayTimes: []
}

export let StepDealsAvailabilityRakadika: DealsAvailability = {
    availability: (Math.floor(Math.random() * 6) + 18) > 9 ? true : false,
    dayTimes: [
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '30',
            discount: '50'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '30',
            discount: '10'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '0'
        }
    ]
}

    //prepei na valoume stripe gia na ginete propliromi enos posou gia tis imeres typou (prwtoxronia, pasxa ktlp), 
    // tatugxrona an mpei auto eneropoioume kai tin leitourgia tou an perasei ton arithmo atomwn pou exoume orisei tha tou zitaei mia propliromi gia to magazi. 
export let MaximumPeopleForApp = {
        clubsNum: 20,
        rakadikaNum: 20,
        mpouzoukiaNum: 15
    }

import { RecentReservations } from "../models/RecentReservations.model"
import { Reservations } from "../models/Reservations.model"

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


export let  reservationsMock: Reservations[] = [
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
        wishDate: new Date('2021-06-28'),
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
        companyId: 1,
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
//         storeName: 'Ηλύσια Πεδία',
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
//         storeName: 'Mpouzoukia-4',
//         storeType: 3,
//         wishDate: new Date('2021-06-20'),
//         companyAttachmentId: 1,
//         companyBannerId: 1
//     },
// ]

// reservationsCancelMock: Reservations[] = [
//     {
//         id: 1,
//         address: {
//             address: 'Κώστα Βάρναλη 67',
//             city: 'Πετρούπολη',
//             postalCode: '13123'
//         },
//         comment: '',
//         companyId: 1,
//         couponcode: '',
//         discount: '',
//         fullname: 'Epameinondas Theodoropoulos',
//         people: 8,
//         phone: '6934534567',
//         pointsburned: 0,
//         price: 140,
//         quantity: 2,
//         storeName: 'Mylos-1 - Canceled',
//         storeType: 1,
//         wishDate: new Date('2021-06-28T23:30:00'),
//         companyAttachmentId: 1,
//         companyBannerId: 1
        
//     },
//     {
//         id: 2,
//         address: {
//             address: 'Κώστα Βάρναλη 67',
//             city: 'Πετρούπολη',
//             postalCode: '13123'
//         },
//         comment: '',
//         companyId: 1,
//         couponcode: '',
//         discount: '',
//         fullname: 'Epameinondas Theodoropoulos',
//         people: 10,
//         phone: '6934534567',
//         pointsburned: 0,
//         price: 140,
//         quantity: 2,
//         storeName: 'Mylos-2 - Canceled',
//         storeType: 1,
//         wishDate: new Date('2021-06-21'),
//         companyAttachmentId: 1,
//         companyBannerId: 1
//     },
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
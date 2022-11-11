import { DealsAvailability } from "../models/Availability.model"
import { BarReservedSeats } from "../models/BarSeatsInfo.model"
import { CitiesListing } from "../models/CitiesListing.model"
import { Details } from "../models/Details.model"
import { DetailsType } from "../models/DetailsType.model"
import { BarSeatsNameEnum, BeverageTypeEnum, DetailTypeEnum, NotificationTypeEnum, StoreTypeIdEnum } from "../models/enums.model"
import { Faq } from "../models/Faq.model"
import { FeaturedEvents } from "../models/FeaturedEvents.model"
import { FloorPlanInfo } from "../models/FloorPlanInfo.model"
import { ListingStore } from "../models/ListingStore.model"
import { ListingStores } from "../models/listingStores.model"
import { Music } from "../models/Music.model"
import { Notifications } from "../models/Notifications.model"
import { PointsConfiguration } from "../models/PointsOffers.model"
import { RecentReservations } from "../models/RecentReservations.model"
import { RecentSearch } from "../models/recentSearch.model"
import { Reservation } from "../models/Reservation.model"
import { Reservations } from "../models/Reservations.model"
import { ReviewReservationResp, ReviewResp } from "../models/Review.model"
import { StoresMap } from "../models/StoresMap.model"
import { BANNER, BANNER_BAR, BANNER_RAKADIKA, BARS_IMAGE, CLUBS_IMAGE, LIVESTAGES_IMAGE, LOGO_IMAGE, RAKADIKA_IMAGE, RECENT_IMAGE_1, RECENT_IMAGE_2, SVGTEST } from './Files.service'

export let todayMonth = (new Date()).getMonth();

export let ValidReservations: Reservation = {
    id: 1,
    comment: 'Mia wraia vradia',
    storeId: 1,
    couponcode:  '123f45',
    dealId: 0,
    discount: null,
    fullname: 'Αλέξανδρος Ρεζερβάκης',
    people: 0,
    phone: {
          dialCode: '+30',
          internationalNumber: '+306988888888',
          isoCode: 'gr',
          nationalNumber: '6988888888'
    },
    pointsburned: null,
    price: 0,
    bottles: 0,
    wishDate: new Date(),
    liveStagesInfo: {
        studentPass: false,
        reservationSeats: [
            {
                id: 'g1',
                infoId: 'g1_info_1'
            },
            {
                id: 'g1',
                infoId: 'g1_info_2'
            }
        ]
    },
    barSelectedSeats: null,
    notReal: true
}

// export let CancelledReservations: Reservation = {
//     id: 1,
//     comment: null,
//     storeId: 1,
//     couponcode:  '123f45',
//     dealId: 1,
//     discount: null,
//     fullname: 'Kwstas Theofanis',
//     people: 6,
//     phone: '+306988888888',
//     pointsburned: 2000,
//     price: 80,
//     bottles: 1,
//     wishDate: new Date(),
//     liveStagesInfo: {
//         studentPass: false,
//         reservationSeats: [
//             {
//                 id: 'g1',
//                 infoId: 'g1_info_1'
//             },
//         ]
//     },
//     barSelectedSeats: null
// }

export let storesTabStores: ListingStores[] = [
    {
        id: 1,
        name: 'Club',
        city: 'Αθήνα',
        stars: 4.9, // synolika stars magaziou
        starsCount: 1345,
        hasParties: true, //afora tin imera pou zitaw thn pliroforia. Opote an steilw simera. moy stelnei gia simera an exei party
        hasDeals: true,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 70,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true,
    },
    {
        id: 2,
        name: 'Club Both',
        city: 'Αθήνα',
        stars: 4,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 3,
        name: 'Ρακάδικο',
        city: 'Ζωγράφου',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: RAKADIKA_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LIVESTAGES_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 5,
        name: 'Bar',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: BARS_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 0,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Club Plan',
        city: 'Αθήνα 2',
        stars: 5,
        starsCount: 436,
        hasParties: true,
        hasDeals: false,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    // {
    //     id: 7,
    //     name: 'Bar Plan',
    //     city: 'Αθήνα 2',
    //     stars: 5,
    //     starsCount: 436,
    //     hasParties: true,
    //     hasDeals: false,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 0,
    //     minimumReservationPersons: 0,
    //     storeType: StoreTypeIdEnum.BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 8,
    //     name: 'Bar Both',
    //     city: 'Αθήνα 2',
    //     stars: 5,
    //     starsCount: 436,
    //     hasParties: true,
    //     hasDeals: false,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 0,
    //     minimumReservationPersons: 0,
    //     storeType: StoreTypeIdEnum.BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 9,
    //     name: 'Bar Both as Club',
    //     city: 'Φάληρο',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 80,
    //     minimumReservationPersons: 6,
    //     storeType: StoreTypeIdEnum.BAR_CLUBS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    {
        id: 10,
        name: 'Bar as Club',
        city: 'Φάληρο',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: BARS_IMAGE,
        minimumReservationPrice: 80,
        minimumReservationPersons: 6,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 11,
        name: 'Live stage as Club',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LIVESTAGES_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 12,
        name: 'Club as Bar',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 15,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
      id: 13,
      name: 'Club Both as Bar',
      city: 'Αθήνα',
      stars: 4.9, // synolika stars magaziou
      starsCount: 1345,
      hasParties: true, //afora tin imera pou zitaw thn pliroforia. Opote an steilw simera. moy stelnei gia simera an exei party
      hasDeals: true,
      attachmentId: CLUBS_IMAGE,
      minimumReservationPrice: 70,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.CLUBS,
      isOpen: true,
      createDate: new Date(),
      online: true
    },
    {
        id: 14,
        name: 'Live stage Plan',
        city: 'Γλυφάδα',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LIVESTAGES_IMAGE,
        minimumReservationPrice: 120,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 15,
        name: 'Beach bar',
        city: 'Αθήνα',
        stars: 4,
        starsCount: 100,
        hasParties: false,
        hasDeals: false,
        attachmentId: BARS_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 0,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    // {
    //     id: 16,
    //     name: 'Live Stage',
    //     city: 'Αθήνα',
    //     stars: 3.5,
    //     starsCount: 34,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: LIVESTAGES_IMAGE,
    //     minimumReservationPrice: 100,
    //     minimumReservationPersons: 4,
    //     storeType: StoreTypeIdEnum.LIVESTAGES,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 17,
    //     name: 'Bar',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 15,
    //     minimumReservationPersons: 5,
    //     storeType: StoreTypeIdEnum.BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 18,
    //     name: 'Club Plan',
    //     city: 'Αθήνα 2',
    //     stars: 5,
    //     starsCount: 436,
    //     hasParties: true,
    //     hasDeals: false,
    //     attachmentId: CLUBS_IMAGE,
    //     minimumReservationPrice: 64,
    //     minimumReservationPersons: 5,
    //     storeType: StoreTypeIdEnum.CLUBS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 19,
    //     name: 'Bar Plan',
    //     city: 'Αθήνα 2',
    //     stars: 5,
    //     starsCount: 436,
    //     hasParties: true,
    //     hasDeals: false,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 0,
    //     minimumReservationPersons: 0,
    //     storeType: StoreTypeIdEnum.BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 20,
    //     name: 'Bar Both',
    //     city: 'Αθήνα 2',
    //     stars: 5,
    //     starsCount: 436,
    //     hasParties: true,
    //     hasDeals: false,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 0,
    //     minimumReservationPersons: 0,
    //     storeType: StoreTypeIdEnum.BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 21,
    //     name: 'Bar Both as club',
    //     city: 'Φάληρο',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 80,
    //     minimumReservationPersons: 6,
    //     storeType: StoreTypeIdEnum.BAR_CLUBS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 22,
    //     name: 'Bar as Club',
    //     city: 'Φάληρο',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: BARS_IMAGE,
    //     minimumReservationPrice: 80,
    //     minimumReservationPersons: 6,
    //     storeType: StoreTypeIdEnum.BAR_CLUBS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 23,
    //     name: 'Live Stage Plan',
    //     city: 'Αθήνα',
    //     stars: 3.5,
    //     starsCount: 34,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: LIVESTAGES_IMAGE,
    //     minimumReservationPrice: 100,
    //     minimumReservationPersons: 4,
    //     storeType: StoreTypeIdEnum.LIVESTAGES,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    // {
    //     id: 24,
    //     name: 'Club as Bar',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: CLUBS_IMAGE,
    //     minimumReservationPrice: 15,
    //     minimumReservationPersons: 5,
    //     storeType: StoreTypeIdEnum.CLUBS_BARS,
    //     isOpen: true,
    //     createDate: new Date(),
    //     online: true
    // },
    {
        id: 16,
        name: 'Bar Single',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: BARS_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BAR_RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
];

export let FilteredStores: ListingStores[] = [
    // {
    //     id: 1,
    //     name: 'Club',
    //     city: 'Αθήνα',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 70,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Ρακάδικο',
    //     city: 'Ζωγράφου',
    //     stars: 4.5,
    //     starsCount: 2345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 10,
    //     minimumReservationPersons: 5,
    //     storeType: 2,
    //     isOpen: true
    // },
    // {
    //     id: 2,
    //     name: 'Club Both',
    //     city: 'Αθήνα',
    //     stars: 2,
    //     starsCount: 7,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 62,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    {
        id: 2,
        name: 'Club Both',
        city: 'Αθήνα',
        stars: 4,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    // {
    //     id: 4,
    //     name: 'Dirty Blonde',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: false,
    //     attachmentId: LOGO_IMAGE,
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
    //     attachmentId: LOGO_IMAGE,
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
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 66,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // }
];

export let FLOOR_PLAN_INFO_1: FloorPlanInfo = {
    reservedSeatsInfo: [
        {
            id: 'g1',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g2',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g3',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g4',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g5',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g6',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g7',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g8',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g9',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g10',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g11',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g12',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g13',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g14',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g15',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g16',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g17',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g18',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g19',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g20',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g21',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g22',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g23',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g24',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g25',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g26',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g27',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g28',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g29',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g30',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g31',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g32',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g33',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g34',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g35',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g36',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g37',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g38',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g39',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g40',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g41',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g42',
            isAvailable: false,
            image: null,
            userId: 0
        },  
        {
            id: 'g43',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g44',
            isAvailable: true,
            image: null,
            userId: 0
        },
    ]
}

export let FLOOR_PLAN_INFO_2: FloorPlanInfo = {
    // it has the picture if someone has already did a reservations
    reservedSeatsInfo: [
        {
            id: 'g1',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g2',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g3',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g4',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g5',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g6',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g7',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g8',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g9',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g10',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g11',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g12',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g13',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g14',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g15',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g16',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g17',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g18',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g19',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g20',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g21',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g22',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g23',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g24',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g25',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g26',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g27',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g28',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g29',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g30',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g31',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g32',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g33',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g34',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g35',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g36',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g37',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g38',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g39',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g40',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
        {
            id: 'g41',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g42',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g43',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-3.jpg",
            userId: 1
        },
        {
            id: 'g44',
            isAvailable: false,
            image: "https://swiperjs.com/demos/images/nature-4.jpg",
            userId: 5
        },
    ]
}

export let BAR_SEATS_INFO_1: BarReservedSeats = {
    reservedSeatsInfo: [
        {
            infoId: 'b1',
            isAvailable: true
        },
        {
            infoId: 'b2',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b3',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false //gemisan oles oi theseis apo auto kai den exei alles
        },
        {
            infoId: 'b4',
            isAvailable: true
        },
        {
            infoId: 'b5',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b6',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b7',
            isAvailable: true
        },
        {
            infoId: 'b8',
            isAvailable: true
        },
        {
            infoId: 'b9',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b10',
            isAvailable: true
        },
        {
            infoId: 'b11',
            isAvailable: false
        },
        {
            infoId: 'b12',
            isAvailable: false
        },
    ]
}

export let BAR_SEATS_INFO_2: BarReservedSeats = {
    reservedSeatsInfo: [
        {
            infoId: 'b1',
            isAvailable: true
        },
        {
            infoId: 'b2',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b3',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false //gemisan oles oi theseis apo auto kai den exei alles
        },
        {
            infoId: 'b4',
            isAvailable: true
        },
        {
            infoId: 'b5',
            isAvailable: true
        },
        {
            infoId: 'b6',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b7',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b8',
            isAvailable: true
        },
        {
            infoId: 'b9',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b10',
            isAvailable: false
        },
        {
            infoId: 'b11',
            isAvailable: true
        },
        {
            infoId: 'b12',
            isAvailable: true
        },
    ]
}

export let StorePageStoreMock: ListingStore[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Club',
        attachmentId: CLUBS_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Το Club υπάρχει εδω και 15 χρόνια. \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'https://www.facebook.com/',
            instagram: 'https://www.instagram.com/'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 1),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '23',
                        minutes: '30',

                        after: false
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 2),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 4),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 5),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στους 3 ναργιλέδες δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.HOOKAH
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 7),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 8),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 70,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 11),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 13),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 14),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 16),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 17),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 18),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '09',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 21),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '10',
                        minutes: '0',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '0',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 70,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 26),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 27),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 29),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 31),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 70,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 19),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            }
        ]
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Club Both',
        attachmentId: CLUBS_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 21,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g5',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g6',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g7',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g8',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g9',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g10',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g11',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g12',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g13',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g14',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g15',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g16',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g17',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g18',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g19',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g20',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g21',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g22',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g23',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g24',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g25',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g26',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g27',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g28',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g29',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g30',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g31',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g32',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g33',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g34',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g35',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g36',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g37',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g38',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g39',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g40',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g41',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g42',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g43',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g44',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                ]
            }
        },
        info: {
            about: 'Το Club Both υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.9669677,
                lon: 23.7212681
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Κυριακη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                ],
                specialFloorPlan: {
                    maxSeats: 1,
                    plan: SVGTEST,
                    seats: {
                        seatsNumber: 44,
                        seatsInfo: [
                            {
                                id: 'g1',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g2',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g3',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g4',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g5',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g6',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g7',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g8',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g9',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g10',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g11',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g12',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g13',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g14',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g15',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g16',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g17',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g18',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g19',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g20',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g21',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g22',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g23',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g24',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g25',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g26',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g27',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g28',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g29',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g30',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g31',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g32',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g33',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g34',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g35',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g36',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g37',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g38',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g39',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g40',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g41',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g42',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g43',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g44',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                        ]
                    }
                }
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 11),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Τριτη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                        beverageNum: 5,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true
                    },
                ]
            }
        ]
    },
    {
        id: 3,
        storeType: StoreTypeIdEnum.RAKADIKA,
        name: 'Ρακάδικο',
        attachmentId: RAKADIKA_IMAGE,
        bannerId: BANNER_RAKADIKA,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 15,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Τα Ηλισια Πεδια υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\n\n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.969626,
                lon: 23.740207
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 8,
                        price: 10,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
  
                    },
                ],
                event: {
                    eventName: 'Τα τρωμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics:[
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 0, // προσοχη στα ρακαδικα αυτο ειναι 1 ή 0. δηλαδη με ελαχιστη ή οχι καταναλωση
                price: 0, // 0 ή μεγαλυτερο του μηδενοσ με την απο πανω επεξηγηση
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '50'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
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
                event: {
                    eventName: 'Τα τρωμε ολα 2',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '50'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '50'
                    },
                    {
                        hours: '0',
                        minutes: '0',
                        after: true,
                        discount: '50'
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                        discount: '50'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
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
                event: {
                    eventName: 'Έντεχνη βραδιά',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        after: false,
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '0'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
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
                event: {
                    eventName: 'Έντεχνη βραδιά',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        after: false,
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '0'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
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
                event: {
                    eventName: 'Έντεχνη βραδιά',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        after: false,
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '0'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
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
                event: {
                    eventName: 'Έντεχνη βραδιά',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        after: false,
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                        discount: '0'
                    },
                ]
            }
        ]
    },
    {
        id: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Live stage',
        attachmentId: LIVESTAGES_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g5',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g6',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g7',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g8',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g9',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g10',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g11',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g12',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g13',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g14',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g15',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g16',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g17',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g18',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g19',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g20',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g21',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g22',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g23',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g24',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g25',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g26',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g27',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g28',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g29',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g30',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g31',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g32',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g33',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g34',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g35',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g36',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g37',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g38',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g39',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g40',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g41',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g42',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g43',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g44',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                ]
            }
        },
        info: {
            about: 'Το Club Both υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.9714206,
                lon: 23.7371210
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ],
                specialFloorPlan: {
                    maxSeats: 1,
                    plan: SVGTEST,
                    seats: {
                        seatsNumber: 44,
                        seatsInfo: [
                            {
                                id: 'g1',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g2',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g3',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g4',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g5',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g6',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g7',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g8',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g9',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g10',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g11',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g12',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g13',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g14',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g15',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g16',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g17',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g18',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g19',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g20',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g21',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g22',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g23',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g24',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g25',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g26',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g27',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g28',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g29',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g30',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g31',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g32',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g33',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g34',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g35',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g36',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g37',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g38',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g39',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g40',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                            {
                                id: 'g41',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g42',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g43',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g44',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            },
                        ]
                    }
                }
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 400,
                        description: 'Με 3 μπουκάλια δώρο μία κανάτα',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 19),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            }
        ]
    },
    {
        id: 5,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Bar',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Ο Bar υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 4,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'Εσωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-10 άτομα',
                            minPeople: 6,
                            maxPeople: 10,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b6',
                            people: '10 άτομα',
                            minPeople: 10,
                            maxPeople: 10,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Έξωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-10 άτομα',
                            minPeople: 6,
                            maxPeople: 10,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Ταράτσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '3 άτομα',
                            minPeople: 3,
                            maxPeople: 3,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b8',
                            people: '2-3 άτομα',
                            minPeople: 2,
                            maxPeople: 3,
                            minPrice: 30,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b9',
                            people: '10 άτομα',
                            minPeople: 10,
                            maxPeople: 10,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.SOFA
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Αυλή',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b10',
                            people: '8 άτομα',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b11',
                            people: '5 άτομα',
                            minPeople: 5,
                            maxPeople: 5,
                            minPrice: 50,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b12',
                            people: '4 άτομα',
                            minPeople: 4,
                            maxPeople: 4,
                            minPrice: 40,
                            seatName: BarSeatsNameEnum.STAND
                        }
                    ]
                },
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.978007,
                lon: 23.713555
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 16),
                isOpen: true,
                hasEvent: true,
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ],
                specialBarSeats: {
                    maxSeats: 4,
                    barSeatsInfo: [
                        {
                            id: 1,
                            name: 'Εσωτερικός χώρος',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b4',
                                    people: '6-8 άτομα',
                                    minPeople: 6,
                                    maxPeople: 8,
                                    minPrice: 0,
                                    seatName: BarSeatsNameEnum.SOFA
                                },
                                {
                                    infoId: 'b5',
                                    people: '6-9 άτομα',
                                    minPeople: 6,
                                    maxPeople: 9,
                                    minPrice: 0,
                                    seatName: BarSeatsNameEnum.BARSEAT
                                },
                                {
                                    infoId: 'b6',
                                    people: '9 άτομα',
                                    minPeople: 9,
                                    maxPeople: 9,
                                    minPrice: 60,
                                    seatName: BarSeatsNameEnum.TABLE
                                }
                            ]
                        },
                        {
                            id: 2,
                            name: 'Έξωτερικός χώρος',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b1',
                                    people: '6 άτομα',
                                    minPeople: 6,
                                    maxPeople: 6,
                                    minPrice: 60,
                                    seatName: BarSeatsNameEnum.SOFA
                                },
                                {
                                    infoId: 'b2',
                                    people: '6-8 άτομα',
                                    minPeople: 6,
                                    maxPeople: 8,
                                    minPrice: 80,
                                    seatName: BarSeatsNameEnum.TABLE
                                },
                                {
                                    infoId: 'b3',
                                    people: '6-8 άτομα',
                                    minPeople: 6,
                                    maxPeople: 8,
                                    minPrice: 0,
                                    seatName: BarSeatsNameEnum.TABLE
                                }
                            ]
                        },
                        {
                            id: 3,
                            name: 'Ταράτσα',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b7',
                                    people: '3 άτομα',
                                    minPeople: 3,
                                    maxPeople: 3,
                                    minPrice: 0,
                                    seatName: BarSeatsNameEnum.STAND
                                },
                                {
                                    infoId: 'b8',
                                    people: '2-3 άτομα',
                                    minPeople: 2,
                                    maxPeople: 3,
                                    minPrice: 30,
                                    seatName: BarSeatsNameEnum.BARSEAT
                                },
                                {
                                    infoId: 'b9',
                                    people: '10 άτομα',
                                    minPeople: 10,
                                    maxPeople: 10,
                                    minPrice: 100,
                                    seatName: BarSeatsNameEnum.SOFA
                                }
                            ]
                        }
                    ]
                }
            }
        ]
    },
    {
        id: 6,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Club Plan',
        attachmentId: CLUBS_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 22,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 400,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g5',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g6',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g7',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g8',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g9',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g10',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g11',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g12',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g13',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g14',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g15',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g16',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g17',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g18',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g19',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g20',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g21',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g22',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g23',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g24',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g25',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g26',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g27',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g28',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g29',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g30',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g31',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g32',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g33',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g34',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g35',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g36',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g37',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g38',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g39',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g40',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g41',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g42',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g43',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g44',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                ]
            }
        },
        info: {
            about: 'Το Club with Plan υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.973114,
                lon: 23.673157
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 18),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Όλοι πάνω στα τραπέζια',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
  
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Όλοι πάνω στα τραπέζια',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
  
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Όλοι πάνω στα τραπέζια',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
  
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Όλοι πάνω στα τραπέζια',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
  
                ]
            }
        ]
    },
    /*
    {
        id: 7,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Bar Plan',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Ο Bar Plan υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 23),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 8,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Bar Both',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Ο Bar Both υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 4,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'Εσωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Έξωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Ταράτσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '3 άτομα',
                            minPeople: 3,
                            maxPeople: 3,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b8',
                            people: '2-3 άτομα',
                            minPeople: 2,
                            maxPeople: 3,
                            minPrice: 30,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b9',
                            people: '10 άτομα',
                            minPeople: 10,
                            maxPeople: 10,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.SOFA
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Αυλή',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b10',
                            people: '8 άτομα-',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b11',
                            people: '5 άτομα-',
                            minPeople: 5,
                            maxPeople: 5,
                            minPrice: 50,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b12',
                            people: '4 άτομα-',
                            minPeople: 4,
                            maxPeople: 4,
                            minPrice: 40,
                            seatName: BarSeatsNameEnum.STAND
                        }
                    ]
                },
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 26),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Ξανά Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 9,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        name: 'Bar Both as Club',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Bar Both as Club υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                        beverageNum: 1,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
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
                people: 4,
                price: 400,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 27),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
                        beverageNum: 1
                    },
                ],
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
                people: 6,
                price: 80,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
                        beverageNum: 3
  
                    },
                ],
                event: {
                    eventName: 'Blues - Jazz βραδιές',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 100,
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
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    */
    {
        id: 10,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        name: 'Bar as Club',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: SVGTEST,
            seats: null
        },
        info: {
            about: 'Το Bar as Club υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.940675,
                lon: 23.692693
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                        beverageNum: 1,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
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
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 13),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
  
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 160,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 160,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
  
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 160,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    }
                ]
            }
        ]
    },
    {
        id: 11,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Live stage as Club',
        attachmentId: LIVESTAGES_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: SVGTEST,
            seats: null
        },
        info: {
            about: 'Το Club Both υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.932655,
                lon: 23.685720
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Ο Κιάμος στο Live της ζωής του',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 14),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 400,
                        description: 'Με 3 μπουκάλια δώρο μία κανάτα',
                        beverageNum: 3,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                ],
                event: {
                    eventName: 'Ο Κιάμος στο Live της ζωής του',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                event: {
                    eventName: 'Face It Now',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                event: {
                    eventName: 'Face It Now',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                event: {
                    eventName: 'Face It Now',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
                        beverageNum: 4,
                        beverageType: BeverageTypeEnum.BOTTLE
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
                        beverageNum: 2,
                        beverageType: BeverageTypeEnum.BOTTLE
                    }
                ],
                event: {
                    eventName: 'Face It Now',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            }
        ]
    },
    {
        id: 12,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        name: 'Club as Bar',
        attachmentId: CLUBS_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: null,
            seats: null
        },
        info: {
            about: 'Ο μύλος υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 2,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Κεντρικό Σαλέ',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 38.017048,
                lon: 23.691266
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 130,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 31),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    }
                ]
            }
        ]
    },
    {
        id: 13,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        name: 'Club Both as Bar',
        attachmentId: CLUBS_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 5,
                                maxPeople: 5,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g5',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g6',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g7',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g8',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g9',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g10',
                        name: 'VIP',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g11',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g12',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g13',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g14',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g15',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g16',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g17',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g18',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g19',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g20',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g21',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g22',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g23',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g24',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g25',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g26',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g27',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g28',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g29',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g30',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g31',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g32',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g33',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g34',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g35',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g36',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g37',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g38',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g39',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g40',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                    {
                        id: 'g41',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g42',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g43',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g44',
                        name: 'Κεντρικό Σαλέ',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 2,
                                maxPeople: 3,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    },
                ]
            }
        },
        info: {
            about: 'Ο μύλος υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 2,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Κεντρικό Σαλέ',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 38.027699,
                lon: 23.697750
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 1),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 29),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    }
                ]
            }
        ]
    },
    {
        id: 14,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Live stage Plan',
        attachmentId: LIVESTAGES_IMAGE,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g5',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g6',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g7',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g8',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g9',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g10',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g11',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g12',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g13',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g14',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g15',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g16',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g17',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g18',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g19',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g20',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g21',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g22',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g23',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g24',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g25',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g26',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g27',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g28',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g29',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g30',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g31',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g32',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g33',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g34',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g35',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g36',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g37',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g38',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g39',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g40',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                    {
                        id: 'g41',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g42',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g43',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g44',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    },
                ]
            }
        },
        info: {
            about: 'Το Club Both υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.982247,
                lon: 23.745196
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 19),
                isOpen: true,
                hasEvent: true,
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                deals: [],
                musics: [] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                deals: [],
                musics: [] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '1',
                        minutes: '30',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '00',
                        after: true,
                    },
                    {
                        hours: '2',
                        minutes: '30',
                        after: true,
                    },
                ]
            }
        ]
    },
    {
        id: 15,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Beach Bar',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Ο Bar υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 4,
            barSeatsInfo: [
                {
                    id: 1,
                    name: '1η ζώνη απο την θάλλασα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.BED
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 130,
                            seatName: BarSeatsNameEnum.BED
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 130,
                            seatName: BarSeatsNameEnum.BED
                        }
                    ]
                },
                {
                    id: 2,
                    name: '2η ζώνη απο την θάλλασα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.POUF
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.POUF
                        },
                        {
                            infoId: 'b3',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 110,
                            seatName: BarSeatsNameEnum.POUF
                        }
                    ]
                },
                {
                    id: 3,
                    name: '3η ζώνη απο την θάλλασα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '8 άτομα',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.SUNBEDS
                        },
                        {
                            infoId: 'b8',
                            people: '4 άτομα',
                            minPeople: 4,
                            maxPeople: 4,
                            minPrice: 40,
                            seatName: BarSeatsNameEnum.SUNBEDS
                        },
                        {
                            infoId: 'b9',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SUNBEDS
                        }
                    ]
                }
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.968158,
                lon: 23.766643
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '0',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '0',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '0',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '0',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 21),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 16),
                isOpen: true,
                hasEvent: true,
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '8',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '9',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '10',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '11',
                        minutes: '0',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: false,
                    }
                ],
                specialBarSeats: {
                    maxSeats: 4,
                    barSeatsInfo: [
                        {
                            id: 1,
                            name: '1η ζώνη απο την θάλλασα',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b4',
                                    people: '6-8 άτομα',
                                    minPeople: 6,
                                    maxPeople: 8,
                                    minPrice: 140,
                                    seatName: BarSeatsNameEnum.BED
                                },
                                {
                                    infoId: 'b5',
                                    people: '6-9 άτομα',
                                    minPeople: 6,
                                    maxPeople: 9,
                                    minPrice: 150,
                                    seatName: BarSeatsNameEnum.BED
                                },
                                {
                                    infoId: 'b6',
                                    people: '9 άτομα',
                                    minPeople: 9,
                                    maxPeople: 9,
                                    minPrice: 150,
                                    seatName: BarSeatsNameEnum.BED
                                }
                            ]
                        },
                        {
                            id: 2,
                            name: '2η ζώνη απο την θάλλασα',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b1',
                                    people: '6 άτομα',
                                    minPeople: 6,
                                    maxPeople: 6,
                                    minPrice: 110,
                                    seatName: BarSeatsNameEnum.POUF
                                },
                                {
                                    infoId: 'b2',
                                    people: '6-8 άτομα',
                                    minPeople: 6,
                                    maxPeople: 8,
                                    minPrice: 120,
                                    seatName: BarSeatsNameEnum.POUF
                                },
                                {
                                    infoId: 'b3',
                                    people: '9 άτομα',
                                    minPeople: 9,
                                    maxPeople: 9,
                                    minPrice: 130,
                                    seatName: BarSeatsNameEnum.POUF
                                }
                            ]
                        },
                        {
                            id: 3,
                            name: '3η ζώνη απο την θάλλασα',
                            barSeatsInfoDetails: [
                                {
                                    infoId: 'b7',
                                    people: '8 άτομα',
                                    minPeople: 8,
                                    maxPeople: 8,
                                    minPrice: 100,
                                    seatName: BarSeatsNameEnum.SUNBEDS
                                },
                                {
                                    infoId: 'b8',
                                    people: '4 άτομα',
                                    minPeople: 4,
                                    maxPeople: 4,
                                    minPrice: 60,
                                    seatName: BarSeatsNameEnum.SUNBEDS
                                },
                                {
                                    infoId: 'b9',
                                    people: '6 άτομα',
                                    minPeople: 6,
                                    maxPeople: 6,
                                    minPrice: 80,
                                    seatName: BarSeatsNameEnum.SUNBEDS
                                }
                            ]
                        }
                    ]
                }
            }
        ]
    },
    {
        id: 16,
        storeType: StoreTypeIdEnum.BAR_RAKADIKA,
        name: 'Bar Single',
        attachmentId: BARS_IMAGE,
        bannerId: BANNER_BAR,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 15,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Το Bar Single υπάρχει εδω και 15 χρόνια \n\nΕίναι ένα στολίδι για την πόλη μας και με την καινούργια του ανακαίνηση θα σας κάνει να περάσετε ακόμη πιο όμορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2111111111', '2122222222', '2133333333'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.891353,
                lon: 23.732494
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',


                    },
                ],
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
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',


                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',


                    }
                ],
                event: {
                    eventName: 'Private night',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 1, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 12,
                dayTimes: [
                    {
                        hours: '13',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '14',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '15',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '16',
                        minutes: '0',
                        after: true
                    },
                    {
                        hours: '17',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '18',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '19',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '20',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: false,
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',


                    },
                ],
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
                people: 1,
                price: 12,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',


                    },
                ],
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
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 16),
                isOpen: true,
                hasEvent: true,
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
                    eventImg: LOGO_IMAGE
                },
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
                    },
                ],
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
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '22',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '00',
                        after: false,
                    },
                    {
                        hours: '23',
                        minutes: '30',
                        after: false,
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        after: true
                    },
                    {
                        hours: '0',
                        minutes: '00',
                        after: true
                    },
                    {
                        hours: '12',
                        minutes: '00',
                        after: false
                    },
                    {
                        hours: '12',
                        minutes: '30',
                        after: false
                    },
                ]
            }
        ]
    },
    
];

export let mockRecentReservations: RecentReservations[] = [
    {
        id: 1,
        name: 'Club',
        storeAttachmentId: RECENT_IMAGE_1,
        storeId: 1
    },
    {
        id: 2,
        name: 'Club Both',
        storeAttachmentId: RECENT_IMAGE_2,
        storeId: 2
    }
]

export let ReservationsValidMock: Reservations[] = [
    {
        id: 1,
        reservationNumber: '49fks99dk4',
        dealId: 0,
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 10,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
            points: 1000
        },
        price: 100,
        bottles: 2,
        storeName: 'Club',
        storeType: StoreTypeIdEnum.CLUBS,
        wishDate: new Date(2022, todayMonth, 26, 0, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: false
    },
    {
        id: 2,
        reservationNumber: '49fks99dk4',
        dealId: 0,
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 2,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 10,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 80,
        bottles: 2,
        storeName: 'Club Both',
        storeType: StoreTypeIdEnum.CLUBS,
        wishDate: new Date(2022, todayMonth, 22, 0, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: false
    },
    {
        id: 3,
        dealId: 1,
        reservationNumber: '3234dsfdd',
        dealDescription: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί',
        cancelled: false,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Έχουμε άτομα με αναπηρικό καροτσάκι. Οπότε αν μπορείτε μην μας βάλετε σε σταντ',
        storeId: 3,
        couponcode: '',
        discount: '0',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 10,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 100,
        bottles: 0,
        storeName: 'Ρακάδικο',
        storeType: StoreTypeIdEnum.RAKADIKA,
        wishDate: new Date(2022, todayMonth, 15, 21, 30),
        storeAttachmentId: RAKADIKA_IMAGE,
        storeBannerId: BANNER_RAKADIKA,
        pointswon: 100,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    {
        id: 4,
        dealId: 0,
        reservationNumber: '23423gdf4',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Γκάζι',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Ηταν πολύ ωραία η βραδιά',
        storeId: 4,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Live stage',
        storeType: StoreTypeIdEnum.LIVESTAGES,
        wishDate: new Date(2022, todayMonth, 22, 1, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 250,
        reservationSeatsInfo: {
            studentPass: false,
            selectedSeatsInfo: [
                {
                    id: 'g1',
                    infoId: 'g1_info_1',
                    people: '4-6 ατόμα',
                    minPeople: 4,
                    maxPeople: 6,
                    minPrice: 300
                }
            ]
        },
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    {
        id: 5,
        dealId: 0,
        reservationNumber: '34534fecdd',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Παρακαλω η θέση να μην είναι δίπλα σε ηχειο',
        storeId: 5,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Bar',
        storeType: StoreTypeIdEnum.BARS,
        wishDate: new Date(2022, todayMonth, 20, 12, 30),
        storeAttachmentId: BARS_IMAGE,
        storeBannerId: BANNER_BAR,
        pointswon: 100,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: {
            selectedBarSeatsInfo: [
                {
                    id: 1,
                    name: 'Εσωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.BARSEAT
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Ταράτσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '3 άτομα',
                            minPeople: 3,
                            maxPeople: 3,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.STAND
                        },
                    ]
                },
                {
                    id: 4,
                    name: 'Αυλή',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b10',
                            people: '8 άτομα',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    // {
    //     id: 6,
    //     dealId: 0,
    //     reservationNumber: '04ofkds09f',
    //     dealDescription: null,
    //     cancelled: false,
    //     address: {
    //         address: 'Αδελφών Πιερράκου 50',
    //         city: 'Ζωγράφου',
    //         postalCode: '157 71',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: '',
    //     storeId: 7,
    //     couponcode: '',
    //     discount: '0',
    //     fullname: 'Γιάννης Αγονιακ',
    //     people: 8,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 0,
    //     bottles: 0,
    //     storeName: 'Bar Plan',
    //     storeType: StoreTypeIdEnum.BARS,
    //     wishDate: new Date(2022, todayMonth, 24, 22, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: {
    //         studentPass: false,
    //         selectedSeatsInfo: [
    //             {
    //                 id: 'g2',
    //                 infoId: 'g2_info_1',
    //                 people: '5-6 ατόμα',
    //                 minPeople: 5,
    //                 maxPeople: 6,
    //                 minPrice: 350,
    //                 seatName: BarSeatsNameEnum.SUNBEDS
    //             }
    //         ]
    //     },
    //     reservationBarSeatsInfo: null,
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    {
        id: 7,
        dealId: 0,
        reservationNumber: 'anmssd943',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 3,
        couponcode: '',
        discount: '10',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 8,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 10,
        bottles: 0,
        storeName: 'Ρακάδικο',
        storeType: StoreTypeIdEnum.RAKADIKA,
        wishDate: new Date(2022, todayMonth, 25, 21, 30),
        storeAttachmentId: RAKADIKA_IMAGE,
        storeBannerId: BANNER_RAKADIKA,
        pointswon: 100,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: true
        // storeOpen: true
    },
    {
        id: 8,
        dealId: 0,
        reservationNumber: '94llfjs94',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 6,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Club Plan',
        storeType: StoreTypeIdEnum.CLUBS,
        wishDate: new Date(2022, 0, 25, 21, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: {
            studentPass: false,
            selectedSeatsInfo: [
                {
                    id: 'g3',
                    infoId: 'g3_info_2',
                    people: '5-8 ατόμα',
                    minPeople: 5,
                    maxPeople: 8,
                    minPrice: 400
                }
            ]
        },
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    {
        id: 9,
        dealId: 0,
        reservationNumber: '0494ifjasadf34',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Γκάζι',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Ηταν πολύ ωραία η βραδιά',
        storeId: 6,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 240,
        bottles: 0,
        storeName: 'Club Plan',
        storeType: StoreTypeIdEnum.CLUBS,
        wishDate: new Date(2022, todayMonth, 25, 0, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 100,
        reservationSeatsInfo: {
            studentPass: false,
            selectedSeatsInfo: [
                {
                    id: 'g2',
                    infoId: 'g2_info_1',
                    people: '5-6 ατόμα',
                    minPeople: 5,
                    maxPeople: 6,
                    minPrice: 350
                }
            ]
        },
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    // {
    //     id: 10,
    //     dealId: 0,
    //     reservationNumber: '04kfad94',
    //     dealDescription: null,
    //     cancelled: false,
    //     address: {
    //         address: 'Διονυσίου Αρεοπαγίτου 22',
    //         city: 'Φάληρο',
    //         postalCode: '11742',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
    //     storeId: 9,
    //     couponcode: '',
    //     discount: '',
    //     fullname: 'Αλέξανδρος Ρεζερβάκης',
    //     people: 0,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 0,
    //     bottles: 0,
    //     storeName: 'Bar Both as Club',
    //     storeType: StoreTypeIdEnum.BAR_CLUBS,
    //     wishDate: new Date(2022, todayMonth, 25, 0, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: {
    //         studentPass: false,
    //         selectedSeatsInfo: [
    //             {
    //                 id: 'g1',
    //                 infoId: 'g1_info_1',
    //                 people: '4-6 ατόμα',
    //                 minPeople: 4,
    //                 maxPeople: 6,
    //                 minPrice: 300
    //             }
    //         ]
    //     },
    //     reservationBarSeatsInfo: null,
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    {
        id: 11,
        dealId: 0,
        reservationNumber: 'aals0948k',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Φάληρο',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
        storeId: 10,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 10,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 160,
        bottles: 2,
        storeName: 'Bar as Club',
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        wishDate: new Date(2022, todayMonth, 25, 0, 30),
        storeAttachmentId: BARS_IMAGE,
        storeBannerId: BANNER_BAR,
        pointswon: 100,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    {
        id: 12,
        dealId: 1,
        reservationNumber: '040jfjs9d9',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 11,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 11,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 500,
        bottles: 4,
        storeName: 'Live stage as Club',
        storeType: StoreTypeIdEnum.LIVESTAGES,
        wishDate: new Date(2022, todayMonth, 15, 0, 30),
        storeAttachmentId: LIVESTAGES_IMAGE,
        storeBannerId: BANNER,
        pointswon: 250,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    // {
    //     id: 13,
    //     dealId: 0,
    //     reservationNumber: '123jd9d89',
    //     dealDescription: null,
    //     cancelled: false,
    //     address: {
    //         address: 'Διονυσίου Αρεοπαγίτου 22',
    //         city: 'Φάληρο',
    //         postalCode: '11742',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
    //     storeId: 9,
    //     couponcode: '',
    //     discount: '',
    //     fullname: 'Αλέξανδρος Ρεζερβάκης',
    //     people: 12,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 400,
    //     bottles: 3,
    //     storeName: 'Bar Both as Club',
    //     storeType: StoreTypeIdEnum.BAR_CLUBS,
    //     wishDate: new Date(2022, todayMonth, 25, 0, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: null,
    //     reservationBarSeatsInfo: null,
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    // {
    //     id: 14,
    //     dealId: 0,
    //     reservationNumber: '349fif9',
    //     dealDescription: null,
    //     cancelled: false,
    //     address: {
    //         address: 'Αδελφών Πιερράκου 50',
    //         city: 'Ζωγράφου',
    //         postalCode: '157 71',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: '',
    //     storeId: 8,
    //     couponcode: '',
    //     discount: '0',
    //     fullname: 'Μήτσος Ρεζερβάκης',
    //     people: 8,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 0,
    //     bottles: 0,
    //     storeName: 'Bar Both',
    //     storeType: StoreTypeIdEnum.BARS,
    //     wishDate: new Date(2022, todayMonth, 24, 22, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: {
    //         studentPass: false,
    //         selectedSeatsInfo: [
    //             {
    //                 id: 'g2',
    //                 infoId: 'g2_info_1',
    //                 people: '5-6 ατόμα',
    //                 minPeople: 5,
    //                 maxPeople: 6,
    //                 minPrice: 350,
    //                 seatName: BarSeatsNameEnum.SUNBEDS
    //             }
    //         ]
    //     },
    //     reservationBarSeatsInfo: null,
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    // {
    //     id: 15,
    //     dealId: 0,
    //     reservationNumber: '49fjvnxma',
    //     dealDescription: null,
    //     cancelled: false,
    //     address: {
    //         address: 'Αδελφών Πιερράκου 50',
    //         city: 'Ζωγράφου',
    //         postalCode: '157 71',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: '',
    //     storeId: 8,
    //     couponcode: '',
    //     discount: '0',
    //     fullname: 'Δημήτρης Ρεζερβάκης',
    //     people: 8,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 0,
    //     bottles: 0,
    //     storeName: 'Bar Both',
    //     storeType: StoreTypeIdEnum.BARS,
    //     wishDate: new Date(2022, todayMonth, 24, 22, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: null,
    //     reservationBarSeatsInfo: {
    //         selectedBarSeatsInfo: [
    //             {
    //                 id: 1,
    //                 name: 'Εσωτερικός χώρος',
    //                 barSeatsInfoDetails: [
    //                     {
    //                         infoId: 'b5',
    //                         people: '6-9 άτομα',
    //                         minPeople: 6,
    //                         maxPeople: 9,
    //                         minPrice: 0,
    //                         seatName: BarSeatsNameEnum.BARSEAT
    //                     }
    //                 ]
    //             },
    //             {
    //                 id: 3,
    //                 name: 'Ταράτσα',
    //                 barSeatsInfoDetails: [
    //                     {
    //                         infoId: 'b7',
    //                         people: '3 άτομα',
    //                         minPeople: 3,
    //                         maxPeople: 3,
    //                         minPrice: 0,
    //                         seatName: BarSeatsNameEnum.STAND
    //                     },
    //                 ]
    //             },
    //             {
    //                 id: 4,
    //                 name: 'Αυλή',
    //                 barSeatsInfoDetails: [
    //                     {
    //                         infoId: 'b10',
    //                         people: '8 άτομα',
    //                         minPeople: 8,
    //                         maxPeople: 8,
    //                         minPrice: 80,
    //                         seatName: BarSeatsNameEnum.TABLE
    //                     }
    //                 ]
    //             }
    //         ]
    //     },
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    {
        id: 16,
        dealId: 0,
        reservationNumber: 'qaxmvr948',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Γκάζι',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Ηταν πολύ ωραία η βραδιά',
        storeId: 13,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Club Both as Bar',
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        wishDate: new Date(2022, todayMonth, 29, 1, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: {
            selectedBarSeatsInfo: [
                {
                    id: 2,
                    name: 'Κεντρικό Σαλέ',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        }
                    ]
                }
            ]
        },
        confirmed: true,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    // {
    //     id: 17,
    //     dealId: 1,
    //     reservationNumber: '123jdnmv9d',
    //     dealDescription: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
    //     cancelled: false,
    //     address: {
    //         address: 'Αδελφών Πιερράκου 50',
    //         city: 'Ζωγράφου',
    //         postalCode: '157 71',
    //         coordinates: {
    //             lat: 37.971625,
    //             lon: 23.726379
    //         }
    //     },
    //     comment: '',
    //     storeId: 8,
    //     couponcode: '',
    //     discount: '0',
    //     fullname: 'Νίκος Ρεζερβάκης',
    //     people: 8,
    //     phone: '6988888888',
    //     pointsburned: 0,
    //     price: 0,
    //     bottles: 0,
    //     storeName: 'Bar Both',
    //     storeType: StoreTypeIdEnum.BARS,
    //     wishDate: new Date(2022, todayMonth, 24, 22, 30),
    //     storeAttachmentId: BARS_IMAGE,
    //     storeBannerId: BANNER_BAR,
    //     pointswon: 250,
    //     reservationSeatsInfo: null,
    //     reservationBarSeatsInfo: {
    //         selectedBarSeatsInfo: [
    //             {
    //                 id: 1,
    //                 name: 'Εσωτερικός χώρος',
    //                 barSeatsInfoDetails: [
    //                     {
    //                         infoId: 'b5',
    //                         people: '6-9 άτομα',
    //                         minPeople: 6,
    //                         maxPeople: 9,
    //                         minPrice: 0,
    //                         seatName: BarSeatsNameEnum.BARSEAT
    //                     }
    //                 ]
    //             }
    //         ]
    //     },
    //     confirmed: true,
    //     noShow: false
    //     // storeOpen: true
    // },
    {
        id: 18,
        dealId: 1,
        reservationNumber: '12sdfvg9',
        dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 13,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Club Both as Bar',
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        wishDate: new Date(2022, todayMonth, 10, 1, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: {
            selectedBarSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        confirmed: true,
        noShow: true,
        completed: false
        // storeOpen: false
    },
    {
        id: 19,
        dealId: 0,
        reservationNumber: '934848fjfj',
        dealDescription: null,
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Παρακαλω η θεσεις να εχυν προσβαση για αναπηρικα καροτσακια',
        storeId: 12,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Club as Bar',
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        wishDate: new Date(2022, todayMonth, 24, 12, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: {
            selectedBarSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Κεντρική Αίθουσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        confirmed: true,
        noShow: true,
        completed: false
        // storeOpen: true
    },
    {
        id: 20,
        dealId: 1,
        reservationNumber: '12asd45fv56',
        dealDescription: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
        cancelled: false,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: 'Παρακαλω η θεσεις να εχυν προσβαση για αναπηρικα καροτσακια',
        storeId: 12,
        couponcode: '95jf93',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 0,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 0,
        bottles: 0,
        storeName: 'Club as Bar',
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        wishDate: new Date(2022, todayMonth, 30, 12, 30),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 150,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: {
            selectedBarSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        confirmed: true,
        noShow: true,
        completed: false
        // storeOpen: true
    },
];

export let TotalNumberOfValidReservations: number = ReservationsValidMock.length;
  
export let ReservationsCancelMock: Reservations[] = [
    {
        id: 220,
        dealId: 1,
        reservationNumber: '777544dfdgf',
        dealDescription: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
        cancelled: true,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 8,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 140,
        bottles: 2,
        storeName: 'Club',
        storeType: 1,
        wishDate: new Date('2021-06-28T23:30:00'),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 0,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: true,
        noShow: true,
        completed: false
        // storeOpen: true
    },
    {
        id: 210,
        dealId: 1,
        reservationNumber: '34534fgf534',
        dealDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί',
        cancelled: true,
        address: {
            address: 'Διονυσίου Αρεοπαγίτου 22',
            city: 'Αθήνα',
            postalCode: '11742',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        comment: '',
        storeId: 1,
        couponcode: '',
        discount: '',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 10,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 140,
        bottles: 2,
        storeName: 'Club',
        storeType: 1,
        wishDate: new Date('2021-06-21'),
        storeAttachmentId: CLUBS_IMAGE,
        storeBannerId: BANNER,
        pointswon: 0,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: false,
        noShow: false,
        completed: false
        // storeOpen: true
    },
    {
        id: 3,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 37.971625,
                lon: 23.726379
            }
        },
        reservationNumber: '3453wdfgf534',
        dealDescription: '',
        cancelled: true,
        comment: '',
        storeId: 3,
        couponcode: '',
        discount: '10',
        fullname: 'Αλέξανδρος Ρεζερβάκης',
        people: 8,
        phone: '6988888888',
        pointsBurned: {
            giftDescription: null,
            points: 0
        },
        price: 20,
        bottles: 0,
        storeName: 'Ρακάδικο',
        storeType: 2,
        wishDate: new Date('2021-06-20T19:30:00'),
        storeAttachmentId: RAKADIKA_IMAGE,
        storeBannerId: BANNER_RAKADIKA,
        pointswon: 0,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: false,
        dealId: 0,
        noShow: false,
        completed: false
  
    },
  //     {
  //         id: 4,
  //         address: {
  //             address: 'Διονυσίου Αρεοπαγίτου 22',
  //             city: 'Αθήνα',
  //             postalCode: '11742'
  //         },
  //         comment: '',
  //         storeId: 4,
  //         couponcode: '',
  //         discount: '',
  //         fullname: 'Αλέξανδρος Ρεζερβάκης',
  //         people: 10,
  //         phone: '6988888888',
  //         pointsburned: 0,
  //         price: 240,
  //         ,
  //         storeName: 'Mpouzoukia-4 - Canceled',
  //         storeType: 3,
  //         wishDate: new Date('2021-06-20'),
  //         storeAttachmentId: 1,
  //         storeBannerId: 1,
        // pointswon: 0
  //     },
];

export let TotalNumberOfCancelReservations: number = ReservationsCancelMock.length;

export let ExistingReview: ReviewResp[] = [
    {
        header: {
            storeId:  4,
            reservationId: 4,
            comment: 'Πολυ ωραιο μερος και δεν το περιμενα',
            createdate:new Date('2021-11-20') ,
            averageStars: 4.5,
            firstName: 'Αλέξανδρος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 4,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  3,
            reservationId: 3,
            comment: 'Πολυ ωραιο μερος. Ο Θανος που ειναι ο ιδιοκτητης ηταν παρα πολυ ευγενικος και εξυπηρετικος. Χρειαστικαμε αλλο ενα τραπεζι τελικα γιατι ηρθαν μετα κατι φιλοι μας και μας βοηθησε αμεσως. Το φαγητο εξαιρετικο',
            createdate:new Date('2021-11-20') ,
            averageStars: 4.5,
            firstName: 'Γιάννα Ρεζερβάκη'
        },
        detail: [
            {
                stars: 4,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    }
];

export let USER_REVIEWS: ReviewResp[] = [
    {
        header: {
            storeId:  4,
            reservationId: 4,
            comment: 'Πολυ ωραιο μερος. Ηταν μια ωραια βραδιά και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.5,
            firstName: 'Ναταλία Ρεζερβάκη'
        },
        detail: [
            {
                stars: 4,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο service',
            createdate: new Date('2021-11-20') ,
            averageStars: 3.6,
            firstName: 'Πάνος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 3,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  2,
            reservationId: 2,
            comment: 'Πολυ καλο ποτό',
            createdate: new Date('2021-11-20') ,
            averageStars: 3.8,
            firstName: 'Σωτήρης Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
];

export let USER_REVIEWS_SPESIFIC_STORE: ReviewResp[] = [
    {
        header: {
            storeId:  1,
            reservationId: 4,
            comment: 'Πολυ ωραιο μερος. Ηταν μια ωραια βραδιά και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.5,
            firstName: 'Κατερίνα Ρεζερβάκη'
        },
        detail: [
            {
                stars: 4,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.5,
            firstName: 'Αθηνά Ρεζερβάκη'
        },
        detail: [
            {
                stars: 3,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος για να διασκεδάσεις',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.7,
            firstName: 'Νεκτάριος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος για το βράδυ',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.0,
            firstName: 'Πάνος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος και ο χωρος εκπληκτικός',
            createdate: new Date('2021-11-20') ,
            averageStars: 3.8,
            firstName: 'Θωμάς Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 3.9,
            firstName: 'Χρήστος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 3.9,
            firstName: 'Ναταλία Ρεζερβάκη'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 5,
            firstName: 'Μαρία Ρεζερβάκη'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.8,
            firstName: 'Νώντας Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.4,
            firstName: 'Δέσποινα Ρεζερβάκη'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.3,
            firstName: 'Μάριος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 5,
            firstName: 'Κώστας Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.1,
            firstName: 'Μανώλξς Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.8,
            firstName: 'Τάσος Ρεζερβάκης'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
    {
        header: {
            storeId:  1,
            reservationId: 2,
            comment: 'Πολυ ωραιο μερος',
            createdate: new Date('2021-11-20') ,
            averageStars: 4.8,
            firstName: 'Τασούλα Ρεζερβάκη'
        },
        detail: [
            {
                stars: 2,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 5,
                type: DetailTypeEnum.place
            },
            {
                stars: 4,
                type: DetailTypeEnum.service
            },
            {
                stars: 3,
                type: DetailTypeEnum.quality
            }
        ]
    },
];

export let UserReviewReservationArray: ReviewReservationResp[] = [
    {
        review: {
            header: {
                storeId: 4,
                averageStars: 4.5,
                comment: 'Πολυ ωραιο μερος 1. Πολυ ωραιο μερος. Ηταν μια ωραια βραδιά και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
                createdate: new Date('2021-11-20'),
                reservationId: 4,
                firstName: 'Αλέξανδρος Ρεζερβάκης'
            },
            detail: [
                {
                    stars: 4,
                    type: DetailTypeEnum.entairainment
                },
                {
                    stars: 5,
                    type: DetailTypeEnum.place
                },
                {
                    stars: 4,
                    type: DetailTypeEnum.service
                },
                {
                    stars: 3,
                    type: DetailTypeEnum.quality
                }
            ]
        },
        reservation: {
            // cancelled: false,
            address: {
                address: 'Διονυσίου Αρεοπαγίτου 22',
                city: 'Αθήνα',
                postalCode: '11742',
                coordinates: {
                    lat: 37.971625,
                    lon: 23.726379
                }
            },
            // comment: '',
            storeId: 4,
            // couponcode: '',
            // discount: '',
            // fullname: 'Αλέξανδρος Ρεζερβάκης',
            // people: 10,
            // phone: '6988888888',
            // pointsburned: 0,
            // price: 240,
            // bottles: 2,
            storeName: 'Live stage',
            storeType: StoreTypeIdEnum.LIVESTAGES,
            // wishDate: new Date('2021-11-23'),
            storeAttachmentId: LIVESTAGES_IMAGE,
            storeBannerId: BANNER,
            // pointswon: 250,
            id: 4,
            // dealId: 1,
            // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
            // reservationSeatsInfo: {
            //     studentPass: false,
            //     selectedSeatsInfo: [
            //         {
            //             id: 'g1',
            //             infoId: 'g1_info_1',
            //             people: '4-6 ατόμα',
            //             minPeople: 4,
            //             maxPeople: 6,
            //             minPrice: 300
            //         },
            //         {
            //             id: 'g1',
            //             infoId: 'g1_info_2',
            //             people: '4-6 ατόμα',
            //             minPeople: 5,
            //             maxPeople: 8,
            //             minPrice: 400
            //         }
            //     ]
            // },
            // reservationBarSeatsInfo: null
        }
    },
    {
        review: {
            header: {
                storeId:  1,
                reservationId: 2,
                comment: 'Πολύ ωραίο μέρος ενώ δεν το περίμενα',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.6,
                firstName: 'Αλέξανδρος Ρεζερβάκης'
            },
            detail: [
                {
                    stars: 3,
                    type: DetailTypeEnum.entairainment
                },
                {
                    stars: 3,
                    type: DetailTypeEnum.place
                },
                {
                    stars: 4,
                    type: DetailTypeEnum.service
                },
                {
                    stars: 3,
                    type: DetailTypeEnum.quality
                }
            ]
        },
        reservation: {
            id: 2,
            // dealId: 1,
            // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
            // cancelled: false,
            address: {
                address: 'Διονυσίου Αρεοπαγίτου 22',
                city: 'Αθήνα',
                postalCode: '11742',
                coordinates: {
                    lat: 37.971625,
                    lon: 23.726379
                }
            },
            // comment: '',
            storeId: 2,
            // couponcode: '',
            // discount: '',
            // fullname: 'Αλέξανδρος Ρεζερβάκης',
            // people: 10,
            // phone: '6988888888',
            // pointsburned: 0,
            // price: 140,
            // bottles: 2,
            storeName: 'Club Both',
            storeType: StoreTypeIdEnum.CLUBS,
            // wishDate: new Date('2021-11-21'),
            storeAttachmentId: CLUBS_IMAGE,
            storeBannerId: BANNER,
            // pointswon: 250,
            // reservationSeatsInfo: null,
            // reservationBarSeatsInfo: null
        }
    },
    {
        review: {
            header: {
                storeId:  2,
                reservationId: 2,
                comment: 'Αξιζεί πολύ να το επισκεφτεί κάποιος',
                createdate: new Date('2021-11-20') ,
                averageStars: 3.8,
                firstName: 'Αλέξανδρος Ρεζερβάκης'
            },
            detail: [
                {
                    stars: 2,
                    type: DetailTypeEnum.entairainment
                },
                {
                    stars: 5,
                    type: DetailTypeEnum.place
                },
                {
                    stars: 4,
                    type: DetailTypeEnum.service
                },
                {
                    stars: 3,
                    type: DetailTypeEnum.quality
                }
            ]
        },
        reservation: {
            id: 2,
            // dealId: 1,
            // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
            // cancelled: false,
            address: {
                address: 'Διονυσίου Αρεοπαγίτου 22',
                city: 'Αθήνα',
                postalCode: '11742',
                coordinates: {
                    lat: 37.971625,
                    lon: 23.726379
                }
            },
            // comment: '',
            storeId: 2,
            // couponcode: '',
            // discount: '',
            // fullname: 'Αλέξανδρος Ρεζερβάκης',
            // people: 10,
            // phone: '6988888888',
            // pointsburned: 0,
            // price: 140,
            // bottles: 2,
            storeName: 'Club Both',
            storeType: StoreTypeIdEnum.CLUBS,
            // wishDate: new Date('2021-11-21'),
            storeAttachmentId: CLUBS_IMAGE,
            storeBannerId: BANNER,
            // pointswon: 250,
            // reservationSeatsInfo: null,
            // reservationBarSeatsInfo: null
        }
    },
];

// export let AvailabilityRakadikaStep2: Availability[] = [
//     {
//         availability: true,
//         date: 
//     }
// ]

export let SearchListingStores: ListingStores[] = [
    {
        id: 1,
        name: 'Club',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 5,
        hasParties: false,
        hasDeals: true,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 61,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 2,
        name: 'Club Both',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: true,
        hasDeals: true,
        attachmentId: LIVESTAGES_IMAGE,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 3,
        name: 'Ρακάδικο',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: false,
        attachmentId: RAKADIKA_IMAGE,
        minimumReservationPrice: 12,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 5,
        name: 'Bar',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 6787,
        hasParties: false,
        hasDeals: true,
        attachmentId: BARS_IMAGE,
        minimumReservationPrice: 65,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Club Plan',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 123,
        hasParties: true,
        hasDeals: true,
        attachmentId: CLUBS_IMAGE,
        minimumReservationPrice: 66,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    }
]

export let POINTS_CONFIGURATION: PointsConfiguration[] = [
    {
        storeId: 0,
        text: 'Πρώτη κράτηση',
        value: 300
    },
    // {
    //     storeId: 0,
    //     text: 'Επόμενες κρατήσεις',
    //     value: 250
    // },
    {
        storeId: 0,
        text: 'Κριτική',
        value: 20
    },
    {
        storeId: StoreTypeIdEnum.LIVESTAGES,
        text: 'Μπουζούκια',
        value: 250
    },
    {
        storeId: StoreTypeIdEnum.CLUBS,
        text: 'Clubs',
        value: 150
    },
    {
        storeId: StoreTypeIdEnum.BEACH_BARS,
        text: 'Beach Bars',
        value: 150
    },
    {
        storeId: StoreTypeIdEnum.BARS,
        text: 'Bars',
        value: 100
    },
    {
        storeId: StoreTypeIdEnum.RAKADIKA,
        text: 'Ρακάδικα',
        value: 100
    },
    // {
    //     storeId: 1,
    //     text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
    //     value: 4000
    // },
    // {
    //     storeId: 1,
    //     text: 'Κερδίζετε 2 μπουκάλια',
    //     value: 3000
    // },
    // {
    //     storeId: 1,
    //     text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
    //     value: 2000
    // },
    // {
    //     storeId: 1,
    //     text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
    //     value: 1000
    // },
    // {
    //     storeId: 3,
    //     text: 'Κερδίζετε ένα απλό μπουκάλι της επιλογή σας',
    //     value: 4000
    // },
    // {
    //     storeId: 3,
    //     text: 'Κερδίζετε 2 γύρες σφηνάκια',
    //     value: 3000
    // },
    // {
    //     storeId: 3,
    //     text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
    //     value: 2000
    // },
    // {
    //     storeId: 3,
    //     text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
    //     value: 1000
    // },
    // {
    //     storeId: 2,
    //     text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
    //     value: 4000
    // },
    // {
    //     storeId: 2,
    //     text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
    //     value: 3000
    // },
    // {
    //     storeId: 2,
    //     text: 'Έχετε δώρο μία ποικιλία μεγάλη',
    //     value: 2000
    // },
    // {
    //     storeId: 2,
    //     text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
    //     value: 1000
    // },
];

export let POINTS_OFFERS: PointsConfiguration[] = [
    {
        storeId: 1,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 1,
        text: 'Κερδίζετε 2 μπουκάλια',
        value: 3000
    },
    {
        storeId: 1,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 1,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 2,
        text: 'Κερδίζετε 35% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 2,
        text: 'Κερδίζετε 1.5 μπουκάλια',
        value: 3000
    },
    {
        storeId: 2,
        text: 'Έχετε έκπτωση 22€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 2,
        text: 'Έχετε έκπτωση 12€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 3,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 3,
        text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
        value: 3000
    },
    {
        storeId: 3,
        text: 'Έχετε δώρο μία ποικιλία μεγάλη',
        value: 2000
    },
    {
        storeId: 3,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
    // {
    //     storeId: 4,
    //     text: 'Κερδίζετε ένα απλό μπουκάλι της επιλογή σας',
    //     value: 4000
    // },
    // {
    //     storeId: 4,
    //     text: 'Κερδίζετε 2 γύρες σφηνάκια',
    //     value: 3000
    // },
    {
        storeId: 4,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 4,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε 30% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε από 1 coctail ολη η παρέα',
        value: 3000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε από 1 ποτό όλη η παρέα',
        value: 2000
    },
    {
        storeId: 5,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
    {
        storeId: 6,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 6,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 7,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 7,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 8,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 8,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 9,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 9,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 10,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 10,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 11,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 11,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 12,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 12,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 13,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 13,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 14,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 14,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 16,
        text: 'Κερδίζετε από 1 coctail ολη η παρέα',
        value: 3000
    },
    {
        storeId: 16,
        text: 'Κερδίζετε από 1 ποτό όλη η παρέα',
        value: 2000
    },
    {
        storeId: 16,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
];

export let DetailTypes: DetailsType[] = [
    {
        code: DetailTypeEnum.entairainment,
        name:"Διασκέδαση",
        description:"Πώς πέρασες στο μαγαζί;", 
    },
    {
        code: DetailTypeEnum.service, 
        name:"Εξυπηρέτηση", 
        description:"Πώς ήταν η εξυπηρέτηση που είχες;", 
    },
    {
        code: DetailTypeEnum.place,
        name:"Χώρος",
        description:"Πόσο σου άρεσε ο χώρος;",
    },
    {
        code: DetailTypeEnum.quality,
        name:"Ποιότητα",
        description:"Πόσο καλή ήταν η ποιότητα των προιόντων;",
    }
];

export let StepDealsAvailability: DealsAvailability = {
    
    availability: true,
    dayTimes: []
}

export let StepDealsAvailabilityRakadika: DealsAvailability = {
    availability: true,
    dayTimes: [
        {
            hours: (Math.floor(Math.random() * 5) + 18).toString(),
            minutes: '00',
            discount: '0',
            after: false
        },
        {
            hours: '0',
            minutes: '30',
            discount: '0',
            after: true
        },
        {
            hours: (Math.floor(Math.random() * 5) + 18).toString(),
            minutes: '00',
            discount: '0',
            after: false
        },
        {
            hours: '1',
            minutes: '00',
            discount: '0',
            after: true
        },
        {
            hours: '21',
            minutes: '30',
            discount: '0',
            after: false
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '0',
            after: false
        }
    ]
}

//prepei na valoume stripe gia na ginete propliromi enos posou gia tis imeres typou (prwtoxronia, pasxa ktlp), 

export let DETAILS: Details = {
    cancelationChangeReservation: "Το reserve  σου δίνει την δυνατότητα να επεξεργαστείς και να ακυρώσεις την κράτηση σου. Σε περίπτωση που δεν μπορείς να παρεβρεθείς στο μαγαζί \n σε παρακαλούμε ακύρωσε την κράτηση ώστε το μαγαζί να γνωρίζει την διαθεσιμότητα του. Την κράτηση σου μπορείς να την επεξεργαστείς μέχρι την ώρα που έχεις δηλώσει",
    rulesOfStore: "Το κάθε μαγαζί έχει τους δικούς του όρους λειτουργίας και δεν έχουν σχέση με την εφαρμογή του Reserve. Με την κράτηση σας αποδέχεστε αυτούς τους όρους και συμφωνείτε μαζί τους.\n Παρακάτω μπορείς να διαβάσεις τους Ορους για το μαγαζί '   ': Στο μαγαζί επιτρέπονται άτομα μόνο με ευπρεπές ντύσιμο. Αυτό σημαίνει ότι άτομα που φοράνε φόρμες, παντόφλες αμάνικες δεν επιτρέπονται στο μαγαζί ακόμη και σε περίπτωση που έχουν κάνει κράτηση"
}

export let CITIES: CitiesListing = {
    currentCity: {
        id: 1,
        name: 'Αθήνα'
    },
    cities: [
        {
            id: 1,
            name: 'Αθήνα'
        },
        // {
        //     id: 2,
        //     name: 'Θεσσαλονική'
        // },
        // {
        //     id: 3,
        //     name: 'Πάτρα'
        // },
        // {
        //     id: 4,
        //     name: 'Ιωάννινα'
        // }
    ]
}

export let NEW_ENTRY_STORES: ListingStores[] = [
    {
        id: 1,
        name: 'Club',
        city: 'Αθήνα',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 70,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 3,
        name: 'Ρακάδικο',
        city: 'Ζωγράφου',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 10,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 2,
        name: 'Club Both',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 5,
        name: 'Bar',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Club Plan',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 43,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    }
];

export let NEW_ENTRY_EVENTS: FeaturedEvents[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.CLUBS,
        eventName: 'Τα σπάμε όλα',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.CLUBS,
        eventName: 'Τα σπάμε όλα την Παρασκευή',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
    {
        id: 3,
        storeType: StoreTypeIdEnum.RAKADIKA,
        eventName: 'Έντεχνη βραδιά',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
    {
        id: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        eventName: 'Private night',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
    {
        id: 5,
        storeType: StoreTypeIdEnum.BARS,
        eventName: 'Private night',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
    {
        id: 6,
        storeType: StoreTypeIdEnum.CLUBS,
        eventName: 'Όλοι πάνω στα τραπέζια',
        eventText: 'Το καλύτερο event της πόλης μαζί με τρομερές μουσικές και σίγουρα πολύ χόρό. \n\nΣας περιμένουμε για να περάσουμε μαζί μία από τις καλύτερες βραδιές της ζωή σας',
        eventImg: LOGO_IMAGE
    },
];

export let HOME_PAGE_IMAGES = [
   '../../assets/img/clubs/club-image.jpg',
    '../../assets/img/clubs/mpouzoukia.jpg',
    '../../assets/img/clubs/rakadika.jpg',
    '../../assets/img/bar2.jpg',
]

export let NEW_STORE_IMAGES = [
    '../../assets/img/clubs/club-image.jpg',
    '../../assets/img/clubs/mpouzoukia.jpg',
    '../../assets/img/clubs/rakadika.jpg',
    '../../assets/img/bar2.jpg',
    '../../assets/img/rakadika/ilisia1.jpg',
    '../../assets/img/clubs/nightclub.jpg',
]

export let MUSIC: Music[] = [
    {
        id: 1,
        name: 'Rnb'
    },
    {
        id: 2,
        name: 'Ελληνικά'
    },
    {
        id: 3,
        name: 'Pop'
    },
    {
        id: 4,
        name: 'Rock'
    },
    {
        id: 5,
        name: 'House'
    },
    {
        id: 6,
        name: 'Drum `n` Bass'
    },
    {
        id: 7,
        name: 'Τσιφτετελια'
    },
    {
        id: 8,
        name: 'Έντεχνα'
    },
    {
        id: 9,
        name: 'Λαικά'
    },
    {
        id: 10,
        name: 'Mainstream Ελληνικά'
    },
    {
        id: 11,
        name: 'Alternative'
    },
    {
        id: 12,
        name: 'Rap'
    },
    {
        id: 13,
        name: 'Afro'
    },
    {
        id: 14,
        name: 'Hip Hop'
    },
    {
        id: 15,
        name: 'Trap'
    },
    {
        id: 16,
        name: 'Techno'
    },
    {
        id: 17,
        name: 'Reggae'
    },
    {
        id: 18,
        name: 'Disco'
    },
    {
        id: 19,
        name: 'Funk'
    },
    {
        id: 20,
        name: 'Latin'
    },
    {
        id: 21,
        name: 'Soul'
    },
    {
        id: 22,
        name: 'Jazz'
    },
    {
        id: 23,
        name: 'Electronic'
    },
    {
        id: 24,
        name: 'Blues'
    },
    {
        id: 25,
        name: 'Dance'
    },
    {
        id: 26,
        name: 'Chill'
    }
];

// επιστρεφει τις τελευταιες 25 ενημερωσεις. ΘΑ μου ερχονται ηδη μαζι και με general και με user notitifcations. Αν ο χρηστης τις εχει διαβασει ολες ( αυτο θα γινεται στο backeend),
// θα επιστρεφει αδειο πινακα. Αλλιως αν καποια δεν την εχει διαβασει δεν θα τις εμφανιζει. Θα ερχονται παντα οι 20 πιο προσφατες. Οποτε αν εχει διαβασει απο τις 20 πιο προσφατες τις 10, 
// θα μου ερθουν μετα οι 10. Δηλαδη δεν θα συμπληρωθουν με πιο παλιες. Ειναι σαν stack. μπαινουν απο πανω και διατηρουμε παντα τον ιδιο αριθμο .
// ΜΕ το token θα αναγνωριζει αν θα πρεπει να στειλει του χρηστη τις ενημερωσεις που τον αφοορουν ή οχι. 
export let NOTIFICATIONS: Notifications[] = [
    {
        id: 1,
        title: 'Καλώς ήρθατε στην εφαρμογή μας',
        content:'Το Reserve σε ευχαριστεί για την εγγραφή σου. Ελπίζουμε να απολάυσεις τα προνόμια που δίνει η εφαρμογή μας. Η εφαρμογή ξεκίνησε όπως όλες οι καλές ιδέες. Μέσα απο συζητήσεις με φίλους και τις παρέες έιδαμε ότι κάτι λείπει από την Ελληνική αγορά. Ελπίζουμε να σε βοηθήσουμε να έχεις πιο ξεκούραστες αλλά και πιο προσιτές κρατήσεις',
        type: NotificationTypeEnum.GENERAL,
        storeId: null
    },
    {
        id: 2,
        title: 'Ενημέρωση από Club',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 1
    },
    {
        id: 3,
        img: '../../../assets/img/drink.jpg',
        title: 'Ενημέρωση από Club',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 1
    },
    {
        id: 4,
        img: '../../../assets/img/bar.jpg',
        title: 'Ενημέρωση από Ρακάδικο',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 3
    },
    {
        id: 5,
        img: '../../../assets/img/balloons.png',
        title: 'Ενημέρωση από Reserve',
        content: 'Σας ενημερώνουμε ότι λόγο ότι είστε εξαιρετικός χρήστης της εφαρμογής μας σας δίνουμε το κουπόνι AS234fd για να το χρησιμοποιείσεται σε όποια κράτηση θέλετε',
        type: NotificationTypeEnum.GENERAL,
        storeId: null
    }
];

export let ALREADY_RESERVATION: {alreadyReservation: boolean} = {
    alreadyReservation: Math.floor(Math.random() * 5) > 5 ? true : false,
};

export let USER_FAVOURITE_ALREADY: {isFavourite: boolean} = {
    isFavourite: Math.floor(Math.random() * 10) > 8 ? true : false
};

// export let EL_LANG = {
//     "HOME": {
//         "title": "Αλλαγή σε Αγγλικά!!"
//     }
// }

// export let EN_LANG = {
//     "HOME": {
//         "title": "Change to Greek"
//     }
// }

export let FAQ: Faq[] = [
    {
        question: 'Πως κάνω κράτηση στο Reserve;',
        answer: 'Μπορείς να κάνεις κράτηση με 2 τρόπους. \n Είτε με την κανονική κράτηση είτε με την κράτηση μέσω κάποιο Deal'
    },
    {
        question: 'Τα λεφτά που προπληρώνω αφαιρούνται απο το λογαριασμό;',
        answer: 'Σωστά, με την προκαταβολή που δίνεις τα λεφτά αυτά αφαιρούνται από τον τελικό λογαριασμό. \n Το μαγαζί νιώθει ασφάλεια ότι πραγματικά θα έρθει στην κράτηση και εσύ εξασφαλίζεις TOKENS για να κερδίσεις προσφορές στις επόμενες αγορές σου.'
    },
    {
        question: 'Μπορώ να επεξεργαστώ την κράτηση μου όσες φορές θέλω;',
        answer: 'Δεν υπάρχει κανένα όριο στο πόσρες φορές θα μπορείς να πεξεργαστείς μία κράτηση αρκεί να υπάρχει διαθέσιμος χώρος αν θα βάλεις παραπάνω άτομα'
    },

];

export let RECENT_SEARCH: RecentSearch[] = [
    {
        id: 1,
        searchtext: 'text1'
    },
    {
        id: 2,
        searchtext: 'text2'
    },
    {
        id: 3,
        searchtext: 'text3'
    },
    {
        id: 4,
        searchtext: 'text4'
    },
    {
        id: 5,
        searchtext: 'text5'
    }
];

export let STORES_COORDINATIONS: StoresMap[] = StorePageStoreMock.map(s => {
    return {
        id: s.id,
        name: s.name,
        attachmentId: s.attachmentId,
        address: s.address,
        stars: s.stars,
        starsCount: s.starsCount,
        storeType: s.storeType,
        info: s.info
    }
});
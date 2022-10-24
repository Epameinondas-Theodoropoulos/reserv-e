// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  primeColor: '#694dcf',
  page_limit: 10,
  mapsKey: 'AIzaSyASFCvxQARnlzrlO_8a5McYWbxhrwSFLmg',
  // domain: 'https://reserve-admin-backend.herokuapp.com/rest/api',
  officialDomain: 'https://reserve-admin-backend.herokuapp.com/rest/api',
  domain: 'https://backend.res-e-rve.gr/rest/api',
  testingUsers: true,
  defaultLanguage: 'el',
  // domain: '/rest/api', //for mock-server
  localBackend: 'https://localhost:44368/rest/api',
  endpoints: {
    auth: {
      	login: '/auth/login',
        logout: '/auth/logout',
        // logout: '/user/logout',
        register: '/auth/register',
        autoLogin: '/auth/autoLogin',
        passwordreset: '/passwordreset/changepassword',
        facebookLogin: {
          part1: 'https://graph.facebook.com/',
          part2: '?fields=id,name,birthday,email,picture.width(720).height(720)&access_token='
        },
        facebookRegister: '/auth/facebookRegister',
        googleRegister: '/auth/googleRegister',
        sendUuidToEmail: '/auth/sendUuidToEmail',
        sendUuidFromEmail: '/auth/sendUuidFromEmail',
        confirmPassword: '/auth/confirmPassword',
    },
    user: {
      deleteAccount: '/user/deleteAccount'
    },
    profile: {
      pointsEarned: '/profile/pointsEarned',
      changePassword: '/profile/changePassword',
      changePhoneSendSms: '/profile/changePhoneSendSms',
      confirmationUuidSms: '/profile/confirmationUuidSms',
      submitProfile: '/profile/submitProfile',
      favouritesStores: '/profile/favouritesStores',
      userReviewsReservations: '/profile/userReviewsReservations',
    },
    storeProfile: {
      storeReviews: '/storeProfile/storeReviews',
      setFavourite: '/storeProfile/setFavourite',
      getFavourite: ' /storeProfile/getFavourite',
      alreadyReservation: '/storeProfile/alreadyReservation',
      menuTourImages: ' /storeProfile/menuTourImages',
      store: '/storeProfile/store'
    },
    storeStepTwo: {
      store: '/storeStepTwo/store',
      storePlanInfo: '/storeStepTwo/storePlanInfo',
      barSeatsInfo: '/storeStepTwo/barSeatsInfo',
      peopleAvailability: '/storeStepTwo/peopleAvailability'
    },
    storeStepThree: {
      pointsOffers: '/storeStepThree/pointsOffers',
      rulesOfStoreDetails: '/storeStepThree/rulesOfStoreDetails',
      reserveTempSeats: '/storeStepThree/reserveTempSeats'
    },
    storeStepDeals: {
      storeDealsSchedule: '/storeStepDeals/storeDealsSchedule'
    },
    confirmation: {
      sendReservation: '/confirmation/sendReservation'
    },
    reservations: {
      allValidReservations: '/reservations/allValidReservations',
      allCanceledReservations: '/reservations/allCanceledReservations',
      reservation: '/reservations/reservation',
      canceldReservation: '/reservations/canceldReservation',
      existingReview: '/reservations/existingReview',
      sendUserReview: '/reservations/sendUserReview',
      reviewDetailTypes: '/reservations/reviewDetailTypes'
    },
    shared: {
      position: '/position',
      musicCategories: '/shared/musicCategories',
      receiveLanguage: '/shared/receiveLanguage',
      notifications: '/shared/notifications',
      featuredEvents: '/shared/featuredEvents',
      cities: '/shared/cities',
      featuredStores: '/shared/featuredStores'
    },
    listing: {
      storeListing: '/listing/storeListing',
      searchWithLetters: '/listing/searchWithLetters',
      searchAllStores: '/listing/searchAllStores',
      recentSearch: '/listing/recentSearch',
      setRecentSearch: '/listing/setRecentSearch',
      recentReservations: ' /listing/recentReservations'
    },
    sideMenu: {
      communication: '/sideMenu/communication',
      errorReport: {
        report: '/sideMenu/errorReport/report'
      },
      privacy: {
        saveNewsLetters: '/sideMenu/privacy/saveNewsLetters'
      },
      about: {
        whatIs: '/sideMenu/about/whatIs',
        howItWorks: '/sideMenu/about/howItWorks',
        faq: ' /sideMenu/about/faq',
        termsOfUse: '/sideMenu/about/termsOfUse',
        privacyPolicy: '/sideMenu/about/privacyPolicy',
      }
    },
    
    
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

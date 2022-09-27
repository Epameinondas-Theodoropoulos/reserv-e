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
      	login: '/user/login',
        logout: '/user/logout',
        register: '/user/register',
        autoLogin: '/auth/autoLogin',
        passwordreset: '/passwordreset/changepassword',
        facebookLogin: {
          part1: 'https://graph.facebook.com/',
          part2: '?fields=id,name,birthday,email,picture.width(720).height(720)&access_token='
        },
        facebookRegister: '/auth/facebookRegister',
        googleRegister: '/auth/googleRegister'
    },
    profile: {
      pointsEarned: '/profile/pointsEarned'
    },
    shared: {
      position: '/position',
      musics: '/musics',
      receiveLanguage: '/receiveLanguage'
    },
    listing: {
      storeListing: '/listing',
      attachment: '/attachment',
      recentReservations: '/listing/reservation/recent',
      filtersStoreListing: '/filteredListing',
      musics: '/appmusiccategory/list/active',
      areas: '/Listing/area/deep'
    },
    search: {
      searchWithLetters: '/searchWithLetters',
      searchAllStores: '/searchAllStores',
      searchresults: '/searchresults'
    },
    store: {
      favourite: '/favourite',
      reservation: '/reservation',
      Reservation: '/Reservation',
      cancelReservation: '/Reservation/cancelled',
      reviews: '/Userreview/advanced/dto',
      userreview: '/Userreview',
      appreviewtype: '/appreviewtype',
      availability: '/store/availability',
      availabilityAll: '/store/availability/all',
      terms: '/terms'
    },
    sideMenu: {
      errorReport: {
        report: '/sideMenu/errorReport/report'
      }
    }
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

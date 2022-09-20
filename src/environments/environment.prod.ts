export const environment = {
  production: true,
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
        autologin: '/user/autologin',
        passwordreset: '/passwordreset/changepassword',
        facebookLogin: {
          part1: 'https://graph.facebook.com/',
          part2: '?fields=id,name,birthday,email,picture.width(720).height(720)&access_token='
        },
        facebookRegister: '/user/registerFb'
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
      pointsConfiguration: '/pointsConfiguration',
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

export const environment = {
  production: true,
  mapsKey: 'AIzaSyCMKrsFXjc0gkxkmxAY3AQPDKj9FyFVb2s',
  testingUsers: true,
  domain: 'https://backend.res-e-rve.gr/rest/api/',
  endpoints: {
    auth: {
      	login: '/user/login',
        logout: '/user/logout',
        register: '/user/register',
        autologin: '/user/autologin',
        passwordreset: '/passwordreset/changepassword',
        facebookLogin: {
          part1: 'https://graph.facebook.com/',
          part2: '?fields=id,name,birthday,email&access_token='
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
    }
  }
};

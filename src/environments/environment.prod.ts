export const environment = {
  production: true,
  mapsKey: 'AIzaSyASFCvxQARnlzrlO_8a5McYWbxhrwSFLmg',
  testingUsers: true,
  defaultLanguage: 'el',
  domain: 'https://reserve-backend-app.herokuapp.com/api',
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
    }
  }
};

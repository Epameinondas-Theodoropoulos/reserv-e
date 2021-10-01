export const environment = {
  production: true,
  domain: 'http://eclubbing-webapi.azurewebsites.net/rest/api/',
  endpoints: {
    auth: {
      	login: 'user/login',
        logout: 'user/logout',
        register: 'user/register',
        autologin: 'user/autologin',
        passwordreset: 'passwordreset/changepassword'
    },
    shared: {
      position: 'position',
      musics: 'musics',
    },
    listing: {
      storeListing: 'listing',
      attachment: 'attachment',
      recentReservations: 'listing/reservation/recent',
      filtersStoreListing: 'filteredListing',
      musics: 'appmusiccategory/list/active',
      areas: 'Listing/area/deep'
    },
    search: {
      searchWithLetters: 'searchWithLetters',
      searchAllStores: 'searchAllStores',
      searchresults: 'searchresults'
    },
    store: {
      favourite: 'favourite',
      reservation: 'reservation',
      Reservation: 'Reservation',
      cancelReservation: 'reservation/cancelled',
      pointsConfiguration: 'pointsConfiguration',
      existingReview: 'userreview/advanced/dto',
      userreview: 'Userreview',
      appreviewtype: 'appreviewtype',
      availability: 'company/availability',
      availabilityAll: 'company/availability/all'
    }
  }
};

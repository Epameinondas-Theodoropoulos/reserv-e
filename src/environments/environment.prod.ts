export const environment = {
  production: true,
  domain: 'http://eclubbing-webapi.azurewebsites.net/rest/api/',
  endpoints: {
    auth: {
      	login: 'user/login',
        register: 'user/register'
    },
    shared: {
      position: 'position',
      musics: 'musics',
    },
    listing: {
      storeListing: 'listing',
      attachment: 'attachment',
      recentReservations: 'listing/reservation/recent',
      filteresStoreListing: 'filteredListing',
      musics: 'appmusiccategory/list/active',
      areas: 'Listing/area/deep'
    },
    search: {
      searchWithLetters: 'searchWithLetters',
      searchAllStores: 'searchAllStores',
      searchresults: 'searchresults'
    }
  }
};

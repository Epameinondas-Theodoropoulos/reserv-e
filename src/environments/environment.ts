// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  domain: 'https://eclubbing-webapi.azurewebsites.net/rest/api/',
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiMjAiLCJuYmYiOjE2MjAwNDA1MTcsImV4cCI6MTYyMDA4MzcxNywiaWF0IjoxNjIwMDQwNTE3fQ.1rIBy9Pa8OymqMnU4f8mpjr-FOsvueEG1vorKuqp120",
  endpoints: {
    auth: {
      	login: 'user/login'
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
      musics: 'appmusiccategory/list/active'
    },
    search: {
      searchWithLetters: 'searchWithLetters',
      searchAllStores: 'searchAllStores',
      searchresults: 'searchresults'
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

// import { Injectable } from '@angular/core';
// import {
//   HttpRequest,
//   HttpHandler,
//   HttpEvent,
//   HttpInterceptor
// } from '@angular/common/http';
// import { Observable, throwError } from 'rxjs';
// import { switchMap, take } from 'rxjs/operators';
// import { ErrorCodes } from '../shared/models/enums.model';
// // import { AuthModalService } from './auth-modal.service';
// import { environment } from 'src/environments/environment';

// @Injectable({
//   providedIn: 'root'
// })
// export class TokenModalInterceptor implements HttpInterceptor {
//   constructor(public authService: AuthService) {}
//   intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

//     debugger;
//     // "https://eclubbing-webapi.azurewebsites.net/rest/api/listing" --> etsi fainetai to request.url
//     if(
//       request.url.includes(environment.domain + environment.endpoints.search.searchresults) ||
//       request.url.includes(environment.domain + environment.endpoints.listing.recentReservations) 
//     ) {
//       return this.authService.token
//        .pipe(
//         //  take(1),
//         //  switchMap(userId => {
//         //   debugger;
//         //    if(!userId) {
//         //      this.authService.setInterceptorError(true);
//         //     return throwError(ErrorCodes.UNAUTHORIZED_USER);
//         //    }
//         //    if(userId) {
//         //     return this.authService.token;
//         //    }

           
//         //  }),
//          take(1),
//          switchMap(token => {
//           debugger;
//            request = request.clone({
//              setHeaders: {
//                Authorization: `Bearer ${token}`
//              }
//            });
//            return next.handle(request);
//          })
//        )
//     }

//     return next.handle(request);
//   }
// }
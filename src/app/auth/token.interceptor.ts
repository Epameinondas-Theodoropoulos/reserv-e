import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { ErrorCodesEnum } from '../shared/models/enums.model';
import { environment } from 'src/environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TokenInterceptor implements HttpInterceptor {
  constructor(public authService: AuthService) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // "https://eclubbing-webapi.azurewebsites.net/rest/api/listing" --> etsi fainetai to request.url
    if(
      request.url.includes(environment.domain + environment.endpoints.search.searchresults) ||
      request.url.includes(environment.domain + environment.endpoints.listing.recentReservations) ||
      request.url.includes(environment.domain + environment.endpoints.store.favourite) ||
      request.url.includes(environment.domain + environment.endpoints.store.reservation) ||
      request.url.includes(environment.domain + environment.endpoints.auth.logout) ||
      request.url.includes(environment.domain + environment.endpoints.store.appreviewtype) ||
      request.url.includes(environment.domain + environment.endpoints.store.reviews) ||
      request.url.includes(environment.domain + environment.endpoints.store.userreview) || 
      request.url.includes(environment.domain + environment.endpoints.auth.passwordreset)
    ) {
      return this.authService.token
       .pipe(
         take(1),
         switchMap(token => {
           request = request.clone({
             setHeaders: {
               Authorization: `Bearer ${token}`
             }
           });
           return next.handle(request);
         })
       )
    }

    return next.handle(request);
  }
}
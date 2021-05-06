import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { ErrorCodes } from '../shared/models/enums.model';
import { AuthModalService } from './auth-modal.service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(public authService: AuthModalService) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let fetchedUserId: number;
    if(
      !request.url.includes('login') &&
      !request.url.endsWith('listing')
    ) {
      return this.authService.userId
       .pipe(
         take(1),
         switchMap(userId => {
           if(!userId) {
            return throwError(ErrorCodes.UNAUTHORIZED_USER);
           }
           fetchedUserId = userId;
           return this.authService.token;
         }),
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
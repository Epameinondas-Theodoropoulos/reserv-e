import { HttpResponse, HttpEvent } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError, of } from "rxjs";
import { take, switchMap, delay } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable()
export class ConfirmationService {
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService
    ){}

    sendReservation(reservation: Reservation) {
        // const request = {
        //     reservation: reservation
        // }
        debugger;
        return this.authService.userId
        .pipe(
            delay(3000),
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                // let res:HttpResponse<any> = new HttpResponse({status: 200, statusText: 'ola OK'})
                // let ev: HttpEvent<any> = res
                // return  of(ev).pipe(
                //     delay(3000)
                // );
                return this.appHttpClient.post(environment.endpoints.store.reservation, reservation);
            })
        )
    }


}
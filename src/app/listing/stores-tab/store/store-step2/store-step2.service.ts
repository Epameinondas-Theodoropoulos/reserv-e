import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { delay } from "rxjs/operators";

@Injectable()
export class StoreStep2Service {

    DURATION = 'month';
    // DURATION = 'weeks'

    getPeriodFromAdmin(): Observable<any> {

        return of(this.DURATION).pipe(
            delay(500)
        );
    }

    PeopleAvailability: number = Math.floor(Math.random() * 21) > 10 ? 15 : 9;


    // storeId(number), reservationDate (date), persons(number)
    fetchPeopleAvailability(storeId: number, dayNumber: number, month, day): Observable<number> {
        return of(this.PeopleAvailability).pipe(delay(500));
    }

    //prepei na valoume stripe gia na ginete propliromi enos posou gia tis imeres typou (prwtoxronia, pasxa ktlp), 
    // tatugxrona an mpei auto eneropoioume kai tin leitourgia tou an perasei ton arithmo atomwn pou exoume orisei tha tou zitaei mia propliromi gia to magazi. 
    MaximumPeopleForApp = {
        clubsNum: 20,
        rakadikaNum: 20,
        mpouzoukiaNum: 15
    }
    fetchMaximumPeopleForApp() {
        return of(this.MaximumPeopleForApp).pipe(delay(500));
    }
}
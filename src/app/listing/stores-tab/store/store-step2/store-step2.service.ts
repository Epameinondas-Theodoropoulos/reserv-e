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
}
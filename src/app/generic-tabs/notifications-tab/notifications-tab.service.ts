import { Injectable } from "@angular/core";
import { throwError, of, Observable, EMPTY, Subject, combineLatest, zip, timer } from "rxjs";
import { take, switchMap, map, catchError, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { LoadingController } from "@ionic/angular";
import { Notifications } from "src/app/shared/models/Notifications.model";
import { NOTIFICATIONS } from "src/app/shared/services/mock-data.service";

@Injectable()
export class NotificationsTabService {

    // notificationsAfter = new Subject<Notifications[]>();

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}



}
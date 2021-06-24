import { HttpEvent, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { of, throwError } from "rxjs";
import { delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable()
export class FinalService {


}
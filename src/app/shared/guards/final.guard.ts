import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { StorageService } from 'src/app/shared/services/storage.service';
import { ErrorService } from '../services/error.service';


@Injectable({
  providedIn: 'root'
})

export class FinalGuard implements CanActivate {
  constructor(
    private storage: StorageService,
    private errorService: ErrorService
    ){}
    canActivate(
      next: ActivatedRouteSnapshot,
      state: RouterStateSnapshot
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    
    console.log('Final Guard') // prepei na mpei to preReservationDetails gia na vgalei lathos
    let storagePromise = this.storage.get('finalReservationInfo').then(finalReservationInfo => {
        if(!finalReservationInfo) {

          // SOS αλλαγη χωρις το THEN
          this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα εμφάνισης τελικής σελίδας', 'final', next.params).then(() => {
            return false;
          });
        }
        return true;
    });
    
    return storagePromise;
  }

}

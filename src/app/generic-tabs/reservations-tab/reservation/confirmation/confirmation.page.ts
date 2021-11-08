import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ErrorCodes } from 'src/app/shared/models/enums.model';
import { Reservation } from 'src/app/shared/models/Reservation.model';
import { ConfirmationService } from 'src/app/shared/services/confirmation.service';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.page.html',
  styleUrls: ['./confirmation.page.scss'],
})
export class ConfirmationPage implements OnInit {

  reservation;
  isLoading: boolean;
  storeId: string;
  reservationId: number;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private storage: StorageService,
    private confirmationService: ConfirmationService,
    private navCtrl: NavController,
    private menuCtrl: MenuController
    ) {
      this.menuCtrl.enable(false, 'm1');
    this.route.paramMap.subscribe(paramMap => {

      if(!paramMap.has('id')) {
        const animations: NavigationOptions = { 
          animation: leavingAnimation
        }
        this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
        return;
      }
      this.reservationId = parseInt(paramMap.get('id'));

      if (!paramMap.has("storeId")) {
        const animations: NavigationOptions = { 
          animation: leavingAnimation
        }
        this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
        return;
      }
      this.storeId = paramMap.get("storeId");
      this.isLoading = true;
      
      if (this.router.getCurrentNavigation().extras.state) {
        const currentNavigation = this.router.getCurrentNavigation();
        this.reservation = currentNavigation.extras.state.reservation;
        this.confirmationService.sendReservation(this.reservation).subscribe(success => {
            let ok = success;
            this.isLoading = false;
            const options: NavigationOptions = {
              animation: enter_leavingAnimation,
            }
            const url = this.router.url.replace('confirmation', 'final');

            
            // this.navCtrl.navigateRoot(['/home/tabs/reservations-tab/reservation/', this.reservationId, '/editStore/', this.storeId, 'final'], options);
            this.navCtrl.navigateRoot(url, options);
        },
        error => {
          
          // if(error === ErrorCodes.UNAUTHORIZED_USER) {
          //   this.storage.set('redirection', {
          //     page: 'store-step3',
          //     url: {
          //       reservation: this.router.url.replace('confirmation', 'store-step3')
          //     }
          //   });
          //   const options: NavigationOptions = {
          //     replaceUrl: true,
          //     animation: enter_leavingAnimation,
          //   }
          //   this.navCtrl.navigateForward('/auth', options);
          // }
        })
      } else {
        
        this.navCtrl.navigateBack(this.router.url.replace('confirmation', 'store-step3'));
      }
    });
   }

  ngOnInit() {
  }
}

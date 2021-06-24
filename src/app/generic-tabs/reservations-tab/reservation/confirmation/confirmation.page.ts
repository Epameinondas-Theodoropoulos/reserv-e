import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { ErrorCodes } from 'src/app/shared/models/enums.model';
import { Reservation } from 'src/app/shared/models/Reservation.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { FinalService } from '../final/final.service';
import { ConfirmationService } from './confirmation.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.page.html',
  styleUrls: ['./confirmation.page.scss'],
})
export class ConfirmationPage implements OnInit {

  reservation: Reservation;
  isLoading: boolean;
  storeId: string;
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
      if (!paramMap.has("storeId")) {
        this.navCtrl.navigateBack("/listing");
        return;
      }
      this.storeId = paramMap.get("storeId");
      this.isLoading = true;
      
      if (this.router.getCurrentNavigation().extras.state) {
        const currentNavigation = this.router.getCurrentNavigation();
        debugger;
        this.reservation = currentNavigation.extras.state.reservation;
        debugger;
        this.confirmationService.sendReservation(this.reservation).subscribe(success => {

            debugger;
            let ok = success;
            this.isLoading = false;
            const options: NavigationOptions = {
              animation: enter_leavingAnimation,
              animationDirection: 'forward'
            }
            this.navCtrl.navigateRoot(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'final'], options);
        },
        error => {
          debugger;
          if(error === ErrorCodes.UNAUTHORIZED_USER) {
            this.storage.set('redirection', {
              page: 'store-step3',
              url: {
                reservation: this.router.url.replace('confirmation', 'store-step3')
              }
            });
            const options: NavigationOptions = {
              replaceUrl: true,
              animation: enter_leavingAnimation,
            }
            this.navCtrl.navigateForward('/auth', options);
          }
        })
      } else {
        // this.navCtrl.navigateBack(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step3']);
        this.navCtrl.navigateBack(this.router.url.replace('confirmation', 'store-step3'));
      }
    });
   }

  ngOnInit() {
  }
}

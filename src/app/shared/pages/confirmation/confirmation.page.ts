import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AuthService } from 'src/app/auth/auth.service';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ConfirmationService } from 'src/app/shared/services/confirmation.service';
import { Reservation } from '../../models/Reservation.model';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.page.html',
  styleUrls: ['./confirmation.page.scss'],
})
export class ConfirmationPage implements OnInit {

  reservation: Reservation;
  isLoading: boolean;
  storeId: string;
  reservationId: number;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private confirmationService: ConfirmationService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private authService: AuthService
    ) {
    
   }

   ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');
   }

  ngOnInit() {
    const url: string = this.router.url;
    this.route.paramMap.subscribe(paramMap => {

      if(url.includes('reservations-tab')) {
        if(!paramMap.has('id')) {
          const animations: NavigationOptions = { 
            animation: leavingAnimation
          }
          this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
          return;
        }
        this.reservationId = parseInt(paramMap.get('id'));
      }

      if (!paramMap.has("storeId")) {

        const animations: NavigationOptions = { 
          animation: leavingAnimation,
        };

        if(url.includes('profile-tab')) {
          const from: string = url.includes('favourites') ? 'favourites' : (url.includes('points') ? 'points' : '');
          this.navCtrl.navigateBack("/home/tabs/profile-tab/" + from, animations);
        } else if(url.includes('reservations-tab')) {
          this.navCtrl.navigateBack("/home/reservations-tab", animations);
        } else if (url.includes('stores-tab')) {
          this.navCtrl.navigateBack("/home/tabs/stores-tab", animations);
        } else if (url.includes('notifications-tab')) {
          this.navCtrl.navigateBack("/home/tabs/notifications-tab", animations);
        }

        return;
      }
      this.storeId = paramMap.get("storeId");
      this.isLoading = true;
      
      if (this.router.getCurrentNavigation().extras.state) {
        const currentNavigation = this.router.getCurrentNavigation();
        this.reservation = currentNavigation.extras.state.reservation;
        console.log(this.reservation)
        this.confirmationService.sendReservation(this.reservation).subscribe(newPoints => {
            this.isLoading = false;
            const options: NavigationOptions = {
              animation: enter_leavingAnimation,
              queryParamsHandling: 'preserve'
            }
            this.authService.updatePoints(newPoints);
            const url = this.router.url.replace('confirmation', 'final');
            this.navCtrl.navigateRoot(url, options);
        },
        error => {
        })
      } else {
        const options: NavigationOptions = {
          animation: leavingAnimation,
        }
        this.navCtrl.navigateBack(this.router.url.replace('confirmation', 'store-step3'), options);
      }
    });
  }
}

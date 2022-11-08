import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AlertController, LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { leavingAnimation } from "../animation";
import { TabsEnum } from "../models/enums.model";

@Injectable({ providedIn: "root" })
export class ErrorService {

    constructor(
        private alertCtrl: AlertController,
        private router: Router,
        private navCtrl: NavController,
        private loadingCtrl: LoadingController,
        private menuCtrl: MenuController
    ){}

    async presentFailedAlert(header: string, msg: string, from?: string, data?: any): Promise<void> {
        const alert = await this.alertCtrl.create({
          backdropDismiss: false,
          header: header,
          message: msg,
          buttons: [
            {
              text: 'OK',
              handler: () => {
                const options: NavigationOptions = {
                  animation: leavingAnimation
                }
                // const previous: string = this.router.url.replace('final', 'store-step3')
                // this.navCtrl.navigateBack(previous);
                if(from?.includes('profile-tab/reviews') || from?.includes('profile-tab/points') || from?.includes('profile-tab/favourites')) {
                  if(from?.includes('profile-tab/reviews/review-detail')) {
                    this.navCtrl.navigateBack('/home/tabs/profile-tab/reviews', options);
                  } else {
                    this.navCtrl.navigateBack('/home/tabs/profile-tab', options);
                  }
                } else if (from?.includes('stores-tab/info')) {
                  this.navCtrl.navigateBack('/home/tabs/stores-tab', options);
                } else if(from?.includes('confirmation')) {
                  this.navCtrl.navigateBack(this.router.url.replace('confirmation', 'store-step3'), options);
                } else if (from?.includes('/reservations-tab/reservation')) {
                  this.navCtrl.navigateBack('/home/tabs/reservations-tab', options);
                } else if (from?.includes('step2-reservations-tab')) {
                  this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/' + data, options);
                } else if(from?.includes('step2-stores-tab')) {
                  this.navCtrl.navigateBack('/home/tabs/stores-tab/store/' + data, options);
                } else if(from?.includes('step2-notifications-tab')) {
                  this.navCtrl.navigateBack('/home/tabs/notifications-tab/store/' + data, options);
                } else if(from?.includes('step2-profile-tab')) {
                  this.navCtrl.navigateBack('/home/tabs/profile-tab/favourites/store/' + data, options);
                } else if(from?.includes('store-step3-seats')) {
                  const animations: NavigationOptions = { 
                    animation: leavingAnimation,
                    queryParamsHandling: 'preserve'
                  };
                  const url = this.router.url.replace('store-step3', 'store-step2');
                  this.navCtrl.navigateBack( url, animations);
                } else if(from === 'final') {
                  
                  if(this.router.url.includes(TabsEnum.STORES)) {
                    
                    this.navCtrl.navigateBack('/home/tabs/stores-tab/store/' + data.storeId + '?fromTab=stores-tab', options);
                  } else if(this.router.url.includes(TabsEnum.PROFILE)) {
                    if(this.router.url.includes('profile-tab/favourites')) {
                      this.navCtrl.navigateBack('/home/tabs/profile-tab/favourites', options);
                    } else if(this.router.url.includes('profile-tab/reviews')) {
                      this.navCtrl.navigateBack('/home/tabs/profile-tab/reviews/review-detail/' + data.id, options);
                    } else if(this.router.url.includes('profile-tab/points')) {
                      this.navCtrl.navigateBack('/home/tabs/profile-tab/points', options);
                    }
                  } else if(this.router.url.includes(TabsEnum.RESERVATIONS)) {
                    this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/' + data.id, options);
                  }
                } else if(from?.includes('connectivity')) {
                  // nna emfanizetai to loading contron
                  this.alertCtrl.dismiss();
                  this.loadingCtrl.create({keyboardClose: true}).then(loadingCtrlEl => {
                    loadingCtrlEl.present();
                  });
                } else if(from?.includes('no-user')) {
                  this.navCtrl.navigateBack(['/home/tabs/home-choices'], options).finally(() => {
                    this.menuCtrl.open('m1');
                  });
                } else if(!this.router.url.includes('auth') && !this.router.url.includes('home-choices')) {
                  const optionsHome: NavigationOptions = {
                    replaceUrl: true
                }
                  // ton stelnei arxiki, paei na kanei login kai epeidh den yparxei internet den kanei forward to rest opote xanaerxetai edw kai mpainei se loupa
                  this.navCtrl.navigateRoot('home', optionsHome);
                }
              }
            }
          ],
    
        });
        await alert.present();
      }

    connectivityFailderAlert() {
      this.loadingCtrl.dismiss();
    }

    async presentFailedAlertInfo(header: string, msg: string, from: string,storeId: number): Promise<void> {
      const alert = await this.alertCtrl.create({
        backdropDismiss: false,
        header: header,
        message: msg,
        buttons: [
          {
            text: 'OK',
            handler: () => {
              const options: NavigationOptions = {
                animation: leavingAnimation,
                queryParamsHandling: 'preserve'
              }

              if(from.includes('profile-tab')) {
                this.navCtrl.navigateBack(['/home/tabs/profile-tab/favourites/store', storeId], options);
              } else if (from.includes('stores-tab')) {
                this.navCtrl.navigateBack(['/home/tabs/stores-tab/store/', storeId] , options);
              } else if (from.includes('notifications-tab')) {
                this.navCtrl.navigateBack(['/home/tabs/notifications-tab/store/', storeId] , options);
              }
            }
          }
        ],
      });
      await alert.present();
    }

    async generalFailedAlert(header,msg): Promise<void> {
      const alert = await this.alertCtrl.create({
        header: header,
        message: msg,
        buttons: [
          {
            text: 'OK',
            handler: () => {

            }
          }
        ]
      });
      await alert.present();
    }
}
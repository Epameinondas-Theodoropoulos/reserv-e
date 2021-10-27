import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AlertController, IonTabButton, LoadingController, ModalController, NavController, Platform } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { leavingAnimation } from "../animation";

@Injectable({ providedIn: "root" })
export class ErrorService {

    constructor(
        private alertCtrl: AlertController,
        private router: Router,
        private navCtrl: NavController
    ){}

    async presentFailedAlert(header: string, msg: string, from?: string) {
        const alert = await this.alertCtrl.create({
          header: header,
          message: msg,
          buttons: [
            {
              text: 'OK',
              handler: () => {
                
                // const previous: string = this.router.url.replace('final', 'store-step3')
                // this.navCtrl.navigateBack(previous);
                if(from?.includes('profile-tab/reviews') || from?.includes('profile-tab/points') || from?.includes('profile-tab/favourites')) {
                  const options: NavigationOptions = {
                    animation: leavingAnimation
                  }
                  this.navCtrl.navigateBack('/home/tabs/profile-tab', options);
                } else if(!this.router.url.includes('auth') && !this.router.url.includes('home-choices')) {
                  const options: NavigationOptions = {
                    replaceUrl: true
                  }
                  // ton stelnei arxiki, paei na kanei login kai epeidh den yparxei internet den kanei forward to rest opote xanaerxetai edw kai mpainei se loupa
                  this.navCtrl.navigateRoot('home', options);
                }
              }
            }
            
          ],
    
        });
        await alert.present();
      }

      async generalFailedAlert(header,msg) {
        const alert = await this.alertCtrl.create({
          header: header,
          message: msg,
          buttons: [
            {
              text: 'OK',
              handler: () => {
                

              }
            }
            
          ],
    
        });
        await alert.present();
      }
}
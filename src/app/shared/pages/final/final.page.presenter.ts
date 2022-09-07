import { Injectable } from "@angular/core";
import { Calendar } from "@ionic-native/calendar/ngx";
import { LoadingController, Platform, NavController, ModalController } from "@ionic/angular";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Subscription } from "rxjs";
import { StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { StorageService } from "src/app/shared/services/storage.service";
import { ErrorReportPage } from "src/app/side-menu/error-report/error-report.page";
import { FinalReservationInfo } from "../../models/FinalReservationInfo.model";

@Injectable()
export class FinalPresenter {

    finalReservationInfo: FinalReservationInfo;
    loading: boolean;
    platformSub$: Subscription;
    storeTypeIdEnum = StoreTypeIdEnum;

    constructor(
        private storage: StorageService,
        private navCtrl: NavController,
        private calendar: Calendar,
        private platform: Platform,
        private loadingCtrl: LoadingController,
        private modalCtrl: ModalController
      )  {}

      init() {
        this.loading = true;
        this.storage.get('finalReservationInfo').then(finalReservationInfo => {
          this.finalReservationInfo = finalReservationInfo;
          this.loading = false;
          this.storage.remove('storeDetails');
        }).then(() => {
          this.storage.remove('finalReservationInfo');
          this.storage.remove('storeType');
          this.storage.remove('reservation');
        })
    
        this.platformSub$ = this.platform.backButton.subscribeWithPriority(1000, () => {
        });
      }

      async presentLoading() {
          const loading = await this.loadingCtrl.create({
            duration: 2000
          });
          await loading.present();
          const options: NavigationOptions = {
            animationDirection: 'forward',
            animated: true,
            replaceUrl: true
          }
          this.navCtrl.navigateRoot('/home/tabs/home-choices', options).then(resp => {
            this.loadingCtrl.dismiss();
          }) 
      }

      // iOS specifics
      // Supported methods: find, create, modify, delete, ..
      // All methods work without showing the native calendar. Your app never loses control.
      // Tested on iOS 6+.
      // On iOS 10+ you need to provide a reason to the user for Calendar access. This plugin adds an empty NSCalendarsUsageDescription key to the /platforms/ios/*-Info.plist file which you can override with your custom string. To do so, pass the following variable when installing the plugin:
      // cordova plugin add cordova-plugin-calendar --variable CALENDAR_USAGE_DESCRIPTION="This app uses your calendar"


      // Android specifics
      // Supported methods on Android 4: find, create (silent and interactive), delete, ..
      // Supported methods on Android 2 and 3: create interactive only: the user is presented a prefilled Calendar event. Pressing the hardware back button will give control back to your app.


      addToCalendar() {
        let title: string;
        let notes: string;
        if( this.finalReservationInfo.storeType === StoreTypeIdEnum.RAKADIKA) {
          title = 'Κράτηση στο ' +  this.finalReservationInfo.storeName;
          notes = 'Θα ξεσαλώσουμε';
        } else {
          title = 'Κράτηση στο ' +  this.finalReservationInfo.storeName + ' Club';
          notes = 'Θα παρτάρουμε τρελά';
        }
        
        const location =  this.finalReservationInfo.address.address + ', ' +  this.finalReservationInfo.address.city;
        let wishDate: Date = new Date( this.finalReservationInfo.wishDate);
        wishDate.setHours(0,0,0);
        
        let newDate = new Date(wishDate.getTime());
        newDate.setHours(23,59,0);
        // let newDate = new Date( wishDate.getTime() + (1000 * 60 * 60 * 24));
        // newDate.setHours(0,0,0,0);

        const endDate: Date = newDate;
        // this.calendar.createCalendar(title).then(resp => {
        //   
        //   // this.goHome();
        // })
        // 
        // this.calendar.createEvent(title, location, notes, wishDate, endDate).then(resp => {
        //   
        //   // this.goHome();
        // })
        // 
        this.calendar.createEventInteractively(title, location, notes, wishDate, endDate).then(resp => {
          
          // this.goHome();
        })
      }

      scheduleCalendarEvent() {
        this.calendar.hasReadWritePermission().then((result)=>{
        if(!result) {
            this.calendar.requestReadWritePermission().then((v)=>{
                this.addToCalendar( );
            },(r)=>{
                console.log("Rejected");
            })
        }
        else {
            this.addToCalendar();
        }
        });
      }

      destroy() {
        this.platformSub$.unsubscribe();
      }

      demoReservationCompleted() {

        this.modalCtrl.create({
          backdropDismiss: false,
          component: ErrorReportPage,
          componentProps: {
            testUserReport: true
          }
        }).then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
          });

      }
}
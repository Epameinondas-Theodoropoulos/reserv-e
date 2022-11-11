import { Component, OnInit, OnDestroy, Renderer2, ViewChild } from '@angular/core';

import { AlertController, IonTabButton, IonToggle, LoadingController, ModalController, NavController, Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Plugins, Capacitor } from '@capacitor/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { StorageService } from './shared/services/storage.service';
import { SharedDataService } from './shared/services/shared-data.service';
import { LocationService } from './shared/services/location.service';
import { map, switchMap, take } from 'rxjs/operators';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Network } from '@ionic-native/network/ngx';
import { ConnectionService } from './shared/services/connection.service';
import { AuthService } from './auth/auth.service';
import { OpenNativeSettings } from '@ionic-native/open-native-settings/ngx';
import { ErrorService } from './shared/services/error.service';
import { enter_leavingAnimation } from './shared/animation';
import { AppRate, AppRatePreferences, AppRateReviewTypeAndroid, AppRateReviewTypeIos } from '@ionic-native/app-rate/ngx';
import { Market } from '@ionic-native/market/ngx';
import { TranslateConfigService } from './shared/services/translate-config.service';
import { CITIES } from './shared/services/mock-data.service';
import { OnlyTestUsersComponent } from './shared/components/only-test-users/only-test-users.component';
import { UniqueDeviceID } from '@ionic-native/unique-device-id/ngx';
import { Uid } from '@ionic-native/uid/ngx';
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { StoreStep3Service } from './shared/services/store-step3.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  providers: [StoreStep3Service]
})
export class AppComponent implements OnInit, OnDestroy {
  constructor(
    private platform: Platform,
    private authService: AuthService,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private storage: StorageService,
    private renderer: Renderer2,
    private navCtrl: NavController,
    private sharedDataService: SharedDataService,
    private locationService: LocationService,
    private router: Router,
    private modalCtrl: ModalController,
    private route: ActivatedRoute,
    private loadingCtrl: LoadingController,
    private network: Network,
    private connectionService: ConnectionService,
    private alertCtrl: AlertController,
    private openNativeSettings: OpenNativeSettings,
    private errorService: ErrorService,
    private market: Market,
    private appRate: AppRate,
    private translateConfigService: TranslateConfigService,
    private uniqueDeviceID: UniqueDeviceID,
    private uid: Uid,
    private androidPermissions: AndroidPermissions,
    private storeStep3Service: StoreStep3Service,
  ) {
    this.initializeApp();
  }
  
  private authSub: Subscription;
  private previousAuthState = false;
  private UniqueDeviceID: string;
  userId: number;
  hide: boolean = false;
  darkmode: boolean = true;
  selectedLanguage: string;
  connectivity: boolean;
  IMEI: string;
  ICCID: string;
  IMSI: string;
  MAC: string;
  UUID: string;

  ngOnInit() {
    this.storage.remove('perioxiData');
    this.storage.remove('filtersData');
    this.storage.remove('map_current_city');
    this.storage.remove('currentDay');
    this.storage.remove('perioxesList');
    this.storage.remove('redirection');
    // this.storage.remove('storeType'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.remove('preReservationDetails'); 
    this.storage.remove('storeDetails');
    this.storage.remove('dealModal');
    this.storage.remove('reservationDetail'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.remove('reviewed-store-details'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.remove('reservationId'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.set('auth-page', {triedAutoLogin: false, omission: false});
    this.renderer.setAttribute(document.body, 'data-theme', 'dark')
    this.connectivity = true;
    
    this.authSub = this.authService.userIsAuthneticated.subscribe(isAuth => {
      if(!isAuth && this.previousAuthState !== isAuth) {
         //opote einai false dhladh dne yparxei user tha kanei navigate. mpainei sto logout
         const options: NavigationOptions = {
          replaceUrl: true
        }
        
         this.navCtrl.navigateRoot('auth', options);
      }
      this.previousAuthState = isAuth;
    });

    this.storage.get('tempSeats').then(tempSeats => {
      if(tempSeats) {
        tempSeats.tempReserved = false;
        let tempSeatsSubscription: Subscription = this.storeStep3Service.updateTempSeats(tempSeats).subscribe(resp => {
          this.storage.remove('tempSeats');
          tempSeatsSubscription?.unsubscribe();
        }, error => {

        });
      }
    });

          // <!-- ------------------------------------------ -->
      // <!-- SOS DELETE THIS. ONLY FOR THE TEST USERS -->
      // <!-- ------------------------------------------ -->

      this.modalCtrl.create({
        component: OnlyTestUsersComponent
      }).then(modalEl => {
        modalEl.present();
      })
  }

  ngOnDestroy(): void {
    if(this.authSub)
    {
      this.authSub.unsubscribe();
    }
  }

  menuNavigate(): void {
    // let animations: NavigationOptions = {
    //   animation: enter_leavingAnimation,
    // }

    this.navCtrl.navigateForward(['/auth']);
  }

  initializeApp(): void {
  //   this.platform // me tis epiloges pou exei mporeis na deis to dimension
    //  this. platform.is('Android') // mporei na deis se ti platforma trexei to app sou
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
      // if(Capacitor.isPluginAvailable('SplashScreen'))
      // {
      //   Plugins.SplashScreen.hide();// automatically shows when the application boots
      // }
      

      this.connectionService.startConnectionDetection();
      
      if(!this.connectionService.isConnected()) {
        this.openNativeSettings.open('wifi')
        .then(wifiOpen => {
          console.log('Wifi Opened: ', wifiOpen)
          // 
        })
        .catch(wifiError => {
          console.log('Wifi Error: ', wifiError)
          // 
        })
      }

      
      this.connectionService.connectivityObs.subscribe(connectivity => {
        this.connectivity = connectivity;
        if(!connectivity) {
          this.errorService.presentFailedAlert('Οουπς','Χάθηκε η σύνδεση με το Διαδύκτιο', 'connectivity');
        } else {
          this.errorService.connectivityFailderAlert();
          this.locationService.getCurrentCoordinates();
          this.sharedDataService.fetchSharedData();
          this.sharedDataService.getNotifications();
        }
      });
      
      if(this.platform.is('desktop')) {
        /***Desktop***/
        this.locationService.getPerioxi()
        .subscribe({
          next: (resp) => { 
          },
          error: (resp) => {
          }
        });
        /******/
      } else {
        this.storage.set('map_current_city', {id: 1, name: 'Αθήνα'}); // prosorino
        this.locationService.updateCity({id: 1, name: 'Αθήνα'}); // prosorino
        this.storage.set('perioxesList', CITIES.cities);  // prosorino
        this.locationService.getCurrentCoordinates();

      }
      this.sharedDataService.fetchSharedData();
      this.sharedDataService.getNotifications();
      this.selectedLanguage = this.translateConfigService.getDefaultLanguage();
      this.translateConfigService.setLanguage(this.selectedLanguage);
      this.getUniqueDeviceID();
      this.getPermission();
    });
  }

  private getUniqueDeviceID(): void {
    this.uniqueDeviceID.get()
      .then((uuid: any) => {
        console.log('UUID: ', uuid);
        this.UniqueDeviceID = uuid;
      })
      .catch((error: any) => {
        console.log(error);
        this.UniqueDeviceID = "Error! ${error}";
      });
  }

  private getID_UID(type): string {
    if(type == "IMEI") {
      return this.uid.IMEI;
    } else if(type == "ICCID") {
      return this.uid.ICCID;
    } else if(type == "IMSI") {
      return this.uid.IMSI;
    } else if(type == "MAC") {
      return this.uid.MAC;
    } else if(type == "UUID") {
      return this.uid.UUID;
    }
  }

  private getPermission(): void{
    this.androidPermissions.checkPermission(
      this.androidPermissions.PERMISSION.READ_PHONE_STATE
    ).then(res => {
      if(res.hasPermission) {
        this.IMEI = this.getID_UID('IMEI');
        this.ICCID = this.getID_UID('ICCID');
        this.IMSI = this.getID_UID('IMSI');
        this.MAC = this.getID_UID('MAC');
        this.UUID = this.getID_UID('UUID');
        console.log('IMEI: ', this.IMEI);
        console.log('ICCID: ', this.ICCID);
        console.log('IMSI: ', this.IMSI);
        console.log('MAC: ', this.MAC);
        console.log('UUID: ', this.UUID);
      } else {
        this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.READ_PHONE_STATE).then(res => {
          this.getPermission();
          // this.alertCtrl.create({
          //   backdropDismiss: false,
          //   message: 'Η άδεια επιβεβαιώθηκε. Παρακαλούμε ξανα ξεκινήστε από την αρχή την εφαρμογή',
          //   buttons: [
          //     {
          //       text: 'OK',
          //       role: 'confirm'
          //     }
          //   ]
          // }).then(alertElem => {
          //   alertElem.present();
          // });
        }).catch(error => {
          // this.alertCtrl.create({
          //   backdropDismiss: false,
          //   message: 'Πρόβλημα! ' + error,
          //   buttons: [
          //     {
          //       text: 'OK',
          //       role: 'cancel'
          //     }
          //   ]
          // }).then(alertElem => {
          //   alertElem.present();
          // });
        });
      }
    }).catch(error => {
      // this.alertCtrl.create({
      //   backdropDismiss: false,
      //   message: 'Πρόβλημα! ' + error,
      //   buttons: [
      //     {
      //       text: 'OK',
      //       role: 'cancel'
      //     }
      //   ]
      // }).then(alertElem => {
      //   alertElem.present();
      // });
    });
  }

  changeTheme(event): void {
    if(event.detail.checked){
      this.renderer.setAttribute(document.body, 'data-theme', 'dark')
    }
    else{
      this.renderer.setAttribute(document.body, 'data-theme', 'light')
    }

    this.darkmode = !this.darkmode;
  }

  changeLanguage(event): void {
    if(event.detail.checked) {
      // let title = 
      this.translateConfigService.setLanguage('el');
    } else {
      
      this.translateConfigService.setLanguage('en');
    }
  }

  menuWillOpen(): void {
    this.authService.userId.pipe(take(1)).subscribe(userId => this.userId = userId)
  }

  logout(): void {
    this.loadingCtrl
    .create({ keyboardClose: true, message: "Αποσύνδεση..." })
    .then(loadingel => {
      loadingel.present();
        this.authService.logout().subscribe(resp => {
          loadingel.dismiss();
        })
    });
  }

  ratingUs(): void {

    // this.appRate.preferences.storeAppURL = {
    //   android: 'market://details?id=com.refenes.app',
    // }
    // this.appRate.promptForRating(true);

    // or, override the whole preferences object

    /*
    const preferences: AppRatePreferences = {
      // ...this.appRate.preferences,
      displayAppName: 'Reserv-e',
      usesUntilPrompt: 5,
      promptAgainForEachNewVersion: true,
      storeAppURL:{
        ios: 'com.refenes.app', 
        android: 'market://details?id=com.refenes.app'
      },
      customLocale: {
        title: 'Do you enjoy %@?',
        message: 'If you enjoy %@. would you mind talking to rate it?',
        cancelButtonLabel: 'No, Thanks',
        laterButtonLabel: 'Remind Me Later',
        rateButtonLabel: 'Rate It Now'
      },
      callbacks:{
        onRateDialogShow: function(callback) {
          console.log('User Prompt for Rating');
        },
        onButtonClicked: function(buttonIndex){
          console.log('Selected Button Index',buttonIndex);
        }
      },
      reviewType: {
        ios: AppRateReviewTypeIos.AppStoreReview,
        android: AppRateReviewTypeAndroid.InAppBrowser
      },
    }
    this.appRate.setPreferences(preferences);
    this.appRate.promptForRating(true);
    */

    if(this.platform.is('android')) {
      this.market.open('com.refenes.app');
    } else if(this.platform.is('ios')) {
      this.market.open('yourappname');
    }
    
  }

  allStoresMap(): void {
    // this.modalCtrl.create({
    //   component: AllStoresMapComponent
    // }).then(modalEl => {
    //   modalEl.present();
    // })
  }

}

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


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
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
    private translateConfigService: TranslateConfigService
  ) {
    this.initializeApp();
  }
  
  private authSub: Subscription;
  private previousAuthState = false;
  userId: number;
  hide: boolean = false;
  darkmode: boolean = true;
  selectedLanguage: string;
  connectivity: boolean;

  ngOnInit() {
    this.storage.remove('perioxiData');
    this.storage.remove('filtersData');
    this.storage.remove('map_current_city');
    this.storage.remove('currentDay');
    this.storage.remove('perioxesList');
    this.storage.remove('redirection');
    // this.storage.remove('storeType'); //prosorina sxolio gia na mhn mpainovgainoyme
    // this.storage.remove('preReservationDetails'); // porosorino
    this.storage.remove('storeDetails');
    this.storage.remove('dealModal');
    this.storage.remove('reservationDetail'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.remove('reviewed-store-details'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.remove('reservationId'); //prosorina sxolio gia na mhn mpainovgainoyme
    this.storage.set('auth-page', {triedAutoLogin: false, omission: false});
    this.renderer.setAttribute(document.body, 'data-theme', 'dark')
    this.connectivity = true;
    
    this.authSub = this.authService.userIsAuthneticated.subscribe(isAuth => {
      if(!isAuth && this.previousAuthState !== isAuth)
      {
         //opote einai false dhladh dne yparxei user tha kanei navigate. mpainei sto logout
         const options: NavigationOptions = {
          replaceUrl: true
        }
        
         this.navCtrl.navigateRoot('auth', options);
      }
      this.previousAuthState = isAuth;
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

  ngOnDestroy()
  {
    if(this.authSub)
    {
      this.authSub.unsubscribe();
    }
  }

  menuNavigate() {
    // let animations: NavigationOptions = {
    //   animation: enter_leavingAnimation,
    // }

    this.navCtrl.navigateForward(['/auth']);
  }

  initializeApp() {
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
        }
      });
      
      if(this.platform.is('desktop')) {
        /***Desktop***/
        this.locationService.getPerioxi()
        .subscribe({
          next: (resp) => { 
            //  
            console.log(resp)},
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

}

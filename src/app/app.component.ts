import { Component, OnInit, OnDestroy, Renderer2, ViewChild } from '@angular/core';

import { AlertController, IonTabButton, LoadingController, ModalController, NavController, Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Plugins, Capacitor } from '@capacitor/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { StorageService } from './shared/services/storage.service';
import { SharedDataService } from './shared/services/shared-data.service';
import { LocationService } from './shared/services/location.service';
import { map, switchMap } from 'rxjs/operators';
import { AuthModalService } from './auth-modal/auth-modal.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from './shared/animation';
// import { AuthModalPage } from './auth-modal/auth-modal.page';
import { AuthService } from './auth/auth.service';
import { Network } from '@ionic-native/network/ngx';
import { ConnectionService } from './shared/services/connection.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  constructor(
    private platform: Platform,
    private authService: AuthModalService,
    private authServiceOld: AuthService,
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
    private alertCtrl: AlertController
  ) {
    this.initializeApp();
  }
  
  private authSub: Subscription;
  private previousAuthState = false;
  hide: boolean = false;
  darkmode: boolean = false;
  language: string = 'Αλλαγή σε Αγγλικά' 

  ngOnInit() {
    console.log('userIsAuthneticated ngonint 1')
    this.storage.remove('perioxiData');
    this.storage.remove('filtersData');
    this.storage.remove('map_perioxi');
    this.storage.remove('currentDay');
    this.storage.remove('perioxesList');
    this.storage.remove('redirection');
    // this.storage.remove('preReservationDetails');
    this.storage.set('auth-page', false);


    
    this.authSub = this.authServiceOld.userIsAuthneticated.subscribe(isAuth => {
      if(!isAuth && this.previousAuthState !== isAuth)
      {
        
         //opote einai false dhladh dne yparxei user tha kanei navigate. mpainei sto logout
         const options: NavigationOptions = {
          replaceUrl: true
        }
        // this.router.getCurrentNavigation()
        // this.route.
        // this.router.createUrlTree(['/auth'], {replaceUrl: true});
        debugger;
         this.navCtrl.navigateRoot('auth', options);

        //  this.loadingCtrl
        //  .create({ keyboardClose: true, message: "Αποσύνδεση..." })
        //  .then(loadingel => {
        //    loadingel.present().then(resp => {
        //     this.navCtrl.navigateRoot('auth', options)
        //    });
           
        //  })
        
        //  this.router.navigateByUrl('/auth', {replaceUrl: true})
        // .then(resp => {
        //   this.modalCtrl.create({
        //     component: AuthModalPage
        // }).then((modalEl: HTMLIonModalElement) => {
        //       modalEl.onWillDismiss().then(authenticate => {
        //       debugger;
        //     });
        //     debugger;
        //     modalEl.present();
        // })
        // })

      }
      this.previousAuthState = isAuth;
      console.log('userIsAuthneticated ngonint')
    });
  }

  ngOnDestroy()
  {
    if(this.authSub)
    {
      this.authSub.unsubscribe();
    }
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
      // this.locationService.getCurrentCoordinates();

      this.connectionService.startConnectionDetection();
      this.connectionService.connectivityObs.subscribe(connectivity => {
        debugger;
        if(!connectivity) {
          this.presentFailedAlert();
        }
      })
      

      this.locationService.getPerioxi()
      .subscribe({
        next: (resp) => { debugger; console.log(resp)},
        error: (resp) => {
          debugger;
        }
      });
      this.storage.set('perioxesList', this.locationService.perioxes.perioxes); //prosorino
      this.storage.set('map_perioxi', 'Αττικής'); //prosorino
      this.locationService.position
      .subscribe(perioxi => {
        // this.storage.set('map_perioxi', perioxi);
      })
      this.sharedDataService.fetchSharedData();

      

    });
  }

  changeTheme(event) {
    if(event.detail.checked){
      this.renderer.setAttribute(document.body, 'data-theme', 'dark')
    }
    else{
      this.renderer.setAttribute(document.body, 'data-theme', 'light')
    }

    this.darkmode = !this.darkmode;
  }

  changeLanguage(event) {
    if(event.detail.checked) {
      this.language = 'Change to Greek'
    } else {
      this.language = 'Αλλαγή σε Αγγλικά'
    }
  }

  logout() {
    this.loadingCtrl
    .create({ keyboardClose: true, message: "Αποσύνδεση..." })
    .then(loadingel => {
      loadingel.present();
        this.authServiceOld.logout().subscribe(resp => {
          loadingel.dismiss();
        })
    });
  }

  async presentFailedAlert() {
    debugger;
    const alert = await this.alertCtrl.create({
      header: 'Ooυπς',
      message: 'Χάθηκε η σύνδεση με το Διαδύκτιο',
      buttons: [
        {
          text: 'ΟΚ',
          handler: () => {
            debugger;
            if(!this.router.url.includes('auth') && !this.router.url.includes('home-choices')) {
              const options: NavigationOptions = {
                replaceUrl: true
              }
              
              this.navCtrl.navigateRoot('home', options);
            }

          }
        }
        
      ],

    });
    await alert.present();
  }

}

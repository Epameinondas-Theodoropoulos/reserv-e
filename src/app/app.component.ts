import { Component, OnInit, OnDestroy, Renderer2, ViewChild } from '@angular/core';

import { IonTabButton, NavController, Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Plugins, Capacitor } from '@capacitor/core';
import { AuthService } from './auth/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { StorageService } from './shared/services/storage.service';
import { SharedDataService } from './shared/services/shared-data.service';
import { LocationService } from './shared/services/location.service';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private storage: StorageService,
    private renderer: Renderer2,
    private navCtrl: NavController,
    private sharedDataService: SharedDataService,
    private locationService: LocationService
  ) {
    this.initializeApp();
  }
  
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
    // this.authSub = this.authService.userIsAuthneticated.subscribe(isAuth => {
    //   if(!isAuth && this.previousAuthState !== isAuth)
    //   {
    //     this.router.navigateByUrl('/auth'); //opote einai false dhladh dne yparxei user tha kanei navigate

    //   }
    //   this.previousAuthState = isAuth;
    //   console.log('userIsAuthneticated ngonint')
    // });
  }

  ngOnDestroy()
  {
    // if(this.authSub)
    // {
    //   this.authSub.unsubscribe();
    // }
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
    this.storage.set('perioxesList', this.locationService.perioxes.perioxes);
    this.storage.set('map_perioxi', 'Αθήνα'); //prosorino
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

}

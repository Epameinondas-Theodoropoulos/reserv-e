import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { NativePageTransitions } from '@ionic-native/native-page-transitions/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { NativeGeocoder } from '@ionic-native/native-geocoder/ngx';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';

import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEl from '@angular/common/locales/el';
import { TokenInterceptor } from './auth/token.interceptor';
import { RestInterceptor } from './auth/rest.interceptor';
import { Network } from '@ionic-native/network/ngx';
import { Keyboard } from '@ionic-native/keyboard/ngx';
import { OpenNativeSettings } from '@ionic-native/open-native-settings/ngx';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { AppRate } from '@ionic-native/app-rate/ngx';
import { Market } from '@ionic-native/market/ngx';

registerLocaleData(localeEl, 'el')
@NgModule({
  declarations: [AppComponent, ],
  entryComponents: [],
  imports: [ HttpClientModule, BrowserAnimationsModule, BrowserModule, IonicModule.forRoot(), FontAwesomeModule, AppRoutingModule, ],
  providers: [
    StatusBar,
    SplashScreen,
    Geolocation,
    NativeGeocoder,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: LOCALE_ID, useValue: "el" },
    [
      {
        provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true
      },
      {
        provide: HTTP_INTERCEPTORS, useClass: RestInterceptor, multi: true
      }
    ],
    Network,
    Keyboard,
    OpenNativeSettings,
    LaunchNavigator,
    Market,
    AppRate
    
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(library: FaIconLibrary) {
    library.addIconPacks(fas, far);
  }
}

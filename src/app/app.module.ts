import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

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
import { TranslateLoader, TranslateModule} from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
// import { TranslateLoaderService } from './shared/services/translate-loader.service';
import { environment } from 'src/environments/environment';
import { TranslateLoaderService } from './shared/services/translate-loader.service';
import { UniqueDeviceID } from '@ionic-native/unique-device-id/ngx';
import { Uid } from '@ionic-native/uid/ngx';
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { ScrollingModule } from '@angular/cdk/scrolling';

registerLocaleData(localeEl, 'el');
@NgModule({
    declarations: [AppComponent,],
    imports: [
        HttpClientModule,
        BrowserAnimationsModule,
        BrowserModule,
        IonicModule.forRoot(),
        FontAwesomeModule,
        AppRoutingModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useClass: TranslateLoaderService,
                // useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            },
            defaultLanguage: localStorage.getItem('locale') ?  localStorage.getItem('locale') : environment.defaultLanguage
        }),
        
    ],
    providers: [
        StatusBar,
        SplashScreen,
        Geolocation,
        NativeGeocoder,
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        // { provide: LOCALE_ID, useValue: "el" },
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
        AppRate,
        UniqueDeviceID,
        Uid,
        AndroidPermissions,
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
  constructor(library: FaIconLibrary) {
    library.addIconPacks(fas, far);
  }
}

// required for AOT compilation
// export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
//     return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
// }

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http);
}
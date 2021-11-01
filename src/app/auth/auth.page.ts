import { AfterViewInit, Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from "@angular/core";
import { AuthService, AuthResponseData } from "./auth.service";
import { ActivatedRoute, NavigationExtras, Router } from "@angular/router";
import {
  trigger,
  state,
  style,
  transition,
  animate,
  keyframes,
  group
} from "@angular/animations";
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, IonRadioGroup, IonButton, IonToggle, IonCard, AnimationController, Platform, MenuController } from "@ionic/angular";
import { FormBuilder, FormGroup, NgForm, Validators } from "@angular/forms";
import { Observable } from 'rxjs';
import { ModalBaseComponent } from "../shared/components/modal-base/modal-base.component";
import { StorageService } from "../shared/services/storage.service";
import { LocationService } from "../shared/services/location.service";
import { ErrorCodes } from "../shared/models/enums.model";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Keyboard } from '@ionic-native/keyboard/ngx';
import { ErrorService } from "../shared/services/error.service";
import { FacebookLoginPlugin } from '@capacitor-community/facebook-login';
import { isPlatform } from '@ionic/angular';
import { FacebookLogin, FacebookLoginResponse } from '@capacitor-community/facebook-login';
import { ApplicationHttpClient } from "../shared/services/base-data.service";
import { HttpClient } from '@angular/common/http';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { User } from "@codetrix-studio/capacitor-google-auth/dist/esm/user";


@Component({
  selector: "app-auth",
  templateUrl: "./auth.page.html",
  styleUrls: ["./auth.page.scss"],
})
export class AuthPage implements OnInit {
  isLoading: boolean = false;
  isLogin: boolean = true;
  action: any;
  addre: string;
  address: string[];
  perioxi: string = 'Αθήνα';
  open: boolean;
  @Input() isModal;
  credentials: FormGroup;
  @ViewChild('content') content;
  contentimg = '../../assets/img/clubs/auth_club2.jpg';
  keyboardHidden: boolean;
  private FACEBOOK_PERMISSIONS = ['email', 'user_birthday']//, 'user_photos', 'user_gender'];
  private fbLogin: FacebookLoginPlugin;


  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private routerOutlet: IonRouterOutlet,
    private navCtrl: NavController,
    private actionSheetController: ActionSheetController,
    private storage: StorageService,
    private locationService: LocationService,
    private renderer: Renderer2,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private keyboard: Keyboard,
    private platform: Platform,
    private errorService: ErrorService,
    private menuCtrl: MenuController,
    private http: HttpClient
    // private radioCtrl: IonRadio
  ) {this.setupFbLogin();}

  ngOnInit() {
    this.keyboardHidden = false;
    this.isModal = false;
    this.credentials = this.fb.group({
        username: ['simple', [Validators.required]],
        password: ['gala!@222S', [Validators.required, Validators.minLength(6)]], //old: gala!@222 - new: gala!@222S
      });

    // if(!this.platform.is('desktop')) {
    //   this.keyboard.onKeyboardWillShow().subscribe(resp => {
    //     this.keyboardHidden = true;
        
    //   });
      

    //   this.keyboard.onKeyboardWillHide().subscribe(() => {
    //     this.keyboardHidden = false;
    //   });
    // }

}

ionViewWillEnter() {
  
}   


ionViewDidEnter() {
    this.renderer.setAttribute(this.content.el, 'style', '--background: url('+ this.contentimg +') 0 0/100% 100% no-repeat');
    this.menuCtrl.enable(false, 'm1');
    if(!this.platform.is('android') && !this.platform.is('ios')) {
      GoogleAuth.init();
    }
    
}

onSubmit() {

  if (!this.credentials.valid) {
    return;
  }



  // if( this.isLogin)
  // {
  //   //send a request a login servers
  // }
  // else
  // {
  //   //send a request to signup servers
  //   this.authService.signup(email, password)
  //   .subscribe(resData => {
  //     console.log(resData);
  //   });
  // }

  this.authenticate();
  
}

  authenticate() {
    this.isLoading = true;
    
    //diourgei Ena controller programmatistika
    //H diafora einai oti dhiourgei ena overlay pou mas empodizei na exoume opoiadhpote diadrash me thn selida .
    // to theloume se selides typoy login poy o xrhsths PREPEI na perimenei kai den mporei na kanei kati allo
    this.loadingCtrl
      .create({ keyboardClose: true, message: "Είσοδος..." })
      .then(loadingel => {
        loadingel.present();
        let authObs: Observable<AuthResponseData>;
        authObs = this.authService.login(this.credentials.value);
        this.credentials.reset();

        authObs.subscribe(resData => {
          console.log(resData);
          this.isLoading = false;
          loadingel.dismiss();
          // prepei na to valow na pigainei sthn selida otan pataei to koumpi kratisi twra
          console.log(this.router.routerState)
          this.storage.get('redirection').then((redirection: {page: string, url: string}) => {
            if(redirection && redirection.page === 'step2') {
              this.navCtrl.navigateForward(redirection.url+'/store-step2');
              this.storage.remove('redirection');
            } else if (redirection && redirection.page === 'step-deals') {
              this.navCtrl.navigateForward(redirection.url+'/store-step-deals');
              this.storage.remove('redirection');
            } else if(redirection && redirection.page === 'favourite') {
              this.navCtrl.navigateForward(redirection.url);
              this.storage.remove('redirection');
            }
            else {
              const options: NavigationOptions = {
                animated: true,
                animationDirection: 'forward'
              }
              this.navCtrl.navigateRoot("/home", options);
            }
          })
        }, errRes => {
          
          loadingel.dismiss();
          let message = errRes?.message;
          if(errRes?.error){
            const code = errRes.error.code;
            message = 'Could not sign you up, please try again.';
            if( code === 'EMAIL_EXISTS')
            {
              message = 'This email address already exists!';
            }
            else if ( code === 'EMAIL_NOT_FOUND')
            {
              message = 'E-mail address could not be found.'
            }
            else if ( code === 'INVALID_PASSWORD')
            {
              message = 'This password is not correct';
            }
            else if( code === ErrorCodes.USR_01) {
              message = 'Wrong Credentials motherfucker';
            } else if ( code === ErrorCodes.NO_CONNECTION_ESTABILISHED) {
              message = 'Πρόβλημα στην σύνδεση';
            }
        }
        this.errorService.presentFailedAlert('Πρόβλημα σύνδεσης', message)
        });
      });
  }

  onSwitchAuthMode() {
    this.isLogin = !this.isLogin;
  }

  close() {
    this.storage.get('redirection').then((redirection: {page: string, url: string}) => {
      if(redirection && redirection.page === 'favourite') {
        this.navCtrl.navigateForward(redirection.url);
        this.storage.remove('redirection');
      } else if(redirection && redirection.page === 'store-step3') {
        this.navCtrl.navigateForward(redirection.url);
        this.storage.remove('redirection');
      }
      else {
        const options: NavigationOptions = {
          animated: true,
          animationDirection: 'back'
        }
        this.navCtrl.navigateRoot("/home", options);
        this.storage.set('auth-page', true); //we use it to authOld.guard.ts 
      }
    })
    // this.router.navigateByUrl('/home');
  }

  get username() {
    return this.credentials.get('username');
  }
  
  get password() {
    return this.credentials.get('password');
  }

  goRegister() {
    const options: NavigationOptions = {
      relativeTo: this.activatedRoute
    }
    this.navCtrl.navigateForward(['register'], options);
  }

  goforgetPassword() {
    const options: NavigationOptions = {
      relativeTo: this.activatedRoute
    }
    this.navCtrl.navigateForward(['forget-password'], options);
  }




  async setupFbLogin() {
    this.fbLogin = FacebookLogin;
    // if (isPlatform('desktop')) {
    //   this.fbLogin = FacebookLogin;
    // } else {
    //   // Use the native implementation inside a real app!
    //   const { FacebookLogin } = Plugins;
    //   this.fbLogin = FacebookLogin;
    // } 
  }
  
  // hash key error
  async loginFacebook() {
    const FACEBOOK_PERMISSIONS = this.FACEBOOK_PERMISSIONS;
    const result = await this.fbLogin.login({ permissions: FACEBOOK_PERMISSIONS });
    if (result.accessToken && result.accessToken.userId) {
      const accessToken = result.accessToken;
      this.loadUserData(accessToken);
    } else if (result.accessToken && !result.accessToken.userId) {
      // Web only gets the token but not the user ID
      // Directly call get token to retrieve it now
      this.getCurrentToken();
    } else {
      // Login failed
    }
  }
  
  private async getCurrentToken() {    
    const result = await this.fbLogin.getCurrentAccessToken();
    if (result.accessToken) {
      const accessToken = result.accessToken;
      this.loadUserData(accessToken);
    } else {
      // Not logged in.
    }
  }
  
  private async loadUserData(accessToken) {
    if(accessToken?.userId && accessToken?.token) {
      this.authService.loginFacebook(accessToken.userId, accessToken.token).subscribe(user => {

        this.storage.get('redirection').then((redirection: {page: string, url: string}) => {
          if(redirection && redirection.page === 'step2') {
            this.navCtrl.navigateForward(redirection.url+'/store-step2');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'step-deals') {
            this.navCtrl.navigateForward(redirection.url+'/store-step-deals');
            this.storage.remove('redirection');
          } else if(redirection && redirection.page === 'favourite') {
            this.navCtrl.navigateForward(redirection.url);
            this.storage.remove('redirection');
          }
          else {
            const options: NavigationOptions = {
              animated: true,
              animationDirection: 'forward'
            }
            this.navCtrl.navigateRoot("/home", options);
          }
        })
      });
    } else {
      this.errorService.generalFailedAlert('Ουπς', 'Υπάρχει πρόβλημα με την σύνδεση στον λογαριασσμό σας στο Facebook');
    }

  }
  
  async logoutFacebook() {
    await this.fbLogin.logout();
    this.authService.logout();
  }

  async googleSignIn() {
    const user = await GoogleAuth.signIn();
    debugger;
    if(user?.id && user?.authentication?.idToken) {
      this.authService.loginGoogle(user).subscribe(user => {
        this.storage.get('redirection').then((redirection: {page: string, url: string}) => {
          if(redirection && redirection.page === 'step2') {
            this.navCtrl.navigateForward(redirection.url+'/store-step2');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'step-deals') {
            this.navCtrl.navigateForward(redirection.url+'/store-step-deals');
            this.storage.remove('redirection');
          } else if(redirection && redirection.page === 'favourite') {
            this.navCtrl.navigateForward(redirection.url);
            this.storage.remove('redirection');
          }
          else {
            const options: NavigationOptions = {
              animated: true,
              animationDirection: 'forward'
            }
            this.navCtrl.navigateRoot("/home", options);
          }
        })
      });
    } else {
      this.errorService.generalFailedAlert('Ουπς', 'Υπάρχει πρόβλημα με την σύνδεση στον λογαριασσμό σας στην Google');
    }
  }

  async logoutGoogle() {
    await GoogleAuth.signOut();
    this.authService.logout();
  }

}

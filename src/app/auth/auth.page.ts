import { AfterViewInit, Component, Input, OnInit, Renderer2, ViewChild } from "@angular/core";
import { AuthService, AuthResponseData } from "./auth.service";
import { ActivatedRoute, Router } from "@angular/router";
import {
  trigger,
  state,
  style,
  transition,
  animate,
  keyframes,
  group
} from "@angular/animations";
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, Platform, MenuController } from "@ionic/angular";
import { AbstractControl, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Observable } from 'rxjs';
import { StorageService } from "../shared/services/storage.service";
import { ErrorCodesEnum } from "../shared/models/enums.model";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Keyboard } from '@ionic-native/keyboard/ngx';
import { ErrorService } from "../shared/services/error.service";
import { FacebookLoginPlugin } from '@capacitor-community/facebook-login';
import { FacebookLogin, FacebookLoginResponse, FacebookCurrentAccessTokenResponse } from '@capacitor-community/facebook-login';
// import { User } from "@codetrix-studio/capacitor-google-auth/dist/esm/user";
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { Capacitor } from '@capacitor/core';
declare var google: any;
@Component({
  selector: "app-auth",
  templateUrl: "./auth.page.html",
  styleUrls: ["./auth.page.scss"],
})
export class AuthPage implements OnInit, AfterViewInit {

  get username(): AbstractControl {
    return this.credentials.get('username');
  }

  get password(): AbstractControl {
    return this.credentials.get('password');
  }

  isLoading: boolean = false;
  isLogin: boolean = true;
  action: any;
  addre: string;
  address: string[];
  open: boolean;
  @Input() isModal;
  credentials: FormGroup;
  @ViewChild('content') content;
  contentimg = '../../assets/img/clubs/auth_club2.jpg';
  keyboardHidden: boolean;
  private fbLogin: FacebookLoginPlugin;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private routerOutlet: IonRouterOutlet,
    private navCtrl: NavController,
    private storage: StorageService,
    private renderer: Renderer2,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private keyboard: Keyboard,
    private platform: Platform,
    private errorService: ErrorService,
    private menuCtrl: MenuController
  ) {}

  ngOnInit(): void {
    this.fbLogin = this.authService.FACEBOOK_LOGIN;
    this.keyboardHidden = false;
    this.isModal = false;
    this.credentials = this.fb.group({
      username: [null, [Validators.required]], //'simple'
      password: [null, [Validators.required, Validators.minLength(6)]], //old: gala!@222 - new: gala!@222S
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

  ionViewDidEnter(): void {
    this.renderer.setAttribute(this.content.el, 'style', '--background: url(' + this.contentimg + ') 0 0/100% 100% no-repeat');
    this.menuCtrl.enable(false, 'm1');

    if (!Capacitor.isNativePlatform()) {
      GoogleAuth.initialize({
        clientId: '602675641788-5hndbv8cpinh95mo84mjsmmsajb4e0sr.apps.googleusercontent.com',
        scopes: ["profile", "email"],
      });
    }

  }

  ngAfterViewInit(): void {
    // google.accounts.id.initialize({
    //   client_id: "602675641788-ksk12f03brsioubourq0gq2n8sbinbmh.apps.googleusercontent.com",
    //   callback: this.handleCredentialResponse.bind(Response)
    // });
    // google.accounts.id.renderButton(
    //   document.getElementById("buttonDiv"),
    //   { size: "large", type: "standard", shape: "rectangular", theme:"outline", text:"sign_in_with" }  // customization attributes
    // );
  }

  handleCredentialResponse(response) {
    // decodeJwtResponse() is a custom function defined by you
    // to decode the credential response.
    let responsePayload1 = response.credential//decodeJwtResponse(response.credential);
    console.log('responsePayload \n', responsePayload1);

    // This next is for decoding the idToken to an object if you want to see the details.
    let base64Url = response.credential.split('.')[1];
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    let jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const responsePayload = JSON.parse(jsonPayload)
    console.log('JSON.parse(jsonPayload) \n', JSON.parse(jsonPayload));

    console.log("ID: " + responsePayload.sub);
    console.log('Full Name: ' + responsePayload.name);
    console.log('Given Name: ' + responsePayload.given_name);
    console.log('Family Name: ' + responsePayload.family_name);
    console.log("Image URL: " + responsePayload.picture);
    console.log("Email: " + responsePayload.email);
 }

  onSubmit(): void {
    if (!this.credentials.valid) {
      return;
    }

    // this.authenticate();
  }

  // authenticate() {
  //   this.isLoading = true;

  //   //diourgei Ena controller programmatistika
  //   //H diafora einai oti dhiourgei ena overlay pou mas empodizei na exoume opoiadhpote diadrash me thn selida .
  //   // to theloume se selides typoy login poy o xrhsths PREPEI na perimenei kai den mporei na kanei kati allo
  //   this.loadingCtrl
  //     .create({ keyboardClose: true, message: "Είσοδος..." })
  //     .then(loadingel => {
  //       loadingel.present();
  //       let authObs: Observable<AuthResponseData>;
  //       authObs = this.authService.login(this.credentials.value);
  //       this.credentials.reset();

  //       authObs.subscribe(resData => {
  //         console.log(resData);
  //         this.isLoading = false;
  //         loadingel.dismiss();
  //         // prepei na to valow na pigainei sthn selida otan pataei to koumpi kratisi twra
  //         console.log(this.router.routerState)
  //         this.storage.get('redirection').then((redirection: { page: string, url: string }) => {
  //           if (redirection && redirection.page === 'step2') {
  //             this.navCtrl.navigateForward(redirection.url + '/store-step2');
  //             this.storage.remove('redirection');
  //           } else if (redirection && redirection.page === 'step-deals') {
  //             this.navCtrl.navigateForward(redirection.url + '/store-step-deals');
  //             this.storage.remove('redirection');
  //           } else if (redirection && redirection.page === 'favourite') {
  //             this.navCtrl.navigateForward(redirection.url);
  //             this.storage.remove('redirection');
  //           }
  //           else {
  //             const options: NavigationOptions = {
  //               animated: true,
  //               animationDirection: 'forward'
  //             }
  //             this.navCtrl.navigateRoot("/home", options);
  //           }
  //         })
  //       }, errRes => {

  //         loadingel.dismiss();
  //         let message = errRes?.message;
  //         if (errRes?.error) {
  //           const code = errRes.error.code;
  //           message = 'Could not sign you up, please try again.';
  //           if (code === 'EMAIL_EXISTS') {
  //             message = 'This email address already exists!';
  //           }
  //           else if (code === 'EMAIL_NOT_FOUND') {
  //             message = 'E-mail address could not be found.'
  //           }
  //           else if (code === 'INVALID_PASSWORD') {
  //             message = 'This password is not correct';
  //           }
  //           else if (code === ErrorCodesEnum.USR_01) {
  //             message = 'Wrong Credentials motherfucker';
  //           } else if (code === ErrorCodesEnum.NO_CONNECTION_ESTABILISHED) {
  //             message = 'Πρόβλημα στην σύνδεση';
  //           }
  //         }
  //         this.errorService.presentFailedAlert('Πρόβλημα σύνδεσης', message)
  //       });
  //     });
  // }

  onSwitchAuthMode(): void {
    this.isLogin = !this.isLogin;
  }

  close(): void {
    this.storage.get('redirection').then((redirection: { page: string, url: string }) => {
      if (redirection && redirection.page === 'favourite') {
        this.navCtrl.navigateForward(redirection.url);
        this.storage.remove('redirection');
      } else if (redirection && redirection.page === 'store-step3') {
        this.navCtrl.navigateForward(redirection.url);
        this.storage.remove('redirection');
      }
      else {
        const options: NavigationOptions = {
          animated: true,
          animationDirection: 'back'
        }
        this.navCtrl.navigateRoot("/home", options);
        this.storage.set('auth-page', {page: true, omission: true}); 
         
      }
    })
    // this.router.navigateByUrl('/home');
  }

  // goRegister(): void {
  //   const options: NavigationOptions = {
  //     relativeTo: this.activatedRoute
  //   }
  //   this.navCtrl.navigateForward(['register'], options);
  // }

  goforgetPassword(): void {
    const options: NavigationOptions = {
      relativeTo: this.activatedRoute
    }
    this.navCtrl.navigateForward(['forget-password'], options);
  }

  // hash key error
  async loginFacebook(): Promise<void> {
    const FACEBOOK_PERMISSIONS = this.authService.FACEBOOK_PERMISSIONS;
    const result: FacebookLoginResponse = await this.fbLogin.login({ permissions: FACEBOOK_PERMISSIONS });
    console.log('FACEBOOK: ', result);
    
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

  private async getCurrentToken(): Promise<void> {
    const result: FacebookCurrentAccessTokenResponse = await this.fbLogin.getCurrentAccessToken();
    console.log('FACEBOOK-2: ', result);
    
    if (result.accessToken) {
      const accessToken = result.accessToken;
      this.loadUserData(accessToken);
    } else {
      // Not logged in.
    }
  }

  private async loadUserData(accessToken): Promise<void> {
    if (accessToken?.userId && accessToken?.token) {
      this.authService.loginFacebook(accessToken.userId, accessToken.token).subscribe(AuthResponseData => {
         
        this.storage.get('redirection').then((redirection: { page: string, url: string }) => {
          if (redirection && redirection.page === 'step2') {
            this.navCtrl.navigateForward(redirection.url + '/store-step2');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'step-deals') {
            this.navCtrl.navigateForward(redirection.url + '/store-step-deals');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'favourite') {
            this.navCtrl.navigateForward(redirection.url);
            this.storage.remove('redirection');
          }
          else {
            const options: NavigationOptions = {
              animated: true,
              animationDirection: 'forward',
            }
             
            this.navCtrl.navigateRoot("/home", options);
          }
        })
      });
    } else {
      this.errorService.generalFailedAlert('Ουπς', 'Υπάρχει πρόβλημα με την σύνδεση στον λογαριασσμό σας στο Facebook');
    }

  }

  async googleSignIn(): Promise<void> {
    const user = await GoogleAuth.signIn();
    console.log('GOOGLE: ', user)
    
    if (user?.id && user?.authentication?.idToken) {
      this.authService.loginGoogle(user).subscribe(user => {
        this.storage.get('redirection').then((redirection: { page: string, url: string }) => {
          if (redirection && redirection.page === 'step2') {
            this.navCtrl.navigateForward(redirection.url + '/store-step2');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'step-deals') {
            this.navCtrl.navigateForward(redirection.url + '/store-step-deals');
            this.storage.remove('redirection');
          } else if (redirection && redirection.page === 'favourite') {
            this.navCtrl.navigateForward(redirection.url);
            this.storage.remove('redirection');
          } else {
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

}

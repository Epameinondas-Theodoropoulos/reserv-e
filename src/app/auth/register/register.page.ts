import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { FacebookLogin, FacebookLoginPlugin } from '@capacitor-community/facebook-login';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, Platform } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Observable } from 'rxjs';
import { ErrorCodesEnum } from 'src/app/shared/models/enums.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { LocationService } from 'src/app/shared/services/location.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { AuthResponseData, AuthService } from '../auth.service';

const PasswordStrengthValidator = function (
  control: AbstractControl
  ): ValidationErrors | null {

    
  let value: string = control.value || '';
  let upperCaseStrengthValue = false;
  let lowerCaseStrengthValue = false;
  let numberStrengthValue = false;
  let specialStrengthValue = false;
  let lengthOfCharactersValue = false;

  if (!value) {
    return null;
  }

  let lengthOfCharacters = /^.{6,}$/g
  if(lengthOfCharacters.test(value) !== false)
  {
    lengthOfCharactersValue = true;
  }


  let upperCaseCharacters = /[A-Z]+/g
  if (upperCaseCharacters.test(value) !== false) {
    upperCaseStrengthValue = true ;
  }

  let lowerCaseCharacters = /[a-z]+/g
  if (lowerCaseCharacters.test(value) !== false) {
    lowerCaseStrengthValue = true;
  }

  let numberCharacters = /[0-9]+/g
  if (numberCharacters.test(value) !== false) {
    numberStrengthValue = true;
  }

  let specialCharacters = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/
  if (specialCharacters.test(value) !== false) {
    specialStrengthValue = true;
  }

  // An ola einai thetika tote gyrnaei null pou shmainei den yparxei error
  if(upperCaseStrengthValue && lowerCaseStrengthValue && numberStrengthValue && specialStrengthValue && lengthOfCharactersValue)
  {
    return null;
  }
  
  // alliws tha gyrisei pou yparxei error
  return {
    upperCaseStrength : upperCaseStrengthValue,
    lowerCaseStrength : lowerCaseStrengthValue,
    numberStrength : numberStrengthValue,
    specialStrength : specialStrengthValue,
    lengthOfCharacters : lengthOfCharactersValue
  }

}

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {

  credentials: FormGroup;
  contentimg = '../../assets/img/clubs/auth_club2.jpg';
  @ViewChild('content') content;
  isLoading: boolean = false;
  private fbLogin: FacebookLoginPlugin;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private routerOutlet: IonRouterOutlet,
    private navCtrl: NavController,
    private renderer: Renderer2,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private platform: Platform,
    private errorService: ErrorService
  ) {
    this.setupFbLogin();
   }


  ngOnInit() {
    this.credentials = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(8), ]],
      firstname: [null, [Validators.required, Validators.minLength(4), Validators.maxLength(15)]],
      lastname: [null, [Validators.required, Validators.minLength(4), Validators.maxLength(15)]],
    });

    this.password.valueChanges.subscribe(newPass => {
      if(this.checkPassword(newPass)) {
        this.password.setErrors(
          this.password.errors
        )
      } else {
        this.password.setErrors({
          ...this.password.errors,
          variations: true
        })
      }

    })
  }

  ionViewDidEnter() {
    this.renderer.setAttribute(this.content.el, 'style', '--background: url(' + this.contentimg + ') 0 0/100% 100% no-repeat');
    if (!this.platform.is('android') && !this.platform.is('ios')) {
      GoogleAuth.initialize();
    }
  }

  get email() {
    return this.credentials.get('email');
  }

  get password() {
    return this.credentials.get('password');
  }

  get firstname() {
    return this.credentials.get('firstname');
  }

  get lastname() {
    return this.credentials.get('lastname');
  }

  onSubmit(): void {

    if (!this.credentials.valid) {
      return;
    }

    this.isLoading = true;
    
    // this.authService.login(); to metaferoume katw twra mias kai valame authentication

    //diourgei Ena controller programmatistika
    //H diafora einai oti dhiourgei ena overlay pou mas empodizei na exoume opoiadhpote diadrash me thn selida .
    // to theloume se selides typoy login poy o xrhsths PREPEI na perimenei kai den mporei na kanei kati allo
    this.loadingCtrl
      .create({ keyboardClose: true, message: "Εγγραφή..." })
      .then(loadingel => {
        loadingel.present();
        let authObs: Observable<AuthResponseData>;
        authObs = this.authService.signup(this.credentials.value);
        
        

        authObs.subscribe(resData => {
          console.log(resData);
          this.isLoading = false;
          loadingel.dismiss();
          console.log(this.router.routerState)
          
          this.credentials.reset();
          this.navCtrl.navigateRoot("/home");
        }, errRes => {
          
          loadingel.dismiss();
          const code = errRes.error.code;
          let message = 'Δεν μπόρεσε να γίνει η εγγραφή.';
          if( code === ErrorCodesEnum.USR_01) {
            message = 'Έχετε βάλει λαθος στοιχεία.';
          } else if ( code === ErrorCodesEnum.USR_02 ) {
            message = 'Αυτό το email υπάρχει ήδη.';
          }
          this.credentials.reset();
          this.showAlert(message);
        });
      });
  }

  async setupFbLogin() {
    this.fbLogin = FacebookLogin;
  }

  // hash key error
  async signUpFacebook() {
    const FACEBOOK_PERMISSIONS = this.authService.FACEBOOK_PERMISSIONS;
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
    if (accessToken?.userId && accessToken?.token) {
      this.authService.loginFacebook(accessToken.userId, accessToken.token).subscribe(user => {
        const options: NavigationOptions = {
          animated: true,
          animationDirection: 'forward'
        }
        this.navCtrl.navigateRoot("/home", options);
      });
    } else {
      this.errorService.generalFailedAlert('Ουπς', 'Υπάρχει πρόβλημα με την σύνδεση στον λογαριασμό σας στο Facebook');
    }

  }

  async googleSignUp() {
    const user = await GoogleAuth.signIn();
    if (user?.id && user?.authentication?.idToken) {
      this.authService.loginGoogle(user).subscribe(user => {
        const options: NavigationOptions = {
          animated: true,
          animationDirection: 'forward'
        }
        this.navCtrl.navigateRoot("/home", options);
      });
    } else {
      this.errorService.generalFailedAlert('Ουπς', 'Υπάρχει πρόβλημα με την σύνδεση στον λογαριασμό σας στην Google');
    }
  }

  private showAlert(message: string): void {
    this.alertCtrl.create({
      header: 'Η εγγραφή απέτυχε, παρακαλούμε προσπαθήστε ξανά', 
      message: message,
      buttons: ['ΟΚ']
    }).then(alertel => {
      alertel.present();
    })
  }

  private checkPassword(pass): boolean {
    const digits = /\d/.test(pass);
    const lower = /[a-z]/.test(pass); 
    const upper = /[A-Z]/.test(pass);  
    const special = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return digits && lower && upper && special;
  }

}

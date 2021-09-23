import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { ErrorCodes } from 'src/app/shared/models/enums.model';
import { LocationService } from 'src/app/shared/services/location.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { AuthResponseData, AuthService } from '../auth.service';

const PasswordStrengthValidator = function (
  control: AbstractControl
  ): ValidationErrors | null {

    debugger;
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
    private activatedRoute: ActivatedRoute
  ) { }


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
    this.renderer.setAttribute(this.content.el, 'style', '--background: url(' + this.contentimg + ') 0 0/100% 100% no-repeat')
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

  onSubmit() {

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
        debugger;
        

        authObs.subscribe(resData => {
          console.log(resData);
          this.isLoading = false;
          loadingel.dismiss();
          console.log(this.router.routerState)
          debugger;
          this.credentials.reset();
          this.navCtrl.navigateRoot("/home");
        }, errRes => {
          debugger;
          loadingel.dismiss();
          const code = errRes.error.code;
          let message = 'Δεν μπόρεσε να γίνει η εγγραφή.';
          if( code === ErrorCodes.USR_01) {
            message = 'Έχετε βάλει λαθος στοιχεία.';
          } else if ( code === ErrorCodes.USR_02 ) {
            message = 'Αυτό το email υπάρχει ήδη.';
          }
          this.credentials.reset();
          this.showAlert(message);
        });
      });
  }

  private showAlert(message: string)
  {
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

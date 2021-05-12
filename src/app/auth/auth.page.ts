import { AfterViewInit, Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from "@angular/core";
import { AuthService, AuthResponseData } from "./auth.service";
import { NavigationExtras, Router } from "@angular/router";
import {
  trigger,
  state,
  style,
  transition,
  animate,
  keyframes,
  group
} from "@angular/animations";
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, IonRadioGroup, IonButton, IonToggle, IonCard, AnimationController } from "@ionic/angular";
import { FormBuilder, FormGroup, NgForm, Validators } from "@angular/forms";
import { Observable } from 'rxjs';
import { ModalBaseComponent } from "../shared/components/modal-base/modal-base.component";
import { ModalPerioxesPage, Perioxes } from "../shared/pages/modal-perioxes/modal-perioxes.page";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { StorageService } from "../shared/services/storage.service";
import { LocationService } from "../shared/services/location.service";
import { ErrorCodes } from "../shared/models/enums.model";

@Component({
  selector: "app-auth",
  templateUrl: "./auth.page.html",
  styleUrls: ["./auth.page.scss"],
})
export class AuthPage implements OnInit {
  isLoading = false;
  isLogin = true;
  action: any;
  addre: string;
  address: string[];
  perioxi: string = 'Αθήνα';
  open: boolean;
  @Input() isModal;
  credentials: FormGroup;
  @ViewChild('content') content;
  contentimg = '../../assets/img/clubs/auth_club2.jpg';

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
    // private radioCtrl: IonRadio
  ) {}

  ngOnInit() {

    this.isModal = false;
    this.credentials = this.fb.group({
        username: ['simple', [Validators.required]],
        password: ['gala!@222', [Validators.required, Validators.minLength(6)]],
      });
}

ionViewWillEnter() {
// debugger;
}   
ionViewDidEnter() {
    this.renderer.setAttribute(this.content.el, 'style', '--background: url('+ this.contentimg +') 0 0/100% 100% no-repeat')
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

    this.authenticate('email', 'password');
    
  }

  private showAlert(message: string)
  {
    this.alertCtrl.create({
      header: 'Authentication failed', 
      message: message,
      buttons: ['Okay']
    }).then(alertel => {
      alertel.present();
    })
  }

  // prin legotan onLogin() kai thn xrisimopoiousame sto deutero button ( ayot pou den exei to 'Switch to' mprosta)
  authenticate(email: string, password: string) {
    // debugger;
    this.isLoading = true;
    
    // this.authService.login(); to metaferoume katw twra mias kai valame authentication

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
       
        //epeidh xrismopoioun thn idia diadikasia epilegoume edw pera to observable
        // if(this.isLogin)
        // {
        //   authObs = this.authService.login(email,password);
        // }
        // else{
        //   authObs = this.authService.signup(email, password);
        // }

        authObs.subscribe(resData => {
          console.log(resData);
          this.isLoading = false;
          loadingel.dismiss();
          // prepei na to valow na pigainei sthn selida otan pataei to koumpi kratisi twra
          console.log(this.router.routerState)
          debugger;
          this.storage.get('step2').then(step2 => {
            if(step2) {
              this.navCtrl.navigateForward(step2+'/store-step2');
              this.storage.remove('step2');
            } else {
              this.navCtrl.navigateRoot("/home");
            }
          })
          // this.navCtrl.navigateRoot("/home");
        //   this.router.navigateByUrl("/home");
        }, errRes => {
          debugger;
          loadingel.dismiss();
          const code = errRes.error.code;
          let message = 'Could not sign you up, please try again.';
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
          }
          this.showAlert(message);
        });
/*
        // to eixame me to setTimeout otan kaname fake ena login
         setTimeout(() => {
        this.isLoading = false;
        loadingel.dismiss();
        this.router.navigateByUrl('/home');
           }, 2000);
           */
      });
  }

  onSwitchAuthMode() {
    this.isLogin = !this.isLogin;
  }

  close() {
      console.log(this.router.url)
      debugger;
  }

  get username() {
    return this.credentials.get('username');
  }
  
  get password() {
    return this.credentials.get('password');
  }
}

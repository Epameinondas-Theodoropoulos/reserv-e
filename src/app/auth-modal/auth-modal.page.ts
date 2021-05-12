// import { AfterViewInit, Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from "@angular/core";

// import { NavigationExtras, Router } from "@angular/router";
// import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, IonRadioGroup, IonButton, IonToggle, IonCard, AnimationController } from "@ionic/angular";
// import { NgForm } from "@angular/forms";
// import { Observable, of } from 'rxjs';

// import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
// import { ErrorCodes } from "../shared/models/enums.model";
// import { LocationService } from "../shared/services/location.service";
// import { StorageService } from "../shared/services/storage.service";
// import { AuthModalService } from "./auth-modal.service";
// import { AuthResponseData } from "../shared/models/AuthResponseData";
// import { switchMap, take } from "rxjs/operators";



// @Component({
//   selector: 'app-auth-modal',
//   templateUrl: './auth-modal.page.html',
//   styleUrls: ['./auth-modal.page.scss'],
// })
// export class AuthModalPage implements OnInit {

//   isLoading = false;
//   isLogin = true;
//   action: any;
//   addre: string;
//   address: string[];
//   perioxi: string = 'Αθήνα';
//   open: boolean;
//   @Input() isModal;


//   constructor(
//     private authService: AuthModalService,
//     private loadingCtrl: LoadingController,
//     private alertCtrl: AlertController,
//     private modalCtrl: ModalController,
//     private navCtrl: NavController,
//     private router: Router
//     // private radioCtrl: IonRadio
//   ) {}

//   ngOnInit() {

//     this.isModal = false;
//     //Tha prepei na kanei authenticate me to pou mpainei sthn selida 
//     // etsi wste na mporei na dei kateutheian thn anazitisi 
//     // this.authenticate(email, password);
// }

// ionViewWillEnter() {
// // debugger;
// }

//   onSubmit(form: NgForm) {
//     // debugger;
//     console.log(form);
//     if (!form.valid) {
//       return;
//     }
//     const email = form.value.email;
//     const password = form.value.password;
//     console.log(email, password);

//     // if( this.isLogin)
//     // {
//     //   //send a request a login servers
//     // }
//     // else
//     // {
//     //   //send a request to signup servers
//     //   this.authService.signup(email, password)
//     //   .subscribe(resData => {
//     //     console.log(resData);
//     //   });
//     // }

//     this.authenticate(email, password);
//     // form.reset();
//   }

//   private showAlert(message: string)
//   {
//     this.alertCtrl.create({
//       header: 'Authentication failed', 
//       message: message,
//       buttons: ['Okay']
//     }).then(alertel => {
//       alertel.present();
//     })
//   }

//   // prin legotan onLogin() kai thn xrisimopoiousame sto deutero button ( ayot pou den exei to 'Switch to' mprosta)
//   authenticate(email: string, password: string) {
//     // debugger;
//     this.isLoading = true;
    
//     // this.authService.login(); to metaferoume katw twra mias kai valame authentication

//     //diourgei Ena controller programmatistika
//     //H diafora einai oti dhiourgei ena overlay pou mas empodizei na exoume opoiadhpote diadrash me thn selida .
//     // to theloume se selides typoy login poy o xrhsths PREPEI na perimenei kai den mporei na kanei kati allo
//     this.loadingCtrl
//       .create({ keyboardClose: true, message: "Logging in..." })
//       .then(loadingel => {
//         loadingel.present();
//         let authObs: Observable<AuthResponseData>;
//         authObs = this.authService.login(email,password);

       
//         //epeidh xrismopoioun thn idia diadikasia epilegoume edw pera to observable
//         // if(this.isLogin)
//         // {
//         //   authObs = this.authService.login(email,password);
//         // }
//         // else{
//         //   authObs = this.authService.signup(email, password);
//         // }

//         authObs.subscribe(resData => {
//           console.log(resData);
//           this.isLoading = false;
//           loadingel.dismiss();
//           this.closeModaAuth(true);
//           // this.navCtrl.navigateForward("/home");
//         }, errRes => {
//           debugger;
//           loadingel.dismiss();
//           const code = errRes.error.code;
//           let message = 'Could not sign you up, please try again.';
//           if( code === 'EMAIL_EXISTS')
//           {
//             message = 'This email address already exists!';
//           }
//           else if ( code === 'EMAIL_NOT_FOUND')
//           {
//             message = 'E-mail address could not be found.'
//           }
//           else if ( code === 'INVALID_PASSWORD')
//           {
//             message = 'This password is not correct';
//           }
//           else if( code === ErrorCodes.USR_01) {
//             message = 'Wrong Credentials motherfucker';
//           }
//           this.showAlert(message);
//         });
// /*
//         // to eixame me to setTimeout otan kaname fake ena login
//          setTimeout(() => {
//         this.isLoading = false;
//         loadingel.dismiss();
//         this.router.navigateByUrl('/home');
//            }, 2000);
//            */
//       });
//   }

//   onSwitchAuthMode() {
//     this.isLogin = !this.isLogin;
//   }

//   closeModaAuth(authenticated) {

//     this.authService.userIsAuthneticated
//     .pipe(
//       take(1)
//     ).subscribe(authenticate => {
//       this.modalCtrl.dismiss(authenticate);
//       this.router.navigateByUrl('/', {replaceUrl: true});
//       debugger;
//     })
    
//   }
// }

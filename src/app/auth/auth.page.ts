// import { AfterViewInit, Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from "@angular/core";
// import { AuthService, AuthResponseData } from "./auth.service";
// import { NavigationExtras, Router } from "@angular/router";
// import {
//   trigger,
//   state,
//   style,
//   transition,
//   animate,
//   keyframes,
//   group
// } from "@angular/animations";
// import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, IonRadioGroup, IonButton, IonToggle, IonCard, AnimationController } from "@ionic/angular";
// import { NgForm } from "@angular/forms";
// import { Observable } from 'rxjs';
// import { ModalBaseComponent } from "../shared/components/modal-base/modal-base.component";
// import { ModalPerioxesPage, Perioxes } from "../shared/pages/modal-perioxes/modal-perioxes.page";
// import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
// import { StorageService } from "../shared/services/storage.service";
// import { LocationService } from "../shared/services/location.service";
// import { ErrorCodes } from "../shared/models/enums.model";

// @Component({
//   selector: "app-auth",
//   templateUrl: "./auth.page.html",
//   styleUrls: ["./auth.page.scss"],
// })
// export class AuthPage implements OnInit {
//   isLoading = false;
//   isLogin = true;
//   action: any;
//   addre: string;
//   address: string[];
//   perioxi: string = 'Αθήνα';
//   open: boolean;
//   @Input() isModal;


//   constructor(
//     private authService: AuthService,
//     private router: Router,
//     private loadingCtrl: LoadingController,
//     private alertCtrl: AlertController,
//     private modalCtrl: ModalController,
//     private routerOutlet: IonRouterOutlet,
//     private navCtrl: NavController,
//     private actionSheetController: ActionSheetController,
//     private storage: StorageService,
//     private locationService: LocationService,
//     private renderer: Renderer2,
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
//           debugger;
//           this.navCtrl.navigateForward("/home");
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

//   closeModaAuth() {
//     this.modalCtrl.dismiss();
//   }

//   loader = true;
// }

import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, AnimationController, IonRouterOutlet, MenuController, ModalController, NavController } from '@ionic/angular';
import { ModalBaseComponent } from '../../../shared/components/modal-base/modal-base.component';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation, leavingAnimation}  from '../../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../../shared/animation';
import { ChangePasswordComponent } from './change-password/change-password.component';
// import { ChangePhoneComponent } from './change-phone/change-phone.page';
import { FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LogariasmosService } from './logariasmos.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';

@Component({
  selector: 'app-logariasmos',
  templateUrl: './logariasmos.page.html',
  styleUrls: ['./logariasmos.page.scss'],
})
export class LogariasmosPage implements OnInit {

  level: number = 0;
  leavingAnimation: AnimationBuilder;
  logariasmosForm: FormGroup;
  loading: boolean;
  originalFirstname: string;
  originalLastname: string;
  originalEmail: string;
  originalPhone: string;
  openSave: boolean;

  
  get email() {
    return this.logariasmosForm.get('email');
  }

  get phone() {
    return this.logariasmosForm.get('phone');
  }

  get firstname() {
    return this.logariasmosForm.get('firstname');
  }

  get lastname() {
    return this.logariasmosForm.get('lastname');
  }


  constructor(    
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController, //xrisimopoieitai mesa sto bind tou animation
    private fb: FormBuilder,
    private router: Router,
    private logariasmosService: LogariasmosService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private route: ActivatedRoute
    ) { }

  ngOnInit(  ) {
    this.leavingAnimation = leavingAnimation;
    this.loading = true;
    this.openSave = true;
    this.logariasmosForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      firstname: [null, [Validators.required, Validators.minLength(5)]],
      lastname: [null, [Validators.required, Validators.minLength(5)]],
      phone: [null, [Validators.pattern(/^69[0-9]{8}$/),  Validators.minLength(10),  Validators.maxLength(10)] ],
      /**
       * Otan paw na kanw kratisi the ypoxreotika to kinito. 
       * An den to exei valei edw pera, tote exoume keno kinito. 
       * Otan tha to pataei tha tou vgazei ena modal gia na simplirwsei to kinito. 
       * Tha pataei 'Apostoli kwdikou' opote kai tha tou erxetai kwdikos epivevaiosis
       * Afou to vazei tha einai apothikeumeno edw pera. 
       * An thelei na to allaxei tha akolouthei to flow edw pera. 
       */
    });

     this.logariasmosService.userProperties
    .subscribe(userProperties => {

      this.originalFirstname = userProperties.fullname.firstname;
      this.originalLastname = userProperties.fullname.lastname;
      this.originalEmail = userProperties.email;
      this.originalPhone = userProperties.phone //.internationalNumber;

      this.logariasmosForm.patchValue({firstname: userProperties.fullname.firstname});
      this.logariasmosForm.patchValue({lastname: userProperties.fullname.lastname});
      this.logariasmosForm.patchValue({email: userProperties.email});
      this.logariasmosForm.patchValue({phone: userProperties.phone}); //.internationalNumber
      this.loading = false;
    });

    this.logariasmosForm.valueChanges.subscribe(changes => {
      if(
        this.firstname.value !== this.originalFirstname ||
        this.lastname.value !== this.originalLastname ||
        this.email.value !== this.originalEmail 
      ){
        this.openSave = false;
      } else {
        this.openSave = true;
      }

    });
  }

  ionViewWillEnter() {
    console.log('will enter logariasmo')
    this.logariasmosService.fetchUserProperties().subscribe();
    this.menuCtrl.enable(false, 'm1');
  }

  goChangePassword() {

    // enterAnimation.bind(this);
    // leaveAnimation.bind(this.animationCtrl);
    
    const modal = this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: ChangePasswordComponent
      },
      keyboardClose: false,
      mode:"md",
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    })

  }

  goChangePhone() {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }

    this.navCtrl.navigateForward(['change-phone'], animations);
    // this.modalCtrl.create({
    //   presentingElement: this.routerOutlet.nativeEl,
    //   enterAnimation: enterAnimation.bind(this),
    //   leaveAnimation: leaveAnimation.bind(this),
    //   component: ModalBaseComponent,
    //   componentProps: {
    //     rootPage: ChangePhoneComponent
    //   },
    //   keyboardClose: false,
    //   mode:"md",
    // })
    // .then((modalEl : HTMLIonModalElement) => {
    //   modalEl.present();
    //   modalEl.onWillDismiss().then(data => {
    //     if(data.data) {
    //       this.phone.patchValue(data.data)
    //     }
        
    //   })
    // })
  }

  onSubmit() {

  }

  checkSave() {
    
  }

  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

}

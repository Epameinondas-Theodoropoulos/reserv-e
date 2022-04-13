import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, AnimationController, IonRouterOutlet, LoadingController, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { ModalBaseComponent } from '../../../shared/components/modal-base/modal-base.component';
import {enter_leavingAnimation, leavingAnimation}  from '../../../shared/animation';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LogariasmosService } from './logariasmos.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Subscription } from 'rxjs';
import { IonIntlTelInputModel } from 'ion-intl-tel-input';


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
  // originalPhone: IonIntlTelInputModel;
  originalImage: string;
  openSave: boolean;
  progressLoading: boolean;
  subs: Subscription[] = [];
  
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

  get image() {
    return this.logariasmosForm.get('image');
  }

  selectedImage: string = '../../../../assets/img/c.jpg';
  usePicker = false;

  constructor(    
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController, //xrisimopoieitai mesa sto bind tou animation
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private route: ActivatedRoute,
    private loadingCtrl: LoadingController,
    private platform: Platform
    ) { }

  ngOnInit(): void {
    this.leavingAnimation = leavingAnimation;
    this.loading = true;
    this.openSave = true;
    this.progressLoading = false;
    this.logariasmosForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      firstname: [null, [Validators.required, Validators.minLength(5)]],
      lastname: [null, [Validators.required, Validators.minLength(5)]],
      phone: this.fb.group({
        internationalNumber: [null],
        nationalNumber: [null],
        isoCode: [null],
        dialCode: [null],
      }),
      image: [null, Validators.required]
      /**
       * Otan paw na kanw kratisi the ypoxreotika to kinito. 
       * An den to exei valei edw pera, tote exoume keno kinito. 
       * Otan tha to pataei tha tou vgazei ena modal gia na simplirwsei to kinito. 
       * Tha pataei 'Apostoli kwdikou' opote kai tha tou erxetai kwdikos epivevaiosis
       * Afou to vazei tha einai apothikeumeno edw pera. 
       * An thelei na to allaxei tha akolouthei to flow edw pera. 
       */
    });

     this.logariasmosService.fetchUserProperties()
    .subscribe(userProperties => {
      console.log(userProperties)
      this.originalFirstname = userProperties.fullname.firstname;
      this.originalLastname = userProperties.fullname.lastname;
      this.originalEmail = userProperties.email;
      // this.originalPhone = userProperties.phone //.internationalNumber;
      this.originalImage = userProperties.image;
      this.selectedImage = userProperties.image;
      this.logariasmosForm.patchValue({firstname: userProperties.fullname.firstname});
      this.logariasmosForm.patchValue({lastname: userProperties.fullname.lastname});
      this.logariasmosForm.patchValue({email: userProperties.email});
      this.logariasmosForm.patchValue({phone: userProperties.phone}); //.internationalNumber
      this.logariasmosForm.patchValue({image: userProperties.image});
      this.loading = false;
    });

    this.logariasmosForm.valueChanges.subscribe(changes => {
      if(
        this.firstname.value !== this.originalFirstname ||
        this.lastname.value !== this.originalLastname ||
        this.email.value !== this.originalEmail ||
        this.image.value !== this.originalImage
      ){
        this.openSave = false;
      } else {
        this.openSave = true;
      }

    });

    this.logariasmosService.phoneAccount
      .subscribe(phoneAccount => {
        console.log('-------> Update Phone')
        this.logariasmosForm.patchValue({phone: phoneAccount});
      });


      // me ayto ton elegxo xeroume oti trexei se desktop device
      if(this.platform.is('mobile') && !this.platform.is('hybrid') || this.platform.is('desktop'))
      {
        this.usePicker = true;
      }
      console.log('usePicker: ', this.usePicker)
  }

  ionViewWillEnter(): void {
    // this.logariasmosService.fetchUserProperties().subscribe();
    this.menuCtrl.enable(false, 'm1');
  }

  goChangePassword(): void {
    const modal = this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      // enterAnimation: enterAnimation.bind(this),
      // leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: ChangePasswordComponent
      },
      keyboardClose: false,
      backdropDismiss: false
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    });
  }

  goChangePhone(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }

    this.navCtrl.navigateForward(['change-phone'], animations);
  }

  onSubmit(): void {
    if(!this.logariasmosForm.valid) {
      return;
    }
    
    this.progressLoading = true;
    this.logariasmosService.submitProfileChanges(this.logariasmosForm).subscribe(resp => {
      this.progressLoading = false;
    });
  }
  
  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

  async selectImage() {
    const image = await Camera.getPhoto({
        correctOrientation: true,
        quality: 90,
        allowEditing: false,
        source: CameraSource.Prompt, // Camera, Photos or Prompt!
        resultType: CameraResultType.Base64
    });
 
    if (image) {
      this.selectedImage = "data:image/jpeg;base64,"+image.base64String;
      this.logariasmosForm.patchValue({image: this.selectedImage});
    } else {
      return false;
    }
  }

  ionViewWillLeave(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

}

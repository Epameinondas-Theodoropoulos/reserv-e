import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { IonDatetime, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonIntlTelInputValidators } from 'ion-intl-tel-input';
import { switchMap } from 'rxjs/operators';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { Details } from 'src/app/shared/models/Details.model';
import { DetailsText, ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { Reservation } from 'src/app/shared/models/Reservation.model';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { ConfirmPhoneModalPage } from 'src/app/shared/pages/confirm-phone-modal/confirm-phone-modal.page';
import { StoreStep3PagePresenter } from 'src/app/shared/presenters/store-step3.presenter';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DetailsModalPage } from '../../../../shared/pages/details/details-modal.page';
import { StoreStep3Service } from '../../../../shared/services/store-step3.service';
import { LogariasmosService } from '../../logariasmos/logariasmos.service';
import { Geolocation } from '@ionic-native/geolocation/ngx';

// function LengthValidation(): ValidatorFn
// {
//   return (control: FormGroup): ValidationErrors | null => {
//     const value: number = control.value || null;
//     let errorLength: boolean = false;

//     // den pianei to 0 giati einai antistoixo me to null
//     if(!value) {
//       return null;
//     }

//     if(value.toString().length < 10 || value.toString().length > 10) {
//       errorLength = true;
//     } else {
//       return null;
//     }
//     
//     return {
//       errorLength
//     }

//   }

// }

@Component({
  selector: 'app-store-step3',
  templateUrl: './store-step3.page.html',
  styleUrls: ['./store-step3.page.scss'],
})
export class StoreStep3Page implements OnInit, OnDestroy {

  // isLoading: boolean;
  storeId: string;
  // preReservationDetails: ReservationDetails;
  reservationForm: FormGroup
  // openDetails: boolean;
  // userPoints: number;
  // points: any;
  // details: Details;
  fromPage: string;
  // userProfilePhone: string;
  // phoneValidation: boolean;

  get isLoading() {
    return this.presenter.isLoading;
  }

  get preReservationDetails() {
    return this.presenter.preReservationDetails;
  }

  get points() {
    return this.presenter.points;
  }  
  
  get details() {
    return this.presenter.details;
  }  
  
  get userPoints() {
    return this.presenter.userPoints;
  }  
  
  get openDetails() {
    return this.presenter.openDetails;
  }

  get userProfilePhone() {
    return this.presenter.userProfilePhone;
  }

  get phoneValidation() {
    return this.presenter.phoneValidation;
  }

  get fullname () {
    return this.reservationForm.get('fullname');
  }

  get phone() {
    return this.reservationForm.get('phone');
  }

  get couponcode() {
    return this.reservationForm.get('couponcode');
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navCtrl: NavController,
    private storage: StorageService,
    private fb: FormBuilder,
    private modalCtrl: ModalController,
    private storeStep3Service: StoreStep3Service,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController, 
    private logariasmosService: LogariasmosService,
    private presenter: StoreStep3PagePresenter,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
  ) { 
  }

  ngOnInit() {
    // this.isLoading = true;
    // this.openDetails= true;
    // this.details = null;
    // this.userPoints = 0;
    // this.phoneValidation = false;

    

    this.route.queryParams.subscribe(queryParams => {
      this.fromPage = queryParams.fromPage;
    });

    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          const animations: NavigationOptions = { 
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
          }
          this.navCtrl.navigateBack("/home/tabs/profile-tab", animations);
          return;
        }
        this.storeId = paramMap.get("storeId");
        this.presenter.init(this.menuCtrl);
      }
    });
  }

  ionViewWillEnter() {
    // this.isLoading = true;
    // this.openDetails= true;
    // this.details = null;
    // this.userPoints = 0;
    // this.points = 0;
    // this.menuCtrl.enable(false, 'm1');  
    
    this.reservationForm = this.presenter.initForm(this.fb);
    this.presenter.initInformationsStep3(this.storage, this.router, this.navCtrl, this.loadingCtrl, this.storeStep3Service, this.reservationForm);

    // this.storage.get('preReservationDetails').then(preReservationDetails => {
     
    //   if(!preReservationDetails) {
    //     const animations: NavigationOptions = { 
    //       animation: leavingAnimation,
    //       queryParamsHandling: 'preserve'
    //     }
    //     const url = this.router.url.replace('store-step3', 'store-step2');
    //     this.navCtrl.navigateBack(url, animations);
    //     // this.isLoading = false;
    //     this.loadingCtrl.dismiss();
    //     return;
    //   }

    //   this.preReservationDetails = preReservationDetails;

    //   this.reservationForm = this.fb.group({
    //     fullname: [null, [Validators.required, Validators.minLength(5)]],
    //     // phone: [null, [Validators.required, Validators.pattern(/^69[0-9]{8}$/),  Validators.minLength(10),  Validators.maxLength(10)] ],
    //     phone: [null, [Validators.required, IonIntlTelInputValidators.phone] ],
    //     couponcode: [null, Validators.minLength(6)], //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
    //     pointsburned: [null],
    //     discount: ['0'],
    //     companyId: [null, Validators.required],
    //     wishdate: [null, Validators.required],
    //     quantity: [null], ///sta rakadika den exoume mpoukalia
    //     price: [null, Validators.required],
    //     people: [null, Validators.required],
    //     comment: [null],
    //     dealInfo: [null], 
    //   });

    //   this.storeStep3Service.getUserPoints()
    //   .pipe(
    //     switchMap(userPoints => {
    //       this.userPoints = userPoints;
    //       return this.storeStep3Service.getPointsOffers(this.preReservationDetails.storeType, true)
    //     }),
    //     switchMap(points => {
          
    //       if(points) {
    //         this.points = points;
    //       }
          
          
    //       return this.storeStep3Service.fetchUserProperties();
    //     }),
    //     switchMap(userProperties => {
    //       const fullName = userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname;
    //       this.reservationForm.patchValue({fullname: fullName});
    //       this.userProfilePhone = userProperties.phone?.internationalNumber.length === 0 ? null : userProperties.phone?.internationalNumber;

    //       if(userProperties.phone?.internationalNumber.length > 0) {
    //         this.reservationForm.patchValue({phone: userProperties.phone});
    //         this.phoneValidation = true;
    //       }
          
    //       return this.storeStep3Service.getDetails(this.preReservationDetails.id);
    //     })
    //   ).subscribe(details => {
        
    //     this.details = details;
    //     this.isLoading = false;
    //     this.openDetails = false;
    //     this.loadingCtrl.dismiss();
    //   },
    //   error => {
    //     this.isLoading = false;
    //     this.openDetails = false;
    //     this.loadingCtrl.dismiss();
    //     const animations: NavigationOptions = { 
    //       animation: leavingAnimation,
    //       queryParamsHandling: 'preserve'
    //     }
    //     const url = this.router.url.replace('store-step3', 'store-step2');
    //     this.navCtrl.navigateBack(url, animations);
    //   })

    //   this.reservationForm.patchValue({companyId: this.preReservationDetails.id});
     
    //   this.reservationForm.patchValue({people: this.preReservationDetails.people});

    //   this.reservationForm.patchValue({dealInfo: this.preReservationDetails.dealInfo});

    //   if(this.preReservationDetails.storeType === StoreTypeIdEnum.clubs || this.preReservationDetails.storeType === StoreTypeIdEnum.mpouzoukia) {
    //     this.reservationForm.patchValue({quantity: this.preReservationDetails.bottles}); 
    //     const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.bottles;
    //     this.reservationForm.patchValue({price: totalPrice.toString()});
    //     const wishdate: Date = new Date(this.preReservationDetails.reservationDay.date);
    //     wishdate.setHours( 23,  30);
    //     this.reservationForm.patchValue({wishdate: wishdate}); 
    //   }
      
    //   if(this.preReservationDetails.storeType === StoreTypeIdEnum.rakadika) {
    //     const discount: number = parseInt(this.preReservationDetails.rakadikaTime.discounts) ;
    //     this.reservationForm.patchValue({discount : discount.toString()})
    //     const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.people;
    //     this.reservationForm.patchValue({price: totalPrice.toString()});
    //     let wishdate: Date = (new Date(this.preReservationDetails.reservationDay.date));
    //     wishdate.setHours( parseInt(this.preReservationDetails.rakadikaTime.hours),  parseInt(this.preReservationDetails.rakadikaTime.minutes));
    //     this.reservationForm.patchValue({wishdate: wishdate}); 
        
    //   }
      
    // });
  }

  back() {
    this.presenter.back(this.storage, this.router, this.navCtrl);

    // this.storage.remove('preReservationDetails');

    // const animations: NavigationOptions = { 
    //   animation: leavingAnimation,
    //   queryParamsHandling: 'preserve'
    // }

    // const url = this.router.url.replace('store-step3', 'store-step2');
    // this.navCtrl.navigateBack([url], animations);
  }

  toggleDetailsReservation(title: string) {

    this.presenter.toggleDetailsReservation(title, this.modalCtrl);

    // this.openDetails = !this.openDetails;
    // let text;
    // switch (title){
    //   case DetailsText.CANCELATION_AND_CHANGE:
    //     text = this.details.cancelationChangeReservation
    //     break;
    //   case DetailsText.RULES_OF_STORE:
    //     text = this.details.rulesOfStore
    //     break;
    // }
    // this.modalCtrl.create({
    //   component: DetailsModalPage,
    //   componentProps: {
    //     title: title,
    //     text: text,
    //     from: 'store-step3'
    //   }
    // }).then((modalEl: HTMLIonModalElement) => {
    //   modalEl.present();
    // });
  }


  sendSms() {
    this.presenter.sendSms(this.phone, this.logariasmosService, this.modalCtrl);
    // if(!this.phone.valid) {
    //   return;
    // }
    
    // this.logariasmosService.changePhoneSendSms(this.phone.value).subscribe(resp => {

    //   if(resp === 'Success') {
    //     this.modalCtrl.create({
    //       component: ConfirmPhoneModalPage,
    //       componentProps: {
    //         phone: this.phone.value
    //       }
    //     }).then((modalEl: HTMLIonModalElement) => {
    //       modalEl.present();

    //       modalEl.onWillDismiss().then(resp => {
    //         if(resp.data) {
    //           this.phoneValidation = true;
    //           this.userProfilePhone = this.phone.value.internationalNumber;
    //         }
    //       })
    //     })
    //   }
    // });
  }

  completeReservation() {

    this.presenter.completeReservation('profile-tab', this.reservationForm, this.router, this.navCtrl, 0);

    // if(!this.reservationForm.valid) {
    //   return;
    // }
    // let formValue = this.reservationForm.value;
    // const reservation: Reservation = {
    //   fullname: formValue.fullname,
    //   phone: formValue.phone,
    //   couponcode: formValue.couponcode,
    //   pointsburned: parseInt(formValue.pointsburned),
    //   discount: formValue.discount,
    //   companyId: parseInt(formValue.companyId),
    //   wishDate: formValue.wishdate,
    //   quantity: parseInt(formValue.quantity),
    //   price: parseInt(formValue.price),
    //   people: parseInt(formValue.people),
    //   comment: formValue.comment,
    //   dealId: formValue.dealInfo ? formValue.dealInfo.id : null
    // }
    
    // let animations: NavigationOptions = {
    //   animation: enter_leavingAnimation,
    //   queryParamsHandling: 'merge',
    //   queryParams: {
    //     fromTab: null,
    //     fromPage: null
    //   },
    //   state: {
    //     reservation
    //   }
    // }
    
    // const url = this.router.url.replace('store-step3', 'confirmation')
    // this.navCtrl.navigateForward(url, animations).then(() => {
    //   this.reservationForm.reset();
    // });

  }

  navigateToStore() {
    this.presenter.navigateToStore(this.geolocation, this.launchNavigator);
  }

  ngOnDestroy() {
  }


}



import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { switchMap } from 'rxjs/operators';
import { StorageService } from 'src/app/shared/services/storage.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enteringAnimation, enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { DetailsTextEnum, LiveStagesChoicesEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Reservation, LiveStagesInfoForm } from '../../models/Reservation.model';
import { ReservationDetails } from '../../models/ReservationDetails.model';
import { Details } from '../../models/Details.model';
import { IonIntlTelInputValidators } from 'ion-intl-tel-input';
import { LogariasmosService } from 'src/app/generic-tabs/profile-tab/logariasmos/logariasmos.service';
import { ConfirmPhoneModalPage } from '../../pages/confirm-phone-modal/confirm-phone-modal.page';
import { DetailsModalPage } from '../../pages/details/details-modal.page';
import { StoreStep3Service } from '../../services/store-step3.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { SelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { FinalReservationInfo } from '../../models/FinalReservationInfo.model';
import { ReservationSeats } from '../../models/ReservationsSeats.model';

@Injectable()
export class StoreStep3PagePresenter {
    userProfilePhone: string;
    phoneValidation: boolean;
    isLoading: boolean = true;
    storeId: string;
    preReservationDetails: ReservationDetails;
    openDetails: boolean;
    userPoints: number;
    points: any;
    details: Details;
    fromPage: string;
    storeTypeIdEnum = StoreTypeIdEnum;
    liveStagesChoicesEnum = LiveStagesChoicesEnum;
    selectedSeats: SelectedSeatsInfo[];

    init(menuCtrl: MenuController) {
        this.phoneValidation = false;
        this.isLoading = true;
        this.openDetails= true;
        this.details = null;
        this.userPoints = 0;
        this.points = 0;
        this.userProfilePhone = null;
        menuCtrl.enable(false, 'm1'); 
    }

    initForm(fb: FormBuilder): FormGroup {
      let reservationForm = fb.group({
          fullname: [null, [Validators.required, Validators.minLength(5)]],
          phone: [null, [Validators.required, IonIntlTelInputValidators.phone] ],
          couponcode: [null, Validators.minLength(6)], //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
          pointsburned: [null],
          discount: ['0'],
          companyId: [null, Validators.required],
          wishdate: [null, Validators.required],
          bottles: [null], ///sta rakadika den exoume mpoukalia
          price: [null, Validators.required],
          people: [null, Validators.required],
          comment: [null],
          dealInfo: [null],
          liveStagesInfo: [null]
        });
        return reservationForm;
    }

    initInformationsStep3(storage: StorageService, router: Router, navCtrl: NavController, loadingCtrl: LoadingController, storeStep3Service: StoreStep3Service, reservationForm: FormGroup) {
        loadingCtrl
        .create({ keyboardClose: true })
        .then(loadingel => {
          
          loadingel.present();
          storage.get('preReservationDetails').then(preReservationDetails => {
     
            if(!preReservationDetails) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation,
                queryParamsHandling: 'preserve'
              }
              const url = router.url.replace('store-step3', 'store-step2');
              navCtrl.navigateBack(url, animations);
              // this.isLoading = false;
              loadingCtrl.dismiss();
              return;
            }
      
            this.preReservationDetails = preReservationDetails;
      
            storeStep3Service.getUserPoints()
            .pipe(
              switchMap(userPoints => {
                this.userPoints = userPoints;
                return storeStep3Service.getPointsOffers(this.preReservationDetails.storeType, true)
              }),
              switchMap(points => {
                if(points) {
                  this.points = points;
                }
                return storeStep3Service.fetchUserProperties();
              }),
              switchMap(userProperties => {
                const fullName = userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname;
                reservationForm.patchValue({fullname: fullName});
                this.userProfilePhone = userProperties.phone?.internationalNumber.length === 0 ? null : userProperties.phone?.internationalNumber;
      
                if(userProperties.phone?.internationalNumber.length > 0) {
                  reservationForm.patchValue({phone: userProperties.phone});
                  this.phoneValidation = true;
                }
                
                return storeStep3Service.getDetails(this.preReservationDetails.id);
              })
            ).subscribe(details => {
              this.details = details;
              this.isLoading = false;
              this.openDetails = false;
              loadingCtrl.dismiss();
            },
            error => {
              this.isLoading = false;
              this.openDetails = false;
              loadingCtrl.dismiss();
              const animations: NavigationOptions = { 
                animation: leavingAnimation,
                queryParamsHandling: 'preserve'
              }
              const url = router.url.replace('store-step3', 'store-step2');
              navCtrl.navigateBack(url, animations);
            })
      
            reservationForm.patchValue({companyId: this.preReservationDetails.id});
           
            reservationForm.patchValue({people: this.preReservationDetails.people});
      
            reservationForm.patchValue({dealInfo: this.preReservationDetails.dealInfo});

            let wishdate: Date = (new Date(this.preReservationDetails.reservationDay.date));
            wishdate.setHours( parseInt(this.preReservationDetails.time.hours),  parseInt(this.preReservationDetails.time.minutes));
            reservationForm.patchValue({wishdate: wishdate}); 
      
            if(this.preReservationDetails.storeType === StoreTypeIdEnum.clubs) {
              reservationForm.patchValue({quantity: this.preReservationDetails.bottles}); 
              const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.bottles;
              reservationForm.patchValue({price: totalPrice.toString()});
            }

            if(this.preReservationDetails.storeType === StoreTypeIdEnum.liveStages) {
              this.selectedSeats = this.preReservationDetails.liveStagesInfo.selectedSeats;
              const seats: ReservationSeats[] = this.preReservationDetails.liveStagesInfo.selectedSeats.map(s => {
                return  {
                  id: s.id,
                  infoId: s.infoId
                }
              })
              
              const livestages: LiveStagesInfoForm = {
                studentPass: this.preReservationDetails.liveStagesInfo.studentPass,
                reservationSeats: seats
              }
              reservationForm.patchValue({liveStagesInfo: livestages});
              reservationForm.patchValue({quantity: this.preReservationDetails.bottles}); 
              const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.bottles;
              reservationForm.patchValue({price: totalPrice.toString()});
            }
            
            if(this.preReservationDetails.storeType === StoreTypeIdEnum.rakadika) {
              const discount: number = parseInt(this.preReservationDetails.time.discount) ;
              reservationForm.patchValue({discount : discount.toString()})
              const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.people;
              reservationForm.patchValue({price: totalPrice.toString()});
            }
            
        });
      });
    }

    toggleDetailsReservation(title: string, modalCtrl: ModalController ) {
        this.openDetails = !this.openDetails;
        let text;
        switch (title){
          case DetailsTextEnum.CANCELATION_AND_CHANGE:
            text = this.details.cancelationChangeReservation
            break;
          case DetailsTextEnum.RULES_OF_STORE:
            text = this.details.rulesOfStore
            break;
        }

        modalCtrl.create({
          component: DetailsModalPage,
          componentProps: {
            title: title,
            text: text,
            from: 'store-step3'
          }
        }).then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
        });
      }

    sendSms(phone:  AbstractControl, logariasmosService: LogariasmosService, modalCtrl: ModalController) {
        if(!phone.valid) {
          return;
        }
        
        logariasmosService.changePhoneSendSms(phone.value).subscribe(resp => {
    
          if(resp === 'Success') {
            modalCtrl.create({
              component: ConfirmPhoneModalPage,
              componentProps: {
                phone: phone.value
              }
            }).then((modalEl: HTMLIonModalElement) => {
              modalEl.present();
    
              modalEl.onWillDismiss().then(resp => {
                if(resp.data) {
                  this.phoneValidation = true;
                  this.userProfilePhone = phone.value.internationalNumber;
                }
              })
            })
          }
        });
    }

    navigateToStore(geolocation: Geolocation, launchNavigator: LaunchNavigator) {
      geolocation.getCurrentPosition().then((resp) => {
    
        // this is the position of the user
        const latitude = resp.coords.latitude;
        const longitude = resp.coords.longitude;
  
  
        let options: LaunchNavigatorOptions = {
          start: [ latitude, longitude],
          app: launchNavigator.APP.GOOGLE_MAPS
        }
        
        // this is the position of the store
        launchNavigator.navigate([38.041344903423834, 23.688295746809814], options)
          .then(
            success => console.log('Launched navigator'),
            error => console.log('Error launching navigator', error)
          );
  
  
      }).catch((error) => {
        console.log('Error getting location', error);
      });
  
  }

    back(storage: StorageService, router: Router, navCtrl: NavController) {
        storage.remove('preReservationDetails');
    
        const animations: NavigationOptions = { 
          animation: leavingAnimation,
          queryParamsHandling: 'preserve'
        };
        const url = router.url.replace('store-step3', 'store-step2');
        navCtrl.navigateBack(url, animations);
    }
    

    completeReservation(from: string, reservationForm: FormGroup, router: Router, navCtrl: NavController, reservationId: number, route: ActivatedRoute, storage: StorageService) {

      if(!reservationForm.valid) {
        return;
      }

      const formValue = reservationForm.value;
      const reservation: Reservation = {
        fullname: formValue.fullname,
        phone: formValue.phone,
        couponcode: formValue.couponcode,
        pointsburned: parseInt(formValue.pointsburned),
        discount: formValue.discount,
        companyId: parseInt(formValue.companyId),
        wishDate: formValue.wishdate,
        bottles: parseInt(formValue.quantity),
        price: parseInt(formValue.price),
        people: parseInt(formValue.people),
        comment: formValue.comment,
        dealId: formValue.dealInfo ? formValue.dealInfo.id : 0,
        id: reservationId,
        liveStagesInfo: formValue.liveStagesInfo
      }

      storage.get('preReservationDetails').then((preReservationDetails: ReservationDetails) => {
        const finalReservationInfo: FinalReservationInfo = {
          wishDate: reservation.wishDate,
          storeName: preReservationDetails.name,
          storeType: preReservationDetails.storeType,
          address: preReservationDetails.address
        }
        storage.set('finalReservationInfo', finalReservationInfo);
        storage.remove('preReservationDetails');
      });

      
      let animations: NavigationOptions;

      if(from === 'profile-tab') {
          animations = {
            relativeTo: route,
              animation: enteringAnimation,
              // deixnei ta params giati apo katw to vazw san string
              // queryParamsHandling: 'merge',
              // queryParams: {
              //   fromPage: null,
              //   fromTab: null
              // },
              state: {
                reservation
              }
            } 
      } else {
        animations = {
            animation: enter_leavingAnimation,
            state: {
              reservation
            }
          }
      }
      
      const url = router.url.replace('store-step3', 'confirmation');
      navCtrl.navigateForward(url, animations).then(() => {
        reservationForm.reset();
      });
    }
}
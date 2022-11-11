import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, IonSegment, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { switchMap } from 'rxjs/operators';
import { StorageService } from 'src/app/shared/services/storage.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enteringAnimation, enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ChargeEnum, DetailsTextEnum, FloorPlanChoicesEnum, StoreTypeIdEnum, BeverageTypeEnum } from 'src/app/shared/models/enums.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Reservation, LiveStagesInfoForm, BarsInfoForm } from '../../models/Reservation.model';
import { ReservationDetails } from '../../models/ReservationDetails.model';
import { Details } from '../../models/Details.model';
import { IonIntlTelInputValidators } from 'ion-intl-tel-input';
import { LogariasmosService } from 'src/app/generic-tabs/profile-tab/logariasmos/logariasmos.service';
import { ConfirmPhoneModalPage } from '../../pages/confirm-phone-modal/confirm-phone-modal.page';
import { DetailsModalPage } from '../../pages/details/details-modal.page';
import { StoreStep3Service } from '../../services/store-step3.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { BarSeatsInfo, SelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { FinalReservationInfo } from '../../models/FinalReservationInfo.model';
import { ReservationBarSeats, ReservationSeats } from '../../models/ReservationsSeats.model';
import { CountdownComponent, CountdownConfig, CountdownEvent, CountdownStatus } from 'ngx-countdown';
import { Subscription } from 'rxjs';
import { TempSeats } from '../../models/TempSeats.model';
import { PointsConfiguration } from '../../models/PointsOffers.model';
import { ErrorReportPage } from 'src/app/side-menu/error-report/error-report.page';
import { environment } from 'src/environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { Selection } from '../../models/Selection.model';
import { Utils } from '../../services/Utils.service';

@Injectable()
export class StoreStep3PagePresenter {
  userProfilePhone: string;
  phoneValidation: boolean;
  isLoading: boolean = true;
  storeId: number;
  preReservationDetails: ReservationDetails;
  openDetails: boolean;
  userPoints: number;
  points: PointsConfiguration[];
  details: Details;
  fromPage: string;
  storeTypeIdEnum = StoreTypeIdEnum;
  floorPlanChoicesEnum = FloorPlanChoicesEnum;
  selectedSeats: SelectedSeatsInfo[];
  reservationForm: FormGroup;
  reservationId: number;
  url: string;
  config: CountdownConfig = { 
    leftTime: 180, 
    format: 'mm:ss',
    demand: true
  };
  subs: Subscription[] = [];
  enableCountdown: boolean = true;
  barSelectedSeats: BarSeatsInfo[];
  seats: ReservationSeats[] = [];
  barSeats: ReservationBarSeats[] = [];
  selectedSegment: ChargeEnum = ChargeEnum.PRENIUM;
  chargeEnum = ChargeEnum;

  get fullname () {
    return this.reservationForm.get('fullname');
  }

  get phone() {
    return this.reservationForm.get('phone');
  }

  get couponcode() {
    return this.reservationForm.get('couponcode');
  }

  get comment() {
    return this.reservationForm.get('comment');
  }

  wishDate: Date;
  private countdown: CountdownComponent;
  timeFinished: boolean = false;
  isBack: boolean = false;
  beverageType: string;
  beverageTypes: Selection[] = [];

  constructor(
    private router: Router,
    private navCtrl: NavController,
    private storage: StorageService,
    private fb: FormBuilder,
    private modalCtrl: ModalController,
    private storeStep3Service: StoreStep3Service,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController, 
    private logariasmosService: LogariasmosService,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
    private alertCtrl: AlertController,
    private translate: TranslateService
  ) {}

  init(route: ActivatedRoute): void {
      this.phoneValidation = false;
      this.isLoading = true;
      this.openDetails= true;
      this.details = null;
      this.userPoints = 0;
      this.userProfilePhone = null;
      this.menuCtrl.enable(false, 'm1'); 
      this.enableCountdown = true;
      this.timeFinished = false;
      this.isBack = false;

      const beverages = Utils.enumToarrayWithStringValuesTrans(BeverageTypeEnum, this.translate, 'BEVERAGE.');
      this.beverageTypes = beverages.selection;

      this.subs.push(route.queryParams.subscribe(queryParams => {
        this.fromPage = queryParams.fromPage;
      }));
  
      this.subs.push(route.paramMap.subscribe({
        next: (paramMap) => {
          this.url = this.router.url;
          if(this.url.includes('reservations-tab')) {
            if(!paramMap.has('id')) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation,
              }
              this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
              return;
            }
          }
  
          if (!paramMap.has("storeId")) {
            if(this.url.includes('profile-tab')) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation,
                queryParamsHandling: 'preserve'
              }
              this.navCtrl.navigateBack("/home/tabs/profile-tab", animations);
            } else if(this.url.includes('reservations-tab')) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation
              }
              this.navCtrl.navigateBack("/home/reservations-tab", animations);
            } else if (this.url.includes('stores-tab')) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation
              }
              this.navCtrl.navigateBack("/home/tabs/stores-tab", animations);
            } else if (this.url.includes('notifications-tab')) {
              const animations: NavigationOptions = { 
                animation: leavingAnimation,
                queryParamsHandling: 'preserve'
              }
              this.navCtrl.navigateBack("/home/tabs/notifications-tab", animations);
            }
            return;
          }
          this.storeId = Number(paramMap.get("storeId"));
          if(this.url.includes('reservations-tab')) {
            this.reservationId = Number(paramMap.get("id"));
          }
          
        }
      }));

      this.subs.push(this.storeStep3Service.tempSeats.subscribe(resp => {
        if(!resp && !this.timeFinished && !this.isBack) {
          this.alertCtrl.create({
            keyboardClose: true,
            backdropDismiss: false,
            header: 'Ενημέρωση',
            message: ' Δυστηχώς η θέση δεσμεύτηκε από άλλον χρήστη. Δοκιμάστε κάποια άλλη θέση',
            cssClass: 'my-alert-class',
            buttons: [
              {
                text: 'OK',
                handler: () => {
                  this.back();
                }
              }
            ]
          }).then((alertElement: HTMLIonAlertElement) => {
            alertElement.present();
          });
          
        } else if(this.timeFinished && !this.isBack) {
          this.back();
        } else if(resp) {
          this.countdown.begin();
        }
      }));
  }

  initForm(ionsegment: IonSegment): void {
    this.reservationForm = this.fb.group({
        fullname: [null, [Validators.required, Validators.minLength(5)]],
        phone: [null, [Validators.required, IonIntlTelInputValidators.phone] ],
        couponcode: [null, Validators.minLength(6)], //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
        pointsburned: [null],
        discount: ['0'],
        storeId: [null, Validators.required],
        wishdate: [null, Validators.required],
        bottles: [null],
        price: [null, Validators.required],
        people: [null, Validators.required],
        comment: [null],
        dealInfo: [null],
        liveStagesInfo: [null],
        barSelectedSeats: [null],
        // selectedSegment: [ChargeEnum.PRENIUM, Validators.required]
    });

    // ionsegment.value = this.selectedSegment;

    // ionsegment.ionChange.subscribe(segme => {
    //   // this.selectedSegment = segme;
    // })
  }

  initInformationsStep3(countdown: CountdownComponent): void {
    this.loadingCtrl
      .create({ keyboardClose: true })
      .then(loadingel => {
        
        loadingel.present();
        this.storage.get('preReservationDetails').then(preReservationDetails => {
    
          if(!preReservationDetails) {
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
            }
            const url = this.router.url.replace('store-step3', 'store-step2');
            this.navCtrl.navigateBack(url, animations);
            // this.isLoading = false;
            loadingel.dismiss();
            return;
          }
    
          this.preReservationDetails = preReservationDetails;
          console.log('preReservationDetails: ', this.preReservationDetails);
    
          this.subs.push(this.storeStep3Service.getUserPoints()
          .pipe(
            switchMap(userPoints => {
              this.userPoints = userPoints;
              return this.storeStep3Service.getPointsOffers(this.storeId, this.preReservationDetails.participationPoints)
            }),
            switchMap(points => {
              if(points) {
                this.points = points;
              }
              return this.storeStep3Service.fetchUserProperties();
            }),
            switchMap(userProperties => {
              const fullName = userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname;
              this.reservationForm.patchValue({fullname: fullName});
              this.userProfilePhone = userProperties.phone?.internationalNumber.length === 0 ? null : userProperties.phone?.internationalNumber;

              if(userProperties.phone?.internationalNumber.length > 0) {
                this.reservationForm.patchValue({phone: userProperties.phone});
                this.phoneValidation = true;
              }
              
              return this.storeStep3Service.getDetails(this.preReservationDetails.id);
            })
          ).subscribe(details => {
            this.details = details;
            this.isLoading = false;
            this.openDetails = false;
            loadingel.dismiss();
          },
          error => {
            this.isLoading = false;
            this.openDetails = false;
            loadingel.dismiss();
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
            }
            const url = this.router.url.replace('store-step3', 'store-step2');
            this.navCtrl.navigateBack(url, animations);
          }));
    
          this.reservationForm.patchValue({storeId: this.preReservationDetails.id});
          
          this.reservationForm.patchValue({people: this.preReservationDetails.people});
    
          this.reservationForm.patchValue({dealInfo: this.preReservationDetails.dealInfo});

          if (this.preReservationDetails.dealInfo) {
            this.beverageType = this.beverageTypes.find(b => b.value === this.preReservationDetails.beverageType)?.label;
          }

          let wishdate: Date = (new Date(this.preReservationDetails.reservationDay.date));
          wishdate.setHours( parseInt(this.preReservationDetails.time.hours),  parseInt(this.preReservationDetails.time.minutes));
          this.reservationForm.patchValue({wishdate: wishdate});
          this.wishDate = wishdate;

          if
          (
            (
              this.preReservationDetails.storeType === StoreTypeIdEnum.CLUBS ||
              this.preReservationDetails.storeType === StoreTypeIdEnum.LIVESTAGES ||
              this.preReservationDetails.storeType === StoreTypeIdEnum.BAR_CLUBS
            ) &&
            (
              !this.preReservationDetails.liveStagesInfo ||
              this.preReservationDetails.liveStagesInfo?.selectedSeats.length <= 0
            )
          ) {
            this.reservationForm.patchValue({bottles: this.preReservationDetails.beverageNum}); 
            const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.beverageNum;
            this.reservationForm.patchValue({price: totalPrice.toString()});
          }

          this.countdown = countdown;

          if(this.preReservationDetails.liveStagesInfo?.selectedSeats.length > 0) {
            this.selectedSeats = this.preReservationDetails.liveStagesInfo.selectedSeats;
            this.seats = this.preReservationDetails.liveStagesInfo.selectedSeats.map(s => {
              return  {
                id: s.id,
                infoId: s.infoId
              }
            });
            
            const livestages: LiveStagesInfoForm = {
              studentPass: this.preReservationDetails.liveStagesInfo.studentPass,
              reservationSeats: this.seats
            }
            this.reservationForm.patchValue({liveStagesInfo: livestages});
            this.reservationForm.patchValue({bottles: 0}); 
            this.reservationForm.patchValue({price: 0});
            this.initCountDown();
          } else if(this.preReservationDetails.barSelectedSeats?.length > 0 &&
            (this.preReservationDetails.storeType === StoreTypeIdEnum.BARS || this.preReservationDetails.storeType === StoreTypeIdEnum.CLUBS_BARS)
            ) {
            this.barSelectedSeats = this.preReservationDetails.barSelectedSeats;
            this.barSeats = this.preReservationDetails.barSelectedSeats.map(s => {
              return  {
                id: s.id,
                infoId: s.barSeatsInfoDetails.map(b => b.infoId)
              }
            });

            const barsInfoForm: BarsInfoForm = {
              barReservationSeats: this.barSeats
            }

            this.reservationForm.patchValue({barSelectedSeats: barsInfoForm});
            this.reservationForm.patchValue({bottles: 0}); 
            this.reservationForm.patchValue({price: 0});
            this.initCountDown();
          } else {
            this.enableCountdown = false;
          }
          
          if(this.preReservationDetails.storeType === StoreTypeIdEnum.RAKADIKA || this.preReservationDetails.storeType === StoreTypeIdEnum.BAR_RAKADIKA) {
            if(this.preReservationDetails.storeType === StoreTypeIdEnum.RAKADIKA) {
              const discount: number = parseInt(this.preReservationDetails.time.discount);
              this.reservationForm.patchValue({discount: discount.toString()});
            }
            const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.people;
            this.reservationForm.patchValue({price: totalPrice.toString()});
          }

      });
    });
  }

  toggleDetailsReservation(title: string): void {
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

    this.modalCtrl.create({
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

  sendSms(): void {
    if(!this.phone.valid) {
      return;
    }
    
    this.subs.push(this.logariasmosService.changePhoneSendSms(this.phone.value).subscribe(resp => {
      if(resp) {
        this.modalCtrl.create({
          component: ConfirmPhoneModalPage,
          componentProps: {
            phone: this.phone.value
          }
        }).then((modalEl: HTMLIonModalElement) => {
          modalEl.present();

          modalEl.onWillDismiss().then(resp => {
            if(resp.data) {
              this.phoneValidation = true;
              this.userProfilePhone = this.phone.value.internationalNumber;
            }
          })
        })
      }
    }));
  }

  navigateToStore(): void {
    this.geolocation.getCurrentPosition().then((resp) => {
  
      // this is the position of the user
      const latitude = resp.coords.latitude;
      const longitude = resp.coords.longitude;


      let options: LaunchNavigatorOptions = {
        start: [ latitude, longitude],
        app: this.launchNavigator.APP.GOOGLE_MAPS
      }
      
      // this is the position of the store
      this.launchNavigator.navigate([this.preReservationDetails.address.coordinates.lat, this.preReservationDetails.address.coordinates.lon], options)
        .then(
          success => console.log('Launched navigator'),
          error => console.log('Error launching navigator', error)
        );


    }).catch((error) => {
      console.log('Error getting location', error);
    });
  }

  back(): void {
    this.storage.remove('preReservationDetails');
    this.isBack = true;
    if(this.selectedSeats?.length > 0) {
      const tempSeats: TempSeats = {
        seats: this.selectedSeats,
        tempReserved: false,
        storeId: this.storeId,
        wishDate: this.wishDate
      };
      this.storeStep3Service.reserveTempSeats(tempSeats);
      this.storage.remove('tempSeats');
    } else if(this.barSelectedSeats?.length > 0 &&
      (this.preReservationDetails.storeType === StoreTypeIdEnum.BARS || this.preReservationDetails.storeType === StoreTypeIdEnum.CLUBS_BARS)) {   
      const tempSeats: TempSeats = {
        barSeats: this.barSeats,
        tempReserved: false,
        storeId: this.storeId,
        wishDate: this.wishDate
      };
      this.storeStep3Service.reserveTempSeats(tempSeats);
      this.storage.remove('tempSeats');
    }
  
    const animations: NavigationOptions = { 
      animation: leavingAnimation,
      queryParamsHandling: 'preserve'
    };
    const url = this.router.url.replace('store-step3', 'store-step2');
    this.navCtrl.navigateBack(url, animations);
  }

  // changeSegment(value): void {
  //   this.reservationForm.get('selectedSegment').patchValue(value);
  //   this.selectedSegment = value;
  // }

  completeReservation(from: string, reservationId: number, route: ActivatedRoute): void {

    if(!this.reservationForm.valid) {
        return;
    }


    /***
     * SOS SOS SOS SOS SOS SOS
     * Να φυγει το not real
     */

    const formValue = this.reservationForm.value;
    const reservation: Reservation = {
      fullname: formValue.fullname,
      phone: formValue.phone,
      couponcode: formValue.couponcode,
      pointsburned: formValue.pointsburned ? parseInt(formValue.pointsburned) : 0,
      discount: formValue.discount,
      storeId: parseInt(formValue.storeId),
      wishDate: formValue.wishdate,
      bottles: parseInt(formValue.bottles),
      price: parseInt(formValue.price),
      people: parseInt(formValue.people),
      comment: formValue.comment,
      dealId: formValue.dealInfo ? formValue.dealInfo.id : 0,
      id: reservationId,
      liveStagesInfo: formValue.liveStagesInfo,
      barSelectedSeats: formValue.barSelectedSeats,
      notReal: true
    }

    console.log('FINAL RESERVATION: ', reservation);

    this.storage.get('preReservationDetails').then((preReservationDetails: ReservationDetails) => {
      const finalReservationInfo: FinalReservationInfo = {
        wishDate: reservation.wishDate,
        storeName: preReservationDetails.name,
        storeType: preReservationDetails.storeType,
        address: preReservationDetails.address
      }
      this.storage.set('finalReservationInfo', finalReservationInfo);
      this.storage.remove('preReservationDetails');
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
    
    const url = this.router.url.replace('store-step3', 'confirmation');
    this.navCtrl.navigateForward(url, animations).then(() => {
      this.reservationForm.reset();
    });
  }

  countdownEvent(event: CountdownEvent): void {
    if(event.status === CountdownStatus.done) {
      
      let tempSeats: TempSeats;
      if(this.barSelectedSeats?.length > 0 &&
        (this.preReservationDetails.storeType === StoreTypeIdEnum.BARS || this.preReservationDetails.storeType === StoreTypeIdEnum.CLUBS_BARS)) {
        tempSeats = {
          barSeats: this.barSeats,
          tempReserved: false,
          storeId: this.storeId,
          wishDate: this.wishDate
        }
      } else if (this.selectedSeats?.length > 0) {
        tempSeats = {
          seats: this.seats,
          tempReserved: false,
          storeId: this.storeId,
          wishDate: this.wishDate
        }
      }
      this.timeFinished = true;
      this.storeStep3Service.reserveTempSeats(tempSeats);
    }
  }

  onDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
  
  private initCountDown(): void {
    if(this.selectedSeats?.length > 0) {
      
      const tempSeats: TempSeats = {
        seats: this.seats,
        tempReserved: true,
        storeId: this.storeId,
        wishDate: this.wishDate
      }
      this.storeStep3Service.reserveTempSeats(tempSeats);
    } else if(this.barSelectedSeats?.length > 0 &&
      (this.preReservationDetails.storeType === StoreTypeIdEnum.BARS || this.preReservationDetails.storeType === StoreTypeIdEnum.CLUBS_BARS)) {
      const tempSeats: TempSeats = {
        barSeats: this.barSeats,
        tempReserved: true,
        storeId: this.storeId,
        wishDate: this.wishDate
      }
      this.storage.set('tempSeats', tempSeats);
      this.storeStep3Service.reserveTempSeats(tempSeats);
    }
  }
}
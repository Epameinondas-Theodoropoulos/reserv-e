import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonDatetime, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { switchMap } from 'rxjs/operators';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { Details } from 'src/app/shared/models/Details.model';
import { DetailsText, ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { Reservation } from 'src/app/shared/models/Reservation.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DetailsPage } from './details/details.page';
import { StoreStep3Service } from './store-step3.service';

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
//     debugger;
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
export class StoreStep3Page implements OnInit {

  isLoading: boolean;
  storeId: string;
  preReservationDetails: any;
  storeType: number;
  reservationForm: FormGroup
  openDetails: boolean;
  userPoints: number;
  points;
  details: Details;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navCtrl: NavController,
    private storage: StorageService,
    private fb: FormBuilder,
    private modalCtrl: ModalController,
    private storeStep3Service: StoreStep3Service
  ) { }

  ngOnInit() {
    this.isLoading = true;
    this.openDetails= true;
    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/listing");
          return;
        }

        this.storeId = paramMap.get("storeId");
        this.isLoading = true;
        this.storage.get('preReservationDetails').then(preReservationDetails => {
          if(!preReservationDetails) {
            this.navCtrl.navigateBack('/listing/tabs/stores-tab/store/'+ this.storeId + '/' + 'store-step2');
            return;
          }

          this.preReservationDetails = preReservationDetails;

          this.storeStep3Service.getUserPoints()
          .pipe(
            switchMap(userPoints => {
              this.userPoints = userPoints;
              return this.storeStep3Service.getPointsOffers(this.preReservationDetails.storeType)
            }),
            switchMap(points => {
              this.points = points;
              
              return this.storeStep3Service.getDetails(this.preReservationDetails.id)
            })
          ).subscribe(details => {
            this.details = details;
            this.isLoading = false;
            this.openDetails= false;
          })
        

          this.reservationForm = this.fb.group({
            fullname: [null, [Validators.required, Validators.minLength(5)]],
            phone: [null, [Validators.required, Validators.pattern(/^69[0-9]{8}$/),  Validators.minLength(10),  Validators.maxLength(10)] ],
            couponcode: [null, Validators.minLength(6)], //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
            pointsburned: [null],
            discount: [null],
            companyId: [null, Validators.required],
            wishDate: [null, Validators.required],
            quantityBottles: [null, Validators.required],
            price: [null, Validators.required],
            people: [null, Validators.required],
            comment: [null],
            // offerid: [null], // tha mpei sthn selida tou deal
          })


          this.reservationForm.patchValue({companyId: this.preReservationDetails.id});

         
          this.reservationForm.patchValue({people: this.preReservationDetails.people});

          if(this.preReservationDetails.storeType === StoreTypeIdEnum.clubs || this.preReservationDetails.storeType === StoreTypeIdEnum.mpouzoukia) {
            this.reservationForm.patchValue({quantityBottles: this.preReservationDetails.bottles}); 
            const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.bottles;
            this.reservationForm.patchValue({price: totalPrice.toString()});
            const wishDate: Date = new Date(this.preReservationDetails.reservationDay.date);
            this.reservationForm.patchValue({wishDate: wishDate}); //prepei na to kanw datetime
          }
          
          if(this.preReservationDetails.storeType === StoreTypeIdEnum.rakadika) {
            const discount: number = this.preReservationDetails.rakadikaTime.discounts;
            this.reservationForm.patchValue({discount : discount.toString()})
            const totalPrice: number = this.preReservationDetails.price * this.preReservationDetails.people;
            this.reservationForm.patchValue({price: totalPrice.toString()});
            let wishDate: Date = (new Date(this.preReservationDetails.reservationDay.date));
            wishDate.setHours(this.preReservationDetails.rakadikaTime.hours, this.preReservationDetails.rakadikaTime.minutes);
            this.reservationForm.patchValue({wishDate: wishDate}); //prepei na to kanw datetime
          }
          
        });
      }
    })
  }

  deleteDetails() {
    this.storage.remove('preReservationDetails')
  }

  toggleDetailsReservation(title: string) {
    this.openDetails = !this.openDetails;
    let text;
    switch (title){
      case DetailsText.CANCELATION_AND_CHANGE:
        text = this.details.cancelationChangeReservation
        break;
      case DetailsText.RULES_OF_STORE:
        text = this.details.rulesOfStore
        break;
    }
    this.modalCtrl.create({
      component: DetailsPage,
      componentProps: {
        title: title,
        text: text
      }
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
    });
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

  completeReservation() {

    if(!this.reservationForm.valid) {
      return;
    }
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      state: {
        reservation: this.reservationForm.value as Reservation
      }
    }
    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'confirmation'], animations);

    // this.storeStep3Service.sendReservation(this.reservationForm.value).subscribe(success => {

    // },
    // error => {
    //   if(error === ErrorCodes.UNAUTHORIZED_USER) {
    //     this.storage.set('redirection', {
    //       page: 'store-step3',
    //       url: {
    //         reservation: this.router.url
    //       }
    //     });
    //     const options: NavigationOptions = {
    //       replaceUrl: true
    //     }
    //     this.navCtrl.navigateForward('/auth', options);
    //   }
    // })

  }


}



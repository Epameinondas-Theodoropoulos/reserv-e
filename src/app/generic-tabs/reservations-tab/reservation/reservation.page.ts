import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReservationsService } from '../reservations.service';
import { LoadingController, NavController } from '@ionic/angular';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Review } from 'src/app/shared/models/Review.model';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
})
export class ReservationPage implements OnInit {

  isLoading;
  reservation: Reservations
  baseUrl: string;
  timeDiff: number;
  wishDate: Date;
  @ViewChild("toolbar") toolbar;
  review;
  reviewss: Review
  existing: boolean;
  detailsAverage: number;
  selectedSegment: string;
  
  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private reservationsService: ReservationsService,
    private errorService: ErrorService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
  ) { }

  ngOnInit() {
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    this.isLoading = true;
    this.existing = false;

    
    this.storage.get('reservationDetail').then(reservationDetail => {
      if(!reservationDetail) {
        this.navCtrl.navigateBack('/'+this.baseUrl+"reservations-tab");
        this.storage.remove('reservationDetail')
        return;
      }
      this.selectedSegment = reservationDetail.selectedSegment;
      let dat = new Date(Date.now());
      this.reservation = reservationDetail.reservation;

      ////anamoni/////

      // this.reservationsService.getReservationById(this.reservation.id).subscribe((reservation: any) => {
      //   debugger;
      //   this.reservation = reservation
      // })

      ////anamoni/////


      this.wishDate = new Date(this.reservation.wishDate);
      let test = new Date('2021-06-20')

      console.log(dat)
      let diff: any = dat.getTime() - this.wishDate.getTime() ;
      this.timeDiff = Math.floor(diff / 1000 / 60 / 60);
      this.detailsAverage = 0;

      //Checks if you have already add review for this reservation
      this.reservationsService.checkForExistingReview(this.reservation.id).subscribe(review => {
        if(review) {
          this.review = review;
          this.existing = true;
          debugger;
          this.review.detail.forEach(de => {
            this.detailsAverage += de.stars
          })
          this.detailsAverage = this.detailsAverage/this.review.detail.length;
          
        }
        this.isLoading = false;
      },
      error => {
        this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εμφάνιση της κριτική σας')
      })
      
      
    })

  }

  ionViewWillEnter() {
    if(this.reservation.companyBannerId === 10) {
      this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
    } else {
      this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation.companyBannerId)+")");
    }
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  editReservation() {
    let animations: NavigationOptions;
    this.storage.set('reservationId', this.reservation.id).then(() => {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation,
        // relativeTo: this.activatedRoute,
       }
       
       debugger;
      const baseUrl = this.router.url
      // this.navCtrl.navigateForward(['../../../../../../stores-tab/store/1/store-step2'], animations); //douleuei
      this.navCtrl.navigateForward([baseUrl+'/editStore/'+ this.reservation.companyId +'/store-step2'], animations); 
    })

  }

  cancelReservation() {
    this.reservationsService.cancelReservation(this.reservation.id).subscribe(resp => {

    }, 
    error => {
      this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης')
    })
  }

  goRatings() {
    debugger;
    // mono otan exoyn perasei 6 ores apo thn wra kratisis
    if(this.timeDiff > 6) {
      this.storage.set('reviewed-store-details',
       { 
         storeName: this.reservation.storeName,
         companyId: this.reservation.companyId,
         reservationId: this.reservation.id

       }
       )
      .then(resp => {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
         }
         const baseUrl = this.router.url
        this.navCtrl.navigateForward([baseUrl+'/review'], animations)
        debugger;
      })
    }
  }

  back() {
    this.storage.remove('reservationDetail');
  }

  disableCancel() {
    if(this.reservation) {
      let currentDate = new Date(Date.now());

      //test gia na doume se sxesi me tin hmera pou einai to event an to tsekarei swsta
      // new Date(this.wishDate.getTime())//
      // currentDate.setHours(21);
      // currentDate.setMinutes(31);
      // currentDate.setSeconds(0);
      let endDate = new Date(this.wishDate.getTime());
      endDate.setHours(21);
      endDate.setMinutes(0);
      endDate.setSeconds(0);
  
      let check = currentDate > endDate;
      // debugger;
      return check;
    }

  }

}

import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { ReservationsService } from '../reservations.service';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Review, ReviewResp } from 'src/app/shared/models/Review.model';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { EMPTY, forkJoin, Subscription } from 'rxjs';
import { DetailType } from 'src/app/shared/models/enums.model';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
})
export class ReservationPage implements OnInit, OnDestroy {

  isLoading;
  reservation: Reservations
  timeDiff: number;
  wishDate: Date;
  @ViewChild("toolbar") toolbar;
  review: ReviewResp;
  existing: boolean;
  selectedSegment: string;
  reservationId: number;
  subs: Subscription[] = [];
  days: Days[] = [];
  detailType;
  
  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private reservationsService: ReservationsService,
    private errorService: ErrorService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController 
  ) { }

  ngOnInit() {
    this.isLoading = true;
    this.existing = false;
    this.days = this.storesService.days;
    this.detailType = DetailType;
    this.activatedRoute.queryParams.subscribe(queryParams => {
      
      if(!queryParams.selectedSegment) {
        const animations: NavigationOptions = { 
          animation: leavingAnimation
        }
        this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
        return;
      }
      this.selectedSegment = queryParams.selectedSegment
    });
    
    this.activatedRoute.paramMap.subscribe(params => {
      if(!params.has('id')) {
        const animations: NavigationOptions = { 
          animation: leavingAnimation
        }
        this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
        return;
      }
      this.reservationId = parseInt(params.get('id'));



    });

    this.subs.push(
      this.reservationsService.reviewReservation
      .subscribe((reviewReservation) => {
        if(reviewReservation[1]) {
          this.review = reviewReservation[1];
          
          this.existing = true;
        }
        
        if(reviewReservation[0]) {
          this.reservation = reviewReservation[0];
          let dat = new Date(Date.now());
          this.wishDate = new Date(this.reservation.wishDate);
          let diff: any = dat.getTime() - this.wishDate.getTime() ;
          this.timeDiff = Math.floor(diff / 1000 / 60 / 60);

          if(this.reservation?.companyBannerId === 10) {
            this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
          } else {
            this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation?.companyBannerId)+")");
          }
          this.isLoading = false;
        }
        this.loadingCtrl.dismiss();
      })
    );

  }

  ionViewWillEnter() {

    this.isLoading = true;
    this.existing = false;

    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      
      const fetchReservationById$ = this.reservationsService.fetchReservationById(this.reservationId);
      const checkForExistingReview$ = this.reservationsService.checkForExistingReview(this.reservationId);

      this.subs.push(forkJoin({
        fetchReservationById$,
        checkForExistingReview$
      }).subscribe()
      );

    });
    this.menuCtrl.enable(false, 'm1');

  }

  getIcon(attachmentId: number) {
    if(attachmentId) {
      return this.storesService.getIcon(attachmentId);
    }
   
  }

  editReservation() {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      queryParamsHandling:'preserve',
      // relativeTo: this.activatedRoute,
     }

    // test gia emena giati fernei palies imerominies opote den fainetai swsta sto imerologio kai skaei. opote bazw ena mina meta
    // kai gia na fainetai epilegmen i imerominia
    let newWishDate = new Date(this.reservation.wishDate)
    newWishDate.setMonth(9, 22);
    
    const reservationInfo = {
      // reservationId: this.reservation.id,
      reservationDealId: this.reservation.dealId,
      currentReservedDay: newWishDate,
      currentReservedPeople: this.reservation.people,
      currentReservedBottles: this.reservation.quantity
    }

    if(this.reservation.dealId) {
      const findDay = this.days.find(day => day.id === this.wishDate.getDay());
      const deal = {
        dealId: this.reservation.dealId,
        findDay: findDay,
        name: this.reservation.storeName,
        address: this.reservation.address,
        date: this.wishDate,
        storeType: this.reservation.storeType
      }
      this.storage.set('dealModal', deal);
      this.storage.set('reservationInfo', reservationInfo);

      this.navCtrl.navigateForward(['home/tabs/reservations-tab/reservation/'+ this.reservation.id +'/editStore/'+ this.reservation.companyId +'/store-step-deals'], animations);
    } else {
      this.storage.set('reservationInfo', reservationInfo);

             
      // this.navCtrl.navigateForward(['../../../../../../stores-tab/store/1/store-step2'], animations); //douleuei
      this.navCtrl.navigateForward(['home/tabs/reservations-tab/reservation/'+ this.reservation.id +'/editStore/'+ this.reservation.companyId +'/store-step2'], animations); 
    }


  }

  cancelReservation() {
    this.reservationsService.cancelReservation(this.reservation.id).subscribe(resp => {

    }, 
    // error => {
    //   this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης')
    // }
    )
  }

  goRatings() {
    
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
      })
    }
  }

  back() {
    const animations: NavigationOptions = { 
      animation: leavingAnimation
    }
    this.navCtrl.navigateBack(['/', 'home', 'tabs','reservations-tab'], animations);
  }

  /**
   * Giati stis 9 i wra na ginetai disable to cancel ? Giati exoume pei oti to magazi thelei na einai se kapoion vathmo exasfalismeno 
   * kai o xristis tha exei thn pini pou an den emfanistei kapoies fores tha mplokaretai apo thn efarmogi. Efoson tha tou kataxwroume kai 
   * to kinito o xristis tha prepei na valei allo kinhto gia na kanei kratisi kai allo email ( too much time gia na to kanei )
   * 
   */
  disableCancel() {
    if(this.reservation) {
      const currentDate = new Date(Date.now());

      //test gia na doume se sxesi me tin hmera pou einai to event an to tsekarei swsta
      // new Date(this.wishDate.getTime())//
      // currentDate.setHours(21);
      // currentDate.setMinutes(31);
      // currentDate.setSeconds(0);
      let endDate = new Date(this.wishDate.getTime());
      // 
      
      // prepei na ta parw apo kapoio config pou tha exei to back end
      endDate.setHours(21,0,0);
  
      let check = currentDate > endDate;
      // 
      return check;
    }

  }

  disableEdit() {
    // if(this.reservation) {
    //   const currentDate = new Date(Date.now());
    //   const endDate = new Date(this.wishDate);

    //   const check = currentDate.getTime() > endDate.getTime();
    //   return check;
    // }

    return false; // gia twra gia emas gia na kanoume epexergasia sinexia
  }

  ngOnDestroy() {
    this.subs.forEach(sub => sub.unsubscribe());
  }

}

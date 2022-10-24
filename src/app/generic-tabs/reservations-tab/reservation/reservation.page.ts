import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReservationsService } from '../reservations.service';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { StorageService } from 'src/app/shared/services/storage.service';
import { ReviewResp } from 'src/app/shared/models/Review.model';
import { forkJoin, Subscription } from 'rxjs';
import { DetailTypeEnum, StoreTypeIdEnum, TabsEnum } from 'src/app/shared/models/enums.model';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { ReservationInfo } from 'src/app/shared/models/ReservationInfo.model';
import { Days } from 'src/app/shared/models/Days.model';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
})
export class ReservationPage implements OnInit, OnDestroy {

  @ViewChild("toolbar") toolbar;
  isLoading: boolean;
  reservation: Reservations;
  timeDiff: number;
  wishDate: Date;
  review: ReviewResp;
  existing: boolean;
  reservationId: number;
  subs: Subscription[] = [];
  days: Days[] = [];
  detailTypeEnum = DetailTypeEnum;
  storeTypeIdEnum = StoreTypeIdEnum;
  
  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private reservationsService: ReservationsService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
  ) { }

  ngOnInit(): void {
    this.isLoading = true;
    this.existing = false;
    this.days = this.storesService.days;
 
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
          let now = new Date(Date.now());
          this.wishDate = new Date(this.reservation.wishDate);
          let diff: any = now.getTime() - this.wishDate.getTime() ;
          this.timeDiff = Math.floor(diff / 1000 / 60 / 60);

          this.renderer2.setStyle(this.toolbar.el, 'background-image', "url('" + this.reservation?.storeBannerId + "')");

          this.isLoading = false;
        }
      })
    );
  }

  ionViewWillEnter(): void {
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
      }).subscribe(
        resp => {
          loadingel.dismiss();
      }));
    });
    this.menuCtrl.enable(false, 'm1');
  }

  editReservation(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      queryParams: {
        fromTab: TabsEnum.RESERVATIONS
      }
      // relativeTo: this.activatedRoute,
     }

    // test gia emena giati fernei palies imerominies opote den fainetai swsta sto imerologio kai skaei. opote bazw ena mina meta
    // kai gia na fainetai epilegmen i imerominia
    let newWishDate = new Date(this.reservation.wishDate)
    // newWishDate.setMonth(10, 23);
    
    const reservationInfo: ReservationInfo = {
      reservationDealId: this.reservation.dealId,
      currentReservedDay: newWishDate,
      currentReservedPeople: this.reservation.people,
      currentReservedBottles: this.reservation.bottles,
      currentReservedSeatsInfo: this.reservation.reservationSeatsInfo,
      currentReservedBarSeatsInfo: this.reservation.reservationBarSeatsInfo,
      discount: this.reservation.discount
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

      this.navCtrl.navigateForward(['home/tabs/reservations-tab/reservation/'+ this.reservation.id +'/editStore/'+ this.reservation.storeId +'/store-step-deals'], animations);
    } else {
      this.storage.set('reservationInfo', reservationInfo);

             
      // this.navCtrl.navigateForward(['../../../../../../stores-tab/store/1/store-step2'], animations); //douleuei
      this.navCtrl.navigateForward(['home/tabs/reservations-tab/reservation/'+ this.reservation.id +'/editStore/'+ this.reservation.storeId +'/store-step2'], animations); 
    }
  }

  cancelReservation(): void {
    this.reservationsService.cancelReservation(this.reservation.id).subscribe(resp => {

    });
  }

  goRatings(): void {
    // mono otan exoyn perasei 6 ores apo thn wra kratisis
    if(this.disableRatings() && !this.existing) {
      this.storage.set('reviewed-store-details',
       { 
         storeName: this.reservation.storeName,
         storeId: this.reservation.storeId,
        //  reservationId: this.reservation.id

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

  back(): void {
    const animations: NavigationOptions = { 
      animation: leavingAnimation
    }
    this.navCtrl.navigateBack(['/', 'home', 'tabs','reservations-tab'], animations);
  }

  disableRatings(): boolean {
    if(this.reservation) {
      const now = new Date(Date.now());
      let after: boolean = false;

      if (this.wishDate?.getDate() === now.getDate() &&
      this.wishDate?.getMonth() === now.getMonth() &&
      this.wishDate?.getFullYear() === now.getFullYear()
    ) {
      let reservationDate: Date;
      if ((this.wishDate.getHours() <= 6) && (this.wishDate.getHours() >= 0)) {
        after = true;
        reservationDate = new Date(this.wishDate.getTime() + 86400000);
      }

      if((now.getTime() > this.wishDate.getTime()) && !after) {
        const hourDiff = (now.getTime() - this.wishDate.getTime()) / (1000 * 60 * 60);
        if (hourDiff >= 6) {
          return true;
        }
        return false;
      } else if((now.getTime() <= this.wishDate.getTime()) && !after) {
        return false;
      } else if((now.getTime() > this.wishDate.getTime()) && after) {
        const hourDiff = (now.getTime() - reservationDate.getTime()) / (1000 * 60 * 60);
        if (hourDiff >= 6) {
          return true;
        }
        return false;
      }
      return false;
    } else if (this.wishDate?.getFullYear() < now.getFullYear()) {
      return true; // proigoumeni xronia
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() < now.getMonth()) {
      return true; // proigoumenonos minas
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() === now.getMonth() && this.wishDate?.getDate() < now.getDate()) {
      return true; // proigoumenoni imera
    }
      return false; // Einai mellontiki imerominia imerominia opote mporei na kanei axsiologisi
    }
    return false; // provlima me tin kratisi
  }
  /**
   * Giati stis 9 i wra na ginetai disable to cancel ? Giati exoume pei oti to magazi thelei na einai se kapoion vathmo exasfalismeno 
   * kai o xristis tha exei thn pini pou an den emfanistei kapoies fores tha mplokaretai apo thn efarmogi. Efoson tha tou kataxwroume kai 
   * to kinito o xristis tha prepei na valei allo kinhto gia na kanei kratisi kai allo email ( too much time gia na to kanei )
   * 
   */
  disableCancel(): boolean {
    if(this.reservation) {
      const now = new Date(Date.now());
      let after: boolean = false;

      if (this.wishDate?.getDate() === now.getDate() &&
      this.wishDate?.getMonth() === now.getMonth() &&
      this.wishDate?.getFullYear() === now.getFullYear()
    ) {
      let reservationDate: Date;
      if ((this.wishDate.getHours() <= 6) && (this.wishDate.getHours() >= 0)) {
        after = true;
        reservationDate = new Date(this.wishDate.getTime() + 86400000);
      }

      if((now.getTime() > this.wishDate.getTime()) && !after) {
        return true;
      } else if((now.getTime() <= this.wishDate.getTime()) && !after) {
        const hourDiff = (this.wishDate.getTime() - now.getTime()) / (1000 * 60 * 60);
        if (hourDiff < 3) {
          return true;
        }
        return false;
      } else if((now.getTime() > this.wishDate.getTime()) && after) {
        const hourDiff = (reservationDate.getTime() - now.getTime()) / (1000 * 60 * 60);
        if (hourDiff < 3) {
          return true;
        }
        return false;
      }
      return false;
    } else if (this.wishDate?.getFullYear() < now.getFullYear()) {
        return true; // proigoumeni xronia
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() < now.getMonth()) {
      return true; // proigoumenonos minas
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() === now.getMonth() && this.wishDate?.getDate() < now.getDate()) {
      return true; // proigoumenoni imera
    }
      return false; // Einai mellontiki imerominia imerominia opote mporei na kanei akirosi
    }
    return true; // provlima me tin kratisi
  }

  disableEdit(): boolean {
    if(this.reservation) {
      const now = new Date(Date.now());
      let after: boolean = false;

      if (this.wishDate?.getDate() === now.getDate() &&
      this.wishDate?.getMonth() === now.getMonth() &&
      this.wishDate?.getFullYear() === now.getFullYear()
    ) {
      let reservationDate: Date;
      if ((this.wishDate.getHours() <= 6) && (this.wishDate.getHours() >= 0)) {
        after = true;
        reservationDate = new Date(this.wishDate.getTime() + 86400000);
      }

      if((now.getTime() > this.wishDate.getTime()) && !after) {
        return true;
      } else if((now.getTime() <= this.wishDate.getTime()) && !after) {
        const hourDiff = (this.wishDate.getTime() - now.getTime()) / (1000 * 60 * 60);
        if (hourDiff < 1) {
          return true;
        }
        return false;
      } else if((now.getTime() > this.wishDate.getTime()) && after) {
        const hourDiff = (reservationDate.getTime() - now.getTime()) / (1000 * 60 * 60);
        if (hourDiff < 1) {
          return true;
        }
        return false;
      }
      return false;
    } else if (this.wishDate?.getFullYear() < now.getFullYear()) {
        return true; // proigoumeni xronia
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() < now.getMonth()) {
      return true; // proigoumenonos minas
    } else if (this.wishDate?.getFullYear() ===  now.getFullYear() && this.wishDate?.getMonth() === now.getMonth() && this.wishDate?.getDate() < now.getDate()) {
      return true; // proigoumenoni imera
    }
      return false; // Einai mellontiki imerominia imerominia opote mporei na kanei edit
    }
    return true; // provlima me tin kratisi
    // return false; // gia twra gia emas gia na kanoume epexergasia sinexia
  }

  navigateToStore(): void {
    this.geolocation.getCurrentPosition().then((resp) => {
  
      // this is the position of the user
      const latitude = resp.coords.latitude;
      const longitude = resp.coords.longitude;


      let options: LaunchNavigatorOptions = {
        start: [ latitude, longitude],
        app: this.launchNavigator.APP.GOOGLE_MAPS
      };
      
      // this is the position of the store
      this.launchNavigator.navigate([this.reservation.address.coordinates.lat, this.reservation.address.coordinates.lon], options)
        .then(
          success => console.log('Launched navigator'),
          error => console.log('Error launching navigator', error)
        );


    }).catch((error) => {
      console.log('Error getting location', error);
    });
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }

}

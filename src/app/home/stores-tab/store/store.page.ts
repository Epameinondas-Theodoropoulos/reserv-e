import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { switchMap, take } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { Store } from 'src/app/shared/models/store.model';
import { StoresService } from 'src/app/shared/services/stores.service';
// import { CalendarModal, CalendarModalOptions } from 'ion2-calendar';
import { CalendarPage } from 'src/app/shared/pages/calendar/calendar.page';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  isLoading: boolean;
  storeDetails: Store;
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  storesRating: number;
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 1.5,
    speed: 400
  };
  favouriteflag = false;
  segmentPartyDay: string;
  storeType: string;

  days = [
    {id: 'Mon', value:'Δευτέρα'},
    {id: 'Tus', value:'Τρίτη'},
    {id: 'Wen', value:'Τετάρτη'},
    {id: 'Thu', value:'Πέμπτη'},
    {id: 'Fri', value:'Παρασκευή'},
    {id: 'Sat', value:'Σάββατο'},
    {id: 'Sun', value: 'Κυριακή'}
  ]; 

  constructor(    
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private authService: AuthService,
    private storeService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService) { }

  ngOnInit() {

    this.storage.get('storeType').then((storeType) => {
      this.storeType = storeType;
    });
    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/home");
          return;
        }
        this.isLoading = true;
        {
      //   this.authService.token
      //     .pipe(
      //       take(1),
      //       switchMap(token => {
      //         return this.postsService.fetchPostById(
      //           paramMap.get("postId")
      //         );
      //       }),
      //     )
      //     .subscribe(memberData => {
      //       this.isLoading = false;
      //     });
      // });
        }
  
      this.storeService.fetchStore( Number(paramMap.get("storeId"))).subscribe(storeDetails => {
        this.storeDetails = storeDetails;
        this.segmentPartyDay = storeDetails.parties_lives ? storeDetails.parties_lives[0].day : null;
        this.isLoading = false;

        this.averageRatings = 0;
        if(storeDetails.ratings) {
          storeDetails.ratings.forEach(rating => {
            this.diaskedasi = 0;
            this.exipiretisi = 0;
            this.xwros = 0;
            rating.stars.forEach(star => {
              this.diaskedasi+=star.diskedasi;
              this.exipiretisi+=star.exipiretisi;
              this.xwros+=star.xwros;
            });
            let avgDias = this.diaskedasi/rating.stars.length;
            let avgExi = this.exipiretisi/rating.stars.length;
            let avgXwrs = this.xwros/rating.stars.length;
            let avgRate = (avgDias+avgExi+avgXwrs)/3;
            this.averageRatings+=avgRate;
            // debugger;
          });
          let strRating = this.averageRatings/storeDetails.ratings.length;
          this.storesRating = strRating;
        } else {
          this.storesRating = 0;
        }
        // debugger;
      })
      },
      error: (err: any) => {
        console.log(err)
      }
    });

  }

  ionViewWillEnter() {
    console.log('Will enter')
  }

  favourite() {
    console.log('Favourite')
    this.favouriteflag = !this.favouriteflag;
  }

  goInfo() {
    console.log('Go Info')

  }

  kleiseXana() {

  }

  goInside() {
    
  }

  // segmentChanged(event) {
  //   this.segmentPartyDay = event.detail.value;
  // }

  /*
  addDays(date, days) {
    const copy = new Date(Number(date))
    copy.setDate(date.getDate() + days)
    return copy
  }

  
  openCalendar() {
    let from = new Date();
    let to = this.addDays(from,31);
    debugger;
    const options: CalendarModalOptions = {
      title: 'Επιλέξτε ημέρα',
      color:'dark',
      disableWeeks: [0,4],
      closeIcon: true,
      doneIcon: true,
      pickMode: 'single',
      weekdays: ['Δευ','Τρι','Τετ','Πεμ','Παρ','Σαβ','Κυρ'],
      from: from,
      to: to,
    };

    console.log('Open Calendar')
    this.modalCtrl.create({
      component: CalendarModal,
      componentProps: {
        options,
        year: 2021
      },
      showBackdrop: true,
      mode:"md",
    }).then(presentModal => {
      presentModal.onWillDismiss().then(data => {
        console.log('Calendar data: ')
        console.log(data)
        console.log('-------------------------')
      })
      presentModal.present();

    });
  }
  */

  // widthClass() {
  //   const len = this.storeDetails.parties_lives.length;
  //   if( len === 7)  {
  //     return 'width7';
  //   } else if ( len === 6) {
  //     return 'width6';
  //   }  else if ( len === 5) {
  //     return 'width5';
  //   }  else if ( len === 4) {
  //     return 'width4';
  //   }  else if ( len === 3) {
  //     return 'width3';
  //   }  else if ( len === 2) {
  //     return 'width2';
  //   }  else if ( len === 1) {
  //     return 'width1';
  //   } 
  // }

}

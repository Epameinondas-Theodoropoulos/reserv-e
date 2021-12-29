import { Component, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController, LoadingController, ModalController, MenuController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ReviewResp } from 'src/app/shared/models/Review.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReviewsService } from '../reviews.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';

@Component({
  selector: 'app-review-detail',
  templateUrl: './review-detail.page.html',
  styleUrls: ['./review-detail.page.scss'],
})
export class ReviewDetailPage implements OnInit {

  loading: boolean;
  reservation: Reservations;
  baseUrl: string;
  timeDiff: number;
  wishDate: Date;
  @ViewChild("toolbar") toolbar;
  review: ReviewResp;
  existing: boolean;
  selectedSegment: string;
  reservationId: number;
  subs: Subscription[] = [];
  fromTab: string;
  fromPage: string;
  storeTypeIdEnum = StoreTypeIdEnum;


  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private errorService: ErrorService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
    private loadingCtrl: LoadingController, 
    private modalCtrl: ModalController,
    private route: ActivatedRoute,
    private reviewsService: ReviewsService,
    private menuCtrl: MenuController,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
  ) { }

  ngOnInit() {
    this.loading = true;
    this.route.paramMap.subscribe(paramMap => {
      
      if(!paramMap.has('id')) {
        this.navCtrl.navigateBack('/home/tabs/profile-tab/reviews');
      }

      this.reservationId = Number(paramMap.get('id'));

      this.loadingCtrl.create({keyboardClose: true})
      .then(loadingel => {
  
        loadingel.present();
        this.loading = true;

        this.reviewsService.fetchUserReviewResrvationById(this.reservationId).subscribe(reviewReservarion => {
          if(reviewReservarion !== null) {
            this.reservation = reviewReservarion.reservation ? reviewReservarion.reservation : null;
            this.review = reviewReservarion.review ? reviewReservarion.review : null;
            this.loading = false;
            this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation?.companyBannerId)+")");
          }

          this.loadingCtrl.dismiss();
      });

  
      });


    });


    
  }

  ionViewWillEnter(){
    this.menuCtrl.enable(false, 'm1');
  }

  getIcon(attachmentId: number) {
    if(attachmentId) {
      return this.storesService.getIcon(attachmentId);
    }
   
  }

  reservationAgain() {
    this.fromPage = 'reviews/review-detail/' + this.reservation.id;
    const animations: NavigationOptions = { 
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromPage: this.fromPage
      },

    }
       
    this.navCtrl.navigateForward(['../store', this.reservation.companyId, 'store-step2'], animations);
      
  }

  navigateToStore() {
    this.geolocation.getCurrentPosition().then((resp) => {
  
      // this is the position of the user
      const latitude = resp.coords.latitude;
      const longitude = resp.coords.longitude;


      let options: LaunchNavigatorOptions = {
        start: [ latitude, longitude],
        app: this.launchNavigator.APP.GOOGLE_MAPS
      };
      
      // this is the position of the store
      this.launchNavigator.navigate([38.041344903423834, 23.688295746809814], options)
        .then(
          success => console.log('Launched navigator'),
          error => console.log('Error launching navigator', error)
        );


    }).catch((error) => {
      console.log('Error getting location', error);
    });
}

  back() {

    const animations: NavigationOptions = { 
      animation: leavingAnimation
    }
       
    this.navCtrl.navigateBack(['/home/tabs/profile-tab/reviews'], animations);
  }

  ngOnDestroy() {
    
    this.subs.forEach(sub => sub.unsubscribe());
  }


}

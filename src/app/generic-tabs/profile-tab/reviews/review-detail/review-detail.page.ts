import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, ModalController, MenuController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ReviewResp } from 'src/app/shared/models/Review.model';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReviewsService } from '../reviews.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { DetailTypeEnum, StoreTypeIdEnum, TabsEnum } from 'src/app/shared/models/enums.model';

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
  detailTypeEnum = DetailTypeEnum;

  constructor(
    private renderer2: Renderer2,
    private storesService: StoresService,
    private navCtrl: NavController,
    private loadingCtrl: LoadingController, 
    private route: ActivatedRoute,
    private reviewsService: ReviewsService,
    private menuCtrl: MenuController,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
  ) { }

  ngOnInit(): void {
    this.loading = true;
    this.route.paramMap.subscribe(paramMap => {
      
      if(!paramMap.has('id')) {
        this.navCtrl.navigateBack('/home/tabs/profile-tab/reviews');
      }

      this.reservationId = Number(paramMap.get('id'));

      this.loadingCtrl.create({keyboardClose: true})
      .then(loadingEl => {
  
        loadingEl.present();
        this.loading = true;

        this.reviewsService.fetchUserReviewResrvationById(this.reservationId).subscribe(reviewReservarion => {
          if(reviewReservarion !== null) {
            this.reservation = reviewReservarion.reservation ? reviewReservarion.reservation : null;
            this.review = reviewReservarion.review ? reviewReservarion.review : null;
            this.loading = false;
            // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation?.storeBannerId)+")");
            this.renderer2.setStyle(this.toolbar.el, 'background-image', "url('" + this.reservation?.storeBannerId.replace(/(\r\n|\n|\r)/gm, "") + "')");
          }

          loadingEl.dismiss();
      });
      });
    });
  }

  ionViewWillEnter(): void {
    this.menuCtrl.enable(false, 'm1');
  }

  reservationAgain(): void {
    this.fromPage = 'reviews/review-detail/' + this.reservation.id;
    this.fromTab = TabsEnum.PROFILE;
    const animations: NavigationOptions = { 
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromPage: this.fromPage,
        fromTab: this.fromTab
      },
    }
    this.navCtrl.navigateForward(['../store', this.reservation.storeId, 'store-step2'], animations);
  }

  navigateToStore(): void {
    this.geolocation.getCurrentPosition().then((resp) => {
  
      // this is the position of the user
      const latitude = resp.coords.latitude;
      const longitude = resp.coords.longitude;


      let options: LaunchNavigatorOptions = {
        start: [latitude, longitude],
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

  back(): void {
    const animations: NavigationOptions = { 
      animation: leavingAnimation
    }
       
    this.navCtrl.navigateBack(['/home/tabs/profile-tab/reviews'], animations);
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }
}
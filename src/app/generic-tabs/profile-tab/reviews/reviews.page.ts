import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, IonRouterOutlet, AnimationController, LoadingController, NavController, MenuController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { ModalBaseComponent } from 'src/app/shared/components/modal-base/modal-base.component';
import { Review, ReviewReservationResp, ReviewResp } from 'src/app/shared/models/Review.model';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation, leavingAnimation}  from '../../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../../shared/animation';
import { ReviewsService } from './reviews.service';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.page.html',
  styleUrls: ['./reviews.page.scss'],
})
export class ReviewsPage implements OnInit, OnDestroy {

  loading: boolean;
  detailsAverage: number;
  reviewReservations: ReviewReservationResp[] = [];
  subs: Subscription[] = [];
  fromTab: string;
  fromPage: string;

  constructor(
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController, //xrisimopoieitai mesa sto bind tou animation
    private router: Router,
    private navCtrl: NavController,
    private reviewsService: ReviewsService,
    private loadingCtrl: LoadingController,
    private route: ActivatedRoute,
    private menuCtrl: MenuController
  ) { }

  ngOnInit() {
    this.loading = true;
    this.subs.push(this.reviewsService.userReviewsReservarionsArray.subscribe(reviewReservations => {
      this.reviewReservations = reviewReservations;
      this.loading = false;
    }));
  }


  ionViewWillEnter() {
    this.loading = true;
    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingEl => {
      loadingEl.present();
      this.subs.push(this.reviewsService.fetchUserReviews().subscribe(resp => {
        loadingEl.dismiss();
      }));
    });
    this.menuCtrl.enable(false, 'm1');
    
  }

  goReviewReservation(reviewReservation: ReviewReservationResp) {
    const animations: NavigationOptions = { 
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }
       
    this.navCtrl.navigateForward(['../review-detail', reviewReservation.reservation.id], animations);

    // ReviewComponent.prototype.review = reviewReservation.review;
    // ReviewComponent.prototype.reservation = reviewReservation.reservation;
    // this.modalCtrl.create({
    //   presentingElement: this.routerOutlet.nativeEl,
    //   enterAnimation: enterAnimation.bind(this),
    //   leaveAnimation: leaveAnimation.bind(this),
    //   component: ModalBaseComponent,
    //   componentProps: {
    //     rootPage: ReviewComponent,


    //   },
    //   keyboardClose: false
    // })
    // .then((modalEl : HTMLIonModalElement) => {
    //   modalEl.present();
    //   modalEl.onWillDismiss().then(data => {
    //     if(data) {
    //       this.fromTab = 'profile-tab';
    //       this.fromPage = 'reviews';
    //       const animations: NavigationOptions = { 
    //         queryParams: {
    //           fromTab: this.fromTab,
    //           fromPage: this.fromPage
    //         },
    //         animation: enter_leavingAnimation,
    //         relativeTo: this.route
      
    //       }
    //          
    //       this.navCtrl.navigateForward(['../store/', reviewReservation.reservation.storeId, 'store-step2'], animations);
    //     }

    //   })
    // })
  }

    back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }
    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

  ngOnDestroy(): void {
      this.subs.forEach(s => s?.unsubscribe());
  }

}

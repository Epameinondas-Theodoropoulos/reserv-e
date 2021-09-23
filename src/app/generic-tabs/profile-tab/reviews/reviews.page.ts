import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, IonRouterOutlet, AnimationController, LoadingController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { ModalBaseComponent } from 'src/app/shared/components/modal-base/modal-base.component';
import { Review, ReviewReservationResp, ReviewResp } from 'src/app/shared/models/Review.model';
import {leaveModalAnimation as leaveAnimation}  from '../../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../../shared/animation';
import { ReviewComponent } from './review/review.component';
import { ReviewsService } from './reviews.service';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.page.html',
  styleUrls: ['./reviews.page.scss'],
})
export class ReviewsPage implements OnInit {

  baseUrl: string;
  loading: boolean;
  detailsAverage: number;
  reviewReservations: ReviewReservationResp[] = [];
  subs: Subscription[] = [];

  constructor(
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController, //xrisimopoieitai mesa sto bind tou animation
    private router: Router,
    private reviewsService: ReviewsService,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit() {
    this.loading = true;
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';

    this.reviewsService.userReviewsReservarionsArray.subscribe(reviewReservations => {

      this.reviewReservations = reviewReservations;

      this.loading = false;
      this.loadingCtrl.dismiss();
    });
  }


  ionViewWillEnter() {
    this.loading = true;
    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingEl => {
      loadingEl.present();

      this.subs.push(this.reviewsService.fetchUserReviews().subscribe());
    })
    
  }

  goReviewReservation(reviewReservation: ReviewReservationResp) {
    ReviewComponent.prototype.review = reviewReservation.review;
    ReviewComponent.prototype.reservation = reviewReservation.reservation;
    this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: ReviewComponent,


      },
      keyboardClose: false
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    })
  }

}

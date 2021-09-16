import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, IonRouterOutlet, AnimationController } from '@ionic/angular';
import { ModalBaseComponent } from 'src/app/shared/components/modal-base/modal-base.component';
import {leaveModalAnimation as leaveAnimation}  from '../../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../../shared/animation';
import { ReviewComponent } from './review/review.component';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.page.html',
  styleUrls: ['./reviews.page.scss'],
})
export class ReviewsPage implements OnInit {

  baseUrl: string;
  loading: boolean;

  constructor(
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController, //xrisimopoieitai mesa sto bind tou animation
    private router: Router,
  ) { }

  ngOnInit() {
    this.loading = true;
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
  }

  goReview() {
    this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: ReviewComponent
      },
      keyboardClose: false
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    })
  }

}

import { Component, OnInit } from '@angular/core';
import { NavController, MenuController, ModalController, AnimationController, IonRouterOutlet } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { ModalBaseComponent } from 'src/app/shared/components/modal-base/modal-base.component';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { SideMenuService } from 'src/app/shared/services/side-menu.service';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../shared/animation';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
})
export class AboutPage implements OnInit {

  constructor(
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private modalCtrl: ModalController,
    private animationCtrl: AnimationController,
    private routerOutlet: IonRouterOutlet
  ) { }

  ngOnInit() {
  }

  whatIs() {
    this.openModal('about-whatis', 'Τι είναι το reserv-e');
  }

  howWorks() {
    this.openModal('about-howWorks', 'Πως λειτουργεί');
  }

  faq() {
    this.openModal('about-faq', 'FAQ');
  }

  termsOfUse() {
    this.openModal('about-termsOfUse', 'Όροι χρήσης');
  }

  pivacyPolicy() {
    this.openModal('about-pivacyPolicy', 'Πολιτική απορρήτου');
  }

  openModal(from: string, title: string ) {
    this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: DetailsModalPage,
        from: from,
        title: title
      },
      keyboardClose: true
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    });
  }



  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation,
    }

    this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations).finally(() => {
      this.menuCtrl.open('m1');
    })
  }

}

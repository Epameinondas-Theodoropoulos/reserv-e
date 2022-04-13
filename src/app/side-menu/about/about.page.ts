import { Component, OnInit } from '@angular/core';
import { NavController, MenuController, ModalController, AnimationController, IonRouterOutlet } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { ModalBaseComponent } from 'src/app/shared/components/modal-base/modal-base.component';
import { AboutEnum } from 'src/app/shared/models/enums.model';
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

  ngOnInit(): void {
  }

  whatIs(): void {
    this.openModal(AboutEnum.WHAT_IS, 'Τι είναι το reserv-e');
  }

  howWorks(): void {
    this.openModal(AboutEnum.HOW_WORKS, 'Πως λειτουργεί');
  }

  faq(): void {
    this.openModal(AboutEnum.FAQ, 'FAQ');
  }

  termsOfUse(): void {
    this.openModal(AboutEnum.TERM_OF_USE, 'Όροι χρήσης');
  }

  privacyPolicy(): void {
    this.openModal(AboutEnum.PRIVACY_POLICY, 'Πολιτική απορρήτου');
  }

  openModal(from: string, title: string ): void {
    this.modalCtrl.create({
      component: DetailsModalPage,
      keyboardClose: true,
      componentProps: {
        from: from,
        title: title
      }
    })
    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    });
  }

  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation,
    }

    this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations).finally(() => {
      this.menuCtrl.open('m1');
    })
  }

}

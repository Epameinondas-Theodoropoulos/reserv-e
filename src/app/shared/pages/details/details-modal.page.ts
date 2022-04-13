import { Component, Input, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { AboutEnum } from '../../models/enums.model';
import { PointsConfiguration, PointsOffers } from '../../models/PointsOffers.model';
import { SideMenuService } from '../../services/side-menu.service';

@Component({
  selector: 'app-details-modal',
  templateUrl: './details-modal.page.html',
  styleUrls: ['./details-modal.page.scss'],
})
export class DetailsModalPage implements OnInit {

  @Input('title') title: string;
  @Input('text') text: string;
  @Input('from') from: string;
  @Input('pointsOffers') pointsOffers: PointsOffers;
  pointsClubs: PointsConfiguration[];
  pointsRakadika: PointsConfiguration[];
  pointsLiveStages: PointsConfiguration[];
  aboutLoading: boolean;
  subs: Subscription[] = [];

  constructor(
    private modalCtrl: ModalController,
    private sideMenuService: SideMenuService,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit(): void {
    
  }

  ionViewWillEnter() {
    this.modalFunctionality();
  }

  async modalFunctionality() {
    console.log(this.from)
    // console.log(this.pointsOffers)
    if(this.from === 'points') {
      // this.pointsClubs = this.pointsOffers.points.filter(point => point.companytype === 1);
      // this.pointsRakadika = this.pointsOffers.points.filter(point => point.companytype === 2);
      // this.pointsLiveStages = this.pointsOffers.points.filter(point => point.companytype === 3);
    } else if(this.from === 'store-step3') {
      
    } else if(this.from === 'student-pass-info') {

    } else {
      this.aboutLoading = true;
      const loader = await this.getLoadingIndicator();
      switch (this.from) {
        case AboutEnum.WHAT_IS:
          this.subs.push(this.sideMenuService.whatIs(AboutEnum.WHAT_IS).subscribe(text => {
            this.text = text;
            this.aboutLoading = false;
            loader.dismiss();
          }));
          break;
      
        case AboutEnum.HOW_WORKS:
          this.subs.push(this.sideMenuService.howWorks(AboutEnum.HOW_WORKS).subscribe(text => {
            this.text = text;
            this.aboutLoading = false;
            loader.dismiss();
          }));
          break;
            
        case AboutEnum.FAQ:
          this.subs.push(this.sideMenuService.faq(AboutEnum.FAQ).subscribe(text => {
            this.text = text;
            this.aboutLoading = false;
            loader.dismiss();
          }));
          break;
          
        case AboutEnum.TERM_OF_USE:
          this.subs.push(this.sideMenuService.termsOfUse(AboutEnum.TERM_OF_USE).subscribe(text => {
            this.text = text;
            this.aboutLoading = false;
            loader.dismiss();
          }));
          break;
          
        case AboutEnum.PRIVACY_POLICY:
          this.subs.push(this.sideMenuService.privacyPolicy(AboutEnum.PRIVACY_POLICY).subscribe(text => {
            this.text = text;
            this.aboutLoading = false;
            loader.dismiss();
          }));
          break;
      }
    }
  }

  async getLoadingIndicator() {
    const loading = await this.loadingCtrl.create({
        message: 'Please wait...',
        keyboardClose: true
    });
    loading.present();
    return loading;
}

  dismissModal(): void {
    this.modalCtrl.dismiss();
  }

}

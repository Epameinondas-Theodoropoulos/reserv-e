import { Component, Input, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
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

  constructor(
    private modalCtrl: ModalController,
    private sideMenuService: SideMenuService,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit() {
    console.log(this.pointsOffers)
    if(this.from === 'points') {
      // this.pointsClubs = this.pointsOffers.points.filter(point => point.companytype === 1);
      // this.pointsRakadika = this.pointsOffers.points.filter(point => point.companytype === 2);
      // this.pointsLiveStages = this.pointsOffers.points.filter(point => point.companytype === 3);
    } else if(this.from === 'store-step3') {
      
    } else if(this.from === 'student-pass-info') {

    } else {
      this.aboutLoading = true;
      this.loadingCtrl.create({keyboardClose: true}).then(loadingEl => {
        loadingEl.present();
        switch (this.from) {
          case 'about-whatis':
            this.sideMenuService.whatIs('whatIs').subscribe(text => {
              this.text = text;
              this.aboutLoading = false;
              this.loadingCtrl.dismiss();
            });
            break;
        
          case 'about-howWorks':
            this.sideMenuService.howWorks('howWorks').subscribe(text => {
              this.text = text;
              this.aboutLoading = false;
              this.loadingCtrl.dismiss();
            });
            break;
              
          case 'about-faq':
            this.sideMenuService.faq('faq').subscribe(text => {
              this.text = text;
              this.aboutLoading = false;
              this.loadingCtrl.dismiss();
            });
            break;
            
          case 'about-termsOfUse':
            this.sideMenuService.termsOfUse('termsOfUse').subscribe(text => {
              this.text = text;
              this.aboutLoading = false;
              this.loadingCtrl.dismiss();
            });
            break;
            
          case 'about-pivacyPolicy':
            this.sideMenuService.pivacyPolicy('pivacyPolicy').subscribe(text => {
              this.text = text;
              this.aboutLoading = false;
              this.loadingCtrl.dismiss();
            });
            break;
        }
      });
  
    }


  }

  dismissModal() {
    this.modalCtrl.dismiss();
  }

}

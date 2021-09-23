import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { Deals } from 'src/app/shared/models/deals.model';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { Days } from 'src/app/shared/services/stores.service';

@Component({
  selector: 'app-deal-modal',
  templateUrl: './deal-modal.page.html',
  styleUrls: ['./deal-modal.page.scss'],
})
export class DealModalPage implements OnInit {

  @Input() deals: Deals[];
  @Input() partiesLives: PartiesLives;
  @Input() eventName: string;
  @Input() hasEvent: boolean;
  @Input() storeType: StoreTypeIdEnum;
  @Input() findDay: Days;
  @Input() storeId: string;
  @Input() open: boolean;
  viewEntered: boolean = false;

  slideOptsDeals = {
    initialSlide: 0,
    slidesPerView: 1,
    speed: 400
  };



  constructor(
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    ) { }

  ngOnInit() {
    console.log(this.partiesLives)
  }

  close() {
    this.modalCtrl.dismiss(false);
  }

  ionViewDidEnter() {
    this.viewEntered = true;
  }

  goDealStep2(deal: Deals) {
    const animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
     };
     this.modalCtrl.dismiss({deal: deal, open: this.open});
     debugger;
    //  this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step-deals'], animations);
  }

}

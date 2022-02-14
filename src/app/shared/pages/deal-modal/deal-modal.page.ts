import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { Deals } from '../../../shared/models/deals.model';
import { StoreTypeIdEnum } from '../../../shared/models/enums.model';
import { PartiesLives } from '../../../shared/models/parties.model';
import { Days } from '../../models/Days.model';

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

  storeTypeIdEnum = StoreTypeIdEnum;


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
     this.modalCtrl.dismiss({deal: deal, open: this.open});
  }

}

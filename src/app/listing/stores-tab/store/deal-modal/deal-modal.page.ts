import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Deals } from 'src/app/shared/models/deals.model';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';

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
  @Input() findDay;
  viewEntered: boolean = false;

  slideOptsDeals = {
    initialSlide: 0,
    slidesPerView: 1,
    speed: 400
  };



  constructor(private modalCtrl: ModalController ) { }

  ngOnInit() {
    console.log(this.partiesLives)
  }

  close() {
    this.modalCtrl.dismiss();
  }

  ionViewDidEnter() {
    this.viewEntered = true;
  }

  goReservation() {
    
  }

}

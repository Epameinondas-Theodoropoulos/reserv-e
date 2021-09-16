import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-details-modal',
  templateUrl: './details-modal.page.html',
  styleUrls: ['./details-modal.page.scss'],
})
export class DetailsModalPage implements OnInit {

  @Input('title') title: string;
  @Input('text') text: string;
  @Input('from') from: string;
  @Input('pointsOffers') pointsOffers: any;

  constructor(
    private modalCtrl: ModalController,
  ) { }

  ngOnInit() {
    console.log(this.pointsOffers)
    if(this.from === 'points') {

    }
  }

  dismissModal() {
    this.modalCtrl.dismiss();
  }

}

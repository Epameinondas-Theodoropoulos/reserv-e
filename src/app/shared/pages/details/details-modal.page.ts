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
  pointsClubs: any[];
  pointsRakadika: any[];
  pointsMpouzoukia: any[];

  constructor(
    private modalCtrl: ModalController,
  ) { }

  ngOnInit() {
    console.log(this.pointsOffers)
    if(this.from === 'points') {
      this.pointsClubs = this.pointsOffers.points.filter(point => point.companytype === 1);
      this.pointsRakadika = this.pointsOffers.points.filter(point => point.companytype === 2);
      this.pointsMpouzoukia = this.pointsOffers.points.filter(point => point.companytype === 3);
    }
  }

  dismissModal() {
    this.modalCtrl.dismiss();
  }

}

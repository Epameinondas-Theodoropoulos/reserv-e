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
  selector: 'app-event-modal',
  templateUrl: './event-modal.page.html',
  styleUrls: ['./event-modal.page.scss'],
})
export class EventModalPage implements OnInit {

  @Input() partiesLives: PartiesLives;
  @Input() eventName: string;
  @Input() hasEvent: boolean;
  @Input() storeType: StoreTypeIdEnum;
  @Input() findDay: Days;
  @Input() storeId: string;
  @Input() open: boolean;
  viewEntered: boolean = false;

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

}

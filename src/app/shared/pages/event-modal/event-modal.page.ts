import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { StoreTypeIdEnum } from '../../../shared/models/enums.model';
import { PartiesLives } from '../../../shared/models/parties.model';
import { Days } from '../../models/Days.model';
import { ScheduleEvent } from '../../models/ListingSchedule.model';

@Component({
  selector: 'app-event-modal',
  templateUrl: './event-modal.page.html',
  styleUrls: ['./event-modal.page.scss'],
})
export class EventModalPage implements OnInit {

  @Input() partiesLives: PartiesLives;
  @Input() event: ScheduleEvent;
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

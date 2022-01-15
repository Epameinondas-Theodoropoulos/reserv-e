import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { FinalPresenter } from './final.page.presenter';

@Component({
  selector: 'app-final',
  templateUrl: './final.page.html',
  styleUrls: ['./final.page.scss']
})
export class FinalPage implements OnInit, OnDestroy {

  get finalReservationInfo() {
    return this.presenter.finalReservationInfo;
  }

  get loading() {
    return this.presenter.loading;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  constructor(
    private menuCtrl: MenuController,
    private presenter: FinalPresenter
  )  {}

  ngOnInit() {
    this.presenter.init();
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');
  }

  goHome() {
    this.presenter.presentLoading();
  }

  scheduleCalendarEvent() {
    this.presenter.scheduleCalendarEvent();
  }

  sharedReservation() {
    // θα φτιαχνει ενα ωραιο γραφικο για να το βαζει στο story και για κοινοποιηση στο fb
  }

  ngOnDestroy() {
    this.presenter.destroy();
  }

}

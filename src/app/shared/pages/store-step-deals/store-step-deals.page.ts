import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { LoadingController, MenuController, NavController, PickerController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { MonthViewDay } from 'calendar-utils';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { endOfWeek, addWeeks } from 'date-fns';
import { Subject, Subscription } from 'rxjs';
import { CalendarView } from 'angular-calendar';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { Deals } from 'src/app/shared/models/deals.model';
import { DealInfo } from 'src/app/shared/models/DealInfo.model';
import { StoreStepDealsService } from 'src/app/shared/services/store-step-deals.service';
import { StoreTabService } from 'src/app/generic-tabs/stores-tab/store-tab.service';
import { DealModal } from 'src/app/shared/models/DealModal.model';
import { StoreStepDealsPresenter } from './store-step-deals.presenter';
import { Hours, Minutes } from '../../models/Times.model';

@Component({
  selector: 'app-store-step-deals',
  templateUrl: './store-step-deals.page.html',
  styleUrls: ['./store-step-deals.page.scss'],
})
export class StoreStepDealsPage implements OnInit, OnDestroy {


  get isLoading() {
    return this.presenter.isLoading;
  }

  get peopleNum() {
    return this.presenter.peopleNum;
  }

  get bottlesNum() {
    return this.presenter.bottlesNum;
  }

  get storeType() {
    return this.presenter.storeType;
  }

  get storeWithTimesSchedule() {
    return this.presenter.storeWithTimesSchedule;
  }

  get rakadikaTime() {
    return this.presenter.rakadikaTime;
  }

  get availability() {
    return this.presenter.availability;
  }

  get dealInfo() {
    return this.presenter.dealInfo;
  }

  get dealQuantity() {
    return this.presenter.dealQuantity;
  }

  get view() {
    return this.presenter.view;
  }

  get selectedDeal() {
    return this.presenter.selectedDeal;
  }

  get slideOpts() {
    return this.presenter.slideOpts;
  }

  constructor(
    private navCtrl: NavController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private loadingCtrl: LoadingController,
    private route: ActivatedRoute,
    private storesService: StoresService,
    private storeStepDealsService: StoreStepDealsService,
    private router: Router,
    private pickerController: PickerController,
    private presenter: StoreStepDealsPresenter
  ) { }

  ngOnInit() {
    this.presenter.init(this.route);
  }

  ionViewWillEnter() {
    this.presenter.willEnter();
  }

  selectDeal(deals: Deals): void {
    this.presenter.selectDeal(deals);
  }

  restoreSelectDeal(): void {
    this.presenter.restoreSelectDeal();
  }

  minusClick(minusName: string) {
    this.presenter.minusClick(minusName);
  }

  plusClick(plusName: string) {
    this.presenter.plusClick(plusName);
  }

  checkAvailability(): void {
    this.presenter.checkAvailability();
  }

  disablePreviousDate(): boolean {
    return this.presenter.disablePreviousDate();
  }

  disableNextDate(): boolean {
    return this.presenter.disableNextDate();
  }

  showPicker(): Promise<void> {
    return this.presenter.showPicker();
  }
  
  getPickerColumns(): PickerColumn[] {
    return this.presenter.getPickerColumns();
  }
  
  getHours(): PickerColumnOption[] {
    return this.presenter.getHours();
  }
  
  getMinutes(hours: PickerColumnOption[]): PickerColumnOption[] {
    return this.presenter.getMinutes(hours);
  }

  continueStep3() {
    this.presenter.continueStep3();
  }

  back() {
    this.presenter.back();
  }

  ngOnDestroy() {
    this.presenter.onDestroy();
  }
}

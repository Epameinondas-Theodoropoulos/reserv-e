import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { Deals } from 'src/app/shared/models/deals.model';
import { DayTimes } from '../../models/DayTimes.model';
import { StoreStepDealsPresenter } from './store-step-deals.presenter';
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

  get dealStoreSchedule() {
    return this.presenter.dealStoreSchedule;
  }

  get time() {
    return this.presenter.time;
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

  get fromTab() {
    return this.presenter.fromTab;
  }

  get attendanceTime() {
    return this.presenter.attendanceTime;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  get slideOptsTimes() {
    return this.presenter.slideOptsTimes;
  }

  constructor(
    private route: ActivatedRoute,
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

  attendanceTimeSelection(attendanceTime: DayTimes) {
    this.presenter.attendanceTimeSelection(attendanceTime);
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

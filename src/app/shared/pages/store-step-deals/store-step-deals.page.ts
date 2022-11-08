import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { Deals } from 'src/app/shared/models/deals.model';
import { DayTimes } from '../../models/DayTimes.model';
import { BarSeatsInfo, BarSeatsInfoDetails } from '../../models/SeatsInfo.model';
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

  get beverageNum() {
    return this.presenter.beverageNum;
  }

  get beverageType() {
    return this.presenter.beverageType;
  }

  get storeType() {
    return this.presenter.storeType;
  }

  get dealStoreSchedule() {
    return this.presenter.dealStoreSchedule;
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

  get barSeatsReservedSeats() {
    return this.presenter.barSeatsReservedSeats;
  }

  get barPlacesEnumArr() {
    return this.presenter.barPlacesEnumArr;
  }

  get barSeatsInfo() {
    return this.presenter.barSeatsInfo;
  }

  get barSelectedSeatsInfoIds() {
    return Array.from(this.presenter.barSelectedSeats, ({infoId}) => infoId);
  }

  get barSelectedSeatsIds() {
    return Array.from(this.presenter.barSelectedSeats, ({id}) => id);
  }

  get barSelectedSeats() {
    return this.presenter.barSelectedSeats;
  }

  get barSeatsLoading() {
    return this.presenter.barSeatsLoading;
  }

  get after() {
    return this.presenter.after;
  }

  constructor(
    private route: ActivatedRoute,
    private presenter: StoreStepDealsPresenter,
    private rendered: Renderer2
  ) { }

  ngOnInit() {
    this.presenter.init(this.route);
  }

  ionViewWillEnter() {
    this.presenter.willEnter(this.rendered);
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

  attendanceTimeSelection(attendanceTime: DayTimes, after: boolean) {
    this.presenter.attendanceTimeSelection(attendanceTime, after);
  }

  continueStep3() {
    this.presenter.continueStep3();
  }

  back() {
    this.presenter.back();
  }

  checkSelecteBarClass(barSeatInfoDetails: BarSeatsInfoDetails): string {
    if((this.barSelectedSeatsInfoIds.find(info => info === barSeatInfoDetails.infoId))) {
      return 'selected-row';
    } else {
      return '';
    }
  }

  checkSelectedBarArea(barSeatsInfo: BarSeatsInfo): boolean {
    if (this.barSelectedSeatsIds.length > 0) {
      const found = this.barSelectedSeatsIds.find(b => b === barSeatsInfo.id);
      if (!found) {
        return true;
      }
    }
    
    return false;
  }

  selecteBarSeat(barSeatsInfo: BarSeatsInfo, infoId: string, maxPeople: number): void {
    this.presenter.selecteBarSeat(barSeatsInfo, infoId, maxPeople);
  }

  turnDaytimesToDate(times: DayTimes): Date {
    let day = new Date();
    day.setHours(Number(times.hours), Number(times.minutes));
    return day;
  }

  disableDaytimes(times: DayTimes): boolean {
    return this.presenter.disableDaytimes(times);
  }

  ngOnDestroy() {
    this.presenter.onDestroy();
  }
}

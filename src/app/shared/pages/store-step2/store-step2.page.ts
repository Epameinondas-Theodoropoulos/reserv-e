import { ChangeDetectorRef, Component, ElementRef, Injectable, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  CalendarEvent,
  CalendarMonthViewBeforeRenderEvent,
  CalendarUtils,
} from 'angular-calendar';
import {
  endOfWeek,
  addWeeks,
} from 'date-fns';
import { GetMonthViewArgs, MonthView } from 'calendar-utils';
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { StoreStep2Presenter } from 'src/app/shared/pages/store-step2/store-step2.presenter';
import { DayTimes } from '../../models/DayTimes.model';
import { BarSeatsInfo, BarSeatsInfoDetails, SelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { IonContent } from '@ionic/angular';
import { TabsEnum } from '../../models/enums.model';
import { ListingStore, BarSeats } from "../../models/ListingStore.model";


@Component({
  selector: 'app-store-step2',
  templateUrl: './store-step2.page.html',
  styleUrls: ['./store-step2.page.scss'],
})
export class StoreStep2Page implements OnInit, OnDestroy {

  @ViewChild('floorPlanContainer') floorPlanContainer: ElementRef;
  @ViewChild(IonContent, { static: false }) content: IonContent;

  tabsEnum = TabsEnum;

  slideOpts = {
    initialSlide: 0,
    slidesPerView: 3,
    speed: 400
  };

  get storeDetails() {
    return this.presenter.storeDetails;
  }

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

  get viewDate() {
    return this.presenter.viewDate;
  }

  get activeDayIsOpen() {
    return this.presenter.activeDayIsOpen;
  }

  get reservationDay() {
    return this.presenter.reservationDay;
  }

  get reservationDay$() {
    return this.presenter.reservationDay$;
  }
  
  get calendarEvents() {
    return this.presenter.calendarEvents;
  }

  get store() {
    return this.presenter.store;
  }

  get storeSchedule() {
    return this.presenter.storeSchedule;
  }

  get rakadikaTime() {
    return this.presenter.rakadikaTime;
  }

  get refresh() {
    return this.presenter.refresh;
  }

  get fromTab() {
    return this.presenter.fromTab;
  }

  get availabilityLoading() {
    return this.presenter.availabilityLoading;
  }

  get attendanceTime() {
    return this.presenter.attendanceTime;
  }

  get selectedEvent() {
    return this.presenter.selectedEvent;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  get selectedSegment() {
    return this.presenter.selectedSegment;
  }

  set selectedSegment(segment) {
    this.presenter.selectedSegment = segment;
  }

  get selectedSeats() {
    return this.presenter.selectedSeats;
  }

  get planLoading() {
    return this.presenter.planLoading;
  }

  get studentPass() {
    return this.presenter.studentPass;
  }

  set studentPass(studentPass) {
    this.presenter.studentPass = studentPass;
  }

  get floorPlanChoicesEnum() {
    return this.presenter.floorPlanChoicesEnum;
  }

  get barPlacesEnumArr() {
    return this.presenter.barPlacesEnumArr;
  }

  get barSelectedSeatsInfoIds() {
    return Array.from(this.presenter.barSelectedSeats, ({infoId}) => infoId);
  }

  get barSelectedSeatsIds() {
    return Array.from(this.presenter.barSelectedSeats, ({id}) => id);
  }

  get after() {
    return this.presenter.after;
  }

  get barSeatsLoading() {
    return this.presenter.barSeatsLoading;
  }

  get barSeatsReservedSeats() {
    return this.presenter.barSeatsReservedSeats;
  }

  get days() {
    return this.presenter.days;
  }

  get storeId() {
    return this.presenter.storeId;
  }

  get reservationId() {
    return this.presenter.reservationId;
  }

  get fromPage() {
    return this.presenter.fromPage;
  }

  get _floorPlan() {
    return this.presenter._floorPlan;
  }

  get userId() {
    return this.presenter.userId;
  }

  get _fetchStorePlanInfoSubject() {
    return this.presenter._fetchStorePlanInfoSubject;
  }

  get storeBarSeats(): BarSeats {
    return this.presenter.storeBarSeats;
  }

  constructor(
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private presenter: StoreStep2Presenter,
    private rendered: Renderer2
  ) { }

  ngOnInit(): void {
    
    this.presenter.init(this.route);
  }

  ionViewWillEnter(): void {
    
    this.presenter.initRender(this.floorPlanContainer, this.rendered);
    this.presenter.willEnter(this.content);
  }

  ionViewDidEnter(): void {

  }

  showPicker(): void {
    this.presenter.showPicker();
  }

  getPickerColumns(begin: boolean): PickerColumn[] {
    return this.presenter.getPickerColumns();
  }

  getHours(): PickerColumnOption[] {
    return this.presenter.getHours();
  }

  getDiscounts(): PickerColumnOption[] {
    return this.presenter.getDiscounts();
  }

  beforeMonthViewRender(renderEvent: CalendarMonthViewBeforeRenderEvent): void {
    this.presenter.beforeMonthViewRender(renderEvent, this.cdr);
  }

  minusClick(minusName: string): void {
    this.presenter.minusClick(minusName);
  }

  plusClick(plusName: string): void {
    this.presenter.plusClick(plusName);
  }

  selectedDay(selected: any): void {
    this.presenter.selectedDay(selected);
  }

  continueStep3(): void {
    this.presenter.continueStep3();
  }

  back(): void {
    this.presenter.back();
  }

  attendanceTimeSelection(attendanceTime: DayTimes, after: boolean): void {
    this.presenter.attendanceTimeSelection(attendanceTime, after);
  }

  ngOnDestroy(): void {
    this.presenter.onDestroy();
  }

  checkReservation(): void {
    this.presenter.checkReservation(this.floorPlanContainer, this.rendered);
  }

  enableEvents(id: string): boolean {
    if(id === "deal") {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'deal')) || !this.reservationDay?.inMonth;
    } else if(id === 'party') {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'party')) || !this.reservationDay?.inMonth;
    }
  }

  // removeSeat(selectedSeat: SelectedSeatsInfo): void {
  //   this.presenter.removeSeat(selectedSeat, false);
  // }

  studentPassInfo(): void {
    this.presenter.studentPassInfo();
  }

  continueDisabled(): boolean {
    return this.presenter.continueDisabled(this.storeType);
  }

  selecteBarSeat(barSeatsInfo: BarSeatsInfo, infoId: string): void {
    this.presenter.selecteBarSeat(barSeatsInfo, infoId);
  }

  checkSelecteBarClass(barSeatInfoDetails: BarSeatsInfoDetails): string {
    if((this.barSelectedSeatsInfoIds.find(info => info === barSeatInfoDetails.infoId)) && this.reservationDay?.inMonth) {
      return 'selected-row';
    } else {
      return null;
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

  check() {
    return (this.fromTab === TabsEnum.RESERVATIONS && this.reservationDay) || this.fromTab === TabsEnum.PROFILE || this.fromTab === TabsEnum.STORES || this.fromTab === TabsEnum.NOTIFICATIONS;
  }

  updateSelectedSeats(selectedSeats: SelectedSeatsInfo[]): void {
    this.presenter.selectedSeats = selectedSeats;
  }

  updateAvailabilityLoading(availabilityLoading: boolean): void {
    this.presenter.availabilityLoading = availabilityLoading;
  }

  updatePlanLoading(planLoading: boolean): void {
    this.presenter.planLoading = planLoading;
  }

  updatePlus_Minus_Clicked(plus_minus_clicked: boolean): void {
    this.presenter.plus_minus_clicked = plus_minus_clicked;
    this.presenter.checkSameSelectedDay();
    this.presenter.refreshSelectedDayInCalendar();
  }

  triggerScrollToBottom(event: boolean): void {
    this.presenter.scrollToBottom();
  }

  turnDaytimesToDate(times: DayTimes): Date {
    let day = new Date();
    day.setHours(Number(times.hours), Number(times.minutes));
    return day;
  }

  disableDaytimes(times: DayTimes): boolean {
    return this.presenter.disableDaytimes(times);
  }

}
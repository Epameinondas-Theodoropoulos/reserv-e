import { ChangeDetectorRef, Component, Injectable, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController, ModalController, MenuController, PickerController, IonDatetime, LoadingController } from '@ionic/angular';
import { MinimumReservation } from 'src/app/shared/models/minimumReservation.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import {
  CalendarEvent,
  CalendarMonthViewBeforeRenderEvent,
  CalendarMonthViewComponent,
  CalendarUtils,
  CalendarView,
} from 'angular-calendar';
import {
  endOfWeek,
  endOfDay,
  addWeeks,
  addHours,
} from 'date-fns';
import RRule from 'rrule';
import { ViewPeriod } from 'calendar-utils';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { Observable, Subject } from 'rxjs';
import { Deals } from 'src/app/shared/models/deals.model';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { CalendarMonthCellComponent } from 'angular-calendar/modules/month/calendar-month-cell.component';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { DealModalPage } from 'src/app/shared/pages/deal-modal/deal-modal.page';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { StoreStep2Service } from 'src/app/shared/services/store-step2.service';
import { StoreTabService } from 'src/app/shared/services/store-tab.service';
import { Availability } from 'src/app/shared/models/Availability.model';
import { DayTimes } from 'src/app/shared/models/DayTimes.model';
import { DealModal } from 'src/app/shared/models/DealModal.model';
import { RecurringEvent } from 'src/app/shared/models/RecurringEvent.model';
import { StoreStep2Presenter } from 'src/app/shared/pages/store-step2/store-step2.presenter';

@Injectable()
export class MyCalendarUtils extends CalendarUtils {
  getMonthView(args: GetMonthViewArgs): MonthView {
    
    args.viewStart = args.viewDate;// subWeeks(startOfMonth(args.viewDate), 2);
    args.viewEnd =  addWeeks(endOfWeek(args.viewDate) , 3.6);//addMonths(args.viewDate, 1)//  //prepei na stelnetai apo to backend na to rithmizoume emeis poso tha einai anoixto
    return super.getMonthView(args);
  }
}

@Component({
  selector: 'app-store-step2',
  templateUrl: './store-step2.page.html',
  styleUrls: ['./store-step2.page.scss'],
  providers: [
    {
      provide: CalendarUtils,
      useClass: MyCalendarUtils,
    },
    
  ],
})
export class StoreStep2Page implements OnInit, OnDestroy {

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

  // @ViewChild('datetimePicker') private pickerDate: IonDatetime;
  // @ViewChild('monthCalendar') monthCalendar: CalendarMonthViewComponent

  // clubsImages: string[] = [
  //   '../../../../assets/img/clubs/1.jpg',
  //   '../../../../assets/img/clubs/2.jpg',
  //   '../../../../assets/img/clubs/3.jpg',
  //   '../../../../assets/img/clubs/4.jpg',
  //   '../../../../assets/img/clubs/5.jpg',
  //   '../../../../assets/img/clubs/6.jpg',
  //   '../../../../assets/img/clubs/7.jpg',
  //   '../../../../assets/img/clubs/8.jpg',
  // ];

  // slideOpts = {
  //   initialSlide: 0,
  //   slidesPerView: 4,
  //   speed: 400,
  //   direction: 'vertical'
  // };

  constructor(
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private presenter: StoreStep2Presenter
  ) { }

  ngOnInit() {
    this.presenter.init(this.route, );
  }

  ionViewWillEnter() {
    this.presenter.willEnter();
  }

  showPicker() {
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

  eventClicked(event: CalendarEvent<any>): void {
    this.presenter.eventClicked(event, this.route);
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
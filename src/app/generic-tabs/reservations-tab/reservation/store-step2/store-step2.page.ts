import { ChangeDetectorRef, Component, ElementRef, Injectable, OnDestroy, OnInit, Renderer2, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController, ModalController, MenuController, PickerController, IonDatetime, LoadingController } from '@ionic/angular';
import { ignoreElements, map } from 'rxjs/operators';
import { MinimumReservation } from 'src/app/shared/models/minimumReservation.model';
import { Schedule } from 'src/app/shared/models/schedule.model';
import { Store } from 'src/app/shared/models/store.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarMonthViewBeforeRenderEvent,
  CalendarUtils,
  CalendarView,
} from 'angular-calendar';

import {
  isSameMonth,
  isSameDay,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  startOfDay,
  endOfDay,
  format,
  subWeeks,
  addWeeks,
  addHours,
  subMonths,
  addMonths,
  

} from 'date-fns';
import RRule from 'rrule';
import { ViewPeriod } from 'calendar-utils';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { HttpClient, HttpParams } from '@angular/common/http';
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
import { StoreTabService } from 'src/app/generic-tabs/stores-tab/store-tab.service';
import { Availability } from 'src/app/shared/models/Availability.model';
import { DayTimes } from 'src/app/shared/models/DayTimes.model';
import { DealModal } from 'src/app/shared/models/DealModal.model';

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
  green: {
    primary: '#2dd36f'
  },
  purple: {
    primary: '#5260ff'
  }
};

interface RecurringEvent {
  title: string;
  color: any;
  rrule?: {
    freq: any;
    bymonth?: number;
    bymonthday?: number;
    byweekday?: any;
  };
}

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

  storeDetails: ListingStore;
  isLoading: boolean;
  dayMinimum: MinimumReservation;
  days: Days[]= []; 
  currentDay: Number;
  schedule: ListingSchedule;
  peopleNum: number;
  bottlesNum: number;
  storeType: StoreTypeIdEnum;
  viewDate: Date = new Date();
  activeDayIsOpen: boolean = false;
  view: CalendarView = CalendarView.Month;
  deals$: Observable<CalendarEvent<{ deals: Deals }>>;
  viewPeriod: ViewPeriod;
  duration;
  titlePrice: number;
  reservationDay: MonthViewDay = null;
  currentSelectedHours: any = {
    Hours: {
      value: null
    }
  };
  currentSelectedMinutes: any = {
    Minutes: {
      value: null
    }
  };
  hours: string[] = ['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23'];
  minutes: string[] = ['00', '30'];
  discounts: string[] = ['0']
  calendarEvents: CalendarEvent[] = [];
  store: ListingStore;
  storeSchedule: ListingSchedule;
  previousFocusTarget;
  storeId: string;
  rakadikaTime: RakadikaTime;
  fragment: string;
  reservationId: number;
  activeDay: Date;
  availability: boolean;
  monthViewDays: MonthViewDay[] = [];
  previousReservationDay: MonthViewDay<any>;
  plus_minus_clicked: boolean = false;
  scheduleDays: Days[]
  customPickerOptions;
  refresh: Subject<any> = new Subject();
  availiableTimes: boolean;
  
  @ViewChild('datetimePicker') private pickerDate: IonDatetime;
 

  clubsImages: string[] = [
    '../../../../assets/img/clubs/1.jpg',
    '../../../../assets/img/clubs/2.jpg',
    '../../../../assets/img/clubs/3.jpg',
    '../../../../assets/img/clubs/4.jpg',
    '../../../../assets/img/clubs/5.jpg',
    '../../../../assets/img/clubs/6.jpg',
    '../../../../assets/img/clubs/7.jpg',
    '../../../../assets/img/clubs/8.jpg',
  ];
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 4,
    speed: 400,
    direction: 'vertical'
  };

  reservation: Reservations
  currentReservedDay: Date;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private menuCtrl: MenuController,
    private storeStep2Service: StoreStep2Service,
    private pickerController: PickerController,
    private storeTabService: StoreTabService,
    private loadingCtrl: LoadingController,
    private router: Router
  ) { }



  ngOnInit() {

    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;

    // Thu Jul 01 2021 00:00:00 GMT+0300 (Eastern European Summer Time)


    this.route.paramMap.subscribe({
      next: (paramMap) => {


          if(!paramMap.has('id')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
             };
            this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
            return;
          }
                  
          if (!paramMap.has("storeId")) {
            
            const animations: NavigationOptions = {
              animation: leavingAnimation,
             };
            this.navCtrl.navigateBack("/home/reservations-tab", animations);
            return;
          }
          this.storeId = paramMap.get("storeId");
          this.reservationId = Number(paramMap.get("id"));

          // this.storage.get('reservationInfo').then(reservationInfo => {
          //   if(!reservationInfo) {
          //     const animations: NavigationOptions = {
          //       animation: leavingAnimation,
          //      };
          //     this.navCtrl.navigateBack("/home/reservations-tab", animations);
          //     return;
          //   }
          //   // this.reservationId = reservationInfo.reservationId;
          //   this.currentReservedDay = new Date(reservationInfo.currentReservedDay);
          //   this.peopleNum = reservationInfo.currentReservedPeople;
          //   this.bottlesNum = reservationInfo.currentReservedBottles;

          // });
      }
    });

  }

  ionViewWillEnter()
  {
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.menuCtrl.enable(false, 'm1');
    this.availiableTimes = true;    

    this.previousReservationDay = null;
    this.plus_minus_clicked = false;
    this.monthViewDays = [];
    
    let dat = new Date(Date.now());
    let itemDay = this.days.find(day => day.id === dat.getDay());
    this.currentDay = itemDay.id;

    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();

      this.storage.get('reservationInfo').then(reservationInfo => {
        if(!reservationInfo) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
          };
          this.navCtrl.navigateBack("/home/reservations-tab", animations);
          return;
        }
        // this.reservationId = reservationInfo.reservationId;
        this.currentReservedDay = new Date(reservationInfo.currentReservedDay);
        this.peopleNum = reservationInfo.currentReservedPeople;
        this.bottlesNum = reservationInfo.currentReservedBottles;

      }).then(() => {
        
        this.storeTabService.fetchStepStoreDetails(Number(this.storeId)).subscribe(store => { //same call with store.page.ts
          if(!store) {
            this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/'+ this.reservationId);
            // this.isLoading = false;
            this.loadingCtrl.dismiss();
            return;
          }
          this.store = store;
          this.storeType = this.store.storeType;
          this.storeSchedule = store.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentReservedDay.getDay());
          
          if(this.storeSchedule) {
            this.storeSchedule.dayTimes = [];
            this.titlePrice = this.storeSchedule.price;
          }
          
          this.scheduleDays = this.store.weeklySchedule.map(schedule => {
            let scheduleDay = this.days.find(day => day.id === schedule.day);
            return scheduleDay;
          });
      
          this.isLoading = false;
          this.loadingCtrl.dismiss();
        });
      });

    });
   
  }

  ngOnDestroy() {
    
  }


async showPicker() {
  if(this.reservationDay && this.reservationDay.inMonth) {
    let options: PickerOptions = {
      buttons: [
        {
          text: "Ακύρωση",
          role: 'cancel',
          handler: (resp) => {
            
            // this.rakadikaTime = null;
          }
        },
        {
          text:'ΟΚ',
          handler:(time:any) => {
            if(time.Hours?.value && time.Minutes?.value) {
              this.rakadikaTime = {
                hours: time.Hours.value,
                minutes: time.Minutes.value,
                discounts: time.Discounts.value
              }
            }

            console.log(this.rakadikaTime);
          }
        }
      ],
      columns:this.getPickerColumns(true)
    };
  
    let picker: HTMLIonPickerElement = await this.pickerController.create(options);
    picker.addEventListener('ionPickerColChange', async (event: any) => {
      console.log(event)
      const data = event.detail;
      const colSelectedIndex = data.selectedIndex;
      const colOptions = data.options;
  
      //take the value for the column with name: data.name
      const changeData: any = {};
      changeData[data.name] = {
        value: colOptions[colSelectedIndex].value
      };
      console.log(changeData);
      if(data.name === 'Hours') {
        this.currentSelectedHours[data.name] = changeData[data.name];
        console.log(this.currentSelectedHours);
      } else if (data.name === 'Minutes') {
        this.currentSelectedMinutes[data.name] = changeData[data.name];
        console.log(this.currentSelectedMinutes);
      }
  
  
  
      if(data.name !== 'Sorry') {
        const columns = this.getPickerColumns(false);
        picker.columns = columns;
      }
      
    })
    picker.present();
    // picker.dismiss().then(resp => {
    //   
    // })
  }

}

getPickerColumns(begin: boolean) {
  const pickerColumns: PickerColumn[] = [];
  let hours: PickerColumnOption[] = this.getHours();
  let minutes: PickerColumnOption[] = this.getMinutes(hours);
  let discounts: PickerColumnOption[] = this.getDiscounts();

  let selectedHoursIndex = 0;
  let selectedMinutesIndex = 0;

  selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
  selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);

  let filteredHours = this.storeSchedule.dayTimes.filter(times => times.hours === this.currentSelectedHours.Hours.value);

  //find the index to the minute value that do not appera in minutes array
  let index = minutes.findIndex(min => (filteredHours.find(filtered => min.value !== filtered.minutes)) );
  if(index > 0) {
    minutes[index].disabled = true;
  }


  this.storeSchedule.dayTimes.forEach(times => {
    if(times.hours === this.currentSelectedHours.Hours.value && times.minutes === this.currentSelectedMinutes.Minutes.value && times.discount !== '0') {
      discounts = [
        {
          text: '-'+times.discount+'%',
          value: times.discount,
          disabled: false
        }
      ]
    }
  });

  if(hours.length > 0 && minutes.length > 0 ) {
    pickerColumns.push({
      name: 'Hours',
      options: hours, // the array of values for the hours
      selectedIndex: selectedHoursIndex // the index to choose
    });
  
    pickerColumns.push({
      name: 'Minutes',
      options: minutes,
      selectedIndex: selectedMinutesIndex
    });
  
    pickerColumns.push({
      name: 'Discounts',
      options: discounts
    });
  } else {
    pickerColumns.push({
      name: 'Sorry',
      options: [{text:'Δεν υπάρχουν διαθέσιμες ώρες', value: null}],
      selectedIndex: 0
    })
  }

  return pickerColumns;
}


getHours() {
  let options: PickerColumnOption[] = [];
  const allowedHours = this.storeSchedule.dayTimes.map(times => times.hours).filter((value, index, self) => self.indexOf(value) === index);
  allowedHours.forEach(element => {
    options.push({
      text: element,
      value: element
    })
  });

  return options;
}

getMinutes(hours: PickerColumnOption[]) {
  let options = [];
  if(hours.length > 0) {
    this.minutes.forEach(element => {
      options.push({
        text: element,
        value: element
      })
    });
  }

  return options;
}

getDiscounts() {
  let options: PickerColumnOption[] = [];
  this.discounts.forEach(element => {
    options.push({
      text: element+'%',
      value: element,
      disabled: false,
    })
  });

  return options;
}

beforeMonthViewRender(renderEvent: CalendarMonthViewBeforeRenderEvent): void {
    this.duration = this.storeStep2Service.DURATION;
    if(!this.viewPeriod ) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];

      this.store.weeklySchedule.forEach((schedule: ListingSchedule) => {
        let scheduleDay = this.days.find(day => day.id === schedule.day);
        // 
        /**
         * Search for deals and show them with green circle
         */
        if(schedule.deals  && schedule.deals.length > 0) {
          
          let recurringEvent: RecurringEvent = {
            color: colors.green,
            title: 'Τα deals για σήμερα είναι ' + schedule.deals.length ,
            rrule: {
              freq: RRule.WEEKLY,
              byweekday: [scheduleDay.rruleDay]
            }
          }
  
          const timezoneOffset = renderEvent.period.start.getTimezoneOffset();
          const hoursOffset = String(
            Math.floor(Math.abs(timezoneOffset / 60))
          ).padStart(2, '0');
          const numberHoursOffset = parseInt(hoursOffset)

          const rule: RRule = new RRule({
            ...recurringEvent.rrule,
            dtstart: addHours(renderEvent.period.start, numberHoursOffset),
            until:  endOfDay(renderEvent.period.end)
          });
          
          const { title, color } = recurringEvent;
    
          rule.all().forEach((date) => {
            date.setHours(23,30); //wra apo to back end kai auti
            this.calendarEvents.push({
              title,
              color,
              start: date,
              id: 'deal'
            });
          });
        }

          /**
         * Search for lives-parties and show them with purple circle
         */

        if(schedule.hasEvent) {

          let recurringEvent: RecurringEvent = {
            color: colors.purple,
            title: 'Έχουμε Party',
            rrule: {
              freq: RRule.WEEKLY,
              byweekday: [scheduleDay.rruleDay]
            }
          }

          const timezoneOffset = renderEvent.period.start.getTimezoneOffset();
          const hoursOffset = String(
            Math.floor(Math.abs(timezoneOffset / 60))
          ).padStart(2, '0');
          const numberHoursOffset = parseInt(hoursOffset)

          const rule: RRule = new RRule({
            ...recurringEvent.rrule,
            dtstart: addHours(renderEvent.period.start, numberHoursOffset),
            until:  endOfDay(renderEvent.period.end)
          });

          const { title, color } = recurringEvent;


          rule.all().forEach((date) => {
            this.calendarEvents.push({
              title,
              color,
              start: date,
              id: 'party'
            });
          });


        }


      })

      this.cdr.detectChanges();
    }


    renderEvent.body.forEach((day) => {
      day.date.setHours(6); //mou to gyrizei to back-end me autin tin wra kai to ebala kai egw
      if (!this.plus_minus_clicked) {
        const dayOfMonth = day.date.getDay();
        const openDay = this.scheduleDays.find(day => day.id === dayOfMonth);
        const dateFrom: Date = new Date(Date.now());

        if(openDay && ( dateFrom.getTime() <= day.date.getTime() || 
        (
          dateFrom.getUTCDate() === day.date.getUTCDate() && 
          dateFrom.getUTCMonth() + 1 === day.date.getUTCMonth() + 1 && 
          dateFrom.getUTCFullYear() === day.date.getUTCFullYear()
        ) )) {
          day.inMonth = true;
          // Should be selected the day from the edit reservation
          if(
            day.date.getUTCDate() === this.currentReservedDay.getUTCDate() && 
            day.date.getUTCMonth() + 1 === this.currentReservedDay.getUTCMonth() + 1 && 
            day.date.getUTCFullYear() === this.currentReservedDay.getUTCFullYear()
          ) {
            this.previousReservationDay = day;
            this.reservationDay = day;
            
            day.cssClass = 'selected-day-of-month';
            this.chechAvailability('selected-edit');
          }
        } else {
          day.inMonth = false;
        }
        if((this.monthViewDays.length < renderEvent.body.length)) {
          if(!day?.cssClass) {
            day.cssClass = undefined;
          }
          this.monthViewDays.push(day);
        }
      } else {
        let cDate = day.date;
        let cMonth = cDate.getUTCMonth() + 1;
        let cDay = cDate.getUTCDate();
        let cYear = cDate.getUTCFullYear();
        
        // this.monthViewDays.forEach(monthDay => {
        //   if(cDate.getUTCDate() === monthDay.date.getUTCDate()) { 
        //     let nDate = monthDay.date;
        //     let nMonth = nDate.getUTCMonth() + 1;
        //     let nDay = nDate.getUTCDate();
        //     let nYear = nDate.getUTCFullYear();

        //     //pass the new inMonth (can you select it or not) and the css class for selected day
        //     if(nMonth === cMonth && nDay === cDay && nYear === cYear) {
        //       day.inMonth = monthDay.inMonth;
        //       day.cssClass = monthDay.cssClass; //to vazei alla meta den vgainei giati pernaei mesa sto calendar
        //     }
            
        //   }
        // });

        const monethViewDay = this.monthViewDays.find(
          monthDay => cDay === monthDay.date.getUTCDate() && 
          cMonth === (monthDay.date.getUTCMonth() + 1) && 
          cYear === monthDay.date.getUTCFullYear()
          );
        day.inMonth = monethViewDay.inMonth;
        day.cssClass = monethViewDay.cssClass;
      }
    });
}

minusClick(minusName: string) {
  if(minusName === Counters.MinusPeople) {
    if(this.peopleNum > 0) {
      // if the scedule has been identified then the minimum people is 1
      if( this.peopleNum === 1 && this.storeSchedule){
        this.peopleNum = 1;
      } else {
        this.peopleNum--;
      }

      this.chechAvailability('minus');
      
      if(this.storeSchedule && (this.peopleNum % this.storeSchedule.person === 0)) {
        const tempBottleNum = Math.floor(this.peopleNum/this.storeSchedule.person);
        this.bottlesNum = tempBottleNum === 0 ? 1 : tempBottleNum;
      }
    }
  } else {
    if(this.bottlesNum > 0) {
        // if the scedule has been identified then the minimum bottle is 1
      if(this.bottlesNum === 1 && this.storeSchedule) {
        this.bottlesNum = 1;
      } else {
        this.bottlesNum--;
      }
      
      //if reduce the bottles and the people number is more, then make the people number the apporpiate for these bottles
      if( this.storeSchedule && ((this.bottlesNum*this.storeSchedule.person) < this.peopleNum) ) {
        this.peopleNum = this.bottlesNum*this.storeSchedule.person;
      }
    }
  }
}

plusClick(plusName: string) {
  //people number is restricted to 5 times the person per bottles
  if(plusName === Counters.PlusPeople) {
    if(this.storeSchedule && this.peopleNum < 5*this.storeSchedule.person) {
      this.peopleNum++;

      this.chechAvailability('plus');

      // if is 1 person more that the capcity then take the right amount of bottles for this number
      if(this.storeSchedule && (this.peopleNum % this.storeSchedule.person === 1)) {
        this.bottlesNum = Math.ceil(this.peopleNum/this.storeSchedule.person);
      }
    } else if(!this.storeSchedule){
      this.peopleNum++;
    }
    

  } else if(plusName === Counters.PlusBottle){
    this.bottlesNum++;
  }

//diathesimotita kathe fora pou prosthetei 
}

chechAvailability(from: string) {
  const dateFrom: Date = new Date(Date.now());
  const dateTo: Date = addWeeks(endOfWeek(dateFrom) , 3.6);
  this.storeStep2Service.fetchPeopleAvailability(Number(this.storeId), dateFrom, dateTo, this.peopleNum, this.storeType).subscribe(availabilityDays => {

    if(this.storeType !== StoreTypeIdEnum.rakadika) {
      this.monthViewDays.forEach(monthViewDay => {
        let mDate = monthViewDay.date;
        let mMonth = mDate.getUTCMonth() + 1;
        let mDay = mDate.getUTCDate();
        let mYear = mDate.getUTCFullYear();
        let tfind: Availability = availabilityDays.find(availabilityDay => {
          if(mDate.getUTCDate() === availabilityDay.date.getUTCDate()) {
            let aDate = availabilityDay.date;
            let aMonth = aDate.getUTCMonth() + 1;
            let aDay = aDate.getUTCDate();
            let aYear = aDate.getUTCFullYear();
            if(mMonth === aMonth && mDay === aDay && mYear === aYear) {
              return true;
            }
            return false;
          }
        });
        
        const dayOfMonth = monthViewDay.date.getDay();
        let openDay = this.scheduleDays.find(day => day.id === dayOfMonth);
        if(tfind) {
          if(openDay) {
            monthViewDay.inMonth = tfind.availability;
          } else {
            monthViewDay.inMonth = false;
          }
        } else {
          monthViewDay.inMonth = false;
        }
        return monthViewDay;
      });
    }

    this.plus_minus_clicked = true;

    // if the day that is selected is not the same then change the ui and appear the new selected day
    if(this.previousReservationDay && this.previousReservationDay.date.getTime() !== this.reservationDay.date.getTime()) {
      const index = this.monthViewDays.findIndex( monthDay => monthDay.date.getTime() === this.previousReservationDay.date.getTime());
      this.monthViewDays[index].cssClass = undefined;
      
    }
    
    this.previousReservationDay = this.reservationDay;

    if(this.reservationDay) {
      const rDate = this.reservationDay.date;
      const rMonth = rDate.getUTCMonth() + 1;
      const rDay = rDate.getUTCDate();
      const rYear = rDate.getUTCFullYear();

      if(this.storeType === StoreTypeIdEnum.rakadika) {

        // we should refresh the day times with the new ones for the selected day schedule
        // find the date that is the same with the selected day now (reservationDay)
        let avDay = availabilityDays.find(availabilityDay => {
          let aDate = availabilityDay.date;
          let aMonth = aDate.getUTCMonth() + 1;
          let aDay = aDate.getUTCDate();
          let aYear = aDate.getUTCFullYear();
          if(rMonth === aMonth && rDay === aDay && rYear === aYear) {
            return true;
          }
          return false;
        });

        // ---- Mporei na ginei kai sto back end auto ---- //
        const nowDate = new Date(Date.now());
        const nowHours = nowDate.getHours();
        const nowMinutes = nowDate.getMinutes();
        const nowDay = nowDate.getUTCDate();
        const nowMonth = nowDate.getUTCMonth() + 1;
        const nowYear = nowDate.getUTCFullYear();


        let daytimesNow: DayTimes[] = [];
        
        if(avDay) {
          // Check for the time, if the date is today. So you cannot do reservation if the time has passed
          if(rMonth === nowMonth && rDay === nowDay && rYear === nowYear) {
            daytimesNow = avDay.dayTimes.filter(daytime => {
              if(Number(daytime.hours) === nowHours ) {
                if(nowMinutes >= 0 && nowMinutes <= 30 && nowMinutes <= Number(daytime.minutes)) {
                  return true;
                }  
                return false;
              } else if(Number(daytime.hours) > nowHours) {
                return true;
              }
            });
          } else {
            // It is not today , so take all the available dayTimes
            daytimesNow = avDay.dayTimes;
          }

        }

        // ---- Mporei na ginei kai sto back end auto ---- //
        // if the store has available times
        this.availiableTimes = daytimesNow.length <= 0 ? false : true;

        this.storeSchedule.dayTimes = daytimesNow;
        // New times now. So the hours and minutes that are available maybe have changed. 
        // We should set it to null, so the user open and select the new ones
        this.rakadikaTime = null;

        //if has availiable times
        if(this.availiableTimes) {
          //Take the first possible time for reservation for this rakomeladiko
          this.currentSelectedHours = {
            Hours: {
              //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
              value: this.storeSchedule.dayTimes[0].hours
            }
          };

          this.currentSelectedMinutes = {
            Minutes: {
              value: this.storeSchedule.dayTimes[0].minutes
            }
          }
        }
        
      }

      //refresh the selected reservation day in calendar days 
        const reservationDayIndex = this.monthViewDays.findIndex( monthDay => monthDay.date.getTime() === this.reservationDay.date.getTime());
        this.monthViewDays[reservationDayIndex].cssClass = this.monthViewDays[reservationDayIndex].inMonth ? 'selected-day-of-month' : undefined; 
        this.reservationDay.cssClass = this.monthViewDays[reservationDayIndex].inMonth ? 'selected-day-of-month' : undefined; 
    }

    this.refresh.next();


    // if(!availability) {
      // this.storeStep2Service.availabilityToast();
    // }
  });
}

  selectedDay(selected) {
    console.log(selected.sourceEvent.currentTarget.classList)
    
    if(selected.day.inMonth) {
      this.reservationDay = selected.day;
      
      if(this.previousReservationDay) {
        
        this.previousReservationDay.cssClass = undefined;
      }
      // set the target's day border and background because is selected
      this.reservationDay.cssClass = 'selected-day-of-month';
      // this.previousReservationDay = this.reservationDay;
      

      //diathesimotita kathe fora pou epilegei imera an exei valei idi atoma 
      this.storeSchedule = this.store.weeklySchedule.find(storeSchedule => storeSchedule.day === selected.day.day);

      if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
        if(this.bottlesNum === 0) {
          this.bottlesNum = 1;
        } else {
          
        }
        if(this.peopleNum === 0) {
          //  this.peopleNum = 1;
          this.plusClick(Counters.PlusPeople);
        } else {
          if((this.bottlesNum*this.storeSchedule.person) < this.peopleNum) {
            this.bottlesNum = Math.ceil(this.peopleNum/this.storeSchedule.person);
          }
          this.chechAvailability('select');
        }
      } else if (this.storeType === StoreTypeIdEnum.rakadika) {
        this.availiableTimes = true;
        this.rakadikaTime = null;
        if(this.peopleNum === 0) {
          // this.peopleNum = 1;
          this.plusClick(Counters.PlusPeople);
        } else {
          this.chechAvailability('select2');
        }
      }

    } else {

    }
    
  }



  eventClicked(event: CalendarEvent<any>): void {
    if(event.id === 'deal') {
      const eventDay = event.start.getDay();
      const schedule = this.store.weeklySchedule.find(storeSchedule => storeSchedule.day === eventDay);
      const findDay = this.days.find(day => day.id === eventDay);
      
      this.modalCtrl.create({
        component: DealModalPage,
        componentProps: {
          deals: schedule.deals,
          eventName: schedule.eventName,
          hasEvent: schedule.hasEvent,
          storeType: this.store.storeType,
          findDay: findDay,
          open: true
        },
        cssClass: 'store-deal-modal'
      }).then((modalEl: HTMLIonModalElement) => {
        modalEl.present();
        modalEl.onWillDismiss().then(data => {
          if(data.data.open) {
            const deal: DealModal = {
              dealId: data.data.deal.id,
              findDay: findDay,
              name: this.store.name,
              address: this.store.address,
              date: new Date(event.start),
              storeType: this.store.storeType
            }
            this.storage.set('dealModal', deal).then(resp => {
              const animations: NavigationOptions = {
                animation: enter_leavingAnimation,
                relativeTo: this.route,
                queryParamsHandling: 'preserve',
               };
               const url = this.router.url.replace('store-step2', 'store-step-deals')

              this.navCtrl.navigateForward(['/', 'home', 'tabs','reservations-tab', 'reservation', this.reservationId, 'editStore', this.store.id, 'store-step-deals'], animations);
            });
          }
        });
      });
    }

  }

  continueStep3() {


    let preReservationDetails: ReservationDetails ;

    if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
      preReservationDetails = {
        id: this.store.id,
        name: this.store.name,
        storeType: this.store.storeType,
        address: this.store.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeSchedule.price,
        bottles: this.bottlesNum,
        dealInfo: null
      };
    } else if(this.storeType === StoreTypeIdEnum.rakadika) {
      preReservationDetails = {
        id: this.store.id,
        name: this.store.name,
        storeType: this.store.storeType,
        address: this.store.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeSchedule.price,
        rakadikaTime: this.rakadikaTime,
        dealInfo: null
      };
    }

    this.storage.set('preReservationDetails', preReservationDetails).then(() => {
      this.storage.remove('reservation')
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation
       }
       

      const url = this.router.url.replace('store-step2', 'store-step3')
      this.navCtrl.navigateForward(url, animations);
    })
    
  }

  back() {
    
    const animations: NavigationOptions = { 
      animation: leavingAnimation,
      queryParamsHandling: 'preserve'
    }
    this.navCtrl.navigateBack(['/', 'home', 'tabs','reservations-tab', 'reservation', this.reservationId], animations);
    this.storage.remove('reservationInfo');
  }



}
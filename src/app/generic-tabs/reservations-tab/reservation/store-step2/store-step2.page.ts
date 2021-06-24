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
import { Observable } from 'rxjs';
import { Deals } from 'src/app/shared/models/deals.model';
import { StoreStep2Service } from './store-step2.service';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { CalendarMonthCellComponent } from 'angular-calendar/modules/month/calendar-month-cell.component';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { DealModalPage } from 'src/app/listing/stores-tab/store/deal-modal/deal-modal.page';
import { StoreTabService } from 'src/app/listing/stores-tab/store-tab.service';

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

function getTimezoneOffsetString(date: Date): string {
  const timezoneOffset = date.getTimezoneOffset();
  const hoursOffset = String(
    Math.floor(Math.abs(timezoneOffset / 60))
  ).padStart(2, '0');
  const minutesOffset = String(Math.abs(timezoneOffset % 60)).padEnd(2, '0');
  const direction = timezoneOffset > 0 ? '-' : '+';
  return `T00:00:00${direction}${hoursOffset}:${minutesOffset}`;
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
  currentSelectedHours: any = {};
  currentSelectedMinutes: any = {};
  hours: string[] = ['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23'];
  minutes: string[] = ['00', '30'];
  discounts: string[] = ['0']
  calendarEvents: CalendarEvent[] = [];
  storeWithTimes;
  storeWithTimesSchedule;
  previousFocusTarget;
  storeId: string;
  rakadikaTime: RakadikaTime;
  fragment: string;
  reservationId: number;
  
  @ViewChild('datetimePicker') private pickerDate: IonDatetime;
  customPickerOptions;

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
    // this.fetchEvents();

    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    let dat = new Date(Date.now());
    let itemDay = this.days.find(day => day.id === dat.getDay());
    this.currentDay = itemDay.id;

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType;
    })

    



    // this.storage.get('storeDetails').then(storeDetails => {
    //   if(!storeDetails) {
    //     debugger;
    //     this.navCtrl.navigateBack('/listing/tabs/stores-tab/store/'+ this.storeId);
    //     return;
    //   }
    //   this.storeDetails = storeDetails;
    //   this.schedule = storeDetails.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentDay);
    //   // debugger;
    //   // if(this.schedule) {
    //   //   this.titlePrice = this.schedule.price;
    //   // }
    //   this.isLoading = false;
    // });

    // this.route.fragment.subscribe(fragment => {
    //   console.log(fragment)
    //   this.fragment = fragment;
    //   this.storage.get('reservationId').then(reservationId => {
    //     this.reservationId = reservationId;
    //   })
    //   debugger;
    // })

    this.route.paramMap.subscribe({
      next: (paramMap) => {

        this.loadingCtrl
        .create({ keyboardClose: true })
        .then(loadingel => {
          loadingel.present();
                  //
        if (!paramMap.has("storeId")) {
          debugger;
          this.navCtrl.navigateBack("/reservations-tab");
          return;
        }

        this.storage.get('reservationId').then(reservationId => {
          this.reservationId = reservationId;
        })
        
        this.storeId = paramMap.get("storeId");
        this.storeTabService.fetchStepStoreDetails(Number(this.storeId)).subscribe(store => { //same call with store.page.ts
          if(!store) {
            debugger;
            this.navCtrl.navigateBack('/reservations-tab/reservation/'+ this.reservationId);
            // this.isLoading = false;
            this.loadingCtrl.dismiss();
            return;
          }
          this.storeWithTimes = store;
          this.storeWithTimesSchedule = store.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentDay);
          if(this.storeWithTimesSchedule) {
            // debugger;
            this.titlePrice = this.storeWithTimesSchedule.price;
          }
          this.isLoading = false;
          debugger;
          this.loadingCtrl.dismiss();
        })
        })
    

      }
    })




    

  }

  ionViewWillEnter()
  {

    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
   this.menuCtrl.enable(false, 'm1');
   
  //  this.menuCtrl.isEnabled('m1').then(resp => {
  //   console.log(resp)
  //   debugger;
  //  })

    // this.pickerDate.value= new Date(Date.now()).toISOString()
   
  }

  ngOnDestroy() {
    debugger;
  }


  writeValue(value) { 
    // "2021-05-18T21:30:37.019+03:00
    // console.log('Picked', value);
    let date = new Date(value);
    let time = date.toLocaleTimeString();
}



async showPicker() {
  if(this.reservationDay && this.reservationDay.inMonth) {
    let options: PickerOptions = {
      buttons: [
        {
          text: "Ακύρωση",
          role: 'cancel',
          handler: (resp) => {
            debugger;
            // this.rakadikaTime = null;
          }
        },
        {
          text:'ΟΚ',
          handler:(time:any) => {
            this.rakadikaTime = {
              hours: time.Hours.value,
              minutes: time.Minutes.value,
              discounts: time.Discounts.value
            }
            console.log(this.rakadikaTime);
          }
        }
      ],
      columns:this.getPickerColumns(true)
    //   [{
    //     name:'Hours',
    //     options:this.getHours()
    //   },
    //   {
    //     name:'Minutes',
    //     options:this.getMinutes()
    //   },
    //   {
    //     name:'Discounts',
    //     options:this.getDiscounts()
    //   },
    // ]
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
  
  
  
      const columns = this.getPickerColumns(false);
      picker.columns = columns;
      debugger;
    })
    picker.present();
    // picker.dismiss().then(resp => {
    //   debugger;
    // })
  }

}

getPickerColumns(begin: boolean) {
  const pickerColumns: PickerColumn[] = [];
  let hours: PickerColumnOption[] = this.getHours();
  let minutes: PickerColumnOption[] = this.getMinutes();
  let discounts: PickerColumnOption[] = this.getDiscounts();

  let selectedHoursIndex = 0;
  let selectedMinutesIndex = 0;

  // if(begin) {
  //   // discounts = discounts.slice(0,1);
  //   selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
  //   selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);
  //   this.storeWithTimesSchedule.times.forEach(times => {
  //     if(times.hours === this.currentSelectedHours.Hours.value && times.minutes === this.currentSelectedMinutes.Minutes.value && times.discount !== '0') {
  //       discounts = [
  //         {
  //           text: '-'+times.discount+'%',
  //           value: times.discount,
  //           disabled: false
  //         }
  //       ]
  //     }
  //   });
  // } else {
  //   //thelwsi sindiasmo wra leptwn gia na vriskei an yparxei discount kai na to emfanizei. den emfanizei swsta ta minutes
  //   // epish allazei tiw ra otan thn epilegeis. 

  // }

  selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
  selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);
  this.storeWithTimesSchedule.times.forEach(times => {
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


  pickerColumns.push({
    name: 'Hours',
    options: hours, // the array of values for the hours
    selectedIndex: selectedHoursIndex // the index to choose
  })

  pickerColumns.push({
    name: 'Minutes',
    options: minutes,
    selectedIndex: selectedMinutesIndex
  })

  pickerColumns.push({
    name: 'Discounts',
    options: discounts
  })
  return pickerColumns;
}


getHours() {
  let options = [];
  this.hours.forEach(element => {
    options.push({
      text: element,
      value: element
    })
  });

  return options;
}

getMinutes() {
  let options = [];
  this.minutes.forEach(element => {
    options.push({
      text: element,
      value: element
    })
  });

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
    this.storeStep2Service.getPeriodFromAdmin().subscribe(duration => {
      this.duration = duration;
      // if(duration === 'month') {
      //   renderEvent.period. addMonths(this.viewDate, 1);
      // }
      if(!this.viewPeriod ) {
        console.log(this.duration)
        // debugger;
        this.viewPeriod = renderEvent.period;
        this.calendarEvents = [];
  
        this.storeWithTimes.weeklySchedule.forEach((schedule: ListingSchedule) => {
          let scheduleDay = this.days.find(day => day.id === schedule.day);
          // debugger;
          /**
           * Search for deals and show them with green circle
           */
          if(schedule.deals) {
            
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
    
        // recurringEvents.forEach((event) => {
        //   const rule: RRule = new RRule({
        //     ...event.rrule,
        //     dtstart: addHours(renderEvent.period.start, 3),//new Date(Date.UTC(2021, 3, 18, 12, 0, 1)) douleuei swsta
        //     until:  endOfDay(renderEvent.period.end),
        //     tzid: 'Europe/Athens'
        //   });
        //   const { title, color } = event;
          
        //   rule.all().forEach((date) => {
        //     debugger;
        //     this.calendarEvents.push({
        //       title,
        //       color,
        //       start: date,
        //     });
        //   });
    
        // });

        this.cdr.detectChanges();
      }
      const scheduleDays = this.storeWithTimes.weeklySchedule.map(schedule => {
        let scheduleDay = this.days.find(day => day.id === schedule.day);
        return scheduleDay;
      });
  
  
      renderEvent.body.forEach((day) => {
        const dayOfMonth = day.date.getDay();
        let openDay = scheduleDays.find(day => day.id === dayOfMonth);
        if(openDay) {
          day.inMonth = true;
        } else {
          day.inMonth = false;
        }
  
      });
    })



    
  }

  minusClick(minusName: string) {
    if(minusName === Counters.MinusPeople) {
      if(this.peopleNum > 0) {
        // if the scedule has been identified then the minimum people is 1
        if( this.peopleNum === 1 && this.storeWithTimesSchedule){
          this.peopleNum = 1;
        } else {
          this.peopleNum--;
        }
        
        if(this.storeWithTimesSchedule && (this.peopleNum % this.storeWithTimesSchedule.person === 0)) {
          // const tempBottleNum = Math.floor(this.peopleNum/this.schedule.person);
          // this.bottlesNum = tempBottleNum === 0 ? 1 : tempBottleNum;
        }
      }
    } else {
      if(this.bottlesNum > 0) {
         // if the scedule has been identified then the minimum bottle is 1
        if(this.bottlesNum === 1 && this.storeWithTimesSchedule) {
          this.bottlesNum = 1;
        } else {
          this.bottlesNum--;
        }
        
        //if reduce the bottles and the people number is more, then make the people number the apporpiate for these bottles
        if( this.storeWithTimesSchedule && ((this.bottlesNum*this.storeWithTimesSchedule.person) < this.peopleNum) ) {
          this.peopleNum = this.bottlesNum*this.storeWithTimesSchedule.person;
        }
      }
    }
  //diathesimotita kathe fora pou afairei 

  }

  plusClick(plusName: string) {
    //people number is restricted to 5 times the person per bottles
    if(plusName === Counters.PlusPeople) {
      if(this.storeWithTimesSchedule && this.peopleNum < 5*this.storeWithTimesSchedule.person) {
        this.peopleNum++;
              // if is 1 person more that the capcity then take the right amount of bottles for this number
        if(this.storeWithTimesSchedule && (this.peopleNum % this.storeWithTimesSchedule.person === 1)) {
          this.bottlesNum = Math.ceil(this.peopleNum/this.storeWithTimesSchedule.person);
        }
      } else if(!this.storeWithTimesSchedule){
        this.peopleNum++;
      }
     

    } else if(plusName === Counters.PlusBottle){
      this.bottlesNum++;
    }

  //diathesimotita kathe fora pou prosthetei 
  }

  selectedDay(selected) {
    console.log(selected.sourceEvent.currentTarget.classList)
    
    if(selected.day.inMonth) {
      this.reservationDay = selected.day;
      // set the target's day border and background because is selected
      this.previousFocusTarget?.classList.remove('monthTest3')
      selected.sourceEvent.currentTarget.classList.add('monthTest3')
      this.previousFocusTarget = selected.sourceEvent.currentTarget

      //diathesimotita kathe fora pou epilegei imera an exei valei idi atoma 
      this.storeWithTimesSchedule = this.storeWithTimes.weeklySchedule.find(storeSchedule => storeSchedule.day === selected.day.day);

      if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
        if(this.bottlesNum === 0) {
          this.bottlesNum = 1;
        } else {
          
        }
        if(this.peopleNum === 0) {
           this.peopleNum = 1;
        } else {
          if((this.bottlesNum*this.storeWithTimesSchedule.person) < this.peopleNum) {
            this.bottlesNum = Math.ceil(this.peopleNum/this.storeWithTimesSchedule.person);
          }
        }
      } else if (this.storeType === StoreTypeIdEnum.rakadika) {

        if(this.peopleNum === 0) {
          this.peopleNum = 1;
        }

        //Take the first possible time for reservation for this rakomeladiko
        this.currentSelectedHours = {
          Hours: {
            //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
            value: this.storeWithTimesSchedule.times[0].hours
          }
        };

        this.currentSelectedMinutes = {
          Minutes: {
            value: this.storeWithTimesSchedule.times[0].minutes
          }
        }
      }

    } else {
      // this.schedule = null;
      // this.rakadikaTime = null;
    }
    
  }

  back() {
    debugger;
    // if(this.reservationId && this.fragment) {
    //   if(this.fragment === 'reservation-page-listing') {
    //     this.navCtrl.navigateBack(['/', 'listing', 'tabs','reservations-tab', 'reservation', this.reservationId])
    //     // this.navCtrl.navigateBack('/listing/tabs/reservations-tab/reservation/'+ this.reservationId)
    //     this.storage.remove('reservationId');
        
    //   } else if(this.fragment && this.fragment === 'reservation-page-home') {
    //     this.navCtrl.navigateBack(['/', 'home', 'tabs','reservations-tab', 'reservation', this.reservationId]);
    //     this.storage.remove('reservationId');
    //   }
    // }

  }


  eventClicked(event: CalendarEvent<any>): void {
    if(event.id === 'deal') {
      const eventDay = event.start.getDay();
      const schedule = this.storeWithTimes.weeklySchedule.find(storeSchedule => storeSchedule.day === eventDay);
      const findDay = this.days.find(day => day.id === eventDay);
      debugger;
      this.modalCtrl.create({
        component: DealModalPage,
        componentProps: {
          deals: schedule.deals,
          eventName: schedule.eventName,
          hasEvent: schedule.hasEvent,
          storeType: this.storeType,
          findDay: findDay
        },
        cssClass: 'store-deal-modal'
      }).then((modalEl: HTMLIonModalElement) => {
        modalEl.present();
      });
    }

  }

  continueStep3() {


    let preReservationDetails: ReservationDetails ;

    if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
      preReservationDetails = {
        id: this.storeWithTimes.id,
        name: this.storeWithTimes.name,
        storeType: this.storeWithTimes.storeType,
        address: this.storeWithTimes.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeWithTimesSchedule.price,
        bottles: this.bottlesNum,
      };
    } else if(this.storeType === StoreTypeIdEnum.rakadika) {
      preReservationDetails = {
        id: this.storeWithTimes.id,
        name: this.storeWithTimes.name,
        storeType: this.storeWithTimes.storeType,
        address: this.storeWithTimes.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeWithTimesSchedule.price,
        rakadikaTime: this.rakadikaTime
      };
    }

    this.storage.set('preReservationDetails', preReservationDetails).then(() => {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation,
        relativeTo: this.route
       }
       
       const url = this.router.url.substring(0, this.router.url.length-1)
       debugger;
      this.navCtrl.navigateForward([url + '3'], animations);
      this.resetAfterNavigate();
    })
    
  }

  resetAfterNavigate() {

  }


}
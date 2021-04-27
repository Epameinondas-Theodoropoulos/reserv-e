import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, Renderer2, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ModalController, MenuController, PickerController, IonDatetime } from '@ionic/angular';
import { ignoreElements, map } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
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
import { GetMonthViewArgs, MonthView } from 'calendar-utils';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DealModalPage } from '../deal-modal/deal-modal.page';
import { Deals } from 'src/app/shared/models/deals.model';
import { StoreStep2Service } from './store-step2.service';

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

interface Film {
  id: number;
  title: string;
  release_date: string;
}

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
    debugger;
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
export class StoreStep2Page implements OnInit {

  storeDetails: Store;
  isLoading: boolean;
  dayMinimum: MinimumReservation;
  days: Days[]= []; 
  currentDay: string;
  schedule: Schedule;
  peopleNum: number;
  bottlesNum: number;
  storeType: string;
  viewDate: Date = new Date();
  activeDayIsOpen: boolean = false;
  view: CalendarView = CalendarView.Month;
  events$: Observable<CalendarEvent<{ film: Film }>[]>;
  deals$: Observable<CalendarEvent<{ deals: Deals }>>;
  viewPeriod: ViewPeriod;
  duration;
  
  @ViewChild('datetimePicker', { read: ElementRef, static: false}) private pickerDate: IonDatetime;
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
    private authService: AuthService,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private menuCtrl: MenuController,
    private storeStep2Service: StoreStep2Service,
    private picker: PickerController
  ) { }

  writeValue(value: any) { 
    // console.log('Picked', value);
    console.log(this.pickerDate)
    debugger;
}

  ngOnInit() {

    // this.picker.create({
    //   columns: ,
    //   buttons: [
    //     {
    //       text: 'Save',
    //       handler: () => console.log('Clicked Save!')
    //     }
    //   ]
    // })
    this.customPickerOptions = {
      columns: [{
        name: 'Mycolumn',
        options: [
          {
            text: 'my1',
            value: 1
          },
          {
            text: 'my2',
            value: 2
          },
          {
            text: 'my3',
            value: 3
          },
          {
            text: 'my4',
            value: 4
          },
        ]
      }],
      buttons: [{
        text: 'Save',
        handler: () => console.log('Clicked Save!')
      }, {
        text: 'Log',
        handler: () => {
          console.log('Clicked Log. Do not Dismiss.');
          return false;
        }
      }]
    }
    // debugger;
    // this.fetchEvents();
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.days = this.storesService.days;
    let dat = new Date(Date.now());

    let itemDay = this.days.find(day => day.number === dat.getDay());
    this.currentDay = itemDay.id;
    this.storage.get('storeDetails').then(storeDetails => {
      this.storeDetails = storeDetails;
      this.schedule = storeDetails.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentDay);

      
      
      this.isLoading = false;
    });

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType;
    })
    

  }

  ionViewWillEnter()
  {
    // debugger;
  //  this.menuCtrl.enable(false, 'm1');
   
  //  this.menuCtrl.isEnabled('m1').then(resp => {
  //   console.log(resp)
  //   debugger;
  //  })


   
  }


  calendarEvents: CalendarEvent[] = [];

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
  
        this.storeDetails.weeklySchedule.forEach(schedule => {
          let scheduleDay = this.days.find(day => day.id === schedule.day);
  
          if(schedule.deals) {
            
            let recurringEvent: RecurringEvent = {
              color: colors.green,
              title: 'Τα deals για σήμερα είναι ' + schedule.deals.length ,
              rrule: {
                freq: RRule.WEEKLY,
                byweekday: [scheduleDay.rruleDay]
              }
            }
    
            const rule: RRule = new RRule({
              ...recurringEvent.rrule,
              dtstart: addHours(renderEvent.period.start, 3),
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
  
          if(schedule.parties_lives) {
  
            let recurringEvent: RecurringEvent = {
              color: colors.purple,
              title: 'Έχουμε Party',
              rrule: {
                freq: RRule.WEEKLY,
                byweekday: [scheduleDay.rruleDay]
              }
            }
  
            const rule: RRule = new RRule({
              ...recurringEvent.rrule,
              dtstart: addHours(renderEvent.period.start, 3),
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
      const scheduleDays = this.storeDetails.weeklySchedule.map(schedule => {
        let scheduleDay = this.days.find(day => day.id === schedule.day);
        return scheduleDay;
      });
  
  
      renderEvent.body.forEach((day) => {
        const dayOfMonth = day.date.getDay();
        let openDay = scheduleDays.find(day => day.number === dayOfMonth);
        if(openDay) {
          day.inMonth = true;
        } else {
          day.inMonth = false;
        }
  
      });
    })



    
  }

  minusClick(minusName: string) {
    if(minusName === 'minusPeople') {
      if(this.peopleNum > 0) {
        this.peopleNum--;
      }
    } else {
      if(this.bottlesNum > 0) {
        this.bottlesNum--;
      }
    }
  }

  plusClick(plusName: string) {
    if(plusName === 'plusPeople') {
      this.peopleNum++;
    } else {
      this.bottlesNum++;
    }
  }

  deleteStoreDetails() {
    this.storage.remove('storeDetails');
  }


  fetchEvents(): void {
    const getStart: any = {
      month: startOfWeek,
    }[this.view];

    let nextMonth = addMonths(this.viewDate, 1);
    const getEnd: any = {
      month: endOfWeek(nextMonth)//addWeeks(endOfWeek(this.viewDate) , 4),
    }[this.view];
    //  debugger;
    console.log(getStart(this.viewDate))
    console.log('-----------------------------------')
    
    console.log(getEnd)
    console.log('-----------------------------------')
    // debugger;
    const params = new HttpParams()
      .set(
        'primary_release_date.gte',
        format(getStart(this.viewDate), 'yyyy-MM-dd')
      )
      .set(
        'primary_release_date.lte',
        format(getEnd, 'yyyy-MM-dd')
      )
      .set('api_key', '0ec33936a68018857d727958dca1424f');

    this.events$ = this.http
      .get('https://api.themoviedb.org/3/discover/movie', { params })
      .pipe(
        map(({ results }: { results: Film[] }) => {
          return results.map((film: Film) => {
            // debugger;
            return {
              title: film.title,
              start: new Date(
                film.release_date + getTimezoneOffsetString(this.viewDate)
              ),
              color: colors.yellow,
              allDay: true,
              meta: {
                film,
              },
            };
          });
        })
      );
  }


  dayClicked({
    date,
    events,
  }: {
    date: Date;
    events: CalendarEvent<{ film: Film }>[];
  }): void {
    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
        this.viewDate = date;
      }
    }
  }

  eventClicked(event: CalendarEvent<any>): void {
    if(event.id === 'deal') {
      const eventDay = event.start.getDay();
      const schedule = this.storeDetails.weeklySchedule.find(storeSchedule =>  parseInt(storeSchedule.day) === eventDay);
      const findDay = this.days.find(day => parseInt(day.id) === eventDay);
      
      this.modalCtrl.create({
        component: DealModalPage,
        componentProps: {
          deals: schedule.deals,
          partiesLives: schedule.parties_lives,
          findDay: findDay
        },
        cssClass: 'store-deal-modal'
      }).then((modalEl: HTMLIonModalElement) => {
        modalEl.present();
      });
    }

  }



  continueStep3() {

  }


}
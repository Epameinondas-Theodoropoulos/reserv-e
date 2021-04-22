import { ChangeDetectorRef, Component, Injectable, OnInit, Renderer2, TemplateRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ModalController } from '@ionic/angular';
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

  return `T00:00:00${direction}${hoursOffset}:${minutesOffset}`;
}

@Injectable()
export class MyCalendarUtils extends CalendarUtils {
  getMonthView(args: GetMonthViewArgs): MonthView {
    args.viewStart = args.viewDate;// subWeeks(startOfMonth(args.viewDate), 2);
    args.viewEnd =  addMonths(args.viewDate, 1)//addWeeks(endOfWeek(args.viewDate) , 3);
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

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private authService: AuthService,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    console.log(this.viewDate)
    this.fetchEvents();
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



  calendarEvents: CalendarEvent[] = [];

  // updateCalendarEvents(
  //   viewRender:CalendarMonthViewBeforeRenderEvent
  // ): void {
  //   if (
  //     !this.viewPeriod 
  //     // ||
  //     // !moment(this.viewPeriod.start).isSame(viewRender.period.start) ||
  //     // !moment(this.viewPeriod.end).isSame(viewRender.period.end)
  //   ) {
  //     this.viewPeriod = viewRender.period;
  //     this.calendarEvents = [];

  //     this.recurringEvents.forEach((event) => {
  //       // const rule: RRule = new RRule({
  //       //   ...event.rrule,
  //       //   dtstart: moment(viewRender.period.start).startOf('day').toDate(),
  //       //   until: moment(viewRender.period.end).endOf('day').toDate(),
  //       // });
  //       const { title, color } = event;

  //       // rule.all().forEach((date) => {
  //       //   this.calendarEvents.push({
  //       //     title,
  //       //     color,
  //       //     start: moment(date).toDate(),
  //       //   });
  //       // });

  //     });
      
  //   }
  // }



  beforeMonthViewRender(renderEvent: CalendarMonthViewBeforeRenderEvent): void {

    

    let recurringEvents: RecurringEvent[] = [
      // {
      //   title: 'Recurs on the 5th of each month',
      //   color: colors.yellow,
      //   rrule: {
      //     freq: RRule.MONTHLY,
      //     bymonthday: 4,
      //   },
      // },
      // {
      //   title: 'Recurs yearly on the 10th of the current month',
      //   color: colors.blue,
      //   rrule: {
      //     freq: RRule.YEARLY,
      //     // bymonth: this.viewDate.getMonth() + 1,
      //     bymonthday: 21,
      //   },
      // },
      {
        title: 'Recurs weekly on mondays',
        color: colors.red,
        rrule: {
          freq: RRule.WEEKLY,
          byweekday: RRule.TU,
        },
      },
    ];

    // console.log("["+this.viewPeriod)
    // console.log(this.viewDate.getMonth()+"]")

    if(!this.viewPeriod ) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];

      this.storeDetails.weeklySchedule.forEach(schedule => {
      
        if(schedule.deals) {
          let day = this.days.find(day => day.id === schedule.day);
          
          let recurringEvent: RecurringEvent = {
            color: colors.blue,
            title: 'Τα deals για σήμερα είναι ' + schedule.deals.length ,
            rrule: {
              freq: RRule.WEEKLY,
              byweekday: [day.rruleDay]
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
            });
          });
        }


      })
  
      // console.log(startOfDay(renderEvent.period.start))
      // console.log(startOfWeek( this.viewDate))
      // console.log(new Date(Date.UTC(2021, 3, 17, 23, 59, 1)))
      // debugger;
      // recurringEvents.forEach((event) => {
      //   const rule: RRule = new RRule({
      //     ...event.rrule,
      //     dtstart: addHours(renderEvent.period.start, 3),//new Date(Date.UTC(2021, 3, 18, 12, 0, 1)) douleuei swsta
      //     until:  endOfDay(renderEvent.period.end),
      //     tzid: 'Europe/Athens'
      //   });
      //   const { title, color } = event;
        
      //   console.log(rule.toText());
      //   console.log(rule.toString());
      //   rule.all((d,len) => {
      //     console.log(d, len);
      //     return true
      //   })
      //   debugger;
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


    renderEvent.body.forEach((day) => {
      const dayOfMonth = day.date.getDate();
      if(!day.inMonth) {
        day.inMonth = true;
      }
      if (dayOfMonth > 20 && dayOfMonth < 23) {
        // day.cssClass = 'bg-pink';
      }
    });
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
    const eventDay = event.start.getDay();
    const schedule = this.storeDetails.weeklySchedule.find(storeSchedule =>  parseInt(storeSchedule.day) === eventDay);
    const findDay = this.days.find(day => parseInt(day.id) === eventDay);
    // debugger;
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
    })
  }


}
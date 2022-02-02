import { ChangeDetectorRef, Component, ElementRef, Injectable, Input, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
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
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { CountersEnum, LiveStagesChoicesEnum, StoreTypeIdEnum } from '../../models/enums.model';
import { Subject } from 'rxjs';
@Injectable()
export class MyCalendarUtils extends CalendarUtils {
  getMonthView(args: GetMonthViewArgs): MonthView {
    
    args.viewStart = args.viewDate;// subWeeks(startOfMonth(args.viewDate), 2);
    args.viewEnd =  addWeeks(endOfWeek(args.viewDate) , 3.6);//addMonths(args.viewDate, 1)//  //prepei na stelnetai apo to backend na to rithmizoume emeis poso tha einai anoixto
    return super.getMonthView(args);
  }
}
@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
  providers: [
    {
      provide: CalendarUtils,
      useClass: MyCalendarUtils,
    },
    
  ],
})
export class CalendarComponent implements OnInit {

  @Input() calendarEvents: CalendarEvent[] = [];
  @Input() refresh: Subject<any> = new Subject();
  @Input() availabilityLoading: boolean = false;
  @Input() reservationDay: MonthViewDay = {
    inMonth: false,
    events: [],
    badgeTotal: 0,
    date: new Date(),
    day: 0,
    isPast: false,
    isToday: true,
    isFuture: false,
    isWeekend: new Date().getDate() === 0 || new Date().getDate() === 6 ? true : false,
  };
  @Output() renderEvent$ = new Subject<CalendarMonthViewBeforeRenderEvent>();
  @Output() selectedDay$ = new Subject<{day: MonthViewDay, sourceEvent: any}>();
  @Output() day$ = new Subject<any>();
  @Input() day: number;
  activeDayIsOpen: boolean = false;

  viewDate: Date = new Date();

  @ViewChild('dataContainer') dataContainer: ElementRef;

  constructor(
    private cdr: ChangeDetectorRef,
    private rendered: Renderer2
  ) { }

  ngOnInit() {}

  beforeMonthViewRender(renderEvent: CalendarMonthViewBeforeRenderEvent): void {
    this.renderEvent$.next(renderEvent);
  }

  selectedDay(selectedDay: any): void {
    this.selectedDay$.next(selectedDay);
  }

  ckeck(day: any): boolean {
    console.log(day.date)
    console.log(this.reservationDay?.date)
    let ret = day.date.getTime() === this.reservationDay?.date.getTime();
    return ret;
  }

}

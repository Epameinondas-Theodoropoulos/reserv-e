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
import { SeatsInfo, SelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { StoreTypeIdEnum } from '../../models/enums.model';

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

  @ViewChild('dataContainer') dataContainer: ElementRef;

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

  get liveStagesChoicesEnum() {
    return this.presenter.liveStagesChoicesEnum;
  }

  test = new Date(2022, 0, 13, 22, 0)
  test2 = new Date(2022, 0, 14, 0, 30)
  // <ion-label>{{test | date: 'shortTime'}} </ion-label>
  // <ion-label>{{test2 | date: 'shortTime'}} </ion-label>

  // @ViewChild('datetimePicker') private pickerDate: IonDatetime;
  // @ViewChild('monthCalendar') monthCalendar: CalendarMonthViewComponent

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

  constructor(
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private presenter: StoreStep2Presenter,
    private rendered: Renderer2
  ) { }

  ngOnInit() {
    
    this.presenter.init(this.route);
  }

  ionViewWillEnter() {
    
    this.presenter.floorPlanEnabled(this.dataContainer, this.rendered);
    this.presenter.willEnter();
    // to svg tha apofthikeuetai olokliro. 
    // An kapoios xristis kanei kratisi kai allazei to eikonidio tote tha apothikeutei pali me tis arxikes eikones
    // ston xristi sto reservation yparxei idi pliroforia gia to pio reservation einai se pio store. Opote exoume kai tin fwto profil pou an den exei tha einai kapoia default
    // Otan twra paei allos xristis na mpei sto magazi gia na kanei kratisi, tha gyrnaei to sxedio. Omws tha to gyrnaei mazi me to image to xristi . Ayto simainei oti sto backend
    // tha prepei na ginetai ena query gia na parei tin syndesh tou tou magaziou me toys xristes pou exoyn to id toy wste na valei ekei tis fvtografies tous.
    // tha prepei na yparxei o arithmos twn thesewn pou einai diathesimes
    // se kathe thesi tha fainetai o arithmos twn atomwn pou epitrepontai sthn thesi kai i timi
    // to floor plan tha to exei san metavliti to magazi. Opote tha prepei na prostethei. Giati mporei na theloun kai alla magazia na exoune
    // opote mporei na valei atoma kai na epilexei meta tis theseis analoga me ton arithmo ayto,
    // o arithmos autos einai idi kathorismenoss apo to magazi. Opote bazei atoma, psaxnei gia diathesimotita to magazi kai epilegei thesi gia na kalipsei ton arithmo tvw atomwn
    // An oi theseis den ftanou me ta atoma pou exei epilexei tote den mporei na patisei continue. Paradeigma exei epilexei na pane 8 atoma. Kai xoyn meinei 2 thesesi twn 
    // 3 atomwn kai kamia alli. Me to pou tis epilexei kai teleiwsoyn tha tou pei oti den kalyptontai ta atoma apo ton arithmo twn thesewn pou exoun epilexthei. 
    // an pali yparxun eleutherese thesei kai den tis exei kalipsei den mporei na synexisei kai na patisei continue.
  }

  ionViewDidEnter() {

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
    this.presenter.selectedDay(selected, this.dataContainer, this.rendered);
  }
  
  eventClicked(id: string): void {
    this.presenter.eventClicked(id, this.route);
  }

  continueStep3() {
    this.presenter.continueStep3();
  }

  back() {
    this.presenter.back();
  }

  attendanceTimeSelection(attendanceTime: DayTimes) {
    this.presenter.attendanceTimeSelection(attendanceTime);
  }

  ngOnDestroy() {
    this.presenter.onDestroy();
  }

  ckeck(day: any) {
    let ret = day.date.getTime() === this.reservationDay?.date.getTime();
    return ret;
  }

  checkReservation() {
    this.presenter.checkReservation(this.dataContainer, this.rendered);
  }

  enableEvents(id: string) {
    if(id === "deal") {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'deal')) || !this.reservationDay?.inMonth;
    } else if(id === 'party') {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'party')) || !this.reservationDay?.inMonth;
    }
  }

  removeSeat(selectedSeat: SelectedSeatsInfo) {
    this.presenter.removeSeat(selectedSeat, this.rendered);
  }

  studentPassInfo() {
    this.presenter.studentPassInfo();
  }

  continueDisabled(): boolean {
    return this.presenter.continueDisabled(this.storeType);
  }

}
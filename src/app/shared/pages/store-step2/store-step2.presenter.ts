import {
  ChangeDetectorRef,
  ElementRef,
  Injectable,
  Renderer2,
} from "@angular/core";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import {
  ActionSheetController,
  AlertController,
  IonContent,
  LoadingController,
  MenuController,
  ModalController,
  NavController,
  PickerController
} from "@ionic/angular";
import { MonthViewDay } from "calendar-utils";
import { ActivatedRoute, Router } from "@angular/router";
import { BehaviorSubject, Subject, Subscription } from "rxjs";
import {
  CalendarEvent,
  CalendarMonthViewBeforeRenderEvent,
  CalendarView,
} from "angular-calendar";
import { endOfWeek, endOfDay, addWeeks, addHours } from "date-fns";
import { RRule } from 'rrule';
import { ViewPeriod } from "calendar-utils";
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { StoresService } from "../../services/stores.service";
import { Reservations } from "../../models/Reservations.model";
import { ListingStore, BarSeats } from "../../models/ListingStore.model";
import { MinimumReservation } from "../../models/minimumReservation.model";
import { ListingSchedule } from "../../models/ListingSchedule.model";
import { CountersEnum, FloorPlanChoicesEnum, StoreTypeIdEnum, TabsEnum } from "../../models/enums.model";
import { StorageService } from "../../../shared/services/storage.service";
import { StoreStep2Service } from "../../../shared/services/store-step2.service";
import { enter_leavingAnimation, leavingAnimation } from "../../animation";
import { ReservationDetails } from "../../models/ReservationDetails.model";
import { DayTimes } from "../../models/DayTimes.model";
import { Availability } from "../../models/Availability.model";
import { RecurringEvent } from "../../models/RecurringEvent.model";
import * as _ from 'lodash';
import { BarSeatsInfo, BarSeatsInfoDetails, BarSelectedSeatsInfo, SelectedSeatsInfo } from "../../models/SeatsInfo.model";
import { ReservedSeatsInfo } from "../../models/FloorPlanInfo.model";
import { DetailsModalPage } from "../details/details-modal.page";
import { BarReservedSeats, BarReservedSeatsInfo } from "../../models/BarSeatsInfo.model";
import { ReservationInfo } from "../../models/ReservationInfo.model";
import { Days } from "../../models/Days.model";

const colors: any = {
  red: {
    primary: "#ad2121",
    secondary: "#FAE3E3",
  },
  blue: {
    primary: "#1e90ff",
    secondary: "#D1E8FF",
  },
  yellow: {
    primary: "#e3bc08",
    secondary: "#FDF1BA",
  },
  green: {
    primary: "#2dd36f",
  },
  purple: {
    primary: "#5260ff",
  },
  transparent: {
    primary: "transparent"
  }
};

@Injectable()
export class StoreStep2Presenter {
  storeDetails: ListingStore;
  isLoading: boolean = true;
  dayMinimum: MinimumReservation;
  days: Days[] = [];
  currentDay: Number;
  schedule: ListingSchedule;
  peopleNum: number;
  bottlesNum: number;
  storeType: StoreTypeIdEnum;
  viewDate: Date = new Date();
  activeDayIsOpen: boolean = false;
  view: CalendarView = CalendarView.Month;
  viewPeriod: ViewPeriod;
  reservationDay: MonthViewDay = null;
  reservationDay$ = new BehaviorSubject<MonthViewDay>({
    inMonth: false,
    events: [],
    badgeTotal: 0,
    date: new Date(),
    day: 0,
    isPast: false,
    isToday: true,
    isFuture: false,
    isWeekend: new Date().getDate() === 0 || new Date().getDate() === 6 ? true : false,
  });
  currentSelectedHours: any = {
    Hours: {
      value: null,
    },
  };
  currentSelectedMinutes: any = {
    Minutes: {
      value: null,
    },
  };

  minutes: string[] = ["00", "30"];
  discounts: string[] = ["0"];
  calendarEvents: CalendarEvent[] = [];
  store: ListingStore;
  storeSchedule: ListingSchedule;
  previousReservationDay: MonthViewDay<any>;
  storeId: string;
  rakadikaTime: DayTimes;
  reservationId: number;
  monthViewDays: MonthViewDay[] = [];
  renderEvent: CalendarMonthViewBeforeRenderEvent;
  plus_minus_clicked: boolean = false;
  scheduleDays: any[];
  refresh: Subject<any> = new Subject();
  availiableTimes: boolean;
  fromPage: string;
  fromTab: string;

  reservation: Reservations;
  currentReservedDay: Date;

  availabilityLoading: boolean = false;
  availabilityLoadingFirst: boolean = true;

  attendanceTime: DayTimes;
  after: boolean;
  checkAttendance: boolean = false;

  selectedEvent: CalendarEvent<any>;
  storeTypeIdEnum = StoreTypeIdEnum;

  userImage: string;

  selectedSegment: FloorPlanChoicesEnum = FloorPlanChoicesEnum.SEAT;
  selectedSeats: SelectedSeatsInfo[] = [];
  // selectedSeatsMaximumPeople: number = 0; 
  planLoading: boolean = false;
  studentPass: boolean = false;
  subs: Subscription[] = [];

  _floorPlan = new BehaviorSubject<string>(null);

  floorPlanChoicesEnum = FloorPlanChoicesEnum;
  price: number;
  reservationInfo: ReservationInfo;
  floorPlanContainer: ElementRef;
  rendered: Renderer2;
  isLiveStagesEdit: boolean;
  userId: number;
  content: IonContent;
  barPlacesEnumArr: string[] = [];
  barSelectedSeats: BarSelectedSeatsInfo[] = [];
  barSeatsReservedSeats: BarReservedSeats;
  fetchBarSeatsSubject$ = new Subject<boolean>();
  fetchBarSeatsInfoSub: Subscription;
  barSeatsLoading: boolean = false;
  reservedSeatsInfo: ReservedSeatsInfo[];
  isRakadikaTimeReservation: boolean = false;
  isRakadikaTimeReservationNumber: number = 2;
  _fetchStorePlanInfoSubject = new Subject<ListingSchedule>();
  storeBarSeats: BarSeats;

  constructor(
    private navCtrl: NavController,
    private storesService: StoresService,
    private modalCtrl: ModalController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private storeStep2Service: StoreStep2Service,
    private pickerController: PickerController,
    private loadingCtrl: LoadingController,
    private router: Router,
    private alertCtrl: AlertController
  ) {
  }

  init(route: ActivatedRoute): void {
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    // this.reservationDay$.next(null);
    this.days = this.storesService.days;
    let dat = new Date(Date.now());
    let itemDay = this.days.find((day) => day.id === dat.getDay());
    this.currentDay = itemDay.id;
    this.selectedEvent = null;
    this.selectedSegment = FloorPlanChoicesEnum.SEAT;

    route.queryParams.subscribe((queryParams) => {
      this.fromPage = queryParams.fromPage;
      this.fromTab = queryParams.fromTab;
    });

    route.paramMap.subscribe({
      next: (paramMap) => {
        this.loadingCtrl.create({ keyboardClose: true }).then((loadingEl) => {
          loadingEl.present();

          if (this.fromTab === TabsEnum.RESERVATIONS) {
            if (!paramMap.has("id")) {
              const animations: NavigationOptions = {
                animation: leavingAnimation,
              };
              this.navCtrl.navigateBack(
                "/home/tabs/reservations-tab",
                animations
              );
              return;
            }

            this.reservationId = Number(paramMap.get("id"));
          }

          if (!paramMap.has("storeId")) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
            };

            if (this.fromTab === TabsEnum.PROFILE) {
              this.navCtrl.navigateBack(
                "/home/tabs/profile-tab/" + this.fromPage,
                animations
              );
            } else {
              this.navCtrl.navigateBack("/home/tabs/" + this.fromTab, animations);
            }

            return;
          }

          this.storeId = paramMap.get("storeId");

          this.storage.get("reservationInfo")
            .then((reservationInfo: ReservationInfo) => {
                if(this.fromTab === TabsEnum.RESERVATIONS) {
                  if (!reservationInfo) {
                    const animations: NavigationOptions = {
                      animation: leavingAnimation,
                    };
                    this.navCtrl.navigateBack("/home/reservations-tab", animations);
                    return;
                  }

                  this.reservationInfo = reservationInfo;

                }
            })
            .then(() => {
              const dateFrom: Date = new Date(Date.now());
              const dateTo: Date = addWeeks(endOfWeek(dateFrom), 3.6);
              this.storesService
                .fetchStepStoreDetails(Number(this.storeId), dateFrom, dateTo)
                .subscribe((store) => {
                  if (!store) {
                    const animations: NavigationOptions = {
                      animation: leavingAnimation,
                    };
                    if (this.fromTab === TabsEnum.STORES) {
                      this.navCtrl.navigateBack(
                        "/home/tabs/stores-tab/store/" + this.storeId
                      );
                    } else if (this.fromTab === TabsEnum.PROFILE) {
                      this.navCtrl.navigateBack(
                        "/home/tabs/profile-tab/" +
                          this.fromPage +
                          "/store/" +
                          this.storeId
                      );
                    } else if (this.fromTab === TabsEnum.RESERVATIONS) {
                      this.navCtrl.navigateBack(
                        "/home/tabs/reservations-tab/reservation/" +
                          this.reservationId,
                        animations
                      );
                    } else if(this.fromTab === TabsEnum.NOTIFICATIONS) {
                      this.navCtrl.navigateBack(
                        "/home/tabs/notifications-tab/store/" +
                          this.storeId,
                        animations
                      );
                    }

                    loadingEl.dismiss();
                    return;
                  }

                  this.store = _.cloneDeep(store);
                  this.storeType = this.store.storeType;

                  if(this.fromTab === TabsEnum.RESERVATIONS) {
                    
                    this.currentReservedDay = new Date(
                      this.reservationInfo.currentReservedDay
                    );

                    if(this.storeType !== StoreTypeIdEnum.RAKADIKA) {
                      this.attendanceTime = {
                        // hours: this.currentReservedDay.getHours().toString() === '0' ? '12' : this.currentReservedDay.getHours().toString(),
                        hours: this.currentReservedDay.getHours().toString(),
                        minutes: this.currentReservedDay.getMinutes().toString(),
                        after: (this.currentReservedDay.getHours() <= 6) && (this.currentReservedDay.getHours() >= 0) ? true : false
                      }
                    } else {
                      this.rakadikaTime = {
                        hours: this.currentReservedDay.getHours().toString() === '0' ? '24' : this.currentReservedDay.getHours().toString(),
                        minutes: this.currentReservedDay.getMinutes().toString(),
                        discount: this.reservationInfo.discount,
                        after: (this.currentReservedDay.getHours() <= 6) && (this.currentReservedDay.getHours() >= 0) ? true : false
                      }
                      this.isRakadikaTimeReservation = true;
                    }

                    if(this.currentReservedDay.getHours() >= 0 && this.currentReservedDay.getHours() <= 6) {
                      this.after = true;
                    }
  
                    this.peopleNum = this.reservationInfo.currentReservedPeople;
                    this.bottlesNum = this.reservationInfo.currentReservedBottles;
  
                    if(this.store.floorPlanEnabled) {
                      this.isLiveStagesEdit = true;
                      this.selectedSeats = this.reservationInfo.currentReservedSeatsInfo?.selectedSeatsInfo ? 
                                            this.reservationInfo.currentReservedSeatsInfo.selectedSeatsInfo : 
                                            [];

                      // if the user has done a reservation with people and no with the floorplan so the selectedSeats array is empty,
                      // should change the segment to view first the people
                      if(this.selectedSeats.length <= 0) {
                        this.selectedSegment = FloorPlanChoicesEnum.PEOPLE;
                      } else {
                        this.planLoading = true;
                      }
                    }

                    if(((this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) && this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) ||
                      ((this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) && !this.store.floorPlanEnabled && this.store.peopleEnabled)) {
                      this.reservationInfo.currentReservedBarSeatsInfo.selectedBarSeatsInfo.forEach(b => {
                        b.barSeatsInfoDetails.forEach(s => {
                          this.barSelectedSeats.push({
                            id: b.id,
                            name: b.name,
                            infoId: s.infoId,
                            people: s.people,
                            minPeople: s.minPeople,
                            maxPeople: s.maxPeople,
                            minPrice: s.minPrice,
                            seatName: s.seatName
                          });
                        });
                      });
                    }
                  }

                  // We don't care about the selected segment
                  if(!this.store.floorPlanEnabled && this.store.peopleEnabled) {
                    this.selectedSegment = null;
                  }

                  if (this.fromTab === TabsEnum.RESERVATIONS) {
                    this.storeSchedule = _.cloneDeep(store.weeklySchedule.find(
                      (storeSchedule) =>{
                        return storeSchedule.day.getDate() === this.currentReservedDay.getDate() &&
                        storeSchedule.day.getMonth() === this.currentReservedDay.getMonth() &&
                        storeSchedule.day.getFullYear() === this.currentReservedDay.getFullYear()
                      }
                    ));
                  }

                  if (this.storeSchedule) {
                    if (this.fromTab !== TabsEnum.RESERVATIONS) {
                      this.storeSchedule.dayTimes = [];
                      this.price = 0;
                    }
                  }

                  // The days that the store is open
                  // pleon lathos giati den xehorizei poios einai o minas
                  this.scheduleDays = this.store.weeklySchedule.map(
                    (schedule) => {
                      return  {id: schedule.day.getDate()}
                      // let scheduleDay = this.days.find(
                      //   (day) => day.id === schedule.day
                      // );
                      // return scheduleDay;
                    }
                  );

                  if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
                    this.subs.push(this.fetchBarSeatsSubject$.subscribe(resp => {
                      this.fetchBarSeatsInfo();
                    }));

                    if (this.fromTab === TabsEnum.RESERVATIONS && this.storeSchedule && this.storeSchedule?.specialBarSeats) {
                      this.storeBarSeats = this.storeSchedule?.specialBarSeats;
                      this.storeBarSeats?.barSeatsInfo.forEach(p => {
                        this.barPlacesEnumArr.push(p.name);
                      });
                    } else {
                      this.storeBarSeats = this.store.barSeats;
                      this.storeBarSeats?.barSeatsInfo.forEach(p => {
                        this.barPlacesEnumArr.push(p.name);
                      });
                    }

                  }

                  this._floorPlan.next(null);
                  // Take the default Floor Plan because the user has not selected any day yet.
                  if(this.store.floorPlanEnabled) {
                    if (this.fromTab === TabsEnum.RESERVATIONS && this.storeSchedule && this.storeSchedule?.specialFloorPlan) {
                      this._floorPlan.next(this.storeSchedule?.specialFloorPlan.plan);
                    } else {
                      this._floorPlan.next(this.store.floorPlan.plan);
                    }
                    
                  }
                  
                  this.isLoading = false;
                  loadingEl.dismiss();
                });
            });
        });
      },
    });
  }

  initRender(floorPlanContainer: ElementRef, rendered: Renderer2): void { 
    this.rendered = rendered;
  }

  willEnter(content: IonContent): void {
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    // this.reservationDay$.next(null);
    this.previousReservationDay = null;
    this.availiableTimes = true;
    this.plus_minus_clicked = false;
    this.monthViewDays = [];
    this.menuCtrl.enable(false, "m1");
    this.attendanceTime = null;
    this.selectedEvent = null;
    this.planLoading = false;
    this.selectedSegment = FloorPlanChoicesEnum.SEAT;
    this.selectedSeats = [];
    this.viewPeriod = null;
    this.content = content;
    this.barSelectedSeats = [];
    this.studentPass = false;

    this.subs.push(this.storeStep2Service.getUserId().subscribe(userId => {
      this.userId = userId;
    }));

    let dat = new Date(Date.now());
    let itemDay = this.days.find((day) => day.id === dat.getDay());
    this.currentDay = itemDay.id;
  }

  async showPicker(): Promise<void> {
    if (this.reservationDay && this.reservationDay.inMonth) {
      let options: PickerOptions = {
        buttons: [
          {
            text: "Ακύρωση",
            role: "cancel",
            handler: (resp) => {
              // this.time = null;
            },
          },
          {
            text: "ΟΚ",
            handler: (time: any) => {
              if (time.Hours?.value && time.Minutes?.value) {
                this.rakadikaTime = {
                  hours: time.Hours.value,
                  minutes: time.Minutes.value,
                  discount: time.Discounts.value,
                  after: ((parseInt(time.Hours.value) <= 6) && (parseInt(time.Hours.value) >= 0)) || parseInt(time.Hours.value) === 24 ? true : false
                };
              }
            },
          },
        ],
        columns: this.getPickerColumns(),
      };

      let picker: HTMLIonPickerElement = await this.pickerController.create(
        options
      );
      picker.addEventListener("ionPickerColChange", async (event: any) => {
        const data = event.detail;
        const colSelectedIndex = data.selectedIndex;
        const colOptions = data.options;

        //take the value for the column with name: data.name
        const changeData: any = {};
        changeData[data.name] = {
          value: colOptions[colSelectedIndex].value,
        };

        if (data.name === "Hours") {
          this.currentSelectedHours[data.name] = changeData[data.name];
        } else if (data.name === "Minutes") {
          this.currentSelectedMinutes[data.name] = changeData[data.name];
        }

        if (data.name !== "Sorry") {
          const columns = this.getPickerColumns();
          picker.columns = columns;
        }
      });
      picker.present();
    }
  }

  getPickerColumns(): PickerColumn[] {
    const pickerColumns: PickerColumn[] = [];
    let hours: PickerColumnOption[] = this.getHours();
    let minutes: PickerColumnOption[] = this.getMinutes(hours);
    let discounts: PickerColumnOption[] = this.getDiscounts();

    let selectedHoursIndex = 0;
    let selectedMinutesIndex = 0;

    //the hours and minutes the user has selected now
    selectedHoursIndex = hours.findIndex(
      (elm) => elm.value === this.currentSelectedHours.Hours.value
    );
    selectedMinutesIndex = minutes.findIndex(
      (elm) => elm.value === this.currentSelectedMinutes.Minutes.value
    );

    let filteredHours = this.storeSchedule.dayTimes.filter(
      (times) => times.hours === this.currentSelectedHours.Hours.value
    );

    //find the index to the minute value that do not appera in minutes array
    let index = minutes.findIndex((min) =>
      filteredHours.find((filtered) => min.value !== filtered.minutes)
    );
    if (index > 0) {
      minutes[index].disabled = true;
    }

    // the discount to add to the spesific hour and minute
    this.storeSchedule.dayTimes.forEach((times) => {
      if (
        times.hours === this.currentSelectedHours.Hours.value &&
        times.minutes === this.currentSelectedMinutes.Minutes.value &&
        times.discount !== "0"
      ) {
        discounts = [
          {
            text: "-" + times.discount + "%",
            value: times.discount,
            disabled: false,
          },
        ];
      }
    });

    if (hours.length > 0 && minutes.length > 0) {
      pickerColumns.push({
        name: "Hours",
        options: hours, // the array of values for the hours
        selectedIndex: selectedHoursIndex, // the index to choose
      });

      pickerColumns.push({
        name: "Minutes",
        options: minutes,
        selectedIndex: selectedMinutesIndex,
      });

      pickerColumns.push({
        name: "Discounts",
        options: discounts,
      });
    } else {
      pickerColumns.push({
        name: "Sorry",
        options: [{ text: "Δεν υπάρχουν διαθέσιμες ώρες", value: null }],
        selectedIndex: 0,
      });
    }

    return pickerColumns;
  }

  getHours(): PickerColumnOption[] {
    let options: PickerColumnOption[] = [];
    const allowedHours = this.storeSchedule.dayTimes
      .map((times) => times.hours)
      .filter((value, index, self) => self.indexOf(value) === index);
    allowedHours.forEach((element) => {
      let mapElement = element === '0' ? '24' : element; // για να φαίνεται η διαφορά το κάνουμε 24, επειδή είναι 24ωρο σύστημα και αν το βάζαμε 12:30 θα μπερδευόταν ο χρήστης
      options.push({
        text: mapElement,
        value: mapElement,
      });
    });

    return options;
  }

  getMinutes(hours: PickerColumnOption[]) {
    let options: PickerColumnOption[] = [];

    if (hours.length > 0) {
      this.minutes.forEach((element) => {
        options.push({
          text: element,
          value: element,
        });
      });
    }

    return options;
  }

  getDiscounts(): PickerColumnOption[] {
    let options: PickerColumnOption[] = [];
    this.discounts.forEach((element) => {
      options.push({
        text: element + "%",
        value: element,
        disabled: false,
      });
    });

    return options;
  }

  disableDaytimes(times: DayTimes): boolean {
    const now = new Date();
    let reservationNow = new Date();
    let selectedDayTime = new Date();
    // selectedDayTime.setHours(0, 0); // 12 το πρωι της σημερινης
    // console.log(selectedDayTime)
    // selectedDayTime.setHours(24, 0); // 12 το πρωι της επομενης 
    // console.log(selectedDayTime)
    
    if (this.reservationDay?.date.getDate() === now.getDate() &&
        this.reservationDay?.date.getMonth() === now.getMonth() &&
        this.reservationDay?.date.getFullYear() === now.getFullYear()
      ) {
        reservationNow.setHours(Number(times.hours), Number(times.minutes))
        if ((now.getTime() > reservationNow.getTime()) && !times.after) {
          return true;
        }
        return false;
    }
    return false;
  }

  beforeMonthViewRender(
    renderEvent: CalendarMonthViewBeforeRenderEvent,
    cdr: ChangeDetectorRef
  ): void {
    if (
        !this.viewPeriod && 
        (
          (!this.store.floorPlanEnabled && this.store.peopleEnabled) ||
          this.storeType === StoreTypeIdEnum.RAKADIKA ||
          ((this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS || this.storeType === StoreTypeIdEnum.BAR_RAKADIKA) && !this.store.floorPlanEnabled && this.store.peopleEnabled)
        )
      ) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];
      // this.store.weeklySchedule.forEach((schedule: ListingSchedule) => {
      //   // let scheduleDay = this.days.find((day) => day.id === schedule.day);
      //   if((!schedule.hasEvent && schedule.deals?.length === 0)) {
      //     this.renderNoEvent(renderEvent, schedule.day.getDate());
      //   } else {
      //     this.renderEvents(schedule.day.getDate(), schedule, renderEvent);
      //   }
      // });

      renderEvent.body.forEach((day: MonthViewDay<any>) => {
        // let scheduleDay = this.days.find((day) => day.id === schedule.day);
        let schedule = this.store.weeklySchedule.find(we => { 
          return we.isOpen && we.day.getDate() === day.date.getDate() && we.day.getMonth() === day.date.getMonth() && we.day.getFullYear() === day.date.getFullYear()
        });
        if((!schedule?.hasEvent && schedule?.deals?.length === 0) || !schedule) {
          this.renderNoEvent(renderEvent, day.date.getDate());
        } else {
          this.renderEvents(day.date.getDate(), schedule, renderEvent);
        }
      });
      cdr.detectChanges();
    }

    if (!this.viewPeriod && (this.store.floorPlanEnabled)) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];
      // this.store.weeklySchedule.forEach((schedule: ListingSchedule) => {
      //   // let scheduleDay = this.days.find((day) => day.id === schedule.day);
      //   if(this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
      //     this.renderNoEvent(renderEvent, schedule.day.getDate());
      //   } else if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
      //     this.renderEvents(schedule.day.getDate(), schedule, renderEvent);
      //   }
      // });
      renderEvent.body.forEach((day: MonthViewDay<any>) => {
        // let scheduleDay = this.days.find((day) => day.id === schedule.day);
        let schedule = this.store.weeklySchedule.find(we => { 
          return we.isOpen && we.day.getDate() === day.date.getDate() && we.day.getMonth() === day.date.getMonth() && we.day.getFullYear() === day.date.getFullYear()
        });

        if(this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
          this.renderNoEvent(renderEvent, day.date.getDate());
        } else if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
          // this.renderEvents(day.date.getDate(), schedule, renderEvent);
          if((!schedule?.hasEvent && schedule?.deals?.length === 0) || !schedule) {
            this.renderNoEvent(renderEvent, day.date.getDate());
          } else {
            this.renderEvents(day.date.getDate(), schedule, renderEvent);
          }
        }
      });
      cdr.detectChanges();
    }

    renderEvent.body.forEach((day) => {
      if (!this.plus_minus_clicked) {
        // const dayOfMonth = day.date.getDay();
        const dayOfMonth = day.date.getDate();
        // const openDay = this.scheduleDays.find((day) => day.id === dayOfMonth);
        const openDay = this.store.weeklySchedule.find(we => { 
          return we.isOpen && we.day.getDate() === day.date.getDate() && we.day.getMonth() === day.date.getMonth() && we.day.getFullYear() === day.date.getFullYear()
        });
        const dateFrom: Date = new Date(Date.now());

        if (
          openDay &&
          (dateFrom.getTime() <= day.date.getTime() ||
            (dateFrom.getDate() === day.date.getDate() &&
              dateFrom.getMonth() === day.date.getMonth() &&
              dateFrom.getFullYear() === day.date.getFullYear()))
        ) {
          day.inMonth = true;

          // otan allazei sta livestages apo people se seats , mpainoyme pali sto !plus_minus_clicked.
          // Sthn periptwsi pou eimaste sto edit omws kathe fora pou tha mpainei edw pera tha xanakanei arxikopoisi.
          // Pragma pou den to theloume giati tha allazei tin hmera xana, enw idi pirame tin imera pou exei ginei i kratisi otan mpikame.
          // Opote afinoume na mpei thn 1 fora kai meta den to afinoume xana.
          // prepei omvws tin prwti fora na mpei kai na perasei oles tis imerominies 
          if(this.fromTab === TabsEnum.RESERVATIONS && !this.store.floorPlanEnabled && this.store.peopleEnabled) {
            this.checkTheSelectedDayInReservation(day);
          } else if (this.fromTab === TabsEnum.RESERVATIONS && this.store.floorPlanEnabled) {
            this.checkTheSelectedDayInReservation(day);
          }
        } else {
          day.inMonth = false;
        }
        if (this.monthViewDays.length < renderEvent.body.length) {
          if (!day?.cssClass) {
            day.cssClass = undefined;
          }

          this.monthViewDays.push(day);
        }
      } else {
        let cDate = day.date;
        let cMonth = cDate.getMonth();
        let cDay = cDate.getDate();
        let cYear = cDate.getFullYear();

        const monethViewDay = this.monthViewDays.find(
          (monthDay) =>
            cDay === monthDay.date.getDate() &&
            cMonth === monthDay.date.getMonth() &&
            cYear === monthDay.date.getFullYear()
        );
        day.inMonth = monethViewDay.inMonth;
        day.cssClass = monethViewDay.cssClass;
      }
    });

    if(this.availabilityLoadingFirst) {
      this.availabilityLoadingFirst = false;
    } else {
      this.availabilityLoading = false;
    }
  }

  checkTheSelectedDayInReservation(day: MonthViewDay<any>): void {
      // Should be selected the day from the edit reservation
      if (
        day.date.getDate() === this.currentReservedDay?.getDate() &&
        day.date.getMonth() ===
        this.currentReservedDay?.getMonth() &&
        day.date.getFullYear() ===
        this.currentReservedDay?.getFullYear()
    ) {
        this.previousReservationDay = day;
        this.reservationDay = day;
        this.reservationDay$.next(this.reservationDay);

        if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
          this.fetchBarSeatsSubject$.next(true);
        }

        day.cssClass = "selected-day-of-month";
        if(!this.store.floorPlanEnabled) {
          this.checkAvailability();
        } else {
          this._fetchStorePlanInfoSubject.next(this.storeSchedule);
        }
    } else {
      if (this.store.floorPlanEnabled && !this.currentReservedDay) {
        // this.reservationDay = null;
        // this.reservationDay$.next(this.reservationDay);
      }
    }
  }

  renderEvents(scheduleDay: number, schedule: ListingSchedule, renderEvent: CalendarMonthViewBeforeRenderEvent): void {

    /**
     * Search for deals and show them with green circle
     */
    if (schedule.deals && schedule.deals.length > 0) {
      let recurringEvent: RecurringEvent = {
        color: colors.green,
        title: "Τα deals για σήμερα είναι " + schedule.deals.length,
        rrule: {
          freq: RRule.DAILY,
          // byweekday: [scheduleDay.rruleDay],
          bymonthday: scheduleDay
        },
      };

      const timezoneOffset = renderEvent.period.start.getTimezoneOffset();
      const hoursOffset = String(
        Math.floor(Math.abs(timezoneOffset / 60))
      ).padStart(2, "0");
      const numberHoursOffset = parseInt(hoursOffset);

      const rule: RRule = new RRule({
        ...recurringEvent.rrule,
        dtstart: addHours(renderEvent.period.start, numberHoursOffset),
        until: endOfDay(renderEvent.period.end),
      });

      const { title, color } = recurringEvent;

      rule.all().forEach((date) => {
        // date.setHours(23, 30); //wra apo to back end kai auti
        this.calendarEvents.push({
          title,
          color,
          start: date,
          id: "deal"
        });
      });
    }

    /**
     * Search for lives-parties and show them with purple circle
     */
    if (schedule.hasEvent) {
      let recurringEvent: RecurringEvent = {
        color: colors.purple,
        title: "Έχουμε Party",
        rrule: {
          freq: RRule.DAILY,
          // byweekday: [scheduleDay.rruleDay],
          bymonthday: scheduleDay
        },
      };

      const timezoneOffset = renderEvent.period.start.getTimezoneOffset();
      const hoursOffset = String(
        Math.floor(Math.abs(timezoneOffset / 60))
      ).padStart(2, "0");
      const numberHoursOffset = parseInt(hoursOffset);

      const rule: RRule = new RRule({
        ...recurringEvent.rrule,
        dtstart: addHours(renderEvent.period.start, numberHoursOffset),
        until: endOfDay(renderEvent.period.end),
      });

      const { title, color } = recurringEvent;

      rule.all().forEach((date) => {
        this.calendarEvents.push({
          title,
          color,
          start: date,
          id: "party"
        });
      });
    }

    if(schedule.deals.length === 0 && !schedule.hasEvent) {
      this.renderNoEvent(renderEvent, scheduleDay);
    }
  }

  renderNoEvent(renderEvent: CalendarMonthViewBeforeRenderEvent, scheduleDay: number): void {
    /**
     * If do not have any deals or party add a default party but be transperent
     * Also if Livestages choice is seat that do not show deals or party
     */
    let recurringEvent: RecurringEvent = {
      color: colors.transparent,
      title: "No event",
      rrule: {
        freq: RRule.DAILY,
        bymonthday: scheduleDay,
        // freq: RRule.WEEKLY,
        // byweekday: [RRule.MO],
      },
    };

    const timezoneOffset = renderEvent.period.start.getTimezoneOffset();
    const hoursOffset = String(
      Math.floor(Math.abs(timezoneOffset / 60))
    ).padStart(2, "0");
    const numberHoursOffset = parseInt(hoursOffset);

    const rule: RRule = new RRule({
      ...recurringEvent.rrule,
      dtstart: addHours(renderEvent.period.start, numberHoursOffset),
      until: endOfDay(renderEvent.period.end),
    });

    const { title, color } = recurringEvent;

    rule.all().forEach((date) => {
      this.calendarEvents.push({
        title,
        color,
        start: date,
        id: "noEvent",
        cssClass: 'noEvents'
      });
    });
  }

  minusClick(minusName: string): void {
    if (minusName === CountersEnum.MinusPeople) {
      if (this.peopleNum > 1) {
        // if the scedule has been identified then the minimum people is 1
        if (this.peopleNum === 1 && this.storeSchedule) {
          this.peopleNum = 1;
        } else {
          this.peopleNum--;
        }
        this.checkAvailability();

        if (
          this.storeSchedule &&
          this.peopleNum % this.storeSchedule.people === 0
        ) {
          const tempBottleNum = Math.floor(
            this.peopleNum / this.storeSchedule.people
          );
          this.bottlesNum = tempBottleNum === 0 ? 1 : tempBottleNum;
        }
      }
    } else {
      if (this.bottlesNum > 0) {
        // if the scedule has been identified then the minimum bottle is 1
        if (this.bottlesNum === 1 && this.storeSchedule) {
          this.bottlesNum = 1;
        } else {
          this.bottlesNum--;
        }

        //if reduce the bottles and the people number is more, then make the people number the apporpiate for these bottles
        if (
          this.storeSchedule &&
          this.bottlesNum * this.storeSchedule.people < this.peopleNum
        ) {
          this.peopleNum = this.bottlesNum * this.storeSchedule.people;
        }
      }
    }
  }

  plusClick(plusName: string): void {
    if (plusName === CountersEnum.PlusPeople) {
      if (this.peopleNum < this.store.maxPeople) {

        this.peopleNum++;
        this.checkAvailability();

        // if is 1 person more that the capcity then take the right amount of bottles for this number
        if (
          this.storeSchedule &&
          this.peopleNum % this.storeSchedule.people === 1 &&
          (this.storeType !== StoreTypeIdEnum.RAKADIKA && this.storeType !== StoreTypeIdEnum.BAR_RAKADIKA)
        ) {
          this.bottlesNum = Math.ceil(
            this.peopleNum / this.storeSchedule.people
          );
        }
      } else if (!this.storeSchedule) {
        if (this.peopleNum < this.store.maxPeople) {
          this.peopleNum++;
        }
      }
    } else if (plusName === CountersEnum.PlusBottle) {
      this.bottlesNum++;
    }
  }

  checkAvailability(): void {
    this.availabilityLoading = true;
    const dateFrom: Date = new Date(Date.now());
    const dateTo: Date = addWeeks(endOfWeek(dateFrom), 3.6);
    this.subs.push(this.storeStep2Service
      .fetchPeopleAvailability(
        Number(this.storeId),
        dateFrom,
        dateTo,
        this.peopleNum,
        this.reservationDay,
        this.storeType,
        this.reservationId,
        this.fromPage
      )
      .subscribe((availabilityDays) => {
        // if (this.storeType !== StoreTypeIdEnum.RAKADIKA) {
          this.monthViewDays.forEach((monthViewDay) => {
            let mDate = monthViewDay.date;
            let mMonth = mDate.getMonth();
            let mDay = mDate.getDate();
            let mYear = mDate.getFullYear();
            let tfind: Availability = availabilityDays.find(
              (availabilityDay) => {
                if (mDate.getDate() === availabilityDay.date.getDate()) {
                  let aDate = availabilityDay.date;
                  let aMonth = aDate.getMonth();
                  let aDay = aDate.getDate();
                  let aYear = aDate.getFullYear();
                  if (mMonth === aMonth && mDay === aDay && mYear === aYear) {
                    return true;
                  }
                  return false;
                }
              }
            );

            // const dayOfMonth = monthViewDay.date.getDate();
            // let openDay = this.scheduleDays.find(
            //   (day) => day.id === dayOfMonth
            // );


            if (tfind) {
              // if (openDay) {
              //   monthViewDay.inMonth = tfind.availability;
              // } else {
              //   monthViewDay.inMonth = false;
              // }
              monthViewDay.inMonth = tfind.availability;
            } else {
              monthViewDay.inMonth = false;
            }
            return monthViewDay;
          });
        // }

        this.plus_minus_clicked = true;

        this.checkSameSelectedDay();

        if (this.reservationDay) {
          const rDate = this.reservationDay.date;
          const rMonth = rDate.getMonth();
          const rDay = rDate.getDate();
          const rYear = rDate.getFullYear();

          if (this.storeType === StoreTypeIdEnum.RAKADIKA) {
            // we should refresh the day times with the new ones for the selected day schedule
            // find the date that is the same with the selected day now (reservationDay)
            let avDay = availabilityDays.find((availabilityDay) => {
              let aDate = availabilityDay.date;
              let aMonth = aDate.getMonth();
              let aDay = aDate.getDate();
              let aYear = aDate.getFullYear();
              if (rMonth === aMonth && rDay === aDay && rYear === aYear) {
                return true;
              }
              return false;
            });

            // ---- Mporei na ginei kai sto back end auto ---- //
            const nowDate = new Date(Date.now());
            const nowHours = nowDate.getHours();
            const nowMinutes = nowDate.getMinutes();
            const nowDay = nowDate.getDate();
            const nowMonth = nowDate.getMonth();
            const nowYear = nowDate.getFullYear();
            let daytimesNow: DayTimes[] = [];

            if (avDay) {
              // Check for the time, if the date is today. So you cannot do reservation if the time has passed
              if (rMonth === nowMonth && rDay === nowDay && rYear === nowYear) {
                daytimesNow = avDay.dayTimes.filter((daytime) => {
                  if (Number(daytime.hours) === nowHours) {
                    if (
                      nowMinutes >= 0 &&
                      nowMinutes <= 30 &&
                      nowMinutes <= Number(daytime.minutes)
                    ) {
                      return true;
                    }
                    return false;
                  } else if (Number(daytime.hours) > nowHours) {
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
            this.availiableTimes = avDay.availability; //daytimesNow.length <= 0 ? false : true;
            
            this.storeSchedule.dayTimes = daytimesNow;

            if((!this.isRakadikaTimeReservation && this.isRakadikaTimeReservationNumber === 0 && this.fromTab === TabsEnum.RESERVATIONS) || !this.isRakadikaTimeReservation && this.fromTab !== TabsEnum.RESERVATIONS) {
              // New times now. So the hours and minutes that are available maybe have changed.
              // We should set it to null, so the user open and select the new ones
              this.rakadikaTime = null;
            }

            //if has availiable times
            if (this.availiableTimes) {
              if(!this.isRakadikaTimeReservation && !this.rakadikaTime) {
                //Take the first possible time for reservation for this rakomeladiko
                this.currentSelectedHours = {
                  Hours: {
                    //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
                    value: this.storeSchedule.dayTimes[0].hours,
                  },
                };

                this.currentSelectedMinutes = {
                  Minutes: {
                    value: this.storeSchedule.dayTimes[0].minutes,
                  },
                };
              } else {
                const daytime: DayTimes = this.storeSchedule.dayTimes.find(day => day.hours === this.rakadikaTime.hours && day.minutes === this.rakadikaTime.minutes);
                this.currentSelectedHours = {
                  Hours: {
                    //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
                    value: daytime.hours,
                  },
                };

                this.currentSelectedMinutes = {
                  Minutes: {
                    value: daytime.minutes,
                  },
                };
                this.isRakadikaTimeReservation = false;
                this.isRakadikaTimeReservationNumber--;
              }
            }
          }
          this.refreshSelectedDayInCalendar();
        }

        if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
          this.fetchBarSeatsSubject$.next(true);
        }

        this.refresh.next();
      }));
  }

  checkSameSelectedDay(): void {
    // if the day that is selected is not the same then change the ui and appear the new selected day
    if (
      this.previousReservationDay &&
      this.previousReservationDay.date.getTime() !==
        this.reservationDay?.date.getTime()
    ) {
      const index = this.monthViewDays.findIndex(
        (monthDay) =>
          monthDay.date.getTime() ===
          this.previousReservationDay.date.getTime()
      );
      this.monthViewDays[index].cssClass = undefined;
    }

    this.previousReservationDay = this.reservationDay;
  }

  refreshSelectedDayInCalendar(): void {
    //refresh the selected reservation day in calendar days
    const reservationDayIndex = this.monthViewDays.findIndex(
      (monthDay) =>
        monthDay.date.getTime() === this.reservationDay.date.getTime()
    );

    if (this.monthViewDays[reservationDayIndex].inMonth) {
      this.monthViewDays[reservationDayIndex].cssClass = "selected-day-of-month";
      this.reservationDay.cssClass = "selected-day-of-month"
      this.reservationDay.inMonth = true;
      if(this.store.floorPlanEnabled && this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
        this.scrollToFloorPlan();
      } else if ((!this.store.floorPlanEnabled && (this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS)) || ((this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) && this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) ) {
        this.scrollToBarSeats();
      } else {
        this.scrollToBottom();
      }
    } else {
      this.monthViewDays[reservationDayIndex].cssClass = undefined;
      this.reservationDay.cssClass = undefined
      this.reservationDay.inMonth = false;
      this.selectedEvent = null;
      this.attendanceTime = null;
      this.reservationDay = null;
      this.reservationDay$.next(null);
      if (this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
        this.barSelectedSeats = [];
      }
    }    
  }

  selectedDay(selected: {day: MonthViewDay, sourceEvent: any}): void {
    this.attendanceTime = null;
    this.selectedEvent = null;

    if (selected.day.inMonth && !this.availabilityLoading) {
      this.reservationDay = selected.day;
      this.reservationDay$.next(this.reservationDay);

      if (this.previousReservationDay) {
        this.previousReservationDay.cssClass = undefined;
      }
      // set the target's day border and background because is selected
      this.reservationDay.cssClass = "selected-day-of-month";

      //diathesimotita kathe fora pou epilegei imera an exei valei idi atoma
      this.storeSchedule = this.store.weeklySchedule.find(
        (storeSchedule) => storeSchedule.day.getDate() === selected.day.date.getDate()
      );

      if (!this.store.floorPlanEnabled && (this.storeType === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.BAR_CLUBS || this.storeType === StoreTypeIdEnum.LIVESTAGES) && this.store.peopleEnabled ) {
        if (this.bottlesNum === 0) {
          this.bottlesNum = 1;
        }
        
        if (this.peopleNum === 0) {
          this.plusClick(CountersEnum.PlusPeople);
        } else {
          if (this.bottlesNum * this.storeSchedule.people < this.peopleNum) {
            this.bottlesNum = Math.ceil(
              this.peopleNum / this.storeSchedule.people
            );
          }
          this.checkAvailability();
        }
      } else 
      if (this.storeType === StoreTypeIdEnum.RAKADIKA || this.storeType === StoreTypeIdEnum.BAR_RAKADIKA) {
        if (this.storeType === StoreTypeIdEnum.RAKADIKA) {
          this.availiableTimes = true;
          this.rakadikaTime = null;
        }

        if (this.peopleNum === 0) {
          this.plusClick(CountersEnum.PlusPeople);
        } else {
          this.checkAvailability();
        }
      } else if(this.store.floorPlanEnabled) {       
        if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
          if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
            this.barSelectedSeats = [];
            this.checkAvailability();
            // this.fetchBarSeatsSubject$.next(true);
          } else {
            if (this.bottlesNum === 0) {
              this.bottlesNum = 1;
            }
  
            if (this.peopleNum === 0) {
              this.plusClick(CountersEnum.PlusPeople);
            } else {
              if (this.bottlesNum * this.storeSchedule.people < this.peopleNum) {
                this.bottlesNum = Math.ceil(
                  this.peopleNum / this.storeSchedule.people
                );
              }
              this.checkAvailability();
            }
          }
        } else if(this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
          /**
         * For the Livestages When the day change, the selectesSeats should be empty because maybe they are already reserved
         * Also we need to fetch the new Floor Plan for that day, because it will have different reserverved seats
         */
          this.selectedSeats = [];
          const plan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan.plan : this.store.floorPlan.plan;
          this._floorPlan.next(plan);
          this._fetchStorePlanInfoSubject.next(this.storeSchedule);
        }
      } else if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
        this.barSelectedSeats = [];
        this.checkAvailability();
        // this.fetchBarSeatsSubject$.next(true);
      }
    }
  }

  fetchBarSeats(): void {

  }

  attendanceTimeSelection(attendanceTime: DayTimes, after: boolean): void {
    this.attendanceTime = attendanceTime;
    if(after) {
      this.after = true;
    } else {
      this.after = false;
    }
  }

  checkReservation(floorPlanContainer: ElementRef, rendered: Renderer2): void {
    this.plus_minus_clicked = false;
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.reservationDay = null;
    this.reservationDay$.next(null);
    this.previousReservationDay = null;
    this.monthViewDays = [];
    this.attendanceTime = null;
    this.selectedEvent = null;
    this.storeSchedule = null;
    this.planLoading = false;
    this.isLiveStagesEdit = false;
    this.viewPeriod = null;
    this.studentPass = false;
    this.currentReservedDay = null;
    
    if(this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
      if(this.store.floorPlanEnabled) {
        const plan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan.plan : this.store.floorPlan.plan;
        this._floorPlan.next(plan);
      }
    } else if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
      if (this.store.barSeats) {
        this.storeBarSeats = this.storeSchedule?.specialBarSeats ? this.storeSchedule?.specialBarSeats : this.store.barSeats;
        this.barPlacesEnumArr = [];
        this.storeBarSeats?.barSeatsInfo.forEach(p => {
          this.barPlacesEnumArr.push(p.name);
        });
      }
      this.selectedSeats = [];
    }

    this.refresh.next();
  }

  studentPassInfo(): void {
    this.modalCtrl.create({
      component: DetailsModalPage,
      componentProps: {
        title: 'Φοιτητικό Πάσο',
        text: 'Το άτομο που κάνει κράτηση πρέπει να έχει το φοιτητικό πάσο και την ταυτότητα του μαζί. Σε περίπτωση που δεν τα έχει το μαγαζί θα χρεώσει τις κανονικές τιμές για την ημέρα. Προχωρόντας στο επόμενο βήμα αποδέχεστε αυτόν τον όρο',
        from: 'student-pass-info'
      }
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
    });
  
  }

  selecteBarSeat(barSeatsInfo: BarSeatsInfo, infoId: string): void {
    const reservedSeatInfoPrevious: BarReservedSeatsInfo = this.barSeatsReservedSeats.reservedSeatsInfo.find(b => b.infoId === infoId);
    const haveAlreadyPickedBarSeat: BarSelectedSeatsInfo = this.barSelectedSeats.find(b => b.infoId === infoId);

    if(reservedSeatInfoPrevious.isAvailable && !haveAlreadyPickedBarSeat && this.store.barSeats?.maxSeats > this.barSelectedSeats.length) {
      this.barSeatsLoading = true;
      this.subs.push(this.storeStep2Service.fetchBarSeatsInfo(this.reservationDay.date, this.store.id).subscribe(barSeatsReservedSeats => {
        this.barSeatsReservedSeats = barSeatsReservedSeats;
        this.barSeatsReservedSeats.reservedSeatsInfo.forEach(b => {
          if(!b.isAvailable) {
            if(document.getElementById(b.infoId)) {
              this.rendered.setStyle(document.getElementById(b.infoId), 'opacity', '0.5');
  
              const haveAlreadyPickedSeatButNowIsAnvailiable: BarSelectedSeatsInfo = this.barSelectedSeats.find(ba => ba.infoId === b.infoId);
              if(haveAlreadyPickedSeatButNowIsAnvailiable) {
                this.rendered.removeClass(document.getElementById(b.infoId), 'selected-row');
                this.removeBarSeat(haveAlreadyPickedSeatButNowIsAnvailiable);
              }
              
            }
          } else {
            if(document.getElementById(b.infoId)) {
              this.rendered.removeStyle(document.getElementById(b.infoId), 'opacity');
              const haveAlreadyPickedSeatAndShowItMineAfterRefresh: BarSelectedSeatsInfo = this.barSelectedSeats.find(ba => ba.infoId === b.infoId);
              if(haveAlreadyPickedSeatAndShowItMineAfterRefresh) {
                this.rendered.addClass(document.getElementById(b.infoId), 'selected-row');
              }
            }
          }
        });
        
        const reservedSeatInfo: BarReservedSeatsInfo = this.barSeatsReservedSeats.reservedSeatsInfo.find(b => b.infoId === infoId);
      
        let tempBarSeat: BarSeatsInfoDetails = barSeatsInfo.barSeatsInfoDetails.find(b => b.infoId === infoId);
    
        if(tempBarSeat && this.reservationDay?.inMonth && reservedSeatInfo.isAvailable) {
          this.barSelectedSeats.push({
            id: barSeatsInfo.id,
            name: barSeatsInfo.name,
            ...tempBarSeat
          });
        }
        this.barSeatsLoading = false;
      }));
    } else if (reservedSeatInfoPrevious.isAvailable && !haveAlreadyPickedBarSeat && this.store.barSeats?.maxSeats === this.barSelectedSeats.length) {
      this.storeStep2Service.maxSeatsToast(this.store.barSeats?.maxSeats);
    } else {
      this.removeBarSeat(haveAlreadyPickedBarSeat);
    }

  }

  removeBarSeat(haveAlreadyPickedBarSeat: BarSelectedSeatsInfo): void {
    if (haveAlreadyPickedBarSeat && this.store.barSeats?.maxSeats >= this.barSelectedSeats.length && this.barSelectedSeats.length > 0) {
      const index = this.barSelectedSeats.indexOf(haveAlreadyPickedBarSeat);
      this.barSelectedSeats.splice(index, 1);
    }
  }

  fetchBarSeatsInfo(): void {
    this.storeBarSeats = this.storeSchedule?.specialBarSeats ? this.storeSchedule?.specialBarSeats : this.store.barSeats;
    this.barPlacesEnumArr = [];
    this.storeBarSeats?.barSeatsInfo.forEach(p => {
      this.barPlacesEnumArr.push(p.name);
    });
    
    if(this.reservationDay?.inMonth) {
      this.subs.push(this.storeStep2Service.fetchBarSeatsInfo(this.reservationDay.date, this.store.id).subscribe(barSeatsReservedSeats => {
        this.barSeatsReservedSeats = barSeatsReservedSeats;
        this.barSeatsReservedSeats.reservedSeatsInfo.forEach(b => {
          if(!b.isAvailable) {
            if(document.getElementById(b.infoId)) {
              this.rendered.setStyle(document.getElementById(b.infoId), 'opacity', '0.5');
            }
          } else {
            if(document.getElementById(b.infoId)) {
              this.rendered.removeStyle(document.getElementById(b.infoId), 'opacity');
              const haveAlreadyPickedSeatAndShowItMineAfterRefresh: BarSelectedSeatsInfo = this.barSelectedSeats.find(ba => ba.infoId === b.infoId);
              if(haveAlreadyPickedSeatAndShowItMineAfterRefresh) {
                this.rendered.addClass(document.getElementById(b.infoId), 'selected-row');
              }
            }
          }
        });
      }));
    }
  }

  continueDisabled(storeTypeIdEnum: StoreTypeIdEnum): boolean {
    if(!this.store?.floorPlanEnabled && this.store?.peopleEnabled && (storeTypeIdEnum === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.BAR_CLUBS || this.storeType === StoreTypeIdEnum.LIVESTAGES || this.storeType === StoreTypeIdEnum.BAR_RAKADIKA)) {
      return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime) || !(this.peopleNum > 0 || this.availabilityLoading);
    } else if(storeTypeIdEnum === StoreTypeIdEnum.RAKADIKA) {
      return (!this.reservationDay || !this.reservationDay.inMonth || !this.rakadikaTime) || !(this.peopleNum > 0 || this.availabilityLoading);
    } else if(this.store?.floorPlanEnabled) {
      if (this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
        return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime || !(this.selectedSeats.length > 0) || this.planLoading);
      } else if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
        if(storeTypeIdEnum === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
          return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime || !(this.barSelectedSeats.length > 0) || this.availabilityLoading);
        } else {
          return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime) || !(this.peopleNum > 0 || this.availabilityLoading);
        }
      }
    } else if(!this.store?.floorPlanEnabled && this.store?.peopleEnabled && (storeTypeIdEnum === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS)) {
      return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime || !(this.barSelectedSeats.length > 0) || this.availabilityLoading);
    }
  }
  
  continueStep3(): void {
    if(this.selectedSeats?.length > 0 || this.barSelectedSeats.length > 0) {

      this.alertCtrl.create({
        keyboardClose: true,
        backdropDismiss: false,
        header: 'Ενημέρωση',
        message: 'Η θέση θα δεσμευτεί προσωρινά. Θα έχεις 3 λέπτα για να ολοκληρώσεις την κράτηση.',
        cssClass: 'my-alert-class',
        buttons: [
          {
            text: 'OK',
            handler: () => {
              this.continueStep3Details();
            }
          },
          {
            text: 'Ακύρωση',
            handler: () => {
  
            }
          }
        ]
      }).then((alertElement: HTMLIonAlertElement) => {
        alertElement.present();
      });
    } else {
      this.continueStep3Details();
    }

  }

  back(): void {
    if(this.fromTab === TabsEnum.STORES) {
        const animations: NavigationOptions = { 
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
        }
        this.storage.set('back-to-store', true);
        this.navCtrl.navigateBack(['/', 'home', 'tabs','stores-tab', 'store', this.store.id], animations);
    } else if(this.fromTab === TabsEnum.PROFILE) {
        if(this.fromPage.includes('reviews/review-detail')) {
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'merge',
              queryParams: {
                fromPage: null
              }
            };
      
            const lastIndexOfSlash: number = this.fromPage.lastIndexOf('/');
            const reviewId: number = Number(this.fromPage.substring(lastIndexOfSlash+1));
            
            this.navCtrl.navigateBack(['/', 'home', 'tabs','profile-tab', 'reviews', 'review-detail', reviewId], animations);
          } else {
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
            };
            this.storage.set('back-to-store', true);
            this.navCtrl.navigateBack(['/', 'home', 'tabs','profile-tab', this.fromPage, 'store', this.store.id], animations);
        }
    } else if(this.fromTab === TabsEnum.RESERVATIONS) {
        const animations: NavigationOptions = {
            animation: leavingAnimation,
            queryParamsHandling: "merge",
            queryParams: {
              fromTab: null,
            },
        };
        this.navCtrl.navigateBack(
            [
              "/",
              "home",
              "tabs",
              "reservations-tab",
              "reservation",
              this.reservationId,
            ],
            animations
        );
        this.storage.remove("reservationInfo");
    } else if(this.fromTab === TabsEnum.NOTIFICATIONS) {
      const animations: NavigationOptions = { 
          animation: leavingAnimation,
          queryParamsHandling: 'preserve'
      }
      this.storage.set('back-to-store', true);
      this.navCtrl.navigateBack(['/', 'home', 'tabs','notifications-tab', 'store', this.store.id], animations);
  }

  }

  onDestroy(): void {
    this.fetchBarSeatsInfoSub?.unsubscribe();
    this.subs.forEach(s => s.unsubscribe());
  }
  
  scrollToFloorPlan(): void {
    var titleELe = document.getElementById('floorPlan');
    this.content.scrollToPoint(0, titleELe.offsetTop, 1000);
  }

  scrollToBarSeats(): void {
    var titleELe = document.getElementById('barSeats');
    this.content.scrollToPoint(0, titleELe.offsetTop, 1000);
  }

  scrollToBottom(): void {
    this.content.scrollToBottom(1500);
  }

  private continueStep3Details(): void {
    let preReservationDetails: ReservationDetails;

    // let now = new Date()
    // now.setHours(0, 0); // σημερινή ημέρα μόλις μπηκες 12 το βραδυ // 20/10/22 12:00
    // now.setHours(24, 0); //επόμενη ημέρα μόλις μπήκε 12 το βράδυ // 21/10/22 12:00

    let mapAttendanceTime: DayTimes;
    if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
      mapAttendanceTime = {
        hours: this.rakadikaTime.hours === '24' ? '0' : this.rakadikaTime.hours,
        minutes: this.rakadikaTime.minutes,
        discount: this.rakadikaTime.discount,
        after: this.rakadikaTime.after
      }
    } else {
      mapAttendanceTime = {
        hours: this.attendanceTime.hours === '12' && this.after ? '0' : this.attendanceTime.hours,
        minutes: this.attendanceTime.minutes,
        after: this.after
      }
    }
    

    if (
      !this.store.floorPlanEnabled && this.store.peopleEnabled &&
      (this.storeType === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.BAR_CLUBS || this.storeType === StoreTypeIdEnum.LIVESTAGES || this.storeType === StoreTypeIdEnum.BAR_RAKADIKA)
    ) {
      if (this.storeType === StoreTypeIdEnum.BAR_RAKADIKA) {
        preReservationDetails = {
          id: this.store.id,
          name: this.store.name,
          storeType: this.store.storeType,
          address: this.store.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: this.storeSchedule.price,
          time: mapAttendanceTime,
          dealInfo: null,
          floorPlanEnabled: this.store.floorPlanEnabled,
          peopleEnabled: this.store.peopleEnabled,
          liveStagesInfo: null,
          participationPoints: this.store.participationPoints,
          barSelectedSeats: null
        };
      } else {
        preReservationDetails = {
          id: this.store.id,
          name: this.store.name,
          storeType: this.store.storeType,
          address: this.store.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: this.storeSchedule.price,
          beverageNum: this.bottlesNum,
          time: mapAttendanceTime,
          dealInfo: null,
          floorPlanEnabled: this.store.floorPlanEnabled,
          peopleEnabled: this.store.peopleEnabled,
          liveStagesInfo: {
            segment: this.selectedSegment,
            studentPass: this.studentPass,
            selectedSeats: []
          },
          participationPoints: this.store.participationPoints,
          barSelectedSeats: null
        };
      }
    } else if (this.store.floorPlanEnabled) {
      if(this.selectedSegment === FloorPlanChoicesEnum.SEAT) {
        preReservationDetails = {
          id: this.store.id,
          name: this.store.name,
          storeType: this.store.storeType,
          address: this.store.address,
          reservationDay: this.reservationDay,
          people: 0,
          price: 0,
          beverageNum: 0,
          time: mapAttendanceTime,
          dealInfo: null,
          floorPlanEnabled: this.store.floorPlanEnabled,
          peopleEnabled: this.store.peopleEnabled,
          liveStagesInfo: {
            segment: this.selectedSegment,
            studentPass: false,
            selectedSeats: this.selectedSeats
          },
          participationPoints: this.store.participationPoints,
          barSelectedSeats: null
        };
      } else if(this.selectedSegment === FloorPlanChoicesEnum.PEOPLE) {
        if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
          preReservationDetails = this.barPreReservation(preReservationDetails, mapAttendanceTime);
        } else {
          preReservationDetails = {
            id: this.store.id,
            name: this.store.name,
            storeType: this.store.storeType,
            address: this.store.address,
            reservationDay: this.reservationDay,
            people: this.peopleNum,
            price: this.storeSchedule.price,
            beverageNum: this.bottlesNum,
            time: mapAttendanceTime,
            dealInfo: null,
            floorPlanEnabled: this.store.floorPlanEnabled,
            peopleEnabled: this.store.peopleEnabled,
            liveStagesInfo: {
              segment: this.selectedSegment,
              studentPass: this.studentPass,
              selectedSeats: []
            },
            participationPoints: this.store.participationPoints,
            barSelectedSeats: null
          };
        }

      }
      this.selectedSegment = FloorPlanChoicesEnum.SEAT; // if the user click to go back, the floor pln should be open again to rendered
    } else if (this.storeType === StoreTypeIdEnum.RAKADIKA) {
      preReservationDetails = {
        id: this.store.id,
        name: this.store.name,
        storeType: this.store.storeType,
        address: this.store.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeSchedule.price,
        time: mapAttendanceTime, //this.rakadikaTime,
        dealInfo: null,
        floorPlanEnabled: this.store.floorPlanEnabled,
        peopleEnabled: this.store.peopleEnabled,
        liveStagesInfo: null,
        participationPoints: this.store.participationPoints,
        barSelectedSeats: null
      };
    } else if (!this.store.floorPlanEnabled && this.store.peopleEnabled && (this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS)) {
      preReservationDetails = this.barPreReservation(preReservationDetails, mapAttendanceTime);
    }

    this.storage
      .set('preReservationDetails', preReservationDetails)
      .then(() => {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParamsHandling: 'preserve'
        };

        const url = this.router.url.replace("store-step2", "store-step3");
        this.navCtrl.navigateForward(url, animations);
      });
  }

  private barPreReservation(preReservationDetails: ReservationDetails, mapAttendanceTime: DayTimes): ReservationDetails {
    let barSeats: BarSeatsInfo[] = Array.from(new Set(this.barSelectedSeats.map(s => s.id))).map(id => {
      return {
        id: this.barSelectedSeats.find(s => s.id === id).id,
        name: this.barSelectedSeats.find(s => s.id === id).name,
        barSeatsInfoDetails: []
      }
    });

    this.barSelectedSeats.forEach(b => {
      let seat = barSeats.find(s => s.id === b.id)
      seat.barSeatsInfoDetails.push({
        infoId: b.infoId,
        people: b.people,
        minPeople: b.minPeople,
        maxPeople: b.maxPeople,
        minPrice: b.minPrice,
        seatName: b.seatName
      });
    });

    preReservationDetails = {
      id: this.store.id,
      name: this.store.name,
      storeType: this.store.storeType,
      address: this.store.address,
      reservationDay: this.reservationDay,
      people: 0,
      price: 0,
      time: mapAttendanceTime,
      dealInfo: null,
      floorPlanEnabled: this.store.floorPlanEnabled,
      peopleEnabled: this.store.peopleEnabled,
      liveStagesInfo: null,
      participationPoints: this.store.participationPoints,
      barSelectedSeats: barSeats
    };

    return preReservationDetails;
  }
}
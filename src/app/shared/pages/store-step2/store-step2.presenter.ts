import {
  ChangeDetectorRef,
  ElementRef,
  Injectable,
  Renderer2,
} from "@angular/core";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import {
  ActionSheetButton,
  ActionSheetController,
  LoadingController,
  MenuController,
  ModalController,
  NavController,
  PickerController
} from "@ionic/angular";
import { MonthViewDay } from "calendar-utils";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, Subscription } from "rxjs";
import {
  CalendarEvent,
  CalendarMonthViewBeforeRenderEvent,
  CalendarView,
} from "angular-calendar";
import { endOfWeek, endOfDay, addWeeks, addHours } from "date-fns";
import RRule from "rrule";
import { ViewPeriod } from "calendar-utils";
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { DealModal } from "../../models/DealModal.model";
import { Days, StoresService } from "../../services/stores.service";
import { Reservations } from "../../models/Reservations.model";
import { ListingStore } from "../../models/ListingStore.model";
import { MinimumReservation } from "../../models/minimumReservation.model";
import { ListingSchedule } from "../../models/ListingSchedule.model";
import { Counters, LiveStagesChoices, StoreTypeIdEnum, Tabs } from "../../models/enums.model";
import { StorageService } from "../../../shared/services/storage.service";
import { StoreStep2Service } from "../../../shared/services/store-step2.service";
import { StoreTabService } from "../../../shared/services/store-tab.service";
import { enter_leavingAnimation, leavingAnimation } from "../../animation";
import { ReservationDetails } from "../../models/ReservationDetails.model";
import { DealModalPage } from "../deal-modal/deal-modal.page";
import { DayTimes } from "../../models/DayTimes.model";
import { Availability } from "../../models/Availability.model";
import { RecurringEvent } from "../../models/RecurringEvent.model";
import * as _ from 'lodash';
import { SeatsInfo, SelectedSeatsInfo } from "../../models/SeatsInfo.model";
import { FloorPlanInfo, ReservedSeatsInfo } from "../../models/FloorPlanInfo.model";
import { DetailsModalPage } from "../details/details-modal.page";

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
  black: {
    primary: "#000000"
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
  titlePrice: number;
  reservationDay: MonthViewDay = null;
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
  hours: string[] = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
  ];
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
  scheduleDays: Days[];
  refresh: Subject<any> = new Subject();
  availiableTimes: boolean;
  fromPage: string;
  fromTab: string;

  clubsImages: string[] = [
    "../../../../assets/img/clubs/1.jpg",
    "../../../../assets/img/clubs/2.jpg",
    "../../../../assets/img/clubs/3.jpg",
    "../../../../assets/img/clubs/4.jpg",
    "../../../../assets/img/clubs/5.jpg",
    "../../../../assets/img/clubs/6.jpg",
    "../../../../assets/img/clubs/7.jpg",
    "../../../../assets/img/clubs/8.jpg",
  ];
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 4,
    speed: 400,
    direction: "vertical",
  };

  reservation: Reservations;
  currentReservedDay: Date;

  availabilityLoading: boolean = false;
  availabilityLoadingFirst: boolean = true;

  attendanceTime: DayTimes;
  checkAttendance: boolean = false;

  selectedEvent: CalendarEvent<any>;
  storeTypeIdEnum = StoreTypeIdEnum;

  userImage: string; //= "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c"

  selectedSegment: LiveStagesChoices = LiveStagesChoices.SEAT;
  selectedSeats: SelectedSeatsInfo[] = [];
  selectedSeatsMaximumPeople: number = 0; 
  planLoading: boolean = false;
  studentPass: boolean = false;
  subs: Subscription[] = [];

  private _floorPlan = new Subject<string>();

  liveStagesChoices = LiveStagesChoices;

  constructor(
    private navCtrl: NavController,
    private storesService: StoresService,
    private modalCtrl: ModalController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private storeStep2Service: StoreStep2Service,
    private pickerController: PickerController,
    private storeTabService: StoreTabService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private actionSheetController: ActionSheetController
  ) {}

  init(route: ActivatedRoute) {
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    let dat = new Date(Date.now());
    let itemDay = this.days.find((day) => day.id === dat.getDay());
    this.currentDay = itemDay.id;
    this.selectedEvent = null;
    this.selectedSegment = LiveStagesChoices.SEAT;

    route.queryParams.subscribe((queryParams) => {
      this.fromPage = queryParams.fromPage;
      this.fromTab = queryParams.fromTab;
    });

    console.log('SelectedSegment: ', this.selectedSegment);

    route.paramMap.subscribe({
      next: (paramMap) => {
        this.loadingCtrl.create({ keyboardClose: true }).then((loadingel) => {
          loadingel.present();

          if (this.fromTab === Tabs.RESERVATIONS) {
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

            if (this.fromTab === "profile-tab") {
              this.navCtrl.navigateBack(
                "/home/tabs/profile-tab/" + this.fromPage,
                animations
              );
            } else {
              this.navCtrl.navigateBack("/home/" + this.fromTab, animations);
            }

            return;
          }

          this.storeId = paramMap.get("storeId");

          this.storage
            .get("reservationInfo")
            .then((reservationInfo) => {
                if(this.fromTab === Tabs.RESERVATIONS) {
                    if (!reservationInfo) {
                        const animations: NavigationOptions = {
                          animation: leavingAnimation,
                        };
                        this.navCtrl.navigateBack("/home/reservations-tab", animations);
                        return;
                      }

                    this.currentReservedDay = new Date(
                    reservationInfo.currentReservedDay
                    );
                    this.peopleNum = reservationInfo.currentReservedPeople;
                    this.bottlesNum = reservationInfo.currentReservedBottles;
                }
            })
            .then(() => {
              
              this.storesService
                .fetchStepStoreDetails(Number(this.storeId))
                .subscribe((store) => {
                  if (!store) {
                    const animations: NavigationOptions = {
                      animation: leavingAnimation,
                    };
                    if (this.fromTab === "stores-tab") {
                      this.navCtrl.navigateBack(
                        "/home/tabs/stores-tab/store/" + this.storeId
                      );
                    } else if (this.fromTab === "profile-tab") {
                      this.navCtrl.navigateBack(
                        "/home/tabs/profile-tab/" +
                          this.fromPage +
                          "/store/" +
                          this.storeId
                      );
                    } else if (this.fromTab === "reservations-tab") {
                      this.navCtrl.navigateBack(
                        "/home/tabs/reservations-tab/reservation/" +
                          this.reservationId,
                        animations
                      );
                    }

                    this.loadingCtrl.dismiss();
                    return;
                  }

                  this.store = _.cloneDeep(store);
                  this.storeType = this.store.storeType;

                  // We don't care about the selected segment
                  if(this.storeType !== StoreTypeIdEnum.liveStages) {
                    this.selectedSegment = null;
                  }

                  if (this.fromTab === Tabs.STORES || this.fromTab === Tabs.PROFILE) {
                    this.storeSchedule = store.weeklySchedule.find(
                      (storeSchedule) => storeSchedule.day === this.currentDay
                    );
                  } else if (this.fromTab === Tabs.RESERVATIONS) {
                    this.storeSchedule = store.weeklySchedule.find(
                      (storeSchedule) =>
                        storeSchedule.day === this.currentReservedDay.getDay()
                    );
                  }

                  if (this.storeSchedule) {
                    this.storeSchedule.dayTimes = [];
                    this.titlePrice = this.storeSchedule.price;
                  }

                  this.scheduleDays = this.store.weeklySchedule.map(
                    (schedule) => {
                      let scheduleDay = this.days.find(
                        (day) => day.id === schedule.day
                      );
                      return scheduleDay;
                    }
                  );

                  // Take the default Floor Plan because the user has not selected any day yet.
                  if(this.store.floorPlan.enabled) {
                    this._floorPlan.next(this.store.floorPlan.plan);
                  }
                  
                  this.isLoading = false;
                  this.loadingCtrl.dismiss();
                });
            });
        });
      },
    });
  }

  floorPlanEnabled(dataContainer: ElementRef) {
    // Take the default Floor Plan because the user has not selected any day yet.
      this.subs.push(this._floorPlan.subscribe(floorPlan => {
        dataContainer.nativeElement.innerHTML = floorPlan;
      }))
  }

  willEnter() {
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.previousReservationDay = null;
    this.availiableTimes = true;
    this.plus_minus_clicked = false;
    this.monthViewDays = [];
    this.menuCtrl.enable(false, "m1");
    this.attendanceTime = null;
    this.selectedEvent = null;
    this.planLoading = false;
    this.selectedSegment = LiveStagesChoices.SEAT;
    this.selectedSeats = []

    let dat = new Date(Date.now());
    let itemDay = this.days.find((day) => day.id === dat.getDay());
    this.currentDay = itemDay.id;

    this.storeStep2Service.getImage().subscribe(userImage => {
      this.userImage = userImage;
    })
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
                };
              }
              console.log(this.rakadikaTime);
            },
          },
        ],
        columns: this.getPickerColumns(),
      };

      let picker: HTMLIonPickerElement = await this.pickerController.create(
        options
      );
      picker.addEventListener("ionPickerColChange", async (event: any) => {
        console.log(event);
        const data = event.detail;
        const colSelectedIndex = data.selectedIndex;
        const colOptions = data.options;

        //take the value for the column with name: data.name
        const changeData: any = {};
        changeData[data.name] = {
          value: colOptions[colSelectedIndex].value,
        };
        console.log(changeData);
        if (data.name === "Hours") {
          this.currentSelectedHours[data.name] = changeData[data.name];
          console.log(this.currentSelectedHours);
        } else if (data.name === "Minutes") {
          this.currentSelectedMinutes[data.name] = changeData[data.name];
          console.log(this.currentSelectedMinutes);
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
      options.push({
        text: element,
        value: element,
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

  beforeMonthViewRender(
    renderEvent: CalendarMonthViewBeforeRenderEvent,
    cdr: ChangeDetectorRef
  ): void {

    if (!this.viewPeriod && this.storeType !== StoreTypeIdEnum.liveStages) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];
      this.store.weeklySchedule.forEach((schedule: ListingSchedule) => {
        let scheduleDay = this.days.find((day) => day.id === schedule.day);

        if((!schedule.hasEvent && schedule.deals?.length === 0)) {
          this.renderNoEvent(renderEvent);
        } else {
          this.renderEvents(scheduleDay, schedule, renderEvent);
        }
        
      });
      cdr.detectChanges();
    }

    if (this.storeType === StoreTypeIdEnum.liveStages && !this.viewPeriod ) {
      this.viewPeriod = renderEvent.period;
      this.calendarEvents = [];
      this.store.weeklySchedule.forEach((schedule: ListingSchedule) => {
        let scheduleDay = this.days.find((day) => day.id === schedule.day);
        if(this.selectedSegment === LiveStagesChoices.SEAT) {
          this.renderNoEvent(renderEvent);
        } else if(this.selectedSegment === LiveStagesChoices.PEOPLE) {
          this.renderEvents(scheduleDay, schedule, renderEvent);
        }
        cdr.detectChanges();
      });

    }

    renderEvent.body.forEach((day) => {
      day.date.setHours(6); //mou to gyrizei to back-end me autin tin wra kai to ebala kai egw
      if (!this.plus_minus_clicked) {
        const dayOfMonth = day.date.getDay();
        const openDay = this.scheduleDays.find((day) => day.id === dayOfMonth);
        const dateFrom: Date = new Date(Date.now());

        if (
          openDay &&
          (dateFrom.getTime() <= day.date.getTime() ||
            (dateFrom.getUTCDate() === day.date.getUTCDate() &&
              dateFrom.getUTCMonth() + 1 === day.date.getUTCMonth() + 1 &&
              dateFrom.getUTCFullYear() === day.date.getUTCFullYear()))
        ) {
          day.inMonth = true;

          if(this.fromTab === 'reservations-tab') {
            // Should be selected the day from the edit reservation
            if (
                day.date.getUTCDate() === this.currentReservedDay.getUTCDate() &&
                day.date.getUTCMonth() + 1 ===
                this.currentReservedDay.getUTCMonth() + 1 &&
                day.date.getUTCFullYear() ===
                this.currentReservedDay.getUTCFullYear()
            ) {
                this.previousReservationDay = day;
                this.reservationDay = day;

                day.cssClass = "selected-day-of-month";
                this.checkAvailability();
            }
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
        let cMonth = cDate.getUTCMonth() + 1;
        let cDay = cDate.getUTCDate();
        let cYear = cDate.getUTCFullYear();

        const monethViewDay = this.monthViewDays.find(
          (monthDay) =>
            cDay === monthDay.date.getUTCDate() &&
            cMonth === monthDay.date.getUTCMonth() + 1 &&
            cYear === monthDay.date.getUTCFullYear()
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

  renderEvents(scheduleDay: Days, schedule: ListingSchedule, renderEvent: CalendarMonthViewBeforeRenderEvent): void {
    /**
     * Search for deals and show them with green circle
     */
    if (schedule.deals && schedule.deals.length > 0) {
      let recurringEvent: RecurringEvent = {
        color: colors.green,
        title: "Τα deals για σήμερα είναι " + schedule.deals.length,
        rrule: {
          freq: RRule.WEEKLY,
          byweekday: [scheduleDay.rruleDay],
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
        date.setHours(23, 30); //wra apo to back end kai auti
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
          freq: RRule.WEEKLY,
          byweekday: [scheduleDay.rruleDay],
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
  }

  renderNoEvent(renderEvent: CalendarMonthViewBeforeRenderEvent): void {
    /**
     * If do not have any deals or party add a default party but be transperent
     * Also if Livestages choice is seat that do not show deals or party
     */
    let recurringEvent: RecurringEvent = {
      color: colors.black,
      title: "No event",
      rrule: {
        freq: RRule.WEEKLY,
        byweekday: [RRule.MO],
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
      date.setHours(23, 30); //wra apo to back end kai auti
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
    if (minusName === Counters.MinusPeople) {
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
          this.peopleNum % this.storeSchedule.person === 0
        ) {
          const tempBottleNum = Math.floor(
            this.peopleNum / this.storeSchedule.person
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
          this.bottlesNum * this.storeSchedule.person < this.peopleNum
        ) {
          this.peopleNum = this.bottlesNum * this.storeSchedule.person;
        }
      }
    }
  }

  plusClick(plusName: string): void {

    if (plusName === Counters.PlusPeople) {
      if (this.peopleNum < this.store.maxPeople) {

        this.peopleNum++;
        this.checkAvailability();

        // if is 1 person more that the capcity then take the right amount of bottles for this number
        if (
          this.storeSchedule &&
          this.peopleNum % this.storeSchedule.person === 1 &&
          this.storeType !== StoreTypeIdEnum.rakadika
        ) {
          this.bottlesNum = Math.ceil(
            this.peopleNum / this.storeSchedule.person
          );
        }
      } else if (!this.storeSchedule) {
        this.peopleNum++;
      }
    } else if (plusName === Counters.PlusBottle) {
      this.bottlesNum++;
    }
  }

  checkAvailability(): void {
    this.availabilityLoading = true;
    const dateFrom: Date = new Date(Date.now());
    const dateTo: Date = addWeeks(endOfWeek(dateFrom), 3.6);
    this.storeStep2Service
      .fetchPeopleAvailability(
        Number(this.storeId),
        dateFrom,
        dateTo,
        this.peopleNum,
        this.storeType,
        this.reservationId,
        this.fromPage
      )
      .subscribe((availabilityDays) => {
        if (this.storeType !== StoreTypeIdEnum.rakadika) {
          this.monthViewDays.forEach((monthViewDay) => {
            let mDate = monthViewDay.date;
            let mMonth = mDate.getUTCMonth() + 1;
            let mDay = mDate.getUTCDate();
            let mYear = mDate.getUTCFullYear();
            let tfind: Availability = availabilityDays.find(
              (availabilityDay) => {
                if (mDate.getUTCDate() === availabilityDay.date.getUTCDate()) {
                  let aDate = availabilityDay.date;
                  let aMonth = aDate.getUTCMonth() + 1;
                  let aDay = aDate.getUTCDate();
                  let aYear = aDate.getUTCFullYear();
                  if (mMonth === aMonth && mDay === aDay && mYear === aYear) {
                    return true;
                  }
                  return false;
                }
              }
            );

            const dayOfMonth = monthViewDay.date.getDay();
            let openDay = this.scheduleDays.find(
              (day) => day.id === dayOfMonth
            );
            if (tfind) {
              if (openDay) {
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

        this.checkSameSelectedDay();

        if (this.reservationDay) {
          const rDate = this.reservationDay.date;
          const rMonth = rDate.getUTCMonth() + 1;
          const rDay = rDate.getUTCDate();
          const rYear = rDate.getUTCFullYear();

          if (this.storeType === StoreTypeIdEnum.rakadika) {
            // we should refresh the day times with the new ones for the selected day schedule
            // find the date that is the same with the selected day now (reservationDay)
            let avDay = availabilityDays.find((availabilityDay) => {
              let aDate = availabilityDay.date;
              let aMonth = aDate.getUTCMonth() + 1;
              let aDay = aDate.getUTCDate();
              let aYear = aDate.getUTCFullYear();
              if (rMonth === aMonth && rDay === aDay && rYear === aYear) {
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
            this.availiableTimes = daytimesNow.length <= 0 ? false : true;

            this.storeSchedule.dayTimes = daytimesNow;

            // New times now. So the hours and minutes that are available maybe have changed.
            // We should set it to null, so the user open and select the new ones
            this.rakadikaTime = null;

            //if has availiable times
            if (this.availiableTimes) {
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
            }
          }

          console.log(this.storeSchedule);

          this.refreshSelectedDayInCalendar();
        }

        this.refresh.next();
      });
  }

  checkSameSelectedDay() {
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

  refreshSelectedDayInCalendar() {
    //refresh the selected reservation day in calendar days
    const reservationDayIndex = this.monthViewDays.findIndex(
      (monthDay) =>
        monthDay.date.getTime() === this.reservationDay.date.getTime()
    );

    if (this.monthViewDays[reservationDayIndex].inMonth) {
      this.monthViewDays[reservationDayIndex].cssClass = "selected-day-of-month";
      this.reservationDay.cssClass = "selected-day-of-month"
      this.reservationDay.inMonth = true;
    } else {
      this.monthViewDays[reservationDayIndex].cssClass = undefined;
      this.reservationDay.cssClass = undefined
      this.reservationDay.inMonth = false;
      this.selectedEvent = null;
      this.attendanceTime = null;
      this.reservationDay = null;
    }
  }

  selectedDay(selected: {day: MonthViewDay, sourceEvent: any}, dataContainer: ElementRef, rendered: Renderer2): void {
    console.log(selected.sourceEvent.currentTarget.classList);
    this.attendanceTime = null;
    this.selectedEvent = null;

    if (selected.day.inMonth && !this.availabilityLoading) {
      this.reservationDay = selected.day;

      if (this.previousReservationDay) {
        this.previousReservationDay.cssClass = undefined;
      }
      // set the target's day border and background because is selected
      this.reservationDay.cssClass = "selected-day-of-month";

      //diathesimotita kathe fora pou epilegei imera an exei valei idi atoma
      this.storeSchedule = this.store.weeklySchedule.find(
        (storeSchedule) => storeSchedule.day === selected.day.day
      );

      if (this.storeType === StoreTypeIdEnum.clubs) {

          if (this.bottlesNum === 0) {
            this.bottlesNum = 1;
          } else {
            
          }
          
          if (this.peopleNum === 0) {
            this.plusClick(Counters.PlusPeople);
          } else {
            if (this.bottlesNum * this.storeSchedule.person < this.peopleNum) {
              this.bottlesNum = Math.ceil(
                this.peopleNum / this.storeSchedule.person
              );
            }
            this.checkAvailability();
          }
      } else if (this.storeType === StoreTypeIdEnum.rakadika) {
          this.availiableTimes = true;
          this.rakadikaTime = null;
          if (this.peopleNum === 0) {
            this.plusClick(Counters.PlusPeople);
          } else {
            this.checkAvailability();
          }
      } else if(this.storeType === StoreTypeIdEnum.liveStages) {

        // bug sthn allagi me thn reservationDay        

        if(this.selectedSegment === LiveStagesChoices.PEOPLE) {
          if (this.bottlesNum === 0) {
            this.bottlesNum = 1;
          }

          if (this.peopleNum === 0) {
            this.plusClick(Counters.PlusPeople);
          } else {
            if (this.bottlesNum * this.storeSchedule.person < this.peopleNum) {
              this.bottlesNum = Math.ceil(
                this.peopleNum / this.storeSchedule.person
              );
            }
            this.checkAvailability();
          }
        } else if(this.selectedSegment === LiveStagesChoices.SEAT){
            /** 
           * For the Livestages When the day change, the selectesSeats should be empty because maybe they are already reserved
           * Also we need to fetch the new Floor Plan for that day, because it will have different reserverved seats
           */
          this.selectedSeats = [];
          this.fetchStorePlanInfo(dataContainer, rendered);
        }
      }

    } else {

    }
  }

  eventClicked(id: string, route: ActivatedRoute): void {
    if (id === "deal") {
      this.selectedEvent = this.reservationDay.events.find(e => e.id === 'deal');
      const eventDay = this.selectedEvent.start.getDay();
      const schedule = this.store.weeklySchedule.find(
        (storeSchedule) => storeSchedule.day === eventDay
      );
      const findDay = this.days.find((day) => day.id === eventDay);

      this.modalCtrl
        .create({
          component: DealModalPage,
          componentProps: {
            deals: schedule.deals,
            eventName: schedule.eventName,
            hasEvent: schedule.hasEvent,
            storeType: this.store.storeType,
            findDay: findDay,
            open: true,
          },
          cssClass: "store-deal-modal",
        })
        .then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
          modalEl.onWillDismiss().then((data) => {
            if (data.data.open) {
              const deal: DealModal = {
                dealId: data.data.deal.id,
                findDay: findDay,
                name: this.store.name,
                address: this.store.address,
                date: new Date(this.selectedEvent.start),
                storeType: this.store.storeType,
              };
              this.storage.set("dealModal", deal).then((resp) => {
                const animations: NavigationOptions = {
                  animation: enter_leavingAnimation,
                  relativeTo: route,
                  queryParamsHandling: "preserve",
                };
                const url = this.router.url.replace(
                  "store-step2",
                  "store-step-deals"
                );

                if(this.fromTab === 'stores-tab') {
                    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step-deals'], animations);
                } else if(this.fromTab === 'profile-tab') {
                    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'profile-tab', this.fromPage, 'store', this.storeId, 'store-step-deals'], animations);
                } else if(this.fromTab === 'reservations-tab') {
                    this.navCtrl.navigateForward(
                        [
                          "/",
                          "home",
                          "tabs",
                          "reservations-tab",
                          "reservation",
                          this.reservationId,
                          "editStore",
                          this.store.id,
                          "store-step-deals",
                        ],
                        animations
                      );
                }

              });
            } else {
              this.selectedEvent = null;
            }
          });
        });
    } else if(id === 'party') {
      this.selectedEvent = this.reservationDay.events.find(e => e.id === 'party');
    }
  }

  continueStep3(): void {
    let preReservationDetails: ReservationDetails;

    if (
      this.storeType === StoreTypeIdEnum.clubs
    ) {
      preReservationDetails = {
        id: this.store.id,
        name: this.store.name,
        storeType: this.store.storeType,
        address: this.store.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeSchedule.price,
        bottles: this.bottlesNum,
        time: this.attendanceTime,
        dealInfo: null,
        liveStagesInfo: null
      };
    } else if (this.storeType === StoreTypeIdEnum.liveStages) {
      if(this.selectedSegment === LiveStagesChoices.SEAT) {
        preReservationDetails = {
          id: this.store.id,
          name: this.store.name,
          storeType: this.store.storeType,
          address: this.store.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: 0,
          bottles: 0,
          time: this.attendanceTime,
          dealInfo: null,
          liveStagesInfo: {
            segment: this.selectedSegment,
            studentPass: null,
            selectedSeats: this.selectedSeats
          }
        };
      } else if(this.selectedSegment === LiveStagesChoices.PEOPLE) {
        preReservationDetails = {
          id: this.store.id,
          name: this.store.name,
          storeType: this.store.storeType,
          address: this.store.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: this.storeSchedule.price,
          bottles: this.bottlesNum,
          time: this.attendanceTime,
          dealInfo: null,
          liveStagesInfo: {
            segment: this.selectedSegment,
            studentPass: this.studentPass,
            selectedSeats: []
          }
        };
      }

    } else if (this.storeType === StoreTypeIdEnum.rakadika) {
      preReservationDetails = {
        id: this.store.id,
        name: this.store.name,
        storeType: this.store.storeType,
        address: this.store.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.storeSchedule.price,
        time: this.rakadikaTime,
        dealInfo: null,
        liveStagesInfo: null
      };
    }

    this.storage
      .set("preReservationDetails", preReservationDetails)
      .then(() => {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParamsHandling: 'preserve'
        };

        const url = this.router.url.replace("store-step2", "store-step3");
        this.navCtrl.navigateForward(url, animations);
      });
  }

  back(): void {
    if(this.fromTab === 'stores-tab') {
        const animations: NavigationOptions = { 
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
        }
        this.storage.set('back-to-store', true);
        this.navCtrl.navigateBack(['/', 'home', 'tabs','stores-tab', 'store', this.store.id], animations);
    } else if(this.fromTab === 'profile-tab') {
        if(this.fromPage.includes('reviews/review-detail')) {
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'merge',
              queryParams: {
                fromPage: null
              }
            };
      
            const lastIndexOfSlash: number = this.fromPage.lastIndexOf('/');
            const reviewId: number = Number(this.fromPage.substr(lastIndexOfSlash+1));
            
            this.navCtrl.navigateBack(['/', 'home', 'tabs','profile-tab', 'reviews', 'review-detail', reviewId], animations);
          } else {
            const animations: NavigationOptions = { 
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
            };
            this.storage.set('back-to-store', true);
            this.navCtrl.navigateBack(['/', 'home', 'tabs','profile-tab', this.fromPage, 'store', this.store.id], animations);
        }
    } else if(this.fromTab === 'reservations-tab') {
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
    }

  }

  attendanceTimeSelection(attendanceTime: DayTimes): void {
    this.attendanceTime = attendanceTime;
  }

  imageError: string;
  isImageSaved: boolean;
  cardImageBase64: string;

  imageProcessing() {
    this.imageError = null;
    // if (fileInput.target.files && fileInput.target.files[0]) {
    //     // Size Filter Bytes
    //     const max_size = 20971520;
    //     const allowed_types = ['image/png', 'image/jpeg'];
    //     const max_height = 15200;
    //     const max_width = 25600;

    //     if (fileInput.target.files[0].size > max_size) {
    //         this.imageError =
    //             'Maximum size allowed is ' + max_size / 1000 + 'Mb';

    //         return false;
    //     }

    //     if (!_.includes(allowed_types, fileInput.target.files[0].type)) {
    //         this.imageError = 'Only Images are allowed ( JPG | PNG )';
    //         return false;
    //     }
    //     const reader = new FileReader();
    //     reader.onload = (e: any) => {
    //         const image = new Image();
    //         image.src = e.target.result;
    //         image.onload = rs => {
    //             const img_height = rs.currentTarget['height'];
    //             const img_width = rs.currentTarget['width'];

    //             console.log(img_height, img_width);


    //             if (img_height > max_height && img_width > max_width) {
    //                 this.imageError =
    //                     'Maximum dimentions allowed ' +
    //                     max_height +
    //                     '*' +
    //                     max_width +
    //                     'px';
    //                 return false;
    //             } else {
    //                 const imgBase64Path = e.target.result;
    //                 this.cardImageBase64 = imgBase64Path;
    //                 this.isImageSaved = true;
    //                 // this.previewImagePath = imgBase64Path;
    //             }
    //         };
    //     };

    //     reader.readAsDataURL(fileInput.target.files[0]);
    // }
  }

  // convertImage() {
  //   this.http.get('https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c', {responseType: 'blob'})
  //          .subscribe(blob => {
  //            debugger;
  //             const reader = new FileReader();
  //             const binaryString = reader.readAsDataURL(blob);
  //             reader.onload = (event: any) => {
  //                console.log('Image in Base64: ', event.target.result);
  //             };

  //             reader.onerror = (event: any) => {
  //                console.log("File could not be read: " + event.target.error.code);
  //             };

  //          });
  // }

  // convertBlobToBase64(blob: Blob) {
  //   debugger;
  //   return Observable.create(observer => {
  //     const reader = new FileReader();
  //     const binaryString = reader.readAsDataURL(blob);
  //     reader.onload = (event: any) => {
  //       console.log('Image in Base64: ', event.target.result);
  //       observer.next(event.target.result);
  //       observer.complete();
  //     };

  //     reader.onerror = (event: any) => {
  //       console.log("File could not be read: " + event.target.error.code);
  //       observer.next(event.target.error.code);
  //       observer.complete();
  //     };
  //   });
  // }


  checkReservation(dataContainer: ElementRef, rendered: Renderer2): void {
    this.plus_minus_clicked = false;
    this.peopleNum = 0;
    this.bottlesNum = 0;
    this.reservationDay = null;
    this.previousReservationDay = null;
    this.monthViewDays = [];
    this.attendanceTime = null;
    this.selectedEvent = null;
    this.storeSchedule = null;
    this.planLoading = false;
    this.selectedSeatsMaximumPeople = 0;

    this.viewPeriod = null;
    if(this.selectedSegment === LiveStagesChoices.SEAT) {
      if(this.store.floorPlan.enabled) {
        dataContainer.nativeElement.innerHTML = this.store.floorPlan.plan;
      }
    } else if(this.selectedSegment === LiveStagesChoices.PEOPLE) {
      this.selectedSeats = [];
    }

    this.refresh.next();
  }
  
  fetchStorePlanInfo(dataContainer: ElementRef, rendered: Renderer2) {
    this.planLoading = true;
    this.availabilityLoading = true;
    this.subs.push(this.storeStep2Service.fetchStorePlanInfo(this.reservationDay.date, rendered).subscribe((floorPlanInfo: FloorPlanInfo) => {
      dataContainer.nativeElement.innerHTML = this.store.floorPlan.plan;
      // 
      floorPlanInfo.reservedSeatsInfo.forEach(s => {
        if(!s.isAvailable) {
          rendered.setAttribute(document.querySelector('#'+s.id+' image'), 'href', this.userImage);
        }
      });
      this.listenSeats(rendered, floorPlanInfo.reservedSeatsInfo);
      
      this.plus_minus_clicked = true;

      this.checkSameSelectedDay();
      this.refreshSelectedDayInCalendar();

      this.planLoading = false;
      this.refresh.next();
    }));
  }

  listenSeats(rendered: Renderer2, reservedSeatsInfo: any): void {
    for( let i = 1; i <= this.store.floorPlan.seats?.seatsNumber; i++) {
      rendered.listen(document.getElementById('g'+i), 'click', (resp) => {
        if(this.reservationDay) {

          let tempSeat: SeatsInfo = this.store.floorPlan.seats?.seatsInfo.find(s => s.id === 'g'+i);

          let reservedSeatInfo: ReservedSeatsInfo = reservedSeatsInfo.find(s => s.id === 'g'+i);
          console.log('g'+i)
         
          if(this.store.floorPlan.maxSeats > this.selectedSeats.length) {
            if(reservedSeatInfo.isAvailable) {
              this.presentActionSheet(tempSeat, rendered);
            } else {
              //if The seat is already taken then initialize it again with null
              tempSeat = null;
            }
          } else {
            tempSeat = null;
          } 
        }
      });
    }
  }
  
  async presentActionSheet(tempSeat: SeatsInfo, rendered: Renderer2) {
    const actionSheet = await this.actionSheetController.create({
      header: 'Θέσεις',
      cssClass: 'seats-action-sheet',
      buttons: this.seatsInfoDetails(tempSeat, rendered)
    });
    await actionSheet.present();

    const { role, data } = await actionSheet.onDidDismiss();
    console.log('onDidDismiss resolved with role and data', role, data);
  }

  seatsInfoDetails(tempSeat: SeatsInfo, rendered: Renderer2): ActionSheetButton[] {
    let seatsInfoDetails: ActionSheetButton[] = []
    tempSeat.seatInfoDetails.forEach(s => {
      let info: ActionSheetButton = {
        text: s.minPeople + '-' + s.maxPeople + ' άτομα με ελάχιστη κατανάλωση ' + s.minPrice + '€',
        icon: 'accessibility-sharp',
        data: 'Data value',
        handler: () => {
          const index = this.selectedSeats.indexOf({
            id: tempSeat.id,
            infoId: s.infoId,
            ...s
          });
          if(index < 0) {
            this.selectedSeats.push({
              id: tempSeat.id,
              infoId: s.infoId,
              ...s
            });
            rendered.setAttribute(document.querySelector('#'+tempSeat.id+' image'), 'href', this.userImage)
          }

          console.log(this.selectedSeats);
          console.log('Seat reserved');
        }
      }
      seatsInfoDetails.push(info);
    });
    const closeButton: ActionSheetButton = {
        text: 'Ακύρωση',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          console.log('Cancel clicked');
        }
    }
    seatsInfoDetails.push(closeButton);
    return seatsInfoDetails;
  }

  removeSeat(selectedSeat: SelectedSeatsInfo, rendered: Renderer2) {
    const index = this.selectedSeats.indexOf(selectedSeat);
    this.selectedSeats.splice(index, 1);
    rendered.setAttribute(document.querySelector('#'+selectedSeat.id+' image'), 'href', this.logoImage);
  }

  studentPassInfo() {
    this.modalCtrl.create({
      component: DetailsModalPage,
      componentProps: {
        title: 'Διευκρίνηση για το Φοιτητικό Πάσο',
        text: 'Όλα τα άτομα που θα προσέλθον στο μαγαζί θα πρέπει να έχουν φοιτητικό πάσο. Σε περίπτωση που κάποιος δεν έχει το μαγαζί θα χρεώσει τις κανονικές τιμές για την ημέρα. Προχωρόντας στο επόμενο βήμα αποδέχεστε αυτόν τον όρο',
        from: 'student-pass-info'
      }
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
    });
  
  }

  continueDisabled(storeTypeIdEnum: StoreTypeIdEnum): boolean {
    if(storeTypeIdEnum === StoreTypeIdEnum.clubs) {
      return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime) || !(this.peopleNum > 0 || this.availabilityLoading);
    } else if(storeTypeIdEnum === StoreTypeIdEnum.rakadika) {
      return (!this.reservationDay || !this.reservationDay.inMonth || !this.rakadikaTime) || !(this.peopleNum > 0 || this.availabilityLoading);
    } else if(storeTypeIdEnum === StoreTypeIdEnum.liveStages) {
      if (this.selectedSegment === LiveStagesChoices.SEAT) {
        return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime || !(this.selectedSeats.length > 0) || this.planLoading);
      } else if(this.selectedSegment === LiveStagesChoices.PEOPLE) {
        return (!this.reservationDay || !this.reservationDay.inMonth || !this.attendanceTime) || !(this.peopleNum > 0 || this.availabilityLoading)
      }
    }
  }


  logoImage: string = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAB7IAAAZZCAYAAADQ4l6QAAAACXBIWXMAAC4jAAAuIwF4pT92AAAg AElEQVR4nOzZMQHAMAzAsHTI+gZ1qY2GD4mCT5/dvTPzBgAAAAAAAAACPhEAAAAAAAAAKDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAA AAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIB AAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABI MbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAA AABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEA AAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgx sgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAA AEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAA AAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGy AQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAASDGyAQAAAAAAAEgxsgEAAAAAAABIMbIBAAAAAAAA SDGyAQAAAAAAAEgxsgF+9u4f2Krrvhf4juNxitDEhfQKZyZjxhO/AjUvBVA8p4BCcgFN0kCBXwGF SSFRoBRQQApUAI1UQBMKqNxA4wZmMmkQxXMjNW5wlUZq3ODmuXnzPWKRw9Xl/jlr7XPWPvvzmTkD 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 co5n7OUemI4CdmdPQ96nFO5r5f6nHSdsl7HC7LL7VSejcWTOmLlj5jitJcTOnHebmcdMS+4nGe8t PHr0aO6XE4CJEmQDwBbLboIxCu/a081PKeyNEWZnp7Dx1Fb5jI5R5B1eh9hzbrGcjgJZIHD9+nWL MDqWEKnVQo7sxraLCbZPnmVjzJVLJ6M8J+x+bSedfDK/GaPLzJhz3d6Yx0xDfjdKiN3iHmI3NgBT 9pc/+9nP/m4YhgveRQDYTtkxmQJF67PjfvSjHw2/+MUvhqNHjw7/9//+3+HPf/6zEbTl/vjHPw6/ +93vFu973v+WynjK7pCvv/5a+94VpdD1z//8z8Onn346/M3f/M0o/41tD7EzBg+6S+knP/nJm/b4 KYC7D/YjizjS8aGF3I9S8N/k+5tQftWwwQ4s9rLq2MqzOq9tMNZceXj9nPjlL3+5uH/8/ve/34rr tQl5fxK6fvTRR83noMOWhdiH+Uybx/Qr78snn3zSZLxnXKc7jfcXgKkSZAPADKyjQPdf//Vfixfb bcwwe3hdqEwBLl97Wwrk65JdGynyjrmzfQ47sQ8TZC//O7kPZtwqBG9WFnP867/+6yLsaCUtWDcd QAmyGYsg+ztjzpXzbPhf/+t/LZ4VeUZkLsXBlAV6CeHG2jm8bTuxV/lMm8f0o8xj0gK+lQcPHvi9 CoBJE2QDwEyMXaCzm3Y+xg6z8zUzllKIy1hKQY13y2c6O7D/6Z/+adT2pXNpJ75KkD0sjdsUgn/8 4x8vFva4F65Xrn/GacvnXJ5p9+7d2/jPJshmLILs/5a5cu7bCZ3HkOucRTb5M3Mbz4i9ZWxmfjPm Ar1tbCe+6md6eR7zt3/7t8boBuT6/9u//dvw93//983+47lPpx0/AEyZIBsAZmTMMHt4XaBLG7Qj R44sdq9Zzb+9Emb/9re/Hf7hH/5htBbWCWVTvExR59tvv3Wu2w75vF26dGm4fPnyqOcbpoiZ8/n+ 8z//c7T/Rk9WDbKLFIJ//vOfL+6FOXrh//2//6dbxchyr/iXf/mXRSvxlotrSivOHgr5gmzGIsh+ W+avmXOMGZ5mHl66z9j9+n15Bufem9B/zAV6Gb+93ONbqnleDK/nMRmjmcfkvcj1MY8Z1/I8puWY 72keAwA1fujqAcC83LlzZ1G4+fjjj0f7udMK7dSpU8Pjx48XL788b6e8r9nFkpBzrMURcezYscX5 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 wekcrM6o1i9fvpzFgRnXOo85GJ3HPHcxI2Jd+cZVtO/95cfp6anxelxJs/1ZrsTe7DkKfLZZM/py Mdsxi6tgs9PVc9+a/UHRgWO37z6d7wnHaP5PP3nyZLuI/e7du9sgPQsQ5zH7bbNo8OTkZPu8OaaZ P+ecwTJK/Nvv1eyvmeIGwCERsgEgYmLCHHjev39/G6hnLOsymvX/zMHrjCd31RtX1Tqc7WqC25wg gqtmth1zwnO5Smefbcn87vr7uNw3G666WaC4r6dPn25DBRyzfffpfE84ZrNofc4ZTNCex+y7zXmD mYSznobzI7O/N68hYgNwaIRsAAhZVlPfvHnzu6un15YrtncZAQuHbq7yvMiTMLMgBK6q2fYso8X3 2aYs48WXbZd7L3KVzX7aRW6nTDfgmF3U98X3hGM3MXq+K/NYprTN1I/1pLa1ef7sm82+3uzjmVgA wCH67datW39uNpuPPj0A6JlV1tevX//P+3KlAQAAALD5zm0sjNoH4Fi4IhsAwubAU7QGAAAAfsR5 AwCO1e8+WQAAAAAAAABKhGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAA AAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRs AAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAA UoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAA AAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwA AAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABS hGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAA AABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAA AAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKE bAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAAAFKEbAAAAAAAAABShGwAAAAAAAAAUoRsAAAAAAAA AFKEbAAAAAAAAABShGzgr/bsmABgGIBhWI4RL9NCGYz6kMfVjAoAAAq/SURBVCj4NAAAAAAAAKQY 2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAA AKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAA AAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZ AAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAA pBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAA AAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkA AAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACk GNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAA AACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAA AAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY 2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAA AKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAA AAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZ AAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAA pBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAA AAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkA AAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACk GNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAA AACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAA AAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY 2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAA AKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAA AAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZ AAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAA pBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAA AAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkA AAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACk GNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAA AACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAA AAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY 2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAA AKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAA AAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZ AAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAA pBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAA AAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkA AAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACk GNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAA AACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAA AAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY 2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAA AKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAA AAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZ AAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAA pBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAA AAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkA AAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACk GNkAAAAAAAAApBjZAAAAAAAAAKQY2QAAAAAAAACkGNkAAAAAAAAApHzb7rYjCwAAAAAAAADPbfsB A+GmLZPwwxIAAAAASUVORK5CYII="



  onDestroy() {
    this.subs.forEach(s => s.unsubscribe());
  }
}
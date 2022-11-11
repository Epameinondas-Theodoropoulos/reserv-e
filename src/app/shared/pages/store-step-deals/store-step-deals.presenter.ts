import { Injectable, Renderer2 } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AlertController, LoadingController, MenuController, NavController, PickerController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { BeverageTypeEnum, CountersEnum, StoreTypeIdEnum, TabsEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { MonthViewDay } from 'calendar-utils';
import { ActivatedRoute, Router } from '@angular/router';
import { StoresService } from 'src/app/shared/services/stores.service';
import {
  endOfWeek,
  addWeeks,
} from 'date-fns';
import { interval, Subject, Subscription } from 'rxjs';
import {
  CalendarView,
} from 'angular-calendar';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { Deals } from 'src/app/shared/models/deals.model';
import { DealInfo } from 'src/app/shared/models/DealInfo.model';
import { StoreStepDealsService } from 'src/app/shared/services/store-step-deals.service';
import { DealModal } from '../../models/DealModal.model';
import { Hours, Minutes } from '../../models/Times.model';
import * as _ from 'lodash';
import { DayTimes } from '../../models/DayTimes.model';
import { DealStoreSchedule } from '../../models/DealStoreSchedule.model';
import { BarSeatsInfo, BarSeatsInfoDetails, BarSelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { BarReservedSeats, BarReservedSeatsInfo } from '../../models/BarSeatsInfo.model';
import { ReservationInfo } from '../../models/ReservationInfo.model';
import { Days } from '../../models/Days.model';
import { Selection } from '../../models/Selection.model';
import { TranslateService } from '@ngx-translate/core';
import { Utils } from '../../services/Utils.service';

@Injectable()
export class StoreStepDealsPresenter {

  isLoading: boolean = true;
  peopleNum: number;
  beverageNum: number;
  discount: string;
  storeType: StoreTypeIdEnum;
  reservationDay: MonthViewDay = null;
  dealStoreSchedule: DealStoreSchedule;
  rakadikaTime: DayTimes;
  storeId: number;
  days: Days[]= []; 
  currentDay: Number;
  availability: boolean;
  viewStart: Date;
  viewEnd: Date;
  dealModal: DealModal;
  dealInfo: DealInfo;
  dealQuantity: number;
  refresh: Subject<any> = new Subject();
  activeDayIsOpen: boolean = true;
  view: CalendarView = CalendarView.Day;
  inputedDays: number[] = [];
  currentSelectedHours: Hours = {
    Hours: {
      value: null
    }
  };
  currentSelectedMinutes: Minutes = {
    Minutes: {
      value: null
    }
  };
  minutes: string[] = ['00', '30'];
  subs: Subscription[] = [];
  firstModal: boolean;
  availiableTimes: boolean;
  selectedDeal: boolean;

  slideOpts = {
    initialSlide: 0,
    slidesPerView: 1,
    speed: 400
  };
  currentReservedDay: Date;
  reservationId: number;
  reservationDealId: number;
  url: string;
  fromPage: string;
  fromTab: string;
  attendanceTime: DayTimes;
  storeTypeIdEnum = StoreTypeIdEnum;

  slideOptsTimes = {
    initialSlide: 0,
    slidesPerView: 3,
    speed: 400,
  };


  barPlacesEnumArr: string[] = [];
  barSeatsInfo: BarSeatsInfo[] = [];
  barSelectedSeats: BarSelectedSeatsInfo[] = [];
  barSeatsReservedSeats: BarReservedSeats;
  rendered: Renderer2;
  barSeatsLoading: boolean = false;
  after: boolean;
  isRakadikaTimeReservation: boolean = false;
  reservationInfo: ReservationInfo;
  beverageType: string;
  beverageTypes: Selection[] = [];

  constructor(
    private navCtrl: NavController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private loadingCtrl: LoadingController,
    private storesService: StoresService,
    private storeStepDealsService: StoreStepDealsService,
    private router: Router,
    private pickerController: PickerController,
    private alertCtrl: AlertController,
    private translate: TranslateService
  ) { }

  init(route: ActivatedRoute) {
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    this.firstModal = true;
    this.dealQuantity = 1;
    this.url = this.router.url;
    this.attendanceTime = null;
    this.rakadikaTime = null;

    const beverages = Utils.enumToarrayWithStringValuesTrans(BeverageTypeEnum, this.translate, 'BEVERAGE.');
    this.beverageTypes = beverages.selection;

    if(this.url.includes('profile-tab')) {
      route.queryParams.subscribe(queryParams => {
        this.fromPage = queryParams.fromPage;
        this.fromTab = queryParams.fromTab;
      });
    }

    this.subs.push(route.paramMap.subscribe({
      next: (paramMap) => {
        if(this.url.includes(TabsEnum.RESERVATIONS)) {
          if(!paramMap.has('id')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
             };
            this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
            return;
          }
          this.reservationId = Number(paramMap.get("id"));
        }


        if (!paramMap.has("storeId")) {
          
           if(this.url.includes('stores-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             this.navCtrl.navigateBack("/home/tabs/stores-tab", animations);
           } else if(this.url.includes('reservations-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
             };
            this.navCtrl.navigateBack("/home/tabs/reservations-tab/reservation/" + paramMap.get('id'), animations);
           } else if(this.url.includes('profile-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             this.navCtrl.navigateBack("/home/tabs/profile-tab/" + this.fromPage, animations);
           } else if(this.url.includes('notifications-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             this.navCtrl.navigateBack("/home/tabs/notifications-tab", animations);
           }
          return;
        }
        
        this.storeId = Number(paramMap.get("storeId"));
    }}));

    
    this.subs.push(this.storeStepDealsService.storeDealsSchedule.subscribe(storeDealsSchedule => {

      // yparxei periptvsei na gyrisei undefined epeidh i imera kratisi einai diaforetiki apo thn imera pou einia anoixto to magazi. Pragma poy exei thema sto mock
      // h' ta data. 
      this.dealStoreSchedule = storeDealsSchedule;
      if(!this.dealStoreSchedule) {
        if(this.url.includes('stores-tab')) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
           };
           this.navCtrl.navigateBack('/home/tabs/stores-tab/store/'+ this.storeId, animations);
         } else if(this.url.includes('reservations-tab')) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
           };
           this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/'+ this.reservationId, animations);
         } else if(this.url.includes('profile-tab')) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
           };
           this.navCtrl.navigateBack('/home/tabs/profile-tab/'+ this.fromPage + '/store/'+ this.storeId, animations);
         } else if(this.url.includes('notifications-tab')) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
           };
           this.navCtrl.navigateBack('/home/tabs/notifications-tab/store/'+ this.storeId, animations);
         } 
        return;
      }

      let deal: Deals;
      if(this.firstModal) {
        deal = this.dealStoreSchedule.deals.find(deal => deal.id === this.dealModal.dealId);
        const fromIndex = this.dealStoreSchedule.deals.findIndex(deal => deal.id === this.dealModal.dealId)
        if(fromIndex > 0) {
          this.dealStoreSchedule.deals.splice(fromIndex, 1);
          this.dealStoreSchedule.deals.splice(0,0,deal);
        }
        this.selectedDeal = true;
      } else {
        deal = this.dealStoreSchedule.deals.find(deal => deal.id === this.dealModal.dealId);
      }
      
      this.dealInfo = {
        id: deal.id,
        description: deal.description,
        price: deal.price,
        maxPeople: deal.maxPeople,
        // event: this.dealStoreSchedule.event,
        hasEvent: this.dealStoreSchedule.hasEvent,
        // findDay: this.dealModal.findDay,
        storeName: this.dealModal.name,
        address: this.dealModal.address,
        date: this.firstModal ? this.dealModal.date : this.dealInfo.date,
        beverageNum: deal.beverageNum, //allagi , to thelw gia na kanw tis praxeis
        beverageType: deal.beverageType
      };
      
      this.firstModal = false; // it takes the modals info only one time
      this.beverageNum = this.dealInfo.beverageNum;
      this.beverageType = this.beverageTypes.find(b => b.value === this.dealInfo.beverageType)?.label;

      if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
        this.dealQuantity = Math.ceil(
          this.peopleNum / this.dealInfo.maxPeople
        );
      }

      // this.excludeDays = storeDealsSchedule.excludeDays; //for Future Development

      // Start - Structure of reservation day
      let isToday: boolean = false ;
      let nDay = new Date(Date.now()).getUTCDate();
      let nMonth = new Date(Date.now()).getUTCMonth() + 1;  
      let nYear = new Date(Date.now()).getUTCFullYear();   
      
      let dDay = this.dealInfo.date.getUTCDate();
      let dMonth = this.dealInfo.date.getUTCMonth() + 1;
      let dYear = this.dealInfo.date.getUTCFullYear(); 
  
      if(
         dDay === nDay &&
         dMonth ===  nMonth &&
         dYear === nYear
      ){
        isToday = true;
      }
  
      this.reservationDay = {
        inMonth: true,
        badgeTotal: 0,
        date: this.dealInfo.date,
        day: this.dealInfo.date.getDay(),
        events: [],
        isFuture: new Date(Date.now()).getTime() < this.dealInfo.date.getTime(),
        isPast: new Date(Date.now()).getTime() > this.dealInfo.date.getTime(),
        isToday: isToday,
        isWeekend: this.dealInfo.date.getDay() === 6 || this.dealInfo.date.getDay() === 0 ? true : false
      }
      // End - Structure of reservation day

      if((this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) && this.reservationDealId) {
        this.barPlacesEnumArr = this.dealStoreSchedule.barPlacesEnumArr;
        this.barSeatsInfo = this.dealStoreSchedule.barSeatsInfo;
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
      


      if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
        this.availiableTimes = true;
      }
      
      if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
        this.fetchBarSeatsInfo();
      }

      if(this.storeType !== StoreTypeIdEnum.BARS && this.storeType !== StoreTypeIdEnum.CLUBS_BARS) {
        this.checkAvailability();
      }
      
      this.isLoading = false;       
    }));
  }

  willEnter(rendered: Renderer2) {
    this.isLoading = true;
    this.peopleNum = 2;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.menuCtrl.enable(false, 'm1');
    this.viewEnd =  addWeeks(endOfWeek(new Date(Date.now())) , 3.6);
    this.availiableTimes = true;
    this.attendanceTime = null;
    this.rakadikaTime = null;
    this.barSelectedSeats = [];

    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();

      if(this.url.includes(TabsEnum.RESERVATIONS)) {
        this.storage.get('reservationInfo').then((reservationInfo: ReservationInfo) => {
          this.reservationInfo = reservationInfo;
          this.reservationDealId = reservationInfo.reservationDealId;
          if(this.reservationDealId) {
            this.currentReservedDay = new Date(reservationInfo.currentReservedDay);

            this.peopleNum = reservationInfo.currentReservedPeople;
            this.discount = reservationInfo.discount;
    
            if(this.currentReservedDay.getHours() >= 0 && this.currentReservedDay.getHours() <= 11) {
              this.after = true;
            }
          }
        });
      }
      
      this.storage.get('dealModal').then(dealModal => {
        
        if(!dealModal) {
          if(this.url.includes('stores-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             
             // with the brackets the queryParams remain in the url
             this.navCtrl.navigateBack(['/home', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step2'], animations);
           } else if(this.url.includes('reservations-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
             };
             this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/'+ this.reservationId, animations);
           } else if(this.url.includes('profile-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             this.navCtrl.navigateBack(['/home', 'tabs', 'profile-tab', this.fromPage, 'store', this.storeId, 'store-step2'], animations);
           } else if(this.url.includes('notifications-tab')) {
            const animations: NavigationOptions = {
              animation: leavingAnimation,
              queryParamsHandling: 'preserve'
             };
             this.navCtrl.navigateBack(['/home', 'tabs', 'notifications-tab', 'store', this.storeId, 'store-step2'], animations);
           }
           loadingel.dismiss();
          return;
        }

        this.dealModal = {
          dealId: dealModal.dealId,
          // findDay: dealModal.findDay,
          name: dealModal.name,
          address: dealModal.address,
          date: new Date(dealModal.date),
          storeType: dealModal.storeType,
          participationPoints: dealModal.participationPoints,
          floorPlanEnabled: dealModal.floorPlanEnabled,
          peopleEnabled: dealModal.peopleEnabled
        };

        if((dealModal.storeType === StoreTypeIdEnum.BARS || dealModal.storeType === StoreTypeIdEnum.CLUBS_BARS) && !this.reservationDealId) {
            this.barPlacesEnumArr = dealModal.barDealInfo.barPlacesEnumArr;
            this.barSeatsInfo = dealModal.barDealInfo.barSeatsInfo;
        }

        this.storeType = dealModal.storeType;
        
        if(this.reservationDealId) { 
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
              discount: this.discount,
              after: (this.currentReservedDay.getHours() <= 6) && (this.currentReservedDay.getHours() >= 0) ? true : false
            }
            this.isRakadikaTimeReservation = true;
          }
        }


        this.rendered = rendered;

        this.subs.push(this.storeStepDealsService.fetchStoreDealsSchedule(this.storeId, this.dealModal.date).subscribe(resp => {
          //fetch weekly schedule for this store for this day
          loadingel.dismiss();
          
        }));
      });
    });
  }

  selectDeal(deals: Deals): void {
    this.dealInfo.id = deals.id;
    this.dealInfo.description = deals.description;
    this.dealInfo.price = deals.price;
    this.dealInfo.maxPeople = deals.maxPeople;
    this.dealInfo.beverageNum = deals.beverageNum;
    this.beverageNum = this.dealInfo.beverageNum;
    this.peopleNum = 2;
    this.dealQuantity = 1;
    if(this.storeType !== StoreTypeIdEnum.BARS && this.storeType !== StoreTypeIdEnum.CLUBS_BARS) {
      this.checkAvailability();
    }
    this.selectedDeal = true;
    this.barSelectedSeats = [];
  }

  restoreSelectDeal(): void {
    this.selectedDeal = false;
  }

  minusClick(minusName: string): void {
    if(minusName === CountersEnum.MinusPeople) {
      if(this.peopleNum > 1) {
        // if the scedule has been identified then the minimum people is 1
        if( this.peopleNum === 2 ){
          this.peopleNum = 2;
        } else {
          this.peopleNum--;
          if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
            if (
              this.dealInfo &&
              this.peopleNum % this.dealInfo.maxPeople === 0
            ) {
              const tempDealQuantity = Math.floor(
                this.peopleNum / this.dealInfo.maxPeople
              );
              this.dealQuantity = tempDealQuantity === 0 ? 1 : tempDealQuantity;
            }
          }
          this.checkAvailability();
        }
        
      }
    }
  }

  plusClick(plusName: string): void {
    if(plusName === CountersEnum.PlusPeople) {
      if((this.storeType === StoreTypeIdEnum.RAKADIKA && this.peopleNum < this.dealStoreSchedule.maxPeople) || (this.storeType !== StoreTypeIdEnum.RAKADIKA && this.peopleNum < this.dealInfo.maxPeople)) {
        this.peopleNum++;
        if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
          if (
            this.dealInfo &&
            this.peopleNum % this.dealInfo.maxPeople === 1
          ) {
            this.dealQuantity = Math.ceil(
              this.peopleNum / this.dealInfo.maxPeople
            );
          }
        }
        this.checkAvailability();
      }
    }
  }

  checkAvailability(): void {
    let reservationDate: Date = (new Date(this.dealInfo.date));
    this.subs.push(this.storeStepDealsService.fetchPeopleAvailability(this.storeId, reservationDate, this.peopleNum, this.storeType).subscribe(availability => {
      
      if(this.storeType === StoreTypeIdEnum.RAKADIKA) {

        // we should refresh the day times with the new ones for the selected day schedule
        // wfind the date that is the same with the selected day now (reservationDay)
        
  
        // ---- Mporei na ginei kai sto back end auto ---- //
        const nowDate = new Date(Date.now());
        const nowHours = nowDate.getHours();
        const nowMinutes = nowDate.getMinutes();
        let daytimesNow = [];
        if(this.reservationDay) {
          daytimesNow = availability.dayTimes.filter(daytime => {
            if(Number(daytime.hours) === nowHours ) {
              const minutes = daytime.minutes === '00' ? '0' : daytime.minutes;
              if(nowMinutes >= 0 && nowMinutes <= 30 && nowMinutes <= Number(minutes)) {
                return true;
              }  
              return false;
            } else if(Number(daytime.hours) > nowHours) {
              return true;
            }
          });
        }
        // ---- Mporei na ginei kai sto back end auto ---- //
  
        // if the store has available times
        this.availiableTimes = availability.availability; //daytimesNow.length <= 0 ? false : true;

        this.dealStoreSchedule.dayTimes = daytimesNow;
  
        if((!this.isRakadikaTimeReservation && this.fromTab === TabsEnum.RESERVATIONS) || !this.isRakadikaTimeReservation && this.fromTab !== TabsEnum.RESERVATIONS) {
          // New times now. So the hours and minutes that are available maybe have changed.
          // We should set it to null, so the user open and select the new ones
          this.rakadikaTime = null;
        }

        //if has availiable times
        if(this.availiableTimes) {
          if(!this.isRakadikaTimeReservation && !this.rakadikaTime) { 

            //Take the first possible time for reservation for this rakomeladiko
            this.currentSelectedHours = {
              Hours: {
                //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
                value: this.dealStoreSchedule.dayTimes[0].hours
              }
            };
    
            this.currentSelectedMinutes = {
              Minutes: {
                value: this.dealStoreSchedule.dayTimes[0].minutes
              }
            };
          } else {

            const daytime: DayTimes = this.dealStoreSchedule.dayTimes.find(day => day.hours === this.rakadikaTime.hours && day.minutes === this.rakadikaTime.minutes);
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
          }

        }
        
      } else if(this.storeType === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.LIVESTAGES || this.storeType === StoreTypeIdEnum.BAR_CLUBS) {
        this.availability = availability.availability;
        if(!this.availability) {
          this.storeStepDealsService.availabilityToast();
        }
      }
    }));
  }

  async showPicker(): Promise<void> {
    if(this.selectedDeal) {
      let options: PickerOptions = {
        buttons: [
          {
            text: "Ακύρωση",
            role: 'cancel',
            handler: (resp) => {
              
              // this.time = null;
            }
          },
          {
            text:'ΟΚ',
            handler:(time:any) => {
              if(time.Hours?.value && time.Minutes?.value) {
                this.rakadikaTime = {
                  hours: time.Hours.value,
                  minutes: time.Minutes.value,
                  discount: null,
                  after: ((parseInt(time.Hours.value) <= 6) && (parseInt(time.Hours.value) >= 0)) || parseInt(time.Hours.value) === 24 ? true : false
                }
              }
            }
          }
        ],
        columns:this.getPickerColumns()
      };
    
      let picker: HTMLIonPickerElement = await this.pickerController.create(options);
      picker.addEventListener('ionPickerColChange', async (event: any) => {
        const data = event.detail;
        const colSelectedIndex = data.selectedIndex;
        const colOptions = data.options;
    
        //take the value for the column with name: data.name
        const changeData: any = {};
        changeData[data.name] = {
          value: colOptions[colSelectedIndex].value
        };
        if(data.name === 'Hours') {
          this.currentSelectedHours[data.name] = changeData[data.name];
        } else if (data.name === 'Minutes') {
          this.currentSelectedMinutes[data.name] = changeData[data.name];
        }
    
        if(data.name !== 'Sorry') {
          const columns = this.getPickerColumns();
          picker.columns = columns;
        }
      })
      picker.present();
    }
  }

  disablePreviousDate(): boolean {
    const currentDate: Date = new Date(Date.now());
    const endDate: Date = new Date(this.dealInfo.date);
    const check: boolean = currentDate.getTime() > endDate.getTime();
    return check;
  }

  disableNextDate(): boolean {
    const check: boolean = this.viewEnd.getTime() <= this.dealInfo.date.getTime();
    return check;
  } 

  getPickerColumns(): PickerColumn[] {
    const pickerColumns: PickerColumn[] = [];
    let hours: PickerColumnOption[] = this.getHours();
    let minutes: PickerColumnOption[] = this.getMinutes(hours);
  
    let selectedHoursIndex = 0;
    let selectedMinutesIndex = 0;
  
    selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
    selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);
  
    let filteredHours = this.dealStoreSchedule.dayTimes.filter(times => times.hours === this.currentSelectedHours.Hours.value);

    //find the index to the minute value that do not appera in minutes array
    let index = minutes.findIndex(min => (filteredHours.find(filtered => min.value !== filtered.minutes)) );
    if(index > 0) {
      minutes[index].disabled = true;
    }
  
    if(hours.length > 0 && minutes.length > 0) {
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
    } else {
      pickerColumns.push({
        name: 'Sorry',
        options: [{text:'Δεν υπάρχουν διαθέσιμες ώρες', value: null}],
        selectedIndex: 0
      })
    }
    return pickerColumns;
  }

  getHours(): PickerColumnOption[] {
    let options: PickerColumnOption[] = [];
    let allowedHours = this.dealStoreSchedule.dayTimes.map(times => times.hours).filter((value, index, self) => self.indexOf(value) === index);
    allowedHours.sort((a, b) =>  Number(a) - Number(b));
    allowedHours
    .forEach(element => {
      let mapElement = element === '0' ? '24' : element;
      options.push({
        text: mapElement,
        value: mapElement
      })
    });
  
    return options;
  }

  getMinutes(hours: PickerColumnOption[]): PickerColumnOption[] {
    let options: PickerColumnOption[] = [];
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

  disableDaytimes(times: DayTimes) {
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

  fetchBarSeatsInfo() {
      // let timer = interval(5*1000);
      // this.subs.push(timer.pipe(
      //   timeInterval(),
      //   filter(() => this.reservationDay?.inMonth ? true : false),
      //   mergeMap(() => this.storeStepDealsService.fetchBarSeatsInfo(this.reservationDay.date, this.storeId))
      // ).subscribe(barSeatsReservedSeats => {
      //   this.barSeatsReservedSeats = barSeatsReservedSeats;
      //   barSeatsReservedSeats.reservedSeatsInfo.forEach(b => {
      //     if(!b.isAvailable) {
      //       this.rendered.setStyle(document.getElementById('d'+b.infoId), 'opacity', '0.5');
      //     }
      //   });
      // }));

      this.subs.push(this.storeStepDealsService.fetchBarSeatsInfo(this.reservationDay.date, this.storeId).subscribe(barSeatsReservedSeats => {
        this.barSeatsReservedSeats = barSeatsReservedSeats;
        barSeatsReservedSeats.reservedSeatsInfo.forEach(b => {
          if(!b.isAvailable) {
            if(document.getElementById('d'+b.infoId)) {
              this.rendered.setStyle(document.getElementById('d'+b.infoId), 'opacity', '0.5');
            }
          }
        });
      }));
  }

  selecteBarSeat(barSeatsInfo: BarSeatsInfo, infoId: string, maxPeople: number) {
    const reservedSeatInfoPrevious: BarReservedSeatsInfo = this.barSeatsReservedSeats.reservedSeatsInfo.find(b => b.infoId === infoId);
    const haveAlreadyPickedBarSeat: BarSelectedSeatsInfo = this.barSelectedSeats.find(b => b.infoId === infoId);

    if(reservedSeatInfoPrevious.isAvailable && !haveAlreadyPickedBarSeat && 1 > this.barSelectedSeats.length && !this.barSeatsLoading) {
      this.barSeatsLoading = true;
      this.subs.push(this.storeStepDealsService.fetchBarSeatsInfo(this.reservationDay.date, this.storeId).subscribe(barSeatsReservedSeats => {
        this.barSeatsReservedSeats = barSeatsReservedSeats;
        barSeatsReservedSeats.reservedSeatsInfo.forEach(b => {
          if(!b.isAvailable) {
            if(document.getElementById('d'+b.infoId)) {
              this.rendered.setStyle(document.getElementById('d'+b.infoId), 'opacity', '0.5');
              

              const haveAlreadyPickedBarSeatButNowIsAvailiable: BarSelectedSeatsInfo = this.barSelectedSeats.find(b => b.infoId === infoId);
              if(haveAlreadyPickedBarSeatButNowIsAvailiable) {
                this.rendered.removeClass(document.getElementById('d'+b.infoId), 'selected-row');
              }
              this.removeBarSeat(haveAlreadyPickedBarSeatButNowIsAvailiable);
            }
          }
        });
        
        const reservedSeatInfo: BarReservedSeatsInfo = this.barSeatsReservedSeats.reservedSeatsInfo.find(b => b.infoId === infoId);
  
        let tempBarSeat: BarSeatsInfoDetails = barSeatsInfo.barSeatsInfoDetails.find(b => b.infoId === infoId);

        if(tempBarSeat && reservedSeatInfo.isAvailable) {
          this.barSelectedSeats.push({
            id: barSeatsInfo.id,
            name: barSeatsInfo.name,
            ...tempBarSeat
          });
        } else {
          this.storeStepDealsService.availabilityToastBar();
        }
        this.barSeatsLoading = false;
      }));
    } else {
      this.removeBarSeat(haveAlreadyPickedBarSeat);
    }
  }

  removeBarSeat(haveAlreadyPickedBarSeat: BarSelectedSeatsInfo) {
    if (haveAlreadyPickedBarSeat && 1 === this.barSelectedSeats.length && this.barSelectedSeats.length > 0) {
      const index = this.barSelectedSeats.indexOf(haveAlreadyPickedBarSeat);
      this.barSelectedSeats.splice(index, 1);
    }
  }

  continueStep3(): void {
    if(this.barSelectedSeats.length > 0) {

      this.alertCtrl.create({
        keyboardClose: true,
        backdropDismiss: false,
        header: 'Ενημέρωση',
        message: 'Η θέση σου έχει προσωρινά δεσμευτεί.Θα έχεις 3 λέπτα για να ολοκληρώσεις την κράτηση.',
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

  private continueStep3Details() {
    let preReservationDetails: ReservationDetails;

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

    if(!this.dealModal.floorPlanEnabled && this.dealModal.peopleEnabled &&
        (this.storeType === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.BAR_CLUBS || this.storeType === StoreTypeIdEnum.LIVESTAGES || this.storeType === StoreTypeIdEnum.BAR_RAKADIKA)) {
     
      if (this.storeType === StoreTypeIdEnum.BAR_RAKADIKA) {
        preReservationDetails = {
          id: this.storeId,
          name: this.dealInfo.storeName,
          storeType: this.storeType,
          address: this.dealInfo.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: this.dealInfo.price*this.dealInfo.maxPeople,
          beverageNum: this.beverageNum,
          beverageType: this.beverageType,
          time: mapAttendanceTime, 
          dealInfo: {
            id: this.dealInfo.id,
            description: this.dealInfo.description,
            // eventName: this.dealInfo.eventName,
            hasEvent: this.dealInfo.hasEvent
          },
          liveStagesInfo: null,
          participationPoints: this.dealModal.participationPoints,
          barSelectedSeats: null,
          floorPlanEnabled: this.dealModal.floorPlanEnabled,
          peopleEnabled: this.dealModal.peopleEnabled
        };
      } else {
        preReservationDetails = {
          id: this.storeId,
          name: this.dealInfo.storeName,
          storeType: this.storeType,
          address: this.dealInfo.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price:this.dealInfo.price, //allagi
          beverageNum: this.beverageNum,
          beverageType: this.beverageType,
          time: mapAttendanceTime,
          dealInfo: {
            id: this.dealInfo.id,
            description: this.dealInfo.description,
            // eventName: this.dealInfo.eventName,
            hasEvent: this.dealInfo.hasEvent
          },
          liveStagesInfo: null,
          participationPoints: this.dealModal.participationPoints,
          barSelectedSeats: null,
          floorPlanEnabled: this.dealModal.floorPlanEnabled,
          peopleEnabled: this.dealModal.peopleEnabled
        };
      }

    } else if (this.dealModal.floorPlanEnabled) {

      if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS || this.storeType === StoreTypeIdEnum.LIVESTAGES_BARS) {
        preReservationDetails = this.barPreReservation(preReservationDetails, mapAttendanceTime);
      } else {
        preReservationDetails = {
          id: this.storeId,
          name: this.dealInfo.storeName,
          storeType: this.storeType,
          address: this.dealInfo.address,
          reservationDay: this.reservationDay,
          people: this.peopleNum,
          price: this.dealInfo.price, //allagi
          beverageNum: this.beverageNum,
          time: mapAttendanceTime,
          dealInfo: {
            id: this.dealInfo.id,
            description: this.dealInfo.description,
            hasEvent: this.dealInfo.hasEvent
          },
          liveStagesInfo: {
            selectedSeats: [],
            studentPass: false
          },
          participationPoints: this.dealModal.participationPoints,
          barSelectedSeats: null,
          floorPlanEnabled: this.dealModal.floorPlanEnabled,
          peopleEnabled: this.dealModal.peopleEnabled
        };
      }
    } else if(this.storeType === StoreTypeIdEnum.RAKADIKA) {
      preReservationDetails = {
        id: this.storeId,
        name: this.dealInfo.storeName,
        storeType: this.storeType,
        address: this.dealInfo.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: this.dealInfo.price*this.dealInfo.maxPeople*this.dealQuantity, //allagi
        time: mapAttendanceTime, //this.rakadikaTime,
        dealInfo: {
          id: this.dealInfo.id,
          description: this.dealInfo.description,
          // eventName: this.dealInfo.eventName,
          hasEvent: this.dealInfo.hasEvent,
          dealQuantity: this.dealQuantity
        },
        liveStagesInfo: null,
        participationPoints: this.dealModal.participationPoints,
        barSelectedSeats: null,
        floorPlanEnabled: this.dealModal.floorPlanEnabled,
        peopleEnabled: this.dealModal.peopleEnabled
      };
    } else if(!this.dealModal.floorPlanEnabled && this.dealModal.peopleEnabled && (this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS || this.storeType === StoreTypeIdEnum.LIVESTAGES_BARS)) {
      preReservationDetails = this.barPreReservation(preReservationDetails, mapAttendanceTime);
    }

    this.storage.set('preReservationDetails', preReservationDetails).then(() => {
      let animations: NavigationOptions;
      if(this.url.includes('profile-tab') || this.url.includes('stores-tab') || this.url.includes('notifications-tab')) {
        animations = {
          animation: enter_leavingAnimation,
          queryParamsHandling: 'preserve'
         };
      } else {
        animations = {
          animation: enter_leavingAnimation
        };
      }

      const url = this.router.url.replace('store-step-deals', 'store-step3');
      this.navCtrl.navigateForward(url, animations);
      this.onDestroy();
    });
  }

  attendanceTimeSelection(attendanceTime: DayTimes, after: boolean) {
    this.attendanceTime = attendanceTime;
    if(after) {
      this.after = true;
    } else {
      this.after = false;
    }
  }

  back(): void {
    this.storage.remove('dealModal');
    const animations: NavigationOptions = {
      animation: leavingAnimation,
     };
    const url = this.router.url.replace('store-step-deals', 'store-step2');
    this.navCtrl.navigateBack(url, animations);
  }

  onDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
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
      id: this.storeId,
      name: this.dealInfo.storeName,
      storeType: this.storeType,
      address: this.dealInfo.address,
      reservationDay: this.reservationDay,
      people: 0,
      price: this.dealInfo.price, //allagi
      beverageNum: this.beverageNum,
      beverageType: this.beverageType,
      time: mapAttendanceTime,
      dealInfo: {
        id: this.dealInfo.id,
        description: this.dealInfo.description,
        // eventName: this.dealInfo.eventName,
        hasEvent: this.dealInfo.hasEvent
      },
      liveStagesInfo: null,
      participationPoints: this.dealModal.participationPoints,
      barSelectedSeats: barSeats,
      floorPlanEnabled: this.dealModal.floorPlanEnabled,
      peopleEnabled: this.dealModal.peopleEnabled
    };

    return preReservationDetails;
  }
    
}


  // closeOpenMonthViewDay() {
  //   
  //   console.log(this.dealInfo.date)
  //   this.activeDayIsOpen = false;

  //   this.loadingCtrl
  //   .create({ keyboardClose: true })
  //   .then(loadingel => {
  //     loadingel.present();
  //     this.subs.push(this.storeStepDealsService.fetchStoreDealsSchedule(this.storeId, this.dealInfo.date.getDay()).subscribe(resp => {
  //       //kane fetch to weekly schedule gia ayto to magazi se aythn thn imera
  //     }))
  //   })
  // }


  /**
 * Not for now. For future development
 *   
 plusQuantity() {
    this.dealQuantity++;
    this.beverageNum = this.dealInfo.quantity*this.dealQuantity;
  }

  minusQuantity() {
    if(this.dealQuantity === 1) {
      this.dealQuantity = 1;
    } else {
      this.dealQuantity--;
    }
    this.beverageNum = this.dealInfo.quantity*this.dealQuantity;
  }
 */

import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { LoadingController, MenuController, NavController, PickerController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Days, StoresService } from 'src/app/shared/services/stores.service';

import {
  endOfWeek,
  addWeeks,
} from 'date-fns';
import { Subject, Subscription } from 'rxjs';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView,
} from 'angular-calendar';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { ListingAddress } from 'src/app/shared/models/ListingAddress.model';
import { Deals } from 'src/app/shared/models/deals.model';
import { DealInfo } from 'src/app/shared/models/DealInfo.model';
import { StoreStepDealsService } from 'src/app/shared/services/store-step-deals.service';
import { StoreTabService } from 'src/app/generic-tabs/stores-tab/store-tab.service';

@Component({
  selector: 'app-store-step-deals',
  templateUrl: './store-step-deals.page.html',
  styleUrls: ['./store-step-deals.page.scss'],
})
export class StoreStepDealsPage implements OnInit, OnDestroy {

  isLoading: boolean;
  peopleNum: number;
  bottlesNum: number;
  storeType: StoreTypeIdEnum;
  reservationDay: MonthViewDay = null;
  storeWithTimesSchedule: ListingSchedule;
  rakadikaTime: RakadikaTime;
  storeId: number;
  days: Days[]= []; 
  currentDay: Number;
  availability: boolean;
  viewStart: Date;
  viewEnd: Date;
  dealModal;
  dealInfo: DealInfo;
  dealQuantity: number;
  refresh: Subject<any> = new Subject();
  activeDayIsOpen: boolean = true;
  view: CalendarView = CalendarView.Day;
  // excludeDays: number[] = [];
  inputedDays: number[] = [];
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

  constructor(
    private navCtrl: NavController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private loadingCtrl: LoadingController,
    private route: ActivatedRoute,
    private storesService: StoresService,
    private storeTabService: StoreTabService,
    private storeStepDealsService: StoreStepDealsService,
    private router: Router,
    private pickerController: PickerController,
  ) { }

  ngOnInit() {

    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    this.firstModal = true;

    this.dealQuantity = 1;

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
          this.navCtrl.navigateBack("/home/tabs/reservations-tab/reservation/" + paramMap.get('id'), animations);
          return;
        }

        this.reservationId = Number(paramMap.get("id"));
        this.storeId = Number(paramMap.get("storeId"));


      }});


    this.subs.push(this.storeStepDealsService.storeDealsSchedule.subscribe(storeDealsSchedule => {
      this.storeWithTimesSchedule = storeDealsSchedule.storeWithTimesSchedule;
      
      if(!this.storeWithTimesSchedule) {
        const animations: NavigationOptions = {
          animation: leavingAnimation,
         };
        this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/'+ this.reservationId, animations);
        this.loadingCtrl.dismiss();
        return;
      }

      let deal: Deals;
      //
      if(this.firstModal) {
        deal = this.storeWithTimesSchedule.deals.find(deal => deal.id === this.dealModal.dealId);
        const fromIndex = this.storeWithTimesSchedule.deals.findIndex(deal => deal.id === this.dealModal.dealId)
        if(fromIndex > 0) {
          this.storeWithTimesSchedule.deals.splice(fromIndex, 1);
          this.storeWithTimesSchedule.deals.splice(0,0,deal);
        }
        this.selectedDeal = true;
      } else {
        deal = this.storeWithTimesSchedule.deals.find(deal => deal.id === this.dealModal.dealId);
      }
      

      
      this.dealInfo = {
        id: deal.id,
        description: deal.description,
        price: deal.price,
        maxPeople: deal.maxPeople,
        eventName: this.storeWithTimesSchedule.eventName,
        hasEvent: this.storeWithTimesSchedule.hasEvent,
        findDay: this.dealModal.findDay,
        storeName: this.dealModal.storeName,
        address: this.dealModal.address,
        date: this.firstModal ? this.dealModal.date : this.dealInfo.date,
        quantity: deal.quantity //allagi , to thelw gia na kanw tis praxeis
      };
      
      this.firstModal = false; // it takes the modals info only one time
      this.bottlesNum = this.dealInfo.quantity;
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

      if(this.storeType === StoreTypeIdEnum.rakadika) {
        this.availiableTimes = true;
      }
      this.checkAvailability('change-deal')
      this.isLoading = false;
      this.loadingCtrl.dismiss();
       
    }));
    
  }

  ionViewWillEnter()
  {

    this.peopleNum = 2;
   
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.menuCtrl.enable(false, 'm1');
    this.viewEnd =  addWeeks(endOfWeek(new Date(Date.now())) , 3.6);
    this.availiableTimes = true;

    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();

      this.storage.get('reservationInfo').then(reservationInfo => {
        this.reservationDealId = reservationInfo.reservationDealId;
        if(this.reservationDealId) {
          this.currentReservedDay = new Date(reservationInfo.currentReservedDay);
          this.peopleNum = reservationInfo.currentReservedPeople;
          this.bottlesNum = reservationInfo.currentReservedBottles;
        }
        // this.reservationId = reservationInfo.reservationId;

        

      });


      this.storage.get('dealModal').then(dealModal => {
        if(!dealModal) {
          const animations: NavigationOptions = {
            animation: leavingAnimation,
           };
           
          this.navCtrl.navigateBack('/home/tabs/reservations-tab/reservation/'+ this.reservationId, animations);
          this.loadingCtrl.dismiss();
          return;
          
        }
        this.dealModal = {
          dealId: dealModal.dealId,
          findDay: dealModal.findDay,
          storeName: dealModal.name,
          address: dealModal.address,
          date: new Date(dealModal.date),
        };

        this.storeType = dealModal.storeType;
        
        this.subs.push(this.storeStepDealsService.fetchStoreDealsSchedule(this.storeId, this.dealModal.findDay.id).subscribe(resp => {
          //kane fetch to weekly schedule gia ayto to magazi se aythn thn imera
          
        }));
        // this.deal.date.setHours(23, 30);

        
      });
    });
   
  }

  selectDeal(deals: Deals) {
    
    this.dealInfo.id = deals.id;
    this.dealInfo.description = deals.description;
    this.dealInfo.price = deals.price;
    this.dealInfo.maxPeople = deals.maxPeople;
    this.dealInfo.quantity = deals.quantity;

    this.selectedDeal = true;
  }

  restoreSelectDeal() {
    this.selectedDeal = false;
  }


  //allagi pou otan ta meiwnei na meionwnto kai ta mpoukalia
  minusClick(minusName: string) {
    if(minusName === Counters.MinusPeople) {
      if(this.peopleNum > 0) {
        // if the scedule has been identified then the minimum people is 1
        if( this.peopleNum === 2 ){
          this.peopleNum = 2;
        } else {
          this.peopleNum--;
        }

        this.checkAvailability('minus');
        
      }
    }
  }

  plusClick(plusName: string) {

    if(plusName === Counters.PlusPeople) {

      
      if(this.peopleNum < (this.dealQuantity*this.dealInfo.maxPeople)) {
        this.peopleNum++;
        this.checkAvailability('plus');
      }

    }

  }



  checkAvailability(from: string) {
    let reservationDate: Date = (new Date(this.dealInfo.date));
    this.subs.push(this.storeStepDealsService.fetchPeopleAvailability(this.storeId, reservationDate, this.peopleNum, this.storeType).subscribe(availability => {
      
      if(this.storeType === StoreTypeIdEnum.rakadika) {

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
        this.availiableTimes = daytimesNow.length <= 0 ? false : true;
  
        this.storeWithTimesSchedule.dayTimes = daytimesNow;
  
        // New times now. So the hours and minutes that are available maybe have changed. 
        // We should set it to null, so the user open and select the new ones
        this.rakadikaTime = null;
  
        //if has availiable times
        if(this.availiableTimes) {
          //Take the first possible time for reservation for this rakomeladiko
          this.currentSelectedHours = {
            Hours: {
              //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
              value: this.storeWithTimesSchedule.dayTimes[0].hours
            }
          };
  
          this.currentSelectedMinutes = {
            Minutes: {
              value: this.storeWithTimesSchedule.dayTimes[0].minutes
            }
          }
        }
        
      } else if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
        this.availability = availability;
        if(!availability) {
          this.storeStepDealsService.availabilityToast();
        }
      }
    }));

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

  continueStep3() {


    
    let preReservationDetails: ReservationDetails ;

    if(this.storeType === StoreTypeIdEnum.clubs || this.storeType === StoreTypeIdEnum.mpouzoukia) {
      preReservationDetails = {
        id: this.storeId,
        name: this.dealInfo.storeName,
        storeType: this.storeType,
        address: this.dealInfo.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: (this.dealQuantity * this.dealInfo.price), //allagi
        bottles: this.bottlesNum,
        dealInfo: {
          id: this.dealInfo.id,
          description: this.dealInfo.description,
          eventName: this.dealInfo.eventName,
          hasEvent: this.dealInfo.hasEvent
        }
      };
    } else if(this.storeType === StoreTypeIdEnum.rakadika) {
      preReservationDetails = {
        id: this.storeId,
        name: this.dealInfo.storeName,
        storeType: this.storeType,
        address: this.dealInfo.address,
        reservationDay: this.reservationDay,
        people: this.peopleNum,
        price: (this.dealQuantity * this.dealInfo.price), //allagi
        rakadikaTime: this.rakadikaTime,
        dealInfo: {
          id: this.dealInfo.id,
          description: this.dealInfo.description,
          eventName: this.dealInfo.eventName,
          hasEvent: this.dealInfo.hasEvent
        }
      };
    }

    


    this.storage.set('preReservationDetails', preReservationDetails).then(() => {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation
      }
      const url = this.router.url.replace('store-step-deals', 'store-step3')
      
      this.navCtrl.navigateForward(url, animations);
    })
    
  }



  disablePreviousDate() {
      const currentDate = new Date(Date.now());
      const endDate = new Date(this.dealInfo.date);

      const check = currentDate.getTime() > endDate.getTime();
      return check;
  }

  disableNextDate() {
    const check = this.viewEnd.getTime() <= this.dealInfo.date.getTime();
    return check;
  }

  async showPicker() {

    if(!this.disablePreviousDate() && !this.disableNextDate()) {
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
                  discounts: null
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
    }

  
  }
  
  getPickerColumns(begin: boolean) {
    const pickerColumns: PickerColumn[] = [];
    let hours: PickerColumnOption[] = this.getHours();
    let minutes: PickerColumnOption[] = this.getMinutes(hours);
  
    let selectedHoursIndex = 0;
    let selectedMinutesIndex = 0;
  
    selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
    selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);
  
    let filteredHours = this.storeWithTimesSchedule.dayTimes.filter(times => times.hours === this.currentSelectedHours.Hours.value);
    // minutes = minutes.filter(min => filteredHours.some(filtered => min.value === filtered.minutes));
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
  
  
  getHours() {
    let options: PickerColumnOption[] = [];
    let allowedHours = this.storeWithTimesSchedule.dayTimes.map(times => times.hours).filter((value, index, self) => self.indexOf(value) === index);
    allowedHours
    .forEach(element => {
      options.push({
        text: element,
        value: element
      })
    });
  
    return options;
  }
  
  getMinutes(hours: PickerColumnOption[]) {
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

  back() {
    const animations: NavigationOptions = {
      animation: leavingAnimation,
      queryParamsHandling: 'preserve'
     };
    this.storage.remove('dealModal');
    // this.storage.remove('reservationInfo');
    if(this.reservationDealId) {

    } else {
      
    }
    this.navCtrl.navigateBack(['/', 'home', 'tabs','reservations-tab', 'reservation', this.reservationId, 'editStore', this.storeId, 'store-step2'], animations);
  }

  ngOnDestroy() {
    
    this.subs.forEach(sub => sub.unsubscribe());
  }
  
/**
 * Not for now. For future development
 *   
 plusQuantity() {
    this.dealQuantity++;
    this.bottlesNum = this.dealInfo.quantity*this.dealQuantity;
  }

  minusQuantity() {
    if(this.dealQuantity === 1) {
      this.dealQuantity = 1;
    } else {
      this.dealQuantity--;
    }
    this.bottlesNum = this.dealInfo.quantity*this.dealQuantity;
  }
 */


}

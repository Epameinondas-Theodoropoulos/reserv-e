import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { LoadingController, MenuController, NavController, PickerController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StoreTabService } from '../../store-tab.service';
import { StoreStepDealsService } from './store-step-deals.service';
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
  storeWithTimes: ListingStore;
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
  excludeDays: number[] = [];
  inputedDays: number[] = [];
  baseUrl: string;
  currentSelectedHours: any = {};
  currentSelectedMinutes: any = {};
  hours: string[] = ['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23'];
  minutes: string[] = ['00', '30'];
  subs: Subscription[] = [];
  firstModal: boolean;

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

    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    this.firstModal = true;

    this.dealQuantity = 1;

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType;
    })

    this.route.paramMap.subscribe({
      next: (paramMap) => {
        debugger;
        if (!paramMap.has("storeId")) {
          debugger;
          this.navCtrl.navigateBack("/listing");
          return;
        }
        this.storeId = Number(paramMap.get("storeId"));
      }})


    this.storeStepDealsService.storeDealsSchedule.subscribe(storeDealsSchedule => {
      debugger;
      if(!storeDealsSchedule.storeWithTimesSchedule) {
        this.navCtrl.navigateBack('/listing/tabs/stores-tab/store/'+ this.storeId);
        this.loadingCtrl.dismiss();
        return;
      }
      console.log(storeDealsSchedule)

      let dealInfo: Deals;
      if(this.firstModal) {
        dealInfo = storeDealsSchedule.storeWithTimesSchedule.deals.find(deal => deal.id === this.dealModal.dealId)
      } else {
        dealInfo = storeDealsSchedule.storeWithTimesSchedule.deals[0]; // it has at least one
      }
      

      debugger;
      this.dealInfo = {
        id: dealInfo.id,
        description: dealInfo.description,
        price: dealInfo.price,
        maxPeople: dealInfo.maxPeople,
        eventName: storeDealsSchedule.storeWithTimesSchedule.eventName,
        hasEvent: storeDealsSchedule.storeWithTimesSchedule.hasEvent,
        findDay: this.dealModal.findDay,
        storeName: this.dealModal.storeName,
        address: this.dealModal.address,
        date: this.firstModal ? this.dealModal.date : this.dealInfo.date,
        quantity: dealInfo.quantity //allagi , to thelw gia na kanw tis praxeis
      };

      this.firstModal = false; // it takes the modals info only one time
      this.bottlesNum = this.dealInfo.quantity;
      this.excludeDays = storeDealsSchedule.excludeDays;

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
        //Take the first possible time for reservation for this rakomeladiko
        this.currentSelectedHours = {
          Hours: {
            //an vgazei error den exei gia simera programma pou exei parei to schedule. den exei ftiaxtei plirws gia allagi me to this.schedule
            value: storeDealsSchedule.storeWithTimesSchedule.daytimes[0].hours
          }
        };

        this.currentSelectedMinutes = {
          Minutes: {
            value: storeDealsSchedule.storeWithTimesSchedule.daytimes[0].minutes
          }
        }
      }
      this.isLoading = false;
      this.loadingCtrl.dismiss();
      debugger
    });
    
  }

  ionViewWillEnter()
  {

    this.peopleNum = 2;
   
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.menuCtrl.enable(false, 'm1');
    this.viewEnd =  addWeeks(endOfWeek(new Date(Date.now())) , 3.6);
    debugger;


    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();


      this.storage.get('dealModal').then(dealModal => {
        if(!dealModal) {
          this.navCtrl.navigateBack('/listing/tabs/stores-tab/store/'+ this.storeId + '/store-step2');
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

        // this.deal.date.setHours(23, 30);

        debugger;
      }).then(() => {
        
        this.subs.push(this.storeStepDealsService.fetchStoreDealsSchedule(this.storeId, this.dealModal.findDay.id).subscribe(resp => {
          //kane fetch to weekly schedule gia ayto to magazi se aythn thn imera
          
        })
        );
      });
    });
   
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

        let reservationDate: Date = (new Date(this.dealInfo.date));
        this.storeStepDealsService.fetchPeopleAvailability(this.storeId, reservationDate, this.peopleNum).subscribe(availability => {
          debugger;
          this.availability = availability;

          if(!availability) {
            this.storeStepDealsService.availabilityToast();
          }
        })
        
      }
    } 
  //diathesimotita kathe fora pou afairei 

  }

  plusClick(plusName: string) {
    //prepei otan pataei to plus na vlepei diathesimotita kai an den yparxei 
    // tote na tou gkrizarei thn antistoixi imera
    //episis gia ta rakadika tha prepei na epistrefei to megisto arithmo atomwn poy mporei na valei kathe fora
    // gia ta club epishs ton megisto arithmo atomwn. 
    // den prepei na einai  καρφvτα
    //people number is restricted to 5 times the person per bottles
    if(plusName === Counters.PlusPeople) {

      
      if(this.peopleNum < (this.dealQuantity*this.dealInfo.maxPeople)) {
        this.peopleNum++;
        let reservationDate: Date = (new Date(this.dealInfo.date));
        this.storeStepDealsService.fetchPeopleAvailability(this.storeId, reservationDate, this.peopleNum).subscribe(availability => {
          this.availability = availability;
          if(!availability) {
            this.storeStepDealsService.availabilityToast();
          }
        })
      }

    }

  }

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

  closeOpenMonthViewDay() {
    debugger;
    console.log(this.dealInfo.date)
    this.activeDayIsOpen = false;

    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.subs.push(this.storeStepDealsService.fetchStoreDealsSchedule(this.storeId, this.dealInfo.date.getDay()).subscribe(resp => {
        //kane fetch to weekly schedule gia ayto to magazi se aythn thn imera
      }))
    })


  }

  continueStep3() {


    debugger;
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

    debugger;


    this.storage.set('preReservationDetails', preReservationDetails).then(() => {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation
       }
      this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step3'], animations);
    })
    
  }

  back() {
    this.storage.remove('deal');
    this.navCtrl.navigateBack('/' + this.baseUrl + '/tabs/stores-tab/store/'+ this.storeId + '/store-step2');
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
                discounts: null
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
    
    
    
        const columns = this.getPickerColumns(false);
        picker.columns = columns;
      })
      picker.present();
      // picker.dismiss().then(resp => {
      //   debugger;
      // })
    
  
  }
  
  getPickerColumns(begin: boolean) {
    const pickerColumns: PickerColumn[] = [];
    let hours: PickerColumnOption[] = this.getHours();
    let minutes: PickerColumnOption[] = this.getMinutes();
  
    let selectedHoursIndex = 0;
    let selectedMinutesIndex = 0;
  
    selectedHoursIndex = hours.findIndex(elm => elm.value === this.currentSelectedHours.Hours.value);
    selectedMinutesIndex = minutes.findIndex(elm => elm.value === this.currentSelectedMinutes.Minutes.value);
  
  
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

  ngOnDestroy() {
    this.subs.forEach(sub => sub.unsubscribe());
  }
  

}

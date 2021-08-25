import { Component, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ActivatedRoute } from '@angular/router';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StoreTabService } from '../../store-tab.service';
import { StoreStepDealsService } from './store-step-deals.service';
import {
  endOfWeek,
  addWeeks,
} from 'date-fns';

@Component({
  selector: 'app-store-step-deals',
  templateUrl: './store-step-deals.page.html',
  styleUrls: ['./store-step-deals.page.scss'],
})
export class StoreStepDealsPage implements OnInit {

  isLoading: boolean;
  peopleNum: number;
  bottlesNum: number;
  storeType: StoreTypeIdEnum;
  reservationDay: MonthViewDay = null;
  storeWithTimes;
  storeWithTimesSchedule;
  rakadikaTime: RakadikaTime;
  storeId: string;
  days: Days[]= []; 
  currentDay: Number;
  availability: boolean;
  viewStart: Date;
  viewEnd: Date;
  deal;
  dealQuantity: number;

  constructor(
    private navCtrl: NavController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private loadingCtrl: LoadingController,
    private route: ActivatedRoute,
    private storesService: StoresService,
    private storeTabService: StoreTabService,
    private storeStepDealsService: StoreStepDealsService
  ) { }

  ngOnInit() {


    this.isLoading = true;
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.days = this.storesService.days;
    let dat = new Date(Date.now());
    let itemDay = this.days.find(day => day.id === dat.getDay());
    this.dealQuantity = 1;

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType;
    })


    this.route.paramMap.subscribe({
      next: (paramMap) => {

        this.loadingCtrl
        .create({ keyboardClose: true })
        .then(loadingel => {
          loadingel.present();
          debugger;
        if (!paramMap.has("storeId")) {
          debugger;
          this.navCtrl.navigateBack("/listing");
          return;
        }
        debugger;
        this.storeId = paramMap.get("storeId");

        this.storage.get('deal').then(deal => {
          if(!deal) {
            debugger;
            this.navCtrl.navigateBack('/listing/tabs/stores-tab/store/'+ this.storeId + '/store-step2');
            this.loadingCtrl.dismiss();
            return;
          }
          this.deal = {
            deal: deal.deal,
            eventName: deal.eventName,
            hasEvent: deal.hasEvent,
            storeType: deal.storeType,
            findDay: deal.findDay,
            storeId: deal.id,
            storeName: deal.name,
            storeAddress: deal.address,
            date: deal.date,
            quantity: 3
          };

          this.bottlesNum = this.deal.quantity;
          debugger;
          this.isLoading = false ;
          this.loadingCtrl.dismiss();
        })
        })
    

      }
    })

    
  }

  ionViewWillEnter()
  {

    this.peopleNum = 2;
   
    this.rakadikaTime = null;
    this.reservationDay = null;
    this.menuCtrl.enable(false, 'm1');
    this.viewStart = new Date(Date.now());
    this.viewEnd =  addWeeks(endOfWeek(this.viewStart) , 3.6);
    debugger;
   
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
  
          let reservationDate: Date = (new Date(this.deal.date));
          this.storeStepDealsService.fetchPeopleAvailability(Number(this.storeId), reservationDate, this.peopleNum).subscribe(availability => {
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

       
        if(this.peopleNum < (this.dealQuantity*this.deal.deal.maxPeople)) {
          this.peopleNum++;
          let reservationDate: Date = (new Date(this.deal.date));
          this.storeStepDealsService.fetchPeopleAvailability(Number(this.storeId), reservationDate, this.peopleNum).subscribe(availability => {
            debugger;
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
      this.bottlesNum = this.deal.quantity*this.dealQuantity;
    }

    minusQuantity() {
      if(this.dealQuantity === 1) {
        this.dealQuantity = 1;
      } else {
        this.dealQuantity--;
      }
      this.bottlesNum = this.deal.quantity*this.dealQuantity;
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
        price: (this.dealQuantity * this.deal.deal.price), //allagi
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
        price: (this.dealQuantity * this.deal.deal.price), //allagi
        rakadikaTime: this.rakadikaTime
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
  }

}

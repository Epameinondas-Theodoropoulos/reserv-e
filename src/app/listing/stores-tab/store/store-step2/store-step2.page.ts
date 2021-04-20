import { Component, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ModalController } from '@ionic/angular';
import { ignoreElements } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { MinimumReservation } from 'src/app/shared/models/minimumReservation.model';
import { Schedule } from 'src/app/shared/models/schedule.model';
import { Store } from 'src/app/shared/models/store.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Days, StoresService } from 'src/app/shared/services/stores.service';

@Component({
  selector: 'app-store-step2',
  templateUrl: './store-step2.page.html',
  styleUrls: ['./store-step2.page.scss'],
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

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private authService: AuthService,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
  ) { }

  ngOnInit() {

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


}

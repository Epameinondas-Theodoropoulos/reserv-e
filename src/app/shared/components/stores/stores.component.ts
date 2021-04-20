import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../animation';
import { MinimumReservation } from '../../models/minimumReservation.model';
import { Schedule } from '../../models/schedule.model';
import { Store } from '../../models/store.model';
import { StorageService } from '../../services/storage.service';
import { Days, StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss'],
})
export class StoresComponent implements OnInit, AfterViewInit, AfterViewChecked, AfterContentInit {

  @Input('Stores') Stores: Store[];
  @Input('storesRating') storesRating: number[];
  @Input('storeLoading') storeLoading: boolean;
  @Input('storesScheduling') storesScheduling: Schedule[];
  @Input('currentDay') currentDay: string;
  @Input('filteredFlag') filteredFlag: boolean;

  days: Days[] = [] ;
  
  stores: Store[];
  isLoading: boolean = false;
  refresh: boolean = false;
  parties_lives: string;


  constructor(
    private storesService: StoresService,
    private navCtrl: NavController,
    private storage: StorageService 
  ) { }

  ngOnInit() {
    console.log('Stores Oninit')
    this.days = this.storesService.days;
    console.log(this.storesScheduling)

  }

  reducer(acc:string , item:any) {
    if(acc === '') {
      return acc + item;
    }
    return acc + '-'+item;
  }

  ngAfterViewInit() {
    console.log('Stores AfterViewInit')

   
  }

  ngAfterContentInit() {
    console.log('Stores AfterContentInit')
  }
  ngAfterViewChecked() {
    // console.log('Stores AfterViewChecked')
    this.isLoading = true;
    // this.stores = [];
        // this.initRegularPostsSubscription = this.postsService.fetchPosts(false).subscribe(() => {
    //   this.isLoading = false;
       
    //  });

    


  }

  onClickStore(store: Store, index: number) {
    console.log("clicked store");
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }

    // this.storage.set('storeSchedule', this.storesScheduling[index]);

    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', store.id], animations); //evala to paidi apo exw gia na figei i tab-bar apo to store.page
  }

  //   // fortwnei siga siga to infinitive scroll
  loadData(event) {
    console.log("loadData");

    // this.postsService.fetchPosts(false).subscribe(reguralPosts => {
      console.log("Done");

      event.target.complete();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      if (this.Stores.length === 5) {
        event.target.disabled = true;
      }
    // });
  }

}
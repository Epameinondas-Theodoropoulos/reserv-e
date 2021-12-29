import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enteringAnimation, enter_leavingAnimation } from '../../animation';
import { StoreTypeIdEnum } from '../../models/enums.model';
import { ListingStores } from '../../models/listingStores.model';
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


  @Input('ListingStores') ListingStores: ListingStores[];
  @Input('storeLoading') storeLoading: boolean = true;
  @Input('filteredFlag') filteredFlag: boolean;
  @Input('day') day: number;
  @Input('fromTab') fromTab: string;
  @Input('fromPage') fromPage: string;

  days: Days[] = [] ;
  
  stores: Store[];
  refresh: boolean = false;
  parties_lives: string;
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private storesService: StoresService,
    private navCtrl: NavController,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    console.log('Stores Oninit')
    this.days = this.storesService.days;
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

    // this.stores = [];
        // this.initRegularPostsSubscription = this.postsService.fetchPosts(false).subscribe(() => {
    //   this.isLoading = false;
       
    //  });

    


  }

  onClickStore(store: ListingStores) {
    console.log("from Store Component ---> to Store Page");
    let animations: NavigationOptions;

    if(this.fromTab) {
      
      animations = { 
        queryParams: {
          fromTab: this.fromTab,
          fromPage: this.fromPage
        },
        animation: enter_leavingAnimation,
        relativeTo: this.route,

      }
    } else {
      animations = {
        animation: enter_leavingAnimation,
        relativeTo: this.route,
      }
    }
    this.navCtrl.navigateForward(['../store', store.id], animations); 
  }

  //   // fortwnei siga siga to infinitive scroll
  loadData(event) {
    console.log("loadData");

    // this.postsService.fetchPosts(false).subscribe(reguralPosts => {
      console.log("Done");

      event.target.complete();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      // if (this.Stores.length === 5) {
      //   event.target.disabled = true;
      // }
    // });
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

}
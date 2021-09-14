import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enteringAnimation, enter_leavingAnimation } from '../../animation';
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

  days: Days[] = [] ;
  
  stores: Store[];
  refresh: boolean = false;
  parties_lives: string;
  baseUrl: string;


  constructor(
    private storesService: StoresService,
    private navCtrl: NavController,
    private router: Router 
  ) { }

  ngOnInit() {
    console.log('Stores Oninit')
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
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
      debugger;
      animations = { 
        queryParams: {
          tab: this.fromTab,
          fromTabUrl: this.baseUrl
        },
        animation: enter_leavingAnimation
        // animationDirection: "forward",
        // animated: true
      }
    } else {
      animations = {
        animation: enter_leavingAnimation
      }
    }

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
      // if (this.Stores.length === 5) {
      //   event.target.disabled = true;
      // }
    // });
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

}
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../animation';
import { Days } from '../../models/Days.model';
import { StoreTypeIdEnum } from '../../models/enums.model';
import { ListingStores } from '../../models/listingStores.model';
import { Store } from '../../models/store.model';
import { StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss'],
})
export class StoresComponent implements OnInit {


  @Input('ListingStores') ListingStores: ListingStores[];
  @Input('storeLoading') storeLoading: boolean = true;
  @Input('filteredFlag') filteredFlag: boolean;
  @Input('day') day: number;
  @Input('fromTab') fromTab: string;
  @Input('fromPage') fromPage: string;

  days: Days[] = [];
  
  stores: Store[];
  refresh: boolean = false;
  parties_lives: string;
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private storesService: StoresService,
    private navCtrl: NavController,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.days = this.storesService.days;
  }

  onClickStore(store: ListingStores): void {
    let animations: NavigationOptions;
    debugger;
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
    if (this.fromPage === 'search-page') {
      this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', store.id], animations);
    } else {
      this.navCtrl.navigateForward(['../store', store.id], animations); 
    }
    
  }

  //   // fortwnei siga siga to infinitive scroll
  loadData(event): void {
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

}
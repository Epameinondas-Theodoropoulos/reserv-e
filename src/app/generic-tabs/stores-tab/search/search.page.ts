import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AnimationBuilder, createAnimation, Animation, IonSearchbar, NavController, MenuController, IonInfiniteScroll } from '@ionic/angular';
import {  NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { Days } from 'src/app/shared/models/Days.model';
import { ErrorCodesEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { RecentSearch } from 'src/app/shared/models/recentSearch.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoreTabService } from 'src/app/shared/services/store-tab.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { enter_leavingAnimation, leavingAnimation } from '../../../shared/animation';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit, OnDestroy {

  leavingAnimation: AnimationBuilder;
  searchValue: string;
  protaseis: ListingStores[];
  recentSearchValues: string[];
  loading: boolean;
  allStores: ListingStores[]
  recentSearches: RecentSearch[];
  @ViewChild('bar') searchbar: IonSearchbar;
  clear: boolean = false;
  storeType: StoreTypeIdEnum;
  filteredFlag: boolean;
  searchAllStoresSubscription: Subscription;
  recentSearchSubscription: Subscription;
  searchWithLettersSubscription: Subscription;
  currentDay: number;
  days: Days[];
  storesTypeText: string;
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  page_number: number = 1;
  page_limit: number = 5;

  constructor(
    private storesService: StoresService, 
    private searchService: SearchService, 
    private storage: StorageService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private storeTabService: StoreTabService
    ) {}

  ngOnInit(): void {
    this.leavingAnimation = leavingAnimation;
    this.searchValue = null;
    this.recentSearches = [];
    this.protaseis = [];
    this.allStores = [];
    this.filteredFlag = false;
    this.days = this.storesService.days;
    
    this.storage.get('currentDay').then(currentDay => {
      if(currentDay) {
        this.currentDay = currentDay;
      }
    });

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType
      this.storesTypeText = StoreTypeIdEnum[this.storeType]
    });
    
    this.recentSearchSubscription = this.searchService.recentSearchesObs
    .subscribe(recentSearches => {
      this.recentSearches = recentSearches;
      this.loading = false;
    })
  }

  ionViewWillEnter(): void {
    this.loading = true;
    this.searchService.recentSearch().subscribe();

    this.menuCtrl.enable(false, 'm1');
  }

  setSearch(value: {id: number, searchtext: string}): void {
    this.searchValue = value.searchtext;
    this.searchbar.value = this.searchValue;
    this.page_number = 1;
    this.searchAll();
  }

  onClear(): void {
    this.searchValue = null;
    this.protaseis = [];
    this.allStores = [];
    this.page_number = 1;
    this.storeTabService.updateListingStores(this.allStores);
    this.clear = true;
  }

  onFocus(event): void {
    if(this.allStores.length > 0) {
      this.allStores = [];
      this.searchingFirsts(event);
    }
  }

  searchingFirsts(event): void {
    if(!this.clear) {
      if(event.target.value) {
        this.searchValue = event.target.value.trim();
        if(this.searchValue && this.searchValue !== '') {
          this.loading = true;
          this.searchWithLettersSubscription = this.searchService.searchWithLetters(this.searchValue, this.storeType).subscribe(storeData => {
            this.protaseis = storeData;
            this.loading = false;
          })
        } else {
          this.page_number = 1;
          this.searchAll();
        }
      }
    } else {
      this.clear = false;
    }
  }

  searchAll(): void {
    this.loading = true;
    this.searchService.setRecentSearch(this.searchValue).subscribe(resp => {
    });

    // this.searchAllStoresSubscription = this.searchService.searchAllStores(this.searchValue, this.storeType).subscribe(storeData => {
    //   this.loading = false;
    //   this.allStores = storeData;
    // });

    this.getSearchAllList(false, null);
  }

  doInfinite(event) {
    this.getSearchAllList(true, event);
  }

  getSearchAllList(isFirstLoad, event) {

    if (!isFirstLoad) {
      this.loading = true;
    }
    
    this.searchAllStoresSubscription = this.searchService.searchAllStores(this.searchValue, this.storeType, this.page_number, this.page_limit).subscribe(storeData => {
      for (let i = 0; i < storeData.length; i++) {
        this.allStores.push(storeData[i]);
      }

      if (storeData.length !== 0) {
        this.infiniteScroll.disabled = false;
      }

      this.storeTabService.updateListingStores(this.allStores);

      if (isFirstLoad) {
        event.target.complete();
      }

      // if (storeData.length === 0) {
      //   event.target.disabled = true;
      // }

      this.page_number++;
      this.loading = false;
    });
  }

  goToStore(store: ListingStores): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }

    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', store.id], animations);
  }

  ngOnDestroy(): void {
    if (this.recentSearchSubscription) {
      this.recentSearchSubscription.unsubscribe();
    }
    if(this.searchWithLettersSubscription) {
      this.searchWithLettersSubscription.unsubscribe();
    }
    if(this.searchAllStoresSubscription) {
      this.searchAllStoresSubscription.unsubscribe();
    }
  }

}

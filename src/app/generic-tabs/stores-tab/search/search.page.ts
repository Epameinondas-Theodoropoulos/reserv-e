import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AnimationBuilder, createAnimation, Animation, IonSearchbar, NavController, MenuController } from '@ionic/angular';
import {  NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { map, switchMap, take } from 'rxjs/operators';
import { ErrorCodesEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { RecentSearch } from 'src/app/shared/models/recentSearch.model';
import { Store } from 'src/app/shared/models/store.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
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
  storeType: string;
  filteredFlag: boolean;
  searchAllStoresSubscription: Subscription;
  recentSearchSubscription: Subscription;
  searchWithLettersSubscription: Subscription;
  currentDay: number;
  days: Days[];
  storesTypeText: string;
  constructor(
    private storesService: StoresService, 
    private searchService: SearchService, 
    private storage: StorageService,
    private navCtrl: NavController,
    private menuCtrl: MenuController
    ) {}

  ngOnInit() {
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
    })

    this.storage.get('storeType').then(storeType => {
      this.storeType = storeType
      this.storesTypeText = StoreTypeIdEnum[this.storeType]
    })
    
    this.recentSearchSubscription = this.searchService.recentSearchesObs
    .subscribe(recentSearches => {
      this.recentSearches = recentSearches;
      console.log('Load Recent Searches')
      this.loading = false;
    })
  }

  ionViewWillEnter() {
    this.loading = true;
    this.searchService.recentSearch().subscribe(resp => {
      

    },error => {
      if(error === ErrorCodesEnum.OPTIONAL_AUTHORISATION) {
        this.loading = false;
        
      } else if(error?.statusText === ErrorCodesEnum.UNAUTHORIZED) {
        this.loading = false;
      }
     
    })

    this.menuCtrl.enable(false, 'm1');
  }

  setSearch(value: {id: number, searchtext: string}) {
    this.searchValue = value.searchtext;
    this.searchbar.value = this.searchValue;
    this.searchAll();
  }

  onClear() {
    this.searchValue = null;
    this.protaseis = [];
    this.allStores = [];

    this.clear = true;
  }

  onFocus(event) {
    if(this.allStores.length > 0) {
      this.allStores = [];
      this.searchingFirsts(event);
    }
  }

  searchingFirsts(event) {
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
          this.searchAll();
        }
      }
    } else {
      this.clear = false;
    }
  }

  searchAll() {
    this.loading = true;
    this.searchService.setRecentSearch(this.searchValue)
    .subscribe(resp => {
      console.log('Load new recent search values')
    }, error => {
      if(error === ErrorCodesEnum.OPTIONAL_AUTHORISATION) {
        
      }
    })
    this.searchAllStoresSubscription = this.searchService.searchAllStores(this.searchValue, this.storeType).subscribe(storeData => {
      this.loading = false;
    
      this.allStores = storeData;

    })
  }

  goToStore(store: ListingStores) {
    console.log('Go to store')

    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }

    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', store.id], animations);
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  ngOnDestroy() {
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

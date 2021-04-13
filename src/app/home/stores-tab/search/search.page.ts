import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AnimationBuilder, createAnimation, Animation, IonSearchbar } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { map, switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { leavingAnimation } from '../../../shared/animation';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit, OnDestroy {

  leavingAnimation: AnimationBuilder;
  searchValue: string;
  protaseis: Store[];
  recentSearchValues: string[];
  loading: boolean;
  allStores: Store[];
  storesRating: number[]=[];
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  recentSearches: string[];
  @ViewChild('bar') searchbar: IonSearchbar;
  clear: boolean = false;
  storeType: string;
  storesScheduling = [];
  filteredFlag: string[];
  searchAllStoresSubscription: Subscription;
  recentSearchSubscription: Subscription;
  searchWithLettersSubscription: Subscription;
  currentDay: string;
  constructor(private storeService: StoresService, private searchService: SearchService, private storage: StorageService) {}

  ngOnInit() {
    this.leavingAnimation = leavingAnimation;
    this.searchValue = null;
    this.recentSearches = [];
    this.protaseis = [];
    this.allStores = [];
    this.filteredFlag = [];
    
    this.storage.get('currentDay').then(currentDay => {
      if(currentDay) {
        this.currentDay = currentDay;
      }
    })

    this.storage.get('storeType').then(storeType => this.storeType = storeType)
    
    this.recentSearchSubscription = this.searchService.recentSearchesObs.subscribe(recentSearches => {
      this.recentSearches = recentSearches;
    })
  }

  ionViewWillEnter() {
    this.loading = true;
    this.searchService.recentSearch().subscribe(resp => {
      console.log('Load Recent Searches')
      this.loading = false;
    })
  }

  setSearch(value: string) {
    this.searchValue = value;
    this.searchbar.value = this.searchValue;
    this.searchAll();
  }

  onClear() {
    this.searchValue = null;
    this.protaseis = [];
    this.allStores = [];
    this.averageRatings = 0;
    this.storesRating = [];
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
    })
    this.searchAllStoresSubscription = this.searchService.searchAllStores(this.searchValue, this.storeType).subscribe(storeData => {
      this.loading = false;
    
      this.allStores = storeData;
      this.allStores.forEach(store => {
        this.averageRatings = 0;
        if(store.ratings) {
          store.ratings.forEach(rating => {
            this.diaskedasi = 0;
            this.exipiretisi = 0;
            this.xwros = 0;
            rating.stars.forEach(star => {
              this.diaskedasi+=star.diskedasi;
              this.exipiretisi+=star.exipiretisi;
              this.xwros+=star.xwros;
            });
            let avgDias = this.diaskedasi/rating.stars.length;
            let avgExi = this.exipiretisi/rating.stars.length;
            let avgXwrs = this.xwros/rating.stars.length;
            let avgRate = (avgDias+avgExi+avgXwrs)/3;
            this.averageRatings+=avgRate;
          });
          let strRating = this.averageRatings/store.ratings.length;
          this.storesRating.push(strRating);
        } else {
          this.storesRating.push(0);
        }
      })

      this.allStores.forEach(store => {
        let scedule = store.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentDay);
        debugger;
        if(scedule) {
          this.storesScheduling.push(scedule)
        } else {
          this.storesScheduling.push({})
        }

      })

    })
  }

  goToStore(store: Store) {
    console.log('Go to store')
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

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { leavingAnimation } from 'src/app/shared/animation';
import { TabsEnum } from 'src/app/shared/models/enums.model';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { StoreTabService } from 'src/app/shared/services/store-tab.service';
import { FavouritesService } from './favourites.service';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
})
export class FavouritesPage implements OnInit, OnDestroy {

  storeLoading: boolean
  listingStores: ListingStores[] = [];
  subs: Subscription[] = [];
  tabsEnum = TabsEnum;
  page_number: number = 1;
  page_limit: number = 5;

  constructor(
    private favouritesService: FavouritesService,
    private navCtrl: NavController,
    private router: Router,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController,
    private storeTabService: StoreTabService
  ) { }

  ngOnInit() {
    // this.storeLoading = true;
    this.getFavourites(false, null);
    // this.loadingCtrl.create({keyboardClose: true})
    // .then(loadingel => {
    //   loadingel.present();

    //  this.subs.push(this.favouritesService.getFavouritesStores().subscribe(listingStores => {
    //     if(listingStores !== undefined) {
    //       this.listingStores = listingStores;
    //       this.storeLoading = false;
    //     }
    //     loadingel.dismiss();
        
    //   }));
    // })
  }

  doInfinite(event): void {
    this.getFavourites(true, event);
  }

  getFavourites(isFirstLoad, event): void {
    if (!isFirstLoad) {
      this.storeLoading = true;
    }

    this.loadingCtrl.create({keyboardClose: true})
    .then(loadingel => {
      loadingel.present();
    this.subs.push(this.favouritesService.getFavouritesStores(this.page_number, this.page_limit).subscribe(listingStores => {
      for (let i = 0; i < listingStores.length; i++) {
        this.listingStores.push(listingStores[i]);
      }

      if (isFirstLoad) {
        event.target.complete();
      }

      this.storeTabService.updateListingStores(this.listingStores);

      if (listingStores.length === 0) {
        event.target.disabled = true;
      }
        
      this.page_number++;

      this.storeLoading = false;
      loadingel.dismiss();
    }));
    });
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');
  }

  back() {
    const animations: NavigationOptions = {
      animation: leavingAnimation
    }
    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

  ngOnDestroy() {
    this.subs.forEach(sub => sub.unsubscribe());
  }
  

}

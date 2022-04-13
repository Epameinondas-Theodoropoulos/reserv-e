import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { leavingAnimation } from 'src/app/shared/animation';
import { TabsEnum } from 'src/app/shared/models/enums.model';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { FavouritesService } from './favourites.service';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
})
export class FavouritesPage implements OnInit, OnDestroy {

  storeLoading: boolean
  listingStores: ListingStores[];
  subs: Subscription[] = [];
  tabsEnum = TabsEnum;

  constructor(
    private favouritesService: FavouritesService,
    private navCtrl: NavController,
    private router: Router,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController
  ) { }

  ngOnInit() {
    this.storeLoading = true;
    this.loadingCtrl.create({keyboardClose: true})
    .then(loadingel => {
      loadingel.present();

     this.subs.push(this.favouritesService.getFavouritesStores().subscribe(listingStores => {
        if(listingStores !== undefined) {
          this.listingStores = listingStores;
          this.storeLoading = false;
        }
        this.loadingCtrl.dismiss();
        
      }));
    })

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

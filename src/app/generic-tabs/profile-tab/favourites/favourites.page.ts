import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { FavouritesService } from './favourites.service';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
})
export class FavouritesPage implements OnInit, OnDestroy {

  storeLoading: boolean
  listingStores: ListingStore[];
  baseUrl: string;

  constructor(
    private favouritesService: FavouritesService,
    private navCtrl: NavController,
    private router: Router
  ) { }

  ngOnInit() {
    this.storeLoading = true;
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    this.favouritesService.getFavouritesStores().subscribe(listingStores => {
      this.listingStores = listingStores;
      this.storeLoading = false;
    })
  }

  onBack() {
    // this.navCtrl.navigateBack('/tabs/profile-tab');
  }

  ngOnDestroy() {
    debugger;
  }
  

}

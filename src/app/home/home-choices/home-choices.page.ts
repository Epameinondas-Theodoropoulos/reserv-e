import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { CitiesData } from 'src/app/shared/models/location.model';
import SwiperCore, { Autoplay, Keyboard, Pagination, Scrollbar, SwiperOptions, Zoom } from 'swiper';
import { IonicSlides, ModalController } from '@ionic/angular';
import { HomeChoicesPresenter } from './home-choices.presenter';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { NEW_STORE_IMAGES } from 'src/app/shared/services/mock-data.service';
import { LOGO_ANAVAILABLE, LOGO_IMAGE, IMAGE_1 } from 'src/app/shared/services/Files.service';
import { SwiperComponent } from 'swiper/angular';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { FeaturedEvents } from 'src/app/shared/models/FeaturedEvents.model';

SwiperCore.use([Autoplay, Keyboard, Pagination, Scrollbar, Zoom, IonicSlides]);

@Component({
  selector: 'app-home-choices',
  templateUrl: './home-choices.page.html',
  styleUrls: ['./home-choices.page.scss'],
  providers: [HomeChoicesPresenter]
})
export class HomeChoicesPage implements OnInit {

  @ViewChild('clubs') clubs;
  @ViewChild('liveStages') liveStages;
  @ViewChild('rakadika') rakadika;
  @ViewChild('bar') bar;
  logo = '../../assets/img/Main_logo.png';
  newStoreImages = NEW_STORE_IMAGES;
  storeTypeIdEnum = StoreTypeIdEnum;

  logo_anavailable = LOGO_ANAVAILABLE;

  get slideOpts(): SwiperOptions {
    return this.presenter.slideOpts;
  }

  get slideOptsEvents(): SwiperOptions {
    return this.presenter.slideOptsEvents;
  }

  get perioxi(): CitiesData {
    return this.presenter.perioxi;
  }

  get open(): boolean {
    return this.presenter.open;
  }

  get newEntrysStores(): ListingStores[] {
    return this.presenter.newEntrysStores;
  }

  get newEntryEvents(): FeaturedEvents[]{
    return this.presenter.newEntryEvents;
  }

  constructor(
    private renderer: Renderer2,
    private presenter: HomeChoicesPresenter
  ) {

  }

  @ViewChild('swiper', { static: false }) swiper?: SwiperComponent;

  ngOnInit(): void {
    this.presenter.init();
  }

  ionViewWillEnter(): void {
    this.presenter.homePageImages(this.renderer, this.bar.el, this.clubs.el, this.liveStages.el, this.rakadika.el) 
  }

  ionViewDidEnter(): void {
    this.presenter.didEnter();
  }

  navigateHome(storeType: string): void {
    this.presenter.navigateHome(storeType);
  }

  goToStore(store: ListingStores): void {
    this.presenter.goToStore(store);
  }
}

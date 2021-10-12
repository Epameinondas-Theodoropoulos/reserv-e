import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationBuilder, IonContent, IonToolbar, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { catchError, switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Deals } from 'src/app/shared/models/deals.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { DealModalPage } from 'src/app/shared/pages/deal-modal/deal-modal.page';
import { StoreTabService } from '../../stores-tab/store-tab.service';
import { StorePagePresenter } from 'src/app/shared/presenters/store-page.presenter';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';



@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  get isLoading() {
    return this.presenter.isLoading;
  }

  get storeListingDetails() {
    return this.presenter.storeListingDetails;
  }

  get averageRatings() {
    return this.presenter.averageRatings;
  }

  get storesRating() {
    return this.presenter.storesRating;
  }

  get slideOpts() {
    return this.presenter.slideOpts;
  }

  get favouriteflag() {
    return this.presenter.favouriteflag;
  }

  get storeType() {
    return this.presenter.storeType;
  }

  get currentHeaderHeight() {
    return this.presenter.currentHeaderHeight;
  }

  get findDay() {
    return this.presenter.findDay;
  }

  get originalHeaderHeight() {
    return this.presenter.originalHeaderHeight;
  }
  get parties_livesBooleanArr() {
    return this.presenter.parties_livesBooleanArr;
  }

  get showTitle() {
    return this.presenter.showTitle;
  }

  storeId: string;
  fromTab: string;
  fromPage: string;
  days: Days[] = [];

  @ViewChild("header") header;
  @ViewChild("toolbar") toolbar;
  @ViewChild("headerTitle") headerTitle;
  @ViewChild(IonContent) content: IonContent;


  constructor(    
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private platform: Platform,
    private menuCtrl: MenuController,
    private storeTabService: StoreTabService,
    private router: Router,
    private presenter: StorePagePresenter,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
    
    ) { }

  ngOnInit() {
    this.days = this.storesService.days;
    this.route.queryParams.subscribe(queryParams => {
      this.fromTab = queryParams.fromTab
      this.fromPage = queryParams.fromPage;
    });
    
    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/home/tabs/" + this.fromTab);
          return;
        }
        
        
        this.storeId = paramMap.get("storeId");

      },
      error: (err: any) => {
        console.log(err)
      }
    });

  }

  logScrollStart(event) {
    
  }

  logScrolling(event) {
    this.presenter.logScrolling(event, this.content, this.platform, this.renderer2, this.toolbar, this.storesService, this.header, this.headerTitle, this.storage);
  }

  logScrollEnd(event) {
  }

  scrolling() {
    this.presenter.scrolling(this.header, this.content, this.toolbar, this.renderer2, this.platform, this.storesService, this.storage);
  }

  ionViewWillEnter() {
    this.presenter.menu(this.menuCtrl)
    
    this.presenter.onInit(
      this.route,
      this.storesService,
      this.storeTabService,
      this.navCtrl,
      this.header,
      this.content,
      this.toolbar,
      this.renderer2,
      this.platform,
      this.storeId,
      this.fromPage,
      this.fromTab,
      this.storage);
  }

  ionViewDidEnter() {

  }

  favourite() {
    this.presenter.favourite(this.storeTabService, this.storage, this.router, this.navCtrl);
  }

  goInfo() {
    this.presenter.goInfo(this.route, this.navCtrl);
  }

  goReviews() {
    this.presenter.goReviews(this.route, this.navCtrl);

  }

  navigateToStore() {
    this.presenter.navigateToStore(this.geolocation, this.launchNavigator);
  }


  kleiseXana() {

  }

  showDeal(deals: Deals[], eventName:string, hasEvent: boolean ) {
    this.presenter.showDeal(deals, eventName, hasEvent, this.modalCtrl);
  }

  reservationNow() {
    this.presenter.reservationNow(this.route, this.navCtrl);
  }

  checkDay(scheduleDay) {
    return this.presenter.checkDay(scheduleDay, this.days);
  }

  back() {
    this.presenter.back(this.storage, this.navCtrl);
  }

  getIcon(attachmentId: number) {
    return this.presenter.getIcon(attachmentId, this.storesService);
  }

}
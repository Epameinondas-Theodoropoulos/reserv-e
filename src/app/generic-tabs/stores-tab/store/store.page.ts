import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonToolbar, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { catchError, switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DealModalPage } from '../../../shared/pages/deal-modal/deal-modal.page';
import { Deals } from 'src/app/shared/models/deals.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StoreTabService } from '../store-tab.service';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { StorePagePresenter } from 'src/app/shared/presenters/store-page.presenter';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';



@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  // isLoading: boolean;
  // storeListingDetails: ListingStore;
  // averageRatings: number;
  // diaskedasi: number;
  // exipiretisi: number;
  // xwros: number;
  // storesRating: number;
  // slideOpts = {
  //   initialSlide: 0,
  //   slidesPerView: 1.5,
  //   speed: 400
  // };
  // favouriteflag = false;
  // storeType: StoreTypeIdEnum;
  // currentHeaderHeight: number;
  // findDay;
  // screenInFour: number = 1;
  // originalHeaderHeight: number;
  // parties_livesBooleanArr = [];
  // storeId: string;
  // fromTab: string;
  // fromPage: string;
  // showTitle: boolean = false;
  // days: Days[] = [];

  // @ViewChild("header") header;
  // @ViewChild("toolbar") toolbar;
  // @ViewChild("headerTitle") headerTitle;
  // @ViewChild(IonContent) content: IonContent;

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

    /*
     this.days = this.storesService.days;

    
    this.route.queryParams.subscribe(queryParams => {
      this.fromTab = queryParams.fromTab;
      this.fromPage = queryParams.fromPage;
    });

    this.route.paramMap.subscribe({
      next: (paramMap) => {
        
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/home/tabs/" + this.fromTab);
          return;
        }
        
        this.storeId = paramMap.get("storeId");
  
        this.isLoading = true;
        
        this.storeTabService.fetchStore( Number(paramMap.get("storeId")))
        .subscribe(storeDetails => {
          if(storeDetails) {
            this.storeType = storeDetails.storeType;
            this.storeListingDetails = storeDetails;
            this.isLoading = false;
            this.favouriteflag = this.storeListingDetails.isFavourite;
            this.scrolling();
            // 
          }
        },
        error => {
          
          console.log(error)
        })
      },
      error: (err: any) => {
        console.log(err)
      }
    });
     */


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
    // 
  }



  logScrolling(event) {
    // this.storage.get('back-from-step2').then(back => {
    //   this.content.getScrollElement().then(elem => {
    //     if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
    //       this.screenInFour = (elem.scrollHeight-elem.clientHeight)/4;
    //       let deviceWidth = this.platform.width();
    //       let deviceHeight:number = this.platform.height(); 
    //        ;
    //       if(event.detail.scrollTop >= this.screenInFour && !back) {
  
    //         //Set the header style per device
    //           this.devicesStyles(deviceWidth, deviceHeight);
  
    //         if(this.header.el.offsetHeight <= this.originalHeaderHeight) {
    //           this.renderer2.removeStyle(this.toolbar.el, 'background-image');
    //           this.renderer2.removeClass(this.toolbar.el, 'toolbar-background');
    //           this.renderer2.setStyle(this.toolbar.el, 'background-color', 'rgb(215, 215, 255)');
    //           this.showTitle = true;
    //           if(this.headerTitle) {
    //             this.renderer2.setStyle(this.headerTitle.el, 'opacity', '1');
    //           }
    //         }
    //       } else if (event.detail.scrollTop < (this.screenInFour+(this.screenInFour/2))) {
    //         this.showTitle = false;
    //         // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
    //         this.renderer2.removeStyle(this.toolbar.el, 'background-color');
    //         if(this.storeListingDetails.bannerId === 10) {
    //           this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
    //         } else {
    //           this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId)+")");
    //         }
    //         this.renderer2.addClass(this.toolbar.el, 'toolbar-background');
    //         this.renderer2.removeStyle(this.header.el, 'height');
  
    //       }
    //     }
    //   })
    // })
    this.presenter.logScrolling(event, this.content, this.platform, this.renderer2, this.toolbar, this.storesService, this.header, this.headerTitle, this.storage);



  }

  private devicesStyles(deviceWidth: number, deviceHeight: number) {
    if(deviceWidth === 360 && deviceHeight === 640) {
      this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
    } else if(deviceWidth === 360 && deviceHeight === 700) {
      this.renderer2.setStyle(this.header.el, 'height', 5 + 'vh');
    } else if(deviceWidth === 375 ) {
      this.renderer2.setStyle(this.header.el, 'height', 6.5 + 'vh');
    } else if(deviceWidth === 384 && deviceHeight === 640) {
      this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
    } else if(deviceWidth === 393) {
      this.renderer2.setStyle(this.header.el, 'height', 7.1 + 'vh');
    } else if (deviceWidth === 411) {
      this.renderer2.setStyle(this.header.el, 'height', 6 + 'vh');
    } else if (deviceWidth === 414) {
      this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
    } else if (deviceWidth === 412 ){//&& deviceHeight === 732) {
      this.renderer2.setStyle(this.header.el, 'height', 6 + 'vh');
    }
  }

  logScrollEnd(event) {
    //slot="fixed"
  }

  scrolling() {
    //  ;
    // if(this.storeListingDetails.bannerId === 10) {
    //   this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
    // } else {
    //   this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ this.getIcon(this.storeListingDetails.bannerId)+")");
    // }
    
    // this.storage.get('back-from-step2').then(back => {
    //    ;
    //   if(!back) {
    //     this.originalHeaderHeight = this.header.el.offsetHeight;

    //   } else {
    //     this.renderer2.setStyle(this.header.el, 'height', this.originalHeaderHeight+"px");
    //     this.showTitle = false;
    //     // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
    //     this.renderer2.removeStyle(this.toolbar.el, 'background-color');
    //     if(this.storeListingDetails.bannerId === 10) {
    //       this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
    //     } else {
    //       this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId)+")");
    //     }
    //     this.renderer2.addClass(this.toolbar.el, 'toolbar-background');
    //     this.renderer2.removeStyle(this.header.el, 'height');
        
    //     this.storage.remove('back-from-step2');
    //   }
    // });
    
    // this.content.getScrollElement().then(elem => {
    //   if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
    //     this.renderer2.setStyle(this.header.el, 'transition', '0.4s ease-in-out');
    //   } else {
    //     console.log('tablet - ipad')
    //   }
    // })
    this.presenter.scrolling(this.header, this.content, this.toolbar, this.renderer2, this.platform, this.storesService, this.storage);
  }

  ionViewWillEnter() {
    // console.log('Will enter')
    // this.menuCtrl.enable(true, 'm1');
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
    // console.log('Favourite')
    // this.storeTabService.setFavouriteStore(this.storeListingDetails.id, this.favouriteflag).subscribe(favourite => {
    //   this.favouriteflag = !this.favouriteflag;
    // },
    // error => {
    //   if(error === ErrorCodes.UNAUTHORIZED_USER) {
    //     this.storage.set('redirection', {
    //       page: 'favourite',
    //       url: this.router.url
    //     });
    //     const options: NavigationOptions = {
    //       replaceUrl: true
    //     }
    //     this.navCtrl.navigateForward('/auth', options);
    //   }
    // })
    this.presenter.favourite(this.storeTabService, this.storage, this.router, this.navCtrl);
  }

  goInfo() {
    // console.log('Go Info')
    // let animations: NavigationOptions = {
    //   relativeTo: this.route,
    //   queryParamsHandling: 'preserve'
    //  }

    //  this.navCtrl.navigateForward(['info'], animations);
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
    // this.modalCtrl.create({
    //   component: DealModalPage,
    //   componentProps: {
    //     deals: deals,
    //     eventName: eventName,
    //     hasEvent: hasEvent,
    //     storeType: this.storeType,
    //     findDay: this.findDay,
    //     storeId: this.storeId,
    //     open: false
    //   },
    //   cssClass: 'store-deal-modal'
    // }).then((modalEl: HTMLIonModalElement) => {
    //   modalEl.present();
    // })
    this.presenter.showDeal(deals, eventName, hasEvent, this.modalCtrl);
  }

  reservationNow() {
    // let animations: NavigationOptions = {
    //  animation: enter_leavingAnimation,
    //  relativeTo: this.route,
    //  queryParamsHandling: 'preserve'
    // }
    // this.navCtrl.navigateForward(['store-step2'], animations);
    this.presenter.reservationNow(this.route, this.navCtrl);
  }

  checkDay(scheduleDay) {
    // this.findDay = this.days.find(day => day.id === scheduleDay)
    // return this.findDay;
    return this.presenter.checkDay(scheduleDay, this.days);
  }

  back() {
    // let animations: NavigationOptions;
    // this.storage.remove('tabBarHeight');
    // animations = { 
    //   animation: leavingAnimation,
    //   queryParamsHandling: 'merge',
    //   queryParams: {
    //     fromPage: null,
    //     fromTab: null
    //   }
    // }
    // this.navCtrl.navigateBack(['/home/tabs/' + this.fromTab], animations);
    this.presenter.back(this.storage, this.navCtrl);

  }

  getIcon(attachmentId: number) {
    // return this.storesService.getIcon(attachmentId);
    return this.presenter.getIcon(attachmentId, this.storesService);
  }

}
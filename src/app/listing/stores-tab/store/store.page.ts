import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonToolbar, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { catchError, switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DealModalPage } from './deal-modal/deal-modal.page';
import { Deals } from 'src/app/shared/models/deals.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import { StoreTabService } from '../store-tab.service';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ErrorCodes } from 'src/app/shared/models/enums.model';


@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  isLoading: boolean;
  storeDetails: Store;
  storeListingDetails: ListingStore;
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  storesRating: number;
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 1.5,
    speed: 400
  };
  favouriteflag = false;
  storeType: string;
  currentHeaderHeight: number;
  findDay;
  screenInFour: number = 1;
  originalHeaderHeight: number;
  parties_livesBooleanArr = [];
  storeId: string;

  @ViewChild("header") header;
  @ViewChild("toolbar") toolbar;
  @ViewChild("toolbarButtons") toolbarButtons;
  @ViewChild("toolbarButton1") toolbarButton1;
  @ViewChild("toolbarButton2") toolbarButton2;
  @ViewChild("ionBackButton") ionBackButton;
  @ViewChild("headerTitle") headerTitle;
  @ViewChild(IonContent) content: IonContent;


  days: Days[] = [];

  constructor(    
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private authService: AuthModalService,
    private storesService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private platform: Platform,
    private menuCtrl: MenuController,
    private storeTabService: StoreTabService,
    private router: Router
    
    ) { }

  ngOnInit() {

    this.days = this.storesService.days;
    this.storage.get('storeType').then((storeType) => {
      this.storeType = storeType;
    });
    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/listing");
          return;
        }
        
        this.storeId = paramMap.get("storeId");
  
        this.isLoading = true;
        // debugger;
        this.storesService.fetchStore( Number(paramMap.get("storeId"))).subscribe(storeDetails => {
          if(storeDetails) {
            this.storeDetails = storeDetails;
            // this.isLoading = false;
    
            this.averageRatings = 0;
            if(storeDetails.ratings) {
              storeDetails.ratings.forEach(rating => {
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
                // debugger;
              });
              let strRating = this.averageRatings/storeDetails.ratings.length;
              this.storesRating = strRating;
            } else {
              this.storesRating = 0;
            }
            // debugger;
          }

        })
        
        this.storeTabService.fetchStore( Number(paramMap.get("storeId")))
        .subscribe(storeDetails => {
          if(storeDetails) {
            this.storeListingDetails = storeDetails;
            this.isLoading = false;
            this.favouriteflag = this.storeListingDetails.isFavourite;
            this.scrolling();
            debugger;
          }
        },
        error => {
          debugger;
          console.log(error)
        })
      },
      error: (err: any) => {
        console.log(err)
      }
    });

  }

  logScrollStart(event) {
    // debugger;
  }

  showTitle: boolean = false;

  logScrolling(event) {
    this.content.getScrollElement().then(elem => {
      if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
        this.screenInFour = (elem.scrollHeight-elem.clientHeight)/4;
        let deviceWidth = this.platform.width();
        let deviceHeight:number = this.platform.height(); 
        if(event.detail.scrollTop >= this.screenInFour) {
          if(deviceWidth === 360 && deviceHeight === 640) {
            this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
          } else if(deviceWidth === 360 && deviceHeight === 700) {
            this.renderer2.setStyle(this.header.el, 'height', 5 + 'vh');
          } else if(deviceWidth === 384 && deviceHeight === 640) {
            this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
          } else if (deviceWidth === 411) {
            this.renderer2.setStyle(this.header.el, 'height', 6 + 'vh');
          } else if (deviceWidth === 414) {
            this.renderer2.setStyle(this.header.el, 'height', 7 + 'vh');
          } else if (deviceWidth === 412 ){//&& deviceHeight === 732) {
            this.renderer2.setStyle(this.header.el, 'height', 6 + 'vh');
          }

          if(this.header.el.offsetHeight <= this.originalHeaderHeight) {
            this.renderer2.removeStyle(this.toolbar.el, 'background-image');
            this.renderer2.removeClass(this.toolbar.el, 'toolbar-background');
            this.renderer2.setStyle(this.toolbar.el, 'background-color', 'rgb(215, 215, 255)');
            this.showTitle = true;
            debugger;
            if(this.headerTitle) {
              this.renderer2.setStyle(this.headerTitle.el, 'opacity', '1');
            }
          }
        } else if (event.detail.scrollTop < (this.screenInFour+(this.screenInFour/2))) {
          this.showTitle = false;
          // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
          this.renderer2.removeStyle(this.toolbar.el, 'background-color');
          this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId)+")");
          this.renderer2.addClass(this.toolbar.el, 'toolbar-background');
          this.renderer2.removeStyle(this.header.el, 'height');

        }
      }
    })
  }

  logScrollEnd(event) {
    //slot="fixed"
  }

  scrolling() {
    this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ this.getIcon(this.storeListingDetails.bannerId)+")");
    this.originalHeaderHeight = this.header.el.offsetHeight;
    this.content.getScrollElement().then(elem => {
      if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
        this.renderer2.setStyle(this.header.el, 'transition', '0.4s ease-in-out');
      } else {
        console.log('tablet - ipad')
      }
    })
  }

  ionViewWillEnter() {
    console.log('Will enter')
    let deviceWidth = window.screen.width;
    let deviceHeight = window.screen.height;
    let devicePixelAspectRation = window.devicePixelRatio;

  }



  ionViewDidEnter() {



  }

  favourite() {
    console.log('Favourite')
    this.storeTabService.setFavouriteStore(this.storeListingDetails.id, this.favouriteflag).subscribe(favourite => {
      debugger;
      this.favouriteflag = !this.favouriteflag;
    },
    error => {
      if(error === ErrorCodes.UNAUTHORIZED_USER) {
        this.storage.set('redirection', {
          page: 'favourite',
          url: this.router.url
        });
        const options: NavigationOptions = {
          replaceUrl: true
        }
        this.navCtrl.navigateForward('/auth', options);
      }
    })
    
  }

  goInfo() {
    console.log('Go Info')
  }

  ratings() {
  }


  kleiseXana() {

  }

  showDeal(deals: Deals[], eventName:string, hasEvent: boolean ) {
    this.modalCtrl.create({
      component: DealModalPage,
      componentProps: {
        deals: deals,
        eventName: eventName,
        hasEvent: hasEvent,
        findDay: this.findDay
      },
      cssClass: 'store-deal-modal'
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
    })
  }

  reservationNow() {

    let animations: NavigationOptions = {
     animation: enter_leavingAnimation
    }

    this.storage.set('storeDetails', this.storeListingDetails);

    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step2'], animations);
  }

  checkDay(scheduleDay) {
    this.findDay = this.days.find(day => day.id === scheduleDay)
    return this.findDay;
  }

  
  deleteTabHeight() {
    this.storage.remove('tabBarHeight');
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

}
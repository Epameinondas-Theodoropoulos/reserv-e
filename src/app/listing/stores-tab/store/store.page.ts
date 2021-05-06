import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonToolbar, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DealModalPage } from './deal-modal/deal-modal.page';
import { Deals } from 'src/app/shared/models/deals.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';


@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  isLoading: boolean;
  storeDetails: Store;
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
  @ViewChild(IonContent) content: IonContent;


  days: Days[] = [];

  constructor(    
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private authService: AuthModalService,
    private storeService: StoresService, 
    private modalCtrl: ModalController,
    private storage: StorageService,
    private renderer2: Renderer2,
    private platform: Platform,
    private menuCtrl: MenuController
    ) { }

  ngOnInit() {

    this.days = this.storeService.days;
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

        {
      //   this.authService.token
      //     .pipe(
      //       take(1),
      //       switchMap(token => {
      //         return this.postsService.fetchPostById(
      //           paramMap.get("postId")
      //         );
      //       }),
      //     )
      //     .subscribe(memberData => {
      //       this.isLoading = false;
      //     });
      // });
        }
  
        this.isLoading = true;
        // debugger;
      this.storeService.fetchStore( Number(paramMap.get("storeId"))).subscribe(storeDetails => {
        if(storeDetails) {
          this.storeDetails = storeDetails;
          this.isLoading = false;
  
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
        
        if(event.detail.scrollTop >= this.screenInFour) {
          
          // this.renderer2.setStyle(this.header.el, 'top', '-'+ (this.currentHeaderHeightCurrent - this.originalHeaderHeight) +'px');
          console.log('this.currentHeaderHeight:'+this.currentHeaderHeight+' - ' + 'this.originalHeaderHeight: ' + this.originalHeaderHeight +' = ' + (this.currentHeaderHeight - this.originalHeaderHeight))
          this.renderer2.setStyle(this.header.el, 'height', this.originalHeaderHeight + 'px');
          // debugger;
          if(this.header.el.offsetHeight <= this.originalHeaderHeight) {
            this.renderer2.removeStyle(this.toolbar.el, 'background-image');
            this.renderer2.removeClass(this.toolbar.el, 'toolbar-background');
            this.renderer2.setStyle(this.toolbar.el, 'background-color', 'rgb(215, 215, 255)');
            this.showTitle = true;
           
          }
          
        } else if (event.detail.scrollTop < (this.screenInFour+(this.screenInFour/2))) {
          // this.renderer2.setStyle(this.header.el, 'top', '0px');
          this.showTitle = false;
          this.renderer2.addClass(this.toolbar.el, 'toolbar-background');
          this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
          this.renderer2.setStyle(this.header.el, 'height', this.currentHeaderHeight + 'px');
        }
      }
    })
  }

  logScrollEnd(event) {
    //slot="fixed"
  }

  ionViewWillEnter() {
    console.log('Will enter')
    let deviceWidth = window.screen.width;
    let deviceHeight = window.screen.height;
    let devicePixelAspectRation = window.devicePixelRatio;
    // this.platform // me tis epiloges pou exei mporeis na deis to dimension
    // console.log('Width: ' + deviceWidth);
    // console.log('Height: ' + deviceHeight);
    // console.log('Pixel Aspect Ratio: ' + devicePixelAspectRation);
    
    this.originalHeaderHeight = this.header.el.offsetHeight; //to offsetheigt deixnei thn apostasi apo to apo panw antikeimeno. Edw pera apo thn arxi tiw siskeuis
    this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");

    this.content.getScrollElement().then(elem => {
      
      this.storage.get('tabBarHeight').then(tabBarHeight => {

        let deviceHeight:number = window.screen.height; // device height
        let contentHeight:number = elem.clientHeight; //IonContent height
        if(tabBarHeight) {
          let old = contentHeight
          contentHeight = contentHeight+tabBarHeight;
          console.log('contentHeight: ' + old + ' + tabBarHeight: ' + tabBarHeight + ' = ' + contentHeight);
        } else {
          console.log('contentHeight: ' + contentHeight );
        }
        
        let deviceTopStartIonContent  = deviceHeight-(contentHeight);  // the height between device top and the start of IonContent
        console.log('deviceTopStartIonContent: ' + deviceTopStartIonContent);
        console.log('elem.offsetTop: ' + elem.offsetTop);

        if(elem.offsetTop < 0) {
          this.currentHeaderHeight = (3*(deviceTopStartIonContent  - elem.offsetTop)) 
          console.log('(3*(' + deviceTopStartIonContent  +'-' + elem.offsetTop + ') = headerHeight: ' + this.currentHeaderHeight +'px')
        } else {
          if(deviceTopStartIonContent  > 80) {
            this.currentHeaderHeight = ((2*deviceTopStartIonContent ) + elem.offsetTop)
            console.log('2*' + deviceTopStartIonContent  +'+' + elem.offsetTop + ' = headerHeight: ' + this.currentHeaderHeight +'px')
          } else {
            this.currentHeaderHeight = ((3*deviceTopStartIonContent ) + elem.offsetTop)
            console.log('3*' + deviceTopStartIonContent  +'+' + elem.offsetTop + ' = headerHeight: ' + this.currentHeaderHeight +'px')
          }
          
          
        }
  
        
        
        if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
          this.renderer2.setStyle(this.header.el, 'transition', '0.4s ease-in-out');
        } else {
          console.log('tablet - ipad')
        }
        
        this.renderer2.setStyle(this.header.el, 'height', this.currentHeaderHeight +'px');
        this.renderer2.setStyle(this.toolbarButton1.el, 'height', this.originalHeaderHeight +'px');
        this.renderer2.setStyle(this.toolbarButton2.el, 'height', this.originalHeaderHeight +'px');

      });



    })
  }



  ionViewDidEnter() {



  }

  favourite() {
    console.log('Favourite')
    this.favouriteflag = !this.favouriteflag;
  }

  goInfo() {
    console.log('Go Info')
  }

  ratings() {
  }


  kleiseXana() {

  }

  showDeal(deals: Deals[], partiesLives: PartiesLives) {
    this.modalCtrl.create({
      component: DealModalPage,
      componentProps: {
        deals: deals,
        partiesLives: partiesLives,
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

    this.storage.set('storeDetails', this.storeDetails);

    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step2'], animations);
  }

  checkDay(scheduleDay) {
    this.findDay = this.days.find(day => day.id === scheduleDay)
    return this.findDay;
  }

  
  deleteTabHeight() {
    this.storage.remove('tabBarHeight');
    // this.storage.remove('storeSchedule');
  }

}

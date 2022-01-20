import { Injectable } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Deals } from 'src/app/shared/models/deals.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ErrorCodesEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { StoreTabService } from 'src/app/shared/services/store-tab.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { DealModalPage } from '../deal-modal/deal-modal.page';

@Injectable()
export class StorePagePresenter {

    isLoading: boolean = true;
    storeListingDetails: ListingStore;
    averageRatings: number;
    storesRating: number;
    slideOpts = {
      initialSlide: 0,
      slidesPerView: 1.5,
      speed: 400
    };
    favouriteflag: boolean = false;
    storeType: StoreTypeIdEnum;
    currentHeaderHeight: number;
    findDay: Days;
    screenInFour: number = 1;
    originalHeaderHeight: number;
    parties_livesBooleanArr = [];
    storeId: string;
    fromTab: string;
    fromPage: string;
    showTitle: boolean = false;
    days: Days[] = [];
    storeTypeIdEnum = StoreTypeIdEnum;

    constructor(    
      private navCtrl: NavController,
      private storesService: StoresService, 
      private modalCtrl: ModalController,
      private storage: StorageService,
      private platform: Platform,
      private menuCtrl: MenuController,
      private storeTabService: StoreTabService,
      private router: Router,
      private geolocation: Geolocation,
      private launchNavigator: LaunchNavigator,
      
      ) { }

      init(route: ActivatedRoute) {
        this.days = this.storesService.days;
        route.queryParams.subscribe(queryParams => {
          this.fromTab = queryParams.fromTab
          this.fromPage = queryParams.fromPage;
        });
        
        route.paramMap.subscribe({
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

    willEnter(header: any, content: IonContent, toolbar: any, nameItem: any, renderer2: Renderer2) {
      
        this.isLoading = true;
        this.storesService.fetchStore( Number(this.storeId))
        .subscribe(storeDetails => {
            if(storeDetails) {
            this.storeType = storeDetails.storeType;
            this.storeListingDetails = storeDetails;
            this.isLoading = false;
            this.favouriteflag = this.storeListingDetails.isFavourite;
            this.scrolling(header, content, toolbar, nameItem, renderer2);
            }
        },
        error => {
            
            console.log(error)
        });
    
    }

    logScrolling(event: any, content: IonContent, toolbar: any, header: any, headerTitle: any, nameItem: any, renderer2: Renderer2) {
         
        this.storage.get('back-to-store').then(back => {
            content.getScrollElement().then(elem => {
              if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
                this.screenInFour = (elem.scrollHeight-elem.clientHeight)/4;
                let deviceWidth = this.platform.width();
                let deviceHeight:number = this.platform.height(); 
                if(event.detail.scrollTop >= this.screenInFour && !back) {
        
                  //Set the header style per device
                    this.devicesStyles(deviceWidth, deviceHeight, header, nameItem, renderer2);
        
                  if(header.el.offsetHeight <= this.originalHeaderHeight) {
                    renderer2.removeStyle(toolbar.el, 'background-image');
                    renderer2.removeClass(toolbar.el, 'toolbar-background');
                    renderer2.setStyle(toolbar.el, 'background-color', 'rgb(215, 215, 255)');
                    this.showTitle = true;
                    if(headerTitle) {
                      renderer2.setStyle(headerTitle.el, 'opacity', '1');
                    }
                  }
                } else if (event.detail.scrollTop < (this.screenInFour+(this.screenInFour/2))) {
                  this.showTitle = false;
                  // renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
                  renderer2.removeStyle(toolbar.el, 'background-color');
                  if(this.storeListingDetails.bannerId === 10) {
                    renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
                  } else if(this.storeListingDetails.bannerId === 7) {
                    renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
                  } else {
                    renderer2.setStyle(toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId)+")");
                  }
                  renderer2.addClass(toolbar.el, 'toolbar-background');
                  renderer2.removeStyle(header.el, 'height');
                  // renderer2.removeStyle(nameItem.el, 'margin-top');
                  // renderer2.addClass(nameItem.el, 'name-item');
                }
              }
            });
        });

      }
    
      private devicesStyles(deviceWidth: number, deviceHeight: number, header: any, nameItem: any,  renderer2: Renderer2) {
        if(deviceWidth === 360 && deviceHeight === 640) {
          // renderer2.removeClass(nameItem.el, 'name-item');
          // renderer2.setStyle(nameItem.el, 'margin-top', 'calc(100vh - ' + 80 +'vh)');
          renderer2.setStyle(header.el, 'height', 7 + 'vh');
        } else if(deviceWidth === 360 && deviceHeight === 700) {
          renderer2.setStyle(header.el, 'height', 5 + 'vh');
        } else if(deviceWidth === 375 ) {
          renderer2.setStyle(header.el, 'height', 6.5 + 'vh');
        } else if(deviceWidth === 384 && deviceHeight === 640) {
          renderer2.setStyle(header.el, 'height', 7 + 'vh');
        } else if(deviceWidth === 393) {
          renderer2.setStyle(header.el, 'height', 7.1 + 'vh');
        } else if (deviceWidth === 411) {
          renderer2.setStyle(header.el, 'height', 6 + 'vh');
        } else if (deviceWidth === 414) {
          renderer2.setStyle(header.el, 'height', 7 + 'vh');
        } else if (deviceWidth === 412 ){//&& deviceHeight === 732) {
          renderer2.setStyle(header.el, 'height', 6 + 'vh');
        }
      }
    
      logScrollEnd(event) {
        //slot="fixed"
      }
    
      scrolling(header: any, content: IonContent, toolbar: any, nameItem: any, renderer2: Renderer2) {
        if(this.storeListingDetails.bannerId === 10) {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
        } else if(this.storeListingDetails.bannerId === 7) {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
        } else {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ this.getIcon(this.storeListingDetails.bannerId)+")");
        }
        
        this.storage.get('back-to-store').then(back => {
            if(!back) {
              this.originalHeaderHeight = header.el.offsetHeight;
      
            } else {
              renderer2.setStyle(header.el, 'height', this.originalHeaderHeight+"px");
              this.showTitle = false;
              // renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
              renderer2.removeStyle(toolbar.el, 'background-color');
              if(this.storeListingDetails.bannerId === 10) {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
              } else if(this.storeListingDetails.bannerId === 7) {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
              } else {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId)+")");
              }
              renderer2.addClass(toolbar.el, 'toolbar-background');
              renderer2.removeStyle(header.el, 'height');
              // renderer2.removeStyle(nameItem.el, 'margin-top');
              // renderer2.addClass(nameItem.el, 'name-item');
              this.storage.remove('back-to-store');
            }
          });

        content.getScrollElement().then(elem => {
          if(!this.platform.is("tablet") && !this.platform.is("ipad")) {
            renderer2.setStyle(header.el, 'transition', '0.4s ease-in-out');
          } else {
            console.log('tablet - ipad')
          }
        })
      }
    
      menu() {
        console.log('Will enter')
        this.menuCtrl.enable(false, 'm1');
        
      }
    
    
      favourite() {
        console.log('Favourite')
        this.storeTabService.setFavouriteStore(this.storeListingDetails.id, this.favouriteflag).subscribe(favourite => {
          debugger;
          this.favouriteflag = !this.favouriteflag;
        },
        error => {
          if(error === ErrorCodesEnum.UNAUTHORIZED_USER) {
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
    
      goInfo(route: ActivatedRoute) {
        console.log('Go Info')
        let animations: NavigationOptions = {
          relativeTo: route,
          queryParamsHandling: 'preserve'
         }
    
         this.navCtrl.navigateForward(['info'], animations);
      }
    
      goReviews(route: ActivatedRoute) {
        console.log('Go Reviews')
        
        let animations: NavigationOptions = {
          relativeTo: route,
          fragment: 'reviews',
          queryParamsHandling: 'preserve'
         }
    
         this.navCtrl.navigateForward(['info'], animations);
      }
    
      kleiseXana() {
    
      }
    
      showDeal(deals: Deals[], eventName:string, hasEvent: boolean) {
        this.modalCtrl.create({
          component: DealModalPage,
          componentProps: {
            deals: deals,
            eventName: eventName,
            hasEvent: hasEvent,
            storeType: this.storeType,
            findDay: this.findDay,
            storeId: this.storeId,
            open: false
          },
          cssClass: 'store-deal-modal'
        }).then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
        })
      }
    
      reservationNow(route: ActivatedRoute) {
    
        let animations: NavigationOptions = {
         animation: enter_leavingAnimation,
         relativeTo: route,
         queryParamsHandling: 'preserve'
        }

        if(this.fromTab === 'profile-tab' || this.fromTab === 'stores-tab') {
          this.storage.remove('reservationInfo');
        }
        this.navCtrl.navigateForward(['store-step2'], animations);
      }
    
      checkDay(scheduleDay) {
        this.findDay = this.days.find(day => day.id === scheduleDay)
        return this.findDay;
      }
    
      back() {
        this.storage.remove('tabBarHeight');
    
        const animations: NavigationOptions = { 
          animation: leavingAnimation,
          queryParamsHandling: 'merge',
          queryParams: {
            fromPage: null,
            fromTab: null
          }
        }
        if(this.fromTab === 'profile-tab') {
            this.navCtrl.navigateBack(['/home/tabs/' + this.fromTab + '/' + this.fromPage], animations);
        } else if(this.fromTab === 'stores-tab') {
            this.navCtrl.navigateBack(['/home/tabs/' + this.fromTab], animations);
        }
      }

      getIcon(attachmentId: number) {
        return this.storesService.getIcon(attachmentId);
      }

      navigateToStore() {
        this.geolocation.getCurrentPosition().then((resp) => {
      
          // this is the position of the user
          const latitude = resp.coords.latitude;
          const longitude = resp.coords.longitude;
    
    
          let options: LaunchNavigatorOptions = {
            start: [ latitude, longitude],
            app: this.launchNavigator.APP.GOOGLE_MAPS
          };
          
          // this is the position of the store
          this.launchNavigator.navigate([38.041344903423834, 23.688295746809814], options)
            .then(
              success => console.log('Launched navigator'),
              error => console.log('Error launching navigator', error)
            );
    
    
        }).catch((error) => {
          console.log('Error getting location', error);
        });
    }

}
import { Injectable } from '@angular/core';
import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonToolbar, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { catchError, switchMap, take } from 'rxjs/operators';
import { Store } from 'src/app/shared/models/store.model';
import { Days, StoresService } from 'src/app/shared/services/stores.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DealModalPage } from '../../shared/pages/deal-modal/deal-modal.page';
import { Deals } from 'src/app/shared/models/deals.model';
import { PartiesLives } from 'src/app/shared/models/parties.model';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { StoreTabService } from 'src/app/generic-tabs/stores-tab/store-tab.service';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';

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
    favouriteflag = false;
    storeType: StoreTypeIdEnum;
    currentHeaderHeight: number;
    findDay;
    screenInFour: number = 1;
    originalHeaderHeight: number;
    parties_livesBooleanArr = [];
    storeId: string;
    fromTab: string;
    fromPage: string;
    showTitle: boolean = false;

    onInit(
        route: ActivatedRoute, 
        storesService: StoresService, 
        storeTabService: StoreTabService, 
        navCtrl: NavController,
        header: any, 
        content: IonContent, 
        toolbar: any, 
        renderer2: Renderer2, 
        platform: Platform,
        storeId: string,
        fromPage: string,
        fromTab: string,
        storage: StorageService
        ) {
      
        this.storeId = storeId;
        this.fromPage = fromPage;
        this.fromTab = fromTab;
        this.isLoading = true;

        
        storeTabService.fetchStore( Number(storeId))
        .subscribe(storeDetails => {
            if(storeDetails) {
            this.storeType = storeDetails.storeType;
            this.storeListingDetails = storeDetails;
            this.isLoading = false;
            this.favouriteflag = this.storeListingDetails.isFavourite;
            this.scrolling(header, content, toolbar, renderer2, platform, storesService, storage);
            }
        },
        error => {
            
            console.log(error)
        });
    
    }

    logScrolling(event: any, content: IonContent, platform: Platform, renderer2: Renderer2, toolbar: any, storesService: StoresService, header: any, headerTitle: any, storage: StorageService) {
         
        storage.get('back-from-step2').then(back => {
            content.getScrollElement().then(elem => {
                if(!platform.is("tablet") && !platform.is("ipad")) {
                  this.screenInFour = (elem.scrollHeight-elem.clientHeight)/4;
                  let deviceWidth = platform.width();
                  let deviceHeight:number = platform.height(); 
                  if(event.detail.scrollTop >= this.screenInFour && !back) {
          
                    //Set the header style per device
                      this.devicesStyles(deviceWidth, deviceHeight, header, renderer2);
          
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
                    // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
                    renderer2.removeStyle(toolbar.el, 'background-color');
                    if(this.storeListingDetails.bannerId === 10) {
                      renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
                    } else if(this.storeListingDetails.bannerId === 7) {
                      renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
                    } else {
                      renderer2.setStyle(toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId, storesService)+")");
                    }
                    renderer2.addClass(toolbar.el, 'toolbar-background');
                    renderer2.removeStyle(header.el, 'height');
          
                  }
                }
              });
        });

      }
    
      private devicesStyles(deviceWidth: number, deviceHeight: number, header: any, renderer2: Renderer2) {
        if(deviceWidth === 360 && deviceHeight === 640) {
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
    
      scrolling(header: any, content: IonContent, toolbar: any, renderer2: Renderer2, platform: Platform, storesService: StoresService, storage: StorageService) {
        if(this.storeListingDetails.bannerId === 10) {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
        } else if(this.storeListingDetails.bannerId === 7) {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
        } else {
          renderer2.setStyle(toolbar.el, 'background-image', "url("+ this.getIcon(this.storeListingDetails.bannerId, storesService)+")");
        }
        
        storage.get('back-from-step2').then(back => {
            if(!back) {
              this.originalHeaderHeight = header.el.offsetHeight;
      
            } else {
              renderer2.setStyle(header.el, 'height', this.originalHeaderHeight+"px");
              this.showTitle = false;
              // this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.storeDetails.banner+")");
              renderer2.removeStyle(toolbar.el, 'background-color');
              if(this.storeListingDetails.bannerId === 10) {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
              } else if(this.storeListingDetails.bannerId === 7) {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+ '../../../assets/img/clubs/club-image.jpg'+")");
              } else {
                renderer2.setStyle(toolbar.el, 'background-image', "url("+this.getIcon(this.storeListingDetails.bannerId, storesService)+")");
              }
              renderer2.addClass(toolbar.el, 'toolbar-background');
              renderer2.removeStyle(header.el, 'height');
              
              storage.remove('back-from-step2');
            }
          });

        content.getScrollElement().then(elem => {
          if(!platform.is("tablet") && !platform.is("ipad")) {
            renderer2.setStyle(header.el, 'transition', '0.4s ease-in-out');
          } else {
            console.log('tablet - ipad')
          }
        })
      }
    
      menu(menuCtrl: MenuController) {
        console.log('Will enter')
        menuCtrl.enable(false, 'm1');
        
      }
    
    
      favourite(storeTabService: StoreTabService, storage: StorageService, router: Router, navCtrl: NavController) {
        console.log('Favourite')
        storeTabService.setFavouriteStore(this.storeListingDetails.id, this.favouriteflag).subscribe(favourite => {
          this.favouriteflag = !this.favouriteflag;
        },
        error => {
          if(error === ErrorCodes.UNAUTHORIZED_USER) {
            storage.set('redirection', {
              page: 'favourite',
              url: router.url
            });
            const options: NavigationOptions = {
              replaceUrl: true
            }
            navCtrl.navigateForward('/auth', options);
          }
        })
        
      }
    
      goInfo(route: ActivatedRoute, navCtrl: NavController) {
        console.log('Go Info')
        let animations: NavigationOptions = {
          relativeTo: route,
          queryParamsHandling: 'preserve'
         }
    
         navCtrl.navigateForward(['info'], animations);
      }
    
      goReviews(route: ActivatedRoute, navCtrl: NavController) {
        console.log('Go Reviews')
        let animations: NavigationOptions = {
          relativeTo: route,
          preserveFragment: true
         }
    
         navCtrl.navigateForward(['info'], animations);
      }
    
      kleiseXana() {
    
      }
    
      showDeal(deals: Deals[], eventName:string, hasEvent: boolean, modalCtrl: ModalController ) {
        modalCtrl.create({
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
    
      reservationNow(route: ActivatedRoute, navCtrl: NavController) {
    
        let animations: NavigationOptions = {
         animation: enter_leavingAnimation,
         relativeTo: route,
         queryParamsHandling: 'preserve'
        }
        navCtrl.navigateForward(['store-step2'], animations);
      }
    
      checkDay(scheduleDay, days: Days[]) {
        this.findDay = days.find(day => day.id === scheduleDay)
        return this.findDay;
      }
    
      back(storage: StorageService, navCtrl: NavController) {
        storage.remove('tabBarHeight');
    
        const animations: NavigationOptions = { 
          animation: leavingAnimation,
          queryParamsHandling: 'merge',
          queryParams: {
            fromPage: null,
            fromTab: null
          }
        }
        
        if(this.fromTab === 'profile-tab') {
            navCtrl.navigateBack(['/home/tabs/' + this.fromTab + '/' + this.fromPage], animations);
        } else if(this.fromTab === 'stores-tab') {
            navCtrl.navigateBack(['/home/tabs/' + this.fromTab], animations);
        }
        
    
      }

      getIcon(attachmentId: number, storesService: StoresService) {
        return storesService.getIcon(attachmentId);
      }

      navigateToStore(geolocation: Geolocation, launchNavigator: LaunchNavigator) {
        geolocation.getCurrentPosition().then((resp) => {
      
          // this is the position of the user
          const latitude = resp.coords.latitude;
          const longitude = resp.coords.longitude;
    
    
          let options: LaunchNavigatorOptions = {
            start: [ latitude, longitude],
            app: launchNavigator.APP.GOOGLE_MAPS
          }
          
          // this is the position of the store
          launchNavigator.navigate([38.041344903423834, 23.688295746809814], options)
            .then(
              success => console.log('Launched navigator'),
              error => console.log('Error launching navigator', error)
            );
    
    
        }).catch((error) => {
          console.log('Error getting location', error);
        });
    
    }

}
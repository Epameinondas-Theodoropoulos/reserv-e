import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRouterOutlet, ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton, AlertController, MenuController, LoadingController } from '@ionic/angular';
import { ModalBaseComponent } from '../../shared/components/modal-base/modal-base.component';
import { Item } from '../../shared/models/item.model';
import { StorageService } from '../../shared/services/storage.service';
import { NativePageTransitions, NativeTransitionOptions } from '@ionic-native/native-page-transitions/ngx';
import { AnimationOptions, NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { ModalCitiesPage } from '../../shared/pages/modal-perioxes/modal-cities.page';
import { enter_leavingAnimation, leavingAnimation } from '../../shared/animation';
import { Days, StoresService } from '../../shared/services/stores.service';
import { Store } from '../../shared/models/store.model';
import * as _ from 'lodash';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
import { Schedule } from 'src/app/shared/models/schedule.model';
import { scheduled, Subscription } from 'rxjs';
import { ListingStores } from 'src/app/shared/models/listingStores.model';
import { ListingReq } from 'src/app/shared/models/listingReq.model';
import { ClassificationEnum, ErrorCodesEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { DatePipe } from '@angular/common'
import { StoreTabService } from '../../shared/services/store-tab.service';
import {OverlayEventDetail} from '@ionic/core'; 
import { MusicFilters } from "src/app/shared/models/music-filters.model";
import { RecentReservations } from 'src/app/shared/models/RecentReservations.model';
import { FiltersData } from 'src/app/shared/models/FiltersData.model';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { LocationService } from 'src/app/shared/services/location.service';
import { CitiesData } from 'src/app/shared/models/location.model';


@Component({
  selector: 'app-stores-tab',
  templateUrl: 'stores-tab.page.html',
  styleUrls: ['stores-tab.page.scss'],
})
export class StoresTabPage implements OnInit {

  clubsImages: string[] = [
    '../../assets/img/clubs/1.jpg',
    '../../assets/img/clubs/2.jpg',
    '../../assets/img/clubs/3.jpg',
    '../../assets/img/clubs/4.jpg',
    '../../assets/img/clubs/5.jpg',
    '../../assets/img/clubs/6.jpg',
    '../../assets/img/clubs/7.jpg',
    '../../assets/img/clubs/8.jpg',
  ];
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 4,
    speed: 400
  };

  selectedSegment: string = 'clubs';
  @ViewChild('slideWithNav3', { static: false }) slideWithNav3: IonSlides;
  refresh: boolean = false;
  stores: Store[];
  listingStores: ListingStores[];
  listingStoresFiltered: ListingStores[];
  storesFiltered: Store[];
  classifiStores: Store[];
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  storesRating: number[]=[];
  numOfFilters: number = 0;
  filtersNames: any[] = [];
  storeLoading: boolean;
  suggested: Store[]; //Magazia pou exoun plirwsei gia na fainontai panw panw. Analoga me to filtro tha fainontai kai ta analoga
  storeType: StoreTypeIdEnum;
  open: boolean;
  perioxi: CitiesData = null;
  areas = [];
  subAreas: string[] = [];
  @ViewChild('tabss') tabss : IonTabs;
  @ViewChild('tab1') tab1 : IonTabButton;
  storesScheduling = [];
  filterStoresScheduling = [];
  days: Days[] = [];
  currentDay: number;
  currentDate: string;
  filteredFlag: boolean;
  recentReservations: RecentReservations[];
  recentReservationsLoading: boolean;
  recentReservationsLoadingSkeleton: boolean;
  subs: Subscription[] = [];

  constructor(
    private modalCtrl: ModalController,
    private routerOutlet: IonRouterOutlet,
    private router: Router,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private storage: StorageService,
    private nativePageTransitions: NativePageTransitions,
    private animationCtrl: AnimationController,
    private storesService: StoresService,
    private rd: Renderer2,
    private elementRef: ElementRef,
    private datepipe: DatePipe,
    private storeTabService: StoreTabService,
    private alertCtrl: AlertController,
    private menuCtrl: MenuController,
    private loadingController: LoadingController,
    private locationService: LocationService
    
  ) {

    this.sliderThree =
    {
      isBeginningSlide: true,
      isEndSlide: false,
      slidesItems: [
        {
          id: 643
        },
        {
          id: 532
        },
        {
          id: 232
        },
        {
          id: 874
        },
        {
          id: 193
        }
      ]
    };
  }

  sliderThree: any;
  //Configuration for each Slider
  slideOptsThree = {
    initialSlide: 0,
    slidesPerView: 3
  };

  //Move to Next slide
  slideNext(object, slideView) {
    slideView.slideNext(500).then(() => {
      this.checkIfNavDisabled(object, slideView);
    });
  }

  //Move to previous slide
  slidePrev(object, slideView) {
    slideView.slidePrev(500).then(() => {
      this.checkIfNavDisabled(object, slideView);
    });;
  }

  //Method called when slide is changed by drag or navigation
  SlideDidChange(object, slideView) {
    this.checkIfNavDisabled(object, slideView);
  }

  //Call methods to check if slide is first or last to enable disbale navigation  
  checkIfNavDisabled(object, slideView) {
    this.checkisBeginning(object, slideView);
    this.checkisEnd(object, slideView);
  }

  checkisBeginning(object, slideView) {
    slideView.isBeginning().then((istrue) => {
      object.isBeginningSlide = istrue;
    });
  }
  checkisEnd(object, slideView) {
    slideView.isEnd().then((istrue) => {
      object.isEndSlide = istrue;
    });
  }



  ngOnInit(): void {
    console.log("StoreTab on int")
    this.days = this.storesService.days;
    this.listingStores = [];
    this.listingStoresFiltered = [];
    this.stores = [];
    this.storesFiltered = [];
    this.classifiStores = [];
    this.open = false;
    this.filteredFlag = false;
    this.filterStoresScheduling = [];
    this.storeLoading = true;

    let dat = new Date(Date.now())
    this.currentDate = this.datepipe.transform(dat, 'yyyy-MM-dd');
    let itemDay = this.days.find(day => day.id === dat.getDay());
    this.currentDay = itemDay.id;
    this.storage.set('currentDay', this.currentDay);

    this.subs.push(this.storeTabService.listingStoresObs.subscribe(listingStores => {
      this.listingStores = listingStores;
      this.storeLoading = false;
    }));

    this.subs.push(this.storeTabService.recentReservationsObs.subscribe(recentReservations => {
      this.recentReservations = recentReservations;
      this.recentReservationsLoading = false;
      this.recentReservationsLoadingSkeleton = false;
    }));
    
  }

  ionViewWillEnter(): void {
    console.log("StoreTab will enter")
    this.menuCtrl.enable(false, 'm1');

    this.storeLoading = true;
    this.storage.remove('filtersData');
    
    this.subs.push(this.locationService.address.subscribe(perioxi => {
      if(perioxi) {
        this.perioxi = perioxi;
      }
    }));

    this.storage.get('storeType').then((storeType) => {
      return this.storeType = storeType;
    }).then((storeType) => {

      // Isws axizei na ta valw se forkJoin opws to exw kai allou me to combineLatest sto reservations.service.ts

      this.subs.push(this.storeTabService.fetchListingStores(this.currentDate, this.currentDay, storeType, this.perioxi.id).subscribe(resp => {
       
        console.log('fetchListingStores called');
      }));
    })

    this.recentReservationsLoading = true;
    this.recentReservationsLoadingSkeleton = true;
    this.subs.push(this.storeTabService.fetchRecentReservations(this.storeType).subscribe(resp => {
      if(resp === undefined) {
        this.recentReservationsLoading = false;
        this.recentReservationsLoadingSkeleton = false;
      }
    },
    // error => {
    //   if(error === ErrorCodesEnum.OPTIONAL_AUTHORISATION) {
    //     this.recentReservationsLoading = true;
    //     this.recentReservationsLoadingSkeleton = false;
    //   } else if(error?.statusText === ErrorCodesEnum.UNAUTHORIZED) {
    //     this.recentReservationsLoading = true;
    //     this.recentReservationsLoadingSkeleton = false;
    //   }
    // }
    ));

  }

  storeTypeText(): string {
    if(this.storeType === StoreTypeIdEnum.clubs) {
      return 'Clubs';
    } else if(this.storeType === StoreTypeIdEnum.liveStages) {
      return 'Μπουζούκια';
    } else if(this.storeType === StoreTypeIdEnum.rakadika) {
      return 'Ρακάδικα';
    } else if(this.storeType === StoreTypeIdEnum.bar) {
      return 'Bar';
    }
  }

  goSearch(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }
    this.navCtrl.navigateForward('/home/tabs/stores-tab/search', animations);
  }

  perioxes(): void {
    this.open = true;
    this.storage.get('perioxesList')
    .then(perioxesList => {
      if(perioxesList) {
        this.modalCtrl.create({
          component: ModalCitiesPage,
          componentProps: {
            map_current_city: this.perioxi,
            perioxesList: perioxesList
          },
          showBackdrop: true,
          keyboardClose: true
        })
        .then((modalEl: HTMLIonModalElement) => {
          modalEl.onWillDismiss().then((data) => {
            this.open = false;
            
            if(data.data) {
              if(data.data.perioxiData) {
                debugger;
                this.perioxi = data.data.perioxiData;
                if(data.data.perioxiData.Areas) {
                  this.areas = data.data.perioxiData.Areas;
                } else {
                  this.areas = [];
                }

                this.locationService.updateCity(this.perioxi);
                
                this.storeLoading = true;
                this.subs.push(this.storeTabService.fetchListingStores(this.currentDate, this.currentDay, this.storeType, this.perioxi.id).subscribe(resp => {
       
                  console.log('fetchListingStores called change perioxes');
                }));
                //stelnei meta me rest ta dedomena gia na mas gyrisei ta antistoixa magazia
              }
            } else {
              this.storage.get('map_current_city').then(map_current_city => {
                this.perioxi = map_current_city;
              })
              this.areas = [];
            }
          })
          
          modalEl.present();
        })
      } else {
        this.alertCtrl.create({
          header: 'Ooυπς',
          message: ' Δεν εντοπίστηκε σε ποιά περιοχή είστε',
          buttons: [
            {
              text: 'ΟΚ',
              handler: () => {
                
                const options: NavigationOptions = {
                  replaceUrl: true
                }
                this.navCtrl.navigateRoot('home', options);
              }
            }
            
          ],
    
        }).then((alertEl: HTMLIonAlertElement) => {
            alertEl.present();
        })
         
      }

    })

  }

  getListingStores(): ListingStores[]  {
    if(this.listingStoresFiltered.length > 0) {
      return this.listingStoresFiltered;
    } else {
      return this.listingStores;
    }
  }

  getTabStores() {
    // let tabStores: Store[] = [];
    
    // if(this.classifiStores.length > 0 ) {
    //   tabStores = this.classifiStores;
    // }
    // else if(this.storesFiltered.length > 0 ) {
    //   tabStores = this.storesFiltered;
    // } else {
    //   tabStores = this.stores;
    // }
    // return tabStores.filter(store => store.type === this.storeType);
  }

  getFilteredFlag(): boolean {
      if(this.listingStoresFiltered.length > 0) {
      return true;
    }

    return false;
  }

  showFiltra(): void {
    console.log('Filtra')
    this.modalCtrl.create({
      component: FiltersModalPage,
      showBackdrop: true,
      mode:"md",
    }).then(presentModal => {
      presentModal.onWillDismiss()
      .then((detail: OverlayEventDetail) => {
         return this.filterProcessing(detail);
      })
      .then(listingStoresFiltered => {
        console.log(listingStoresFiltered)
        if(this.numOfFilters > 0) {
          this.listingStoresFiltered = listingStoresFiltered;
        }
      })
      .finally(() => {
        this.storeLoading = false;
      });
      presentModal.present();

    });
  }

  filterProcessing(filterData): Promise<ListingStores[]> {
    const data: FiltersData = filterData.data;
    this.storeLoading = true;
    if(data && data.numOfFilters > 0) {

      this.numOfFilters = data.numOfFilters;
      this.filtersNames = [];

      if( data.musicFilters.length > 0) {
        data.musicFilters.forEach(music => {
          this.filtersNames.push({label: 'musicFilters', filter: music.music});
        });
      }

      const day:number = data.optionsFilters.daySelection;
      if(day !== null) {
        this.filtersNames.push({label: 'optionsFilters.daySelection', filter: this.days[day].value});
      }

      if (data.optionsFilters.filters.length > 0) { 
      data.optionsFilters.filters.forEach(filter => {
        this.filtersNames.push({label: 'optionsFilters.filters', filter: filter});
      });
    }

    if(data.classification.value !== ClassificationEnum.default) {
      this.filtersNames.push({label: 'classification', filter: data.classification.label});
    } else {
      this.classifiStores = [];
    }

    const hasDeals = data.optionsFilters.filters.find(filter => filter === 'Deals') ? true : false;
    const hasParties = data.optionsFilters.filters.find(filter => filter === 'Parties') ? true : false;
    const musicIds = data.musicFilters.map(musicFilter => musicFilter.id);
    const sortBy = data.classification.value;
    this.currentDay = day !== null ? day : this.currentDay;
    
    return this.storeTabService.getFilteredListing(this.currentDate, this.currentDay, this.storeType, hasDeals, hasParties, musicIds, sortBy).toPromise();
      
      // if( data.musicFilters.length > 0) {
      //   // this.filterStoresScheduling = [];
      //   // this.storesFiltered = this.stores.filter(store => data.musicFilters.some( music => store.musicType.includes(music)));
      //   data.musicFilters.forEach(music => {
      //     this.filtersNames.push({label: 'musicFilters', filter: music.music});
      //   });
      // }

      // // const day:number = data.optionsFilters.daySelection;
      // if(day !== null) {
      //   // this.filterStoresScheduling = [];
      //   // let checkStores:Store[] = [];
      //   // if(this.storesFiltered.length > 0) {
      //   //   checkStores = this.storesFiltered;
      //   // } else {
      //   //   checkStores = this.stores;
      //   // }

      //   // this.storesFiltered = checkStores.filter(store => { 
      //   //   let schedule = store.weeklySchedule.find(schedule => schedule.day === day);
      //   //   if(schedule) {
      //   //     this.filterStoresScheduling.push(schedule)
      //   //   }
      //   //   return schedule;
      //   // });

      //   // this.filtersNames.push({label: 'optionsFilters.daySelection', filter: this.days[day].value});
       
      // }

      
      // if (data.optionsFilters.filters.length > 0) { // Deals Parties
      //   // if(this.storesFiltered.length > 0) {
      //   //   this.filterStoresScheduling = [];
      //   //   
      //   //   this.storesFiltered = this.storesFiltered.filter(store => {
      //   //     let optionsSchedule = store.weeklySchedule.find(schedule => {
      //   //       if(schedule.day === day) {
      //   //         if(data.optionsFilters.filters.length === 2) {
      //   //           return !!schedule.deals && !!schedule.parties_lives;
      //   //         } else {
      //   //           if(data.optionsFilters.filters.includes('Parties')) {
      //   //             return !!schedule.parties_lives ;
      //   //           } else if (data.optionsFilters.filters.includes('Deals')) {
      //   //             return !!schedule.deals;
      //   //           }
      //   //         }
      //   //       } else {
      //   //         return false;
      //   //       }

      //   //     })

      //   //     if(optionsSchedule) {
      //   //       this.filterStoresScheduling.push(optionsSchedule);
      //   //     }


      //   //     return optionsSchedule;
      //   //   })

      //   // } else {
      //   //   
      //   //   this.storesFiltered = this.stores.filter(store => {
      //   //     let optionsSchedule = store.weeklySchedule.find(schedule => {

      //   //       if(schedule.day === day) {
      //   //         if(data.optionsFilters.filters.length === 2) {
      //   //           return !!schedule.deals && !!schedule.parties_lives;
      //   //         } else {
      //   //           if(data.optionsFilters.filters.includes('Parties')) {
      //   //             return !!schedule.parties_lives ;
      //   //           } else if (data.optionsFilters.filters.includes('Deals')) {
      //   //             return !!schedule.deals;
      //   //           }
      //   //         }
      //   //       } else {
      //   //         return false;
      //   //       }

      //   //     })

      //   //     if(optionsSchedule) {
      //   //       this.filterStoresScheduling.push(optionsSchedule);
      //   //     }

      //   //     return optionsSchedule;
      //   //   })
      //   // }

      //   data.optionsFilters.filters.forEach(filter => {
      //     this.filtersNames.push({label: 'optionsFilters.filters', filter: filter});
      //   });
      // }

      // console.log(this.filterStoresScheduling)
      // console.log(this.storesFiltered)
      // 

      // if(data.classification.value !== classificationEnum.default) {
      //   // let classifiStores:Store[] = [];
      //   // if(this.storesFiltered.length > 0) {
      //   //   classifiStores = _.cloneDeep(this.storesFiltered);
      //   // } else {
      //   //   classifiStores = _.cloneDeep(this.stores);
      //   // }
      //   // if(data.classification.value === 'minimum') {
      //   //   this.classifiStores = _.sortBy(classifiStores, (minimum) => {
      //   //     return minimum.minimumReservation.price/minimum.minimumReservation.atoma;
      //   //   });
      //   // } else if(data.classification.value === 'distance') {
      //   //   // this.classifiStores = classifiStores.sort((a,b) => a.apostasi - b.apostasi);
      //   //   this.classifiStores = _.sortBy(classifiStores, 'apostasi');
      //   // } else if(data.classification.value === 'grade') {
      //   //   //ylopoisi apo back end
      //   // }
      //   this.filtersNames.push({label: 'classification', filter: data.classification.label});
      // } else {
      //   this.classifiStores = [];
      // }
      
    } else {
      this.numOfFilters = 0;
      this.filtersNames = [];
      this.storesFiltered = [];
      this.classifiStores = [];
      this.filterStoresScheduling = [];
      this.listingStoresFiltered = [];
      this.storeLoading = true;
      let dat = new Date(Date.now())
      let itemDay = this.days.find(day => day.id === dat.getDay());
      this.currentDay = itemDay.id;
      return this.storeTabService.fetchListingStores(this.currentDate, this.currentDay, this.storeType, this.perioxi.id).toPromise();
    }
  }

  deleteFilter(filter): void {
    this.numOfFilters--;
    const index = this.filtersNames.indexOf(filter);
    this.filtersNames.splice(index,1);
    this.storage.get('filtersData')
    .then((filtersData) => {
      if(filtersData) {
        filtersData['numOfFilters']--;
        let label = filter.label;
        let lastIndex = filter.label.lastIndexOf('.');
        if(lastIndex > -1) {
          label = filter.label.slice(0, lastIndex);
          let subLabel = filter.label.slice(lastIndex+1, filter.label.lnegth);
          if(subLabel === 'daySelection') {
            (filtersData[label])[subLabel] = null;
          } else {
            let index = (filtersData[label])[subLabel].indexOf(filter.filter);
            (filtersData[label])[subLabel].splice(index,1);
          }

        } else if(label === 'classification') {
            filtersData[label] = {value: ClassificationEnum.default, label: 'Προκαθορισμενο'}
        } else {
          let musicFilters: MusicFilters[] = filtersData[label];
          let item = musicFilters.find(musicFilter => musicFilter.music === filter.filter);
          const index = musicFilters.indexOf(item);
          filtersData[label].splice(index,1);
        }
        //Xanapernaei ta ananeomena gia na ta vrei otan anoixei to filter modal
        this.storage.set('filtersData', filtersData);
        if(this.filtersNames.length > 0) {
          this.filterProcessing({data: filtersData})
          .then(listingStoresFiltered => {
            if(this.numOfFilters > 0) {
              this.listingStoresFiltered = listingStoresFiltered;
            }
            this.storeLoading = false;
          });
        } else {
          this.filterProcessing({data: null})          
          .then(listingStoresFiltered => {
            this.storeLoading = false;
          });
        }
        
      }
    })
  }

  goToStore(reservation: RecentReservations): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromTab: 'stores-tab'
      },
    };
    this.navCtrl.navigateForward(['../store', reservation.companyId], animations); 
  }

  getIcon(attachmentId: number): string {
    return this.storesService.getIcon(attachmentId);
  }


  doRefresh(event): void {
    console.log("Begin async operation");
    this.refresh = true;
    this.storeLoading = true;
    this.subs.push(this.storeTabService.fetchListingStores(this.currentDate, this.currentDay, this.storeType, this.perioxi.id).subscribe(resp => {
      this.storeLoading = false;
      event.target.complete();
      
      console.log('fetchListingStores called');
    }));
  }

  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }
    
    this.navCtrl.navigateBack('/home/tabs/home-choices', animations);
  }

}

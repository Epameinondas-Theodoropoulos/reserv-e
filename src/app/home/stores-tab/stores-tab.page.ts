import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRouterOutlet, ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton } from '@ionic/angular';
import { ModalBaseComponent } from '../../shared/components/modal-base/modal-base.component';
import { Item } from '../../shared/models/item.model';
import { StorageService } from '../../shared/services/storage.service';
import { NativePageTransitions, NativeTransitionOptions } from '@ionic-native/native-page-transitions/ngx';
import { AnimationOptions, NavigationOptions } from '@ionic/angular/providers/nav-controller';
// import { DetailsPage } from '../details/details.page';
import { ModalPerioxesPage } from '../../shared/pages/modal-perioxes/modal-perioxes.page';
import { enter_leavingAnimation } from '../../shared/animation';
import { StoresService } from '../../shared/services/stores.service';
import { Store } from '../../shared/models/store.model';
import * as _ from 'lodash';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
import { Schedule } from 'src/app/shared/models/schedule.model';
import { scheduled } from 'rxjs';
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
  storesFiltered: Store[];
  classifiStores: Store[];
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  storesRating: number[]=[];
  numOfFilters: number = 0;
  filtersNames: any[] = [];
  storeLoading: boolean = true;
  suggested: Store[]; //Magazia pou exoun plirwsei gia na fainontai panw panw. Analoga me to filtro tha fainontai kai ta analoga
  storeType: string;
  open: boolean;
  perioxi: string = '';
  subPerioxes = [];
  subMeroi: string[] = [];
  @ViewChild('tabss') tabss : IonTabs;
  @ViewChild('tab1') tab1 : IonTabButton;
  storesScheduling = [];
  filterStoresScheduling = [];
  days = [
    {id: '0', value: 'Κυριακή', number: 0},
    {id: '1', value:'Δευτέρα', number: 1},
    {id: '2', value:'Τρίτη', number: 2},
    {id: '3', value:'Τετάρτη', number: 3},
    {id: '4', value:'Πέμπτη', number: 4},
    {id: '5', value:'Παρασκευή', number: 5},
    {id: '6', value:'Σάββατο', number: 6},
    
  ]; 
  currentDay: string;
  filteredFlag: boolean;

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



  ngOnInit() {
    console.log("Home on int")
    this.stores = [];
    this.storesFiltered = [];
    this.classifiStores = [];
    this.open = false;
    this.filteredFlag = false;
    this.filterStoresScheduling = [];

    let dat = new Date(Date.now())
    console.log(dat.getDay())
    let itemDay = this.days.find(day => day.number === dat.getDay());
    this.currentDay = itemDay.id;
    this.storage.set('currentDay', this.currentDay);
    
    this.storesService.storesObs.subscribe(stores => {
      
      this.stores = stores;
      this.stores.forEach(store => {
        this.averageRatings = 0;
        if(store.ratings) {
          store.ratings.forEach(rating => {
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
          let strRating = this.averageRatings/store.ratings.length;
          this.storesRating.push(strRating);
        } else {
          this.storesRating.push(0);
        }
        // debugger;
      })


      
        this.stores.forEach(store => {
          let scedule = store.weeklySchedule.find(storeSchedule => storeSchedule.day === this.currentDay);
          if(scedule) {
            this.storesScheduling.push(scedule)
          } else {
            this.storesScheduling.push({})
          }
  
        })
    })
  }


  ionViewDidEnter() {
    console.log('Home DidEnter')
    
  }

  ionViewDidLoad() {
    console.log("Home Did load")

    // Fired only when a view is stored in memory. This event is NOT fired on entering a view that is already cached. It’s a nice place for init related tasks.
  }

  ionViewWillEnter() {
    console.log("Home will enter")

    this.storage.remove('filtersData');
    this.storage.remove('perioxiData');
    this.storeLoading = true;

    this.storage.get('map_perioxi').then((perioxi) => {
      this.perioxi = perioxi;
    })

    this.storage.get('storeType').then((storeType) => {
      return this.storeType = storeType;
    }).then((type) => {
      this.storesService.fetchStores(type).subscribe(resp => {
        this.storeLoading = false;
        console.log('fetchStores called');
      })
    })


  }

  storeTypeText() {
    if(this.storeType === 'clubs') {
      return 'Clubs';
    } else if(this.storeType === 'mpouzoukia') {
      return 'Μπουζούκια';
    } else if(this.storeType === 'rakadika') {
      return 'Ρακάδικα';
    }
  }


  navigate() {
    this.navCtrl.navigateForward('/myprofile');
    // this.router.navigateByUrl('/myprofile', {})
  }

  goSearch() {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }
    this.navCtrl.navigateForward('/home/tabs/stores-tab/search', animations);
  }

  perioxes(){
    this.open = true;
    this.modalCtrl.create({
      component: ModalPerioxesPage,
      componentProps: {
        map_perioxi: this.perioxi
      },
      showBackdrop: true,
      keyboardClose: true
    })
    .then((modalEl: HTMLIonModalElement) => {
      modalEl.onWillDismiss().then((data) => {
        this.open = false;
        if(data.data) {
          if(data.data.perioxiData) {
            this.perioxi = data.data.perioxiData.perioxi;
            if(data.data.perioxiData.subPerioxes) {
              this.subPerioxes = data.data.perioxiData.subPerioxes;
            } else {
              this.subPerioxes = []
            }
            //stelnei meta me rest ta dedomena gia na mas gyrisei ta antistoixa magazia
          }
        } else {
          this.storage.get('map_perioxi').then(map_perioxi => {
            this.perioxi = map_perioxi;
          })
          this.subPerioxes = []
        }
      })
      modalEl.present();
    })
  }

  kratisiXana(src: string) {
    console.log(src);
  }

  getTabStores() {
    let tabStores: Store[] = [];
    
    if(this.classifiStores.length > 0 ) {
      tabStores = this.classifiStores;
    }
    else if(this.storesFiltered.length > 0 ) {
      tabStores = this.storesFiltered;
    } else {
      tabStores = this.stores;
    }
    return tabStores.filter(store => store.type === this.storeType);
  }

  getFilteredFlag() {
    if(this.filterStoresScheduling.length > 0 ) {
      return true;
    }

    return false;
  }

  getScheduling() {
    let scheduling: Schedule[] = [];
    if(this.filterStoresScheduling.length > 0 ) {
      scheduling = this.filterStoresScheduling;
      this.filteredFlag = true;
    } else {
      scheduling = this.storesScheduling;
      this.filteredFlag = false;
    }

    return scheduling;
  }

  showFiltra(){
    console.log('Filtra')
    this.modalCtrl.create({
      component: FiltersModalPage,
      // componentProps: {
      // },
      showBackdrop: true,
      mode:"md",
    }).then(presentModal => {
      presentModal.onWillDismiss().then(this.filterProcessing.bind(this)).finally(() => {
        this.storeLoading = false
      });
      presentModal.present();

    });
  }

  filterProcessing(filterData) {
    const data = filterData.data;
    this.storeLoading = true;
    //let myTabs = this.elementRef.nativeElement.querySelector("#storesTab");
    if(data && data.numOfFilters > 0) {
     // myTabs.style.top = '41px'; // gia na einai katw apo ta filtra
      this.numOfFilters = data.numOfFilters;
      this.filtersNames = [];
      
      if( data.musicFilters.length > 0) {
        this.storesFiltered = this.stores.filter(store => data.musicFilters.some( music => store.musicType.includes(music)));
        data.musicFilters.forEach(music => {
          this.filtersNames.push({label: 'musicFilters', filter: music});
        });
      }

      const day:string = data.optionsFilters.daySelection;
      if(day !== '') {
        this.filterStoresScheduling = [];
        let checkStores:Store[] = [];
        if(this.storesFiltered.length > 0) {
          checkStores = this.storesFiltered;
        } else {
          checkStores = this.stores;
        }

        this.storesFiltered = checkStores.filter(store => { 
          let schedule = store.weeklySchedule.find(schedule => schedule.day === day);
          if(schedule) {
            this.filterStoresScheduling.push(schedule)
          }
          return schedule;
        });

        this.filtersNames.push({label: 'optionsFilters.daySelection', filter: this.days[day].value});
       
      }

      
      if (data.optionsFilters.filters.length > 0) { // Deals Parties
        if(this.storesFiltered.length > 0) {
          this.filterStoresScheduling = [];
          debugger;
          this.storesFiltered = this.storesFiltered.filter(store => {
            let optionsSchedule = store.weeklySchedule.find(schedule => {
              if(schedule.day === day) {
                if(data.optionsFilters.filters.length === 2) {
                  return !!schedule.deals && !!schedule.parties_lives;
                } else {
                  if(data.optionsFilters.filters.includes('Parties')) {
                    return !!schedule.parties_lives ;
                  } else if (data.optionsFilters.filters.includes('Deals')) {
                    return !!schedule.deals;
                  }
                }
              } else {
                return false;
              }

            })

            if(optionsSchedule) {
              this.filterStoresScheduling.push(optionsSchedule);
            }


            return optionsSchedule;
          })

        } else {
          debugger;
          this.storesFiltered = this.stores.filter(store => {
            let optionsSchedule = store.weeklySchedule.find(schedule => {

              if(schedule.day === day) {
                if(data.optionsFilters.filters.length === 2) {
                  return !!schedule.deals && !!schedule.parties_lives;
                } else {
                  if(data.optionsFilters.filters.includes('Parties')) {
                    return !!schedule.parties_lives ;
                  } else if (data.optionsFilters.filters.includes('Deals')) {
                    return !!schedule.deals;
                  }
                }
              } else {
                return false;
              }

            })

            if(optionsSchedule) {
              this.filterStoresScheduling.push(optionsSchedule);
            }

            return optionsSchedule;
          })
        }

        data.optionsFilters.filters.forEach(filter => {
          this.filtersNames.push({label: 'optionsFilters.filters', filter: filter});
        });
      }

      console.log(this.filterStoresScheduling)
      console.log(this.storesFiltered)
      debugger;

      if(data.classification.value !== 'predefined') {
        let classifiStores:Store[] = [];
        if(this.storesFiltered.length > 0) {
          classifiStores = _.cloneDeep(this.storesFiltered);
        } else {
          classifiStores = _.cloneDeep(this.stores);
        }
        if(data.classification.value === 'minimum') {
          this.classifiStores = _.sortBy(classifiStores, (minimum) => {
            return minimum.minimumReservation.timiBoukaliou/minimum.minimumReservation.atoma;
          });
        } else if(data.classification.value === 'distance') {
          // this.classifiStores = classifiStores.sort((a,b) => a.apostasi - b.apostasi);
          this.classifiStores = _.sortBy(classifiStores, 'apostasi');
        } else if(data.classification.value === 'grade') {
          //ylopoisi apo back end
        }
        this.filtersNames.push({label: 'classification', filter: data.classification.label});
      } else {
        this.classifiStores = [];
      }
      
    } else {
      this.numOfFilters = 0;
      this.filtersNames = [];
      this.storesFiltered = [];
      this.classifiStores = [];
      this.filterStoresScheduling = [];
     // myTabs.style.top = '0px'; // gia na epanerxetai sthn kanoniki tou thesi
    }
  }

  deleteFilter(filter) {
    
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
            (filtersData[label])[subLabel] = '';
          } else {
            let index = (filtersData[label])[subLabel].indexOf(filter.filter);
            (filtersData[label])[subLabel].splice(index,1);
          }

        } else if(label === 'classification') {
            filtersData[label] = {value: 'predefined', label: 'Προκαθορισμενο'}
        } else {
          let index = filtersData[label].indexOf(filter.filter);
          filtersData[label].splice(index,1);
        }
        //Xanapernaei ta ananeomena gia na ta vrei otan anoixei to filter modal
        this.storage.set('filtersData', filtersData);
        if(this.filtersNames.length > 0) {
          this.filterProcessing({data: filtersData});
        } else {
          this.filterProcessing({data: null});
        }
        this.storeLoading = false;
      }
    })
  }


  doRefresh(event) {
    console.log("Begin async operation");
    this.refresh = true;
    this.storesService.fetchStores(this.storeType).subscribe(stores => {
      console.log("Refresh Start");

      event.target.complete();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      if (stores.length === 6) {
        //event.target.disabled = true;
      }
    });
  }

}

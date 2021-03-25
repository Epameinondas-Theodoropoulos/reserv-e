import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRouterOutlet, ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment } from '@ionic/angular';
import { MyprofilePage } from '../myprofile/myprofile.page';
import { ModalBaseComponent } from '../shared/components/modal-base/modal-base.component';
import { Item } from '../shared/models/item.model';
import { StorageService } from '../shared/services/storage.service';
import { NativePageTransitions, NativeTransitionOptions } from '@ionic-native/native-page-transitions/ngx';
import { AnimationOptions, NavigationOptions } from '@ionic/angular/providers/nav-controller';
// import { DetailsPage } from '../details/details.page';
import { ModalPerioxesPage } from '../shared/pages/modal-perioxes/modal-perioxes.page';
import { enter_leavingAnimation } from '../shared/animation';
import { StoresService } from '../shared/services/stores.service';
import { Store } from '../shared/models/store.model';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
import * as _ from 'lodash';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  searchSelection: string;
  buttonSelection: string = 'Δυτικός Τομέας Αθηνών';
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
  perioxi: string ;

  sliderThree: any;
//Configuration for each Slider
slideOptsThree = {
  initialSlide: 0,
  slidesPerView: 3
};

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
    private elementRef: ElementRef
    
  ) {
    //Item object for Nature

    //Item object for Fashion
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
    
    this.storesService.storesObs.subscribe(stores => {
      
      this.stores = stores;
      // this.storesFiltered = stores;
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
    this.storeLoading = true;

    this.storage.get('searchSelection')
    .then((searchSelection) => {
      this.searchSelection = searchSelection;
    });

    this.storage.get('storeType').then((storeType) => {
      return this.storeType = storeType;
    }).then((type) => {
      this.storesService.fetchStores(type).subscribe(resp => {
        this.storeLoading = false;
        console.log('fetchStores called');
      })
    })

    this.storage.get('perioxi').then((perioxi) => {
      this.perioxi = perioxi;
    })
  }



  navigate() {
    this.navCtrl.navigateForward('/myprofile');
    // this.router.navigateByUrl('/myprofile', {})
  }

  goSearch() {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }
    this.navCtrl.navigateForward('/home/search', animations);
  }

  public openItem(itemId: number): void {

    let enterAnimation2 = (baseEl: HTMLElement, opts?: any): Animation => {
      
      // const wrapperAnimation = createAnimation()
      // .addElement(opts.enteringEl)
      // .keyframes([
      //   { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
      //   { offset: 1, opacity: '1', transform: 'translateX(0px)' }
      // ]);
      // const enter = createAnimation()
      // .addElement(opts.enteringEl)
      // .easing('ease-out')
      // .duration(500)
      // .addAnimation([wrapperAnimation]);
      if(opts.direction === 'forward') {
        const wrapperAnimation = createAnimation()
        .addElement(opts.enteringEl)
        .keyframes([
          { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
          { offset: 1, opacity: '1', transform: 'translateX(0px)' }
        ]);

        return createAnimation()
          .addElement(opts.enteringEl)
          .easing('ease-out')
          .duration(500)
          .addAnimation([wrapperAnimation]);
        // return enter;
      } else if (opts.direction === 'back') {
        // // Fade in the previous page
        // const rootAnimation = createAnimation()
        // .addElement(opts.enteringEl)
        // .duration(500)
        // .easing('ease-out')
        // .fromTo('opacity', 0, 1);

        // // Fade out the current top page
        // const leavingAnim = createAnimation()
        // .addElement(opts.leavingEl)
        // .duration(500)
        // .easing('ease-out')
        // .fromTo('opacity', 1, 0);

        // // Chain both animations
        // return createAnimation().addAnimation([rootAnimation, leavingAnim]);
        // debugger;
        const wrapperAnimation = createAnimation()
        .addElement(opts.leavingEl)
        .keyframes([
          { offset: 0, opacity: '1', transform: 'translateX(0px)' },
          { offset: 1, opacity: '0', transform: 'translateX(100%)' }
        ]);

        return createAnimation()
          .addElement(opts.leavingEl)
          .easing('ease-in')
          .duration(500)
          .addAnimation([wrapperAnimation]);
        // return enter.direction('reverse');
      }
    }

    let animations: NavigationOptions = {
      animation: enterAnimation2
    }

    this.navCtrl.navigateForward(["details", itemId],animations);
  }

  // async presentModal(itemId: number) {
  //   const enterAnimation = (baseEl: any) => {
  //     const backdropAnimation = this.animationCtrl.create()
  //       .addElement(baseEl.querySelector('ion-backdrop')!)
  //       .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

  //     const wrapperAnimation = this.animationCtrl.create()
  //       .addElement(baseEl.querySelector('.modal-wrapper')!)
  //       .keyframes([
  //         { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
  //         { offset: 1, opacity: '1', transform: 'translateX(0px)' }
  //       ]);

  //     return this.animationCtrl.create()
  //       .addElement(baseEl)
  //       .easing('ease-out')
  //       .duration(500)
  //       .addAnimation([backdropAnimation, wrapperAnimation]);
  //   }

  //   const leaveAnimation = (baseEl: any) => {
  //     return enterAnimation(baseEl).direction('reverse');
  //   }

  //   const modal = await this.modalCtrl.create({
  //     component: DetailsPage,
  //     componentProps: {
  //       itemId: itemId
  //     },
  //     enterAnimation,
  //     leaveAnimation
  //   });
  //   return await modal.present();
  // }

  perioxes(){
    this.open = true;
    this.modalCtrl.create({
      component: ModalPerioxesPage,
      componentProps: {
        radioValue: this.buttonSelection
      },
      showBackdrop: true,
      mode:"md",
      cssClass: 'change-address-shipping-modal'
    }).then(presentModel => {
      presentModel.onWillDismiss().then((data) => {
        this.open = false;
        console.log(data);
        this.buttonSelection = data.data ? data.data : this.buttonSelection ;
        // debugger;
      })
      presentModel.present();

    });
  }

  kratisiXana(src: string) {
    console.log(src);
  }

  segmentChanged(ev: any) {
    console.log('Segment changed', ev);
    // this.selectedSegment = ev.detail.value;
  }


  logScrollStart(event) {
    // debugger;
  }

  logScrolling(event) {
    // debugger;
  }

  logScrollEnd(event) {
    //slot="fixed"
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
    // debugger;
    return tabStores.filter(store => store.type === this.storeType);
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

      if(data.optionsFilters.filters.length > 0) {
        if(this.storesFiltered.length > 0) {
          this.storesFiltered = this.storesFiltered.filter(store => data.optionsFilters.filters.some(filter => store.optionsFilters.includes(filter)));
        } else {
          this.storesFiltered = this.stores.filter(store => data.optionsFilters.filters.some(filter => store.optionsFilters.includes(filter)));
        }
        data.optionsFilters.filters.forEach(filter => {
          this.filtersNames.push({label: 'optionsFilters.filters', filter: filter});
        });
        
      }
      
      if(data.optionsFilters.partyDaySelection.length > 0) {
        let checkStores:Store[] = [];
        if(this.storesFiltered.length > 0) {
          checkStores = this.storesFiltered;
        } else {
          checkStores = this.stores;
        }
        this.storesFiltered = checkStores.filter(store => data.optionsFilters.partyDaySelection.some(days => {
          if(store.parties_lives) {
            let partiesArray = store.parties_lives.map(party => party.day);
            return partiesArray.includes(days);
          }
          return false;
        }));
        data.optionsFilters.partyDaySelection.forEach(day => {
          this.filtersNames.push({label: 'optionsFilters.partyDaySelection', filter: day});
        });
      }

      if(data.classification.value !== 'predefined') {
        debugger;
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
          debugger;
        } else if(data.classification.value === 'distance') {
          // this.classifiStores = classifiStores.sort((a,b) => a.apostasi - b.apostasi);
          this.classifiStores = _.sortBy(classifiStores, 'apostasi');
        } else if(data.classification.value === 'grade') {
          //ylopoisi apo back end
        }
        debugger;
        this.filtersNames.push({label: 'classification', filter: data.classification.label});
      } else {
        this.classifiStores = [];
      }

      
    } else {
      this.numOfFilters = 0;
      this.filtersNames = [];
      this.storesFiltered = [];
      this.classifiStores = [];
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
          let index = (filtersData[label])[subLabel].indexOf(filter.filter);
          (filtersData[label])[subLabel].splice(index,1);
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

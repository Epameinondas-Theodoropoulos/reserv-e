import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRouterOutlet, ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment } from '@ionic/angular';
import { MyprofilePage } from '../myprofile/myprofile.page';
import { ModalBaseComponent } from '../shared/components/modal-base/modal-base.component';
import { Item } from '../shared/models/item.model';
import { ItemsService } from '../shared/services/items.service';
import { StorageService } from '../shared/services/storage.service';
import { NativePageTransitions, NativeTransitionOptions } from '@ionic-native/native-page-transitions/ngx';
import { AnimationOptions, NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { DetailsPage } from '../details/details.page';
import { ModalpagePage } from '../shared/pages/modalpage/modalpage.page';
import { enter_leavingAnimation } from '../shared/animation';
import { StoresService } from '../shared/services/stores.service';
import { Store } from '../shared/models/store.model';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  searchSelection: string;
  public items: Array<Item>;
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
  @ViewChild('segment') segment: IonSegment;


  @ViewChild('slideWithNav3', { static: false }) slideWithNav3: IonSlides;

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
    private itemsService: ItemsService,
    private nativePageTransitions: NativePageTransitions,
    private animationCtrl: AnimationController,
    private storesService: StoresService,
    private rd: Renderer2
    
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

  stores: Store[];
  averageRatings: number;
  diaskedasi: number;
  exipiretisi: number;
  xwros: number;
  storesRating: number[]=[];

  ngOnInit() {
    console.log("Home on int")
    this.items = this.itemsService.getItems();
    this.stores = [];
    this.storesService.fetchStores().subscribe(stores => {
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
    this.storage.get('searchSelection')
    .then((searchSelection) => {
      this.searchSelection = searchSelection;
    });
  }



  navigate() {
    this.navCtrl.navigateForward('/myprofile');
    // this.router.navigateByUrl('/myprofile', {})
  }

  goSearch() {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }
    // debugger;
    this.navCtrl.navigateForward('/search', animations);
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

  async presentModal(itemId: number) {
    const enterAnimation = (baseEl: any) => {
      const backdropAnimation = this.animationCtrl.create()
        .addElement(baseEl.querySelector('ion-backdrop')!)
        .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

      const wrapperAnimation = this.animationCtrl.create()
        .addElement(baseEl.querySelector('.modal-wrapper')!)
        .keyframes([
          { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
          { offset: 1, opacity: '1', transform: 'translateX(0px)' }
        ]);

      return this.animationCtrl.create()
        .addElement(baseEl)
        .easing('ease-out')
        .duration(500)
        .addAnimation([backdropAnimation, wrapperAnimation]);
    }

    const leaveAnimation = (baseEl: any) => {
      return enterAnimation(baseEl).direction('reverse');
    }

    const modal = await this.modalCtrl.create({
      component: DetailsPage,
      componentProps: {
        itemId: itemId
      },
      enterAnimation,
      leaveAnimation
    });
    return await modal.present();
  }

  perioxes(){
    this.modalCtrl.create({
      component: ModalpagePage,
      componentProps: {
        radioValue: this.buttonSelection
      },
      showBackdrop: true,
      mode:"md",
      cssClass: 'global-modal'
    }).then(presentModel => {
      presentModel.onWillDismiss().then((data) => {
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

  getTabStores(tab: string) {
    return this.stores.filter(store => store.type === tab);
  }

  showFiltra(){
    console.log('Filtra')
    this.modalCtrl.create({
      component: FiltersModalPage,
      // componentProps: {
      //   radioValue: this.buttonSelection
      // },
      showBackdrop: true,
      mode:"md",
      id: 'mod',
      cssClass: 'global-modal-filter'
    }).then(presentModal => {
      presentModal.onWillDismiss().then((data) => {
        console.log(data);
        // this.buttonSelection = data.data ? data.data : this.buttonSelection ;
        // debugger;
      })
      presentModal.present();

    });
  }

}

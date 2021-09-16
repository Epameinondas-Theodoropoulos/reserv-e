import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { IonTabs, ModalController, IonRouterOutlet, NavController, AnimationController, MenuController } from '@ionic/angular';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { StorageService } from '../shared/services/storage.service';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.page.html',
  styleUrls: ['./listing.page.scss'],
})
export class ListingPage implements OnInit {

  perioxi: string = '';
  @ViewChild('tabs') tabs: IonTabs;
  @ViewChild('tabBar') tabBar;
  name: string = 'stores-tab';
  closed$ = new Subject<any>();
  showTabs: boolean = true;

  constructor(
    private modalCtrl: ModalController,
    private routerOutlet: IonRouterOutlet,
    private router: Router,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private storage: StorageService,
    private animationCtrl: AnimationController,
    private rd: Renderer2,
    private elementRef: ElementRef,
    private menuCtrl: MenuController
    // private iontab: IonTabs
    
  ) {
    this.menuCtrl.enable(true, 'm1');
  }

  previous: string = '';

  ngOnInit() {
    console.log("Listing on int")
    this.router.events
    .pipe(
      filter(e => e instanceof NavigationEnd),
      takeUntil(this.closed$)
    )
    .subscribe(e => {
      console.log('Listing NavigationEnd'+this.previous)
      
      const url: string = e['url'];
      if(url.includes('stores-tab/store/') || 
      url === '/auth' || 
      url.includes('/reservation/') || 
      url.includes('profile-tab/logariasmos') || 
      url.includes('profile-tab/favourites') ||
      url.includes('profile-tab/points')
      ) {
        this.showTabs = false;
      } else {
        this.showTabs = true;
      }

      if(!url.includes('profile-tab') && !url.includes('notifications-tab') 
      // &&(url.includes('reservations-tab') && url.includes('reservation/'))
      && (this.previous === '/listing/tabs/stores-tab' && url.includes('stores-tab/store/'))
      || (this.previous.includes('stores-tab/store/') && url.includes('/listing/tabs/stores-tab')
      || url.includes('/listing/tabs/stores-tab/store')
      )
      ) {
        this.tabTransition(this.tabBar)
      } else if ((url.includes('reservations-tab') && url.includes('/reservation/')) || this.previous.includes('listing/tabs/reservations-tab/reservation/')) { // check for reservation only
        this.tabTransition(this.tabBar)
      } else if( url.includes('/profile-tab') && (url.includes('/profile-tab/logariasmos') || url.includes('/profile-tab/favourites') || this.previous.includes('/profile-tab'))) {
        this.tabTransition(this.tabBar)
      } else if (url.includes('/profile-tab') && (url.includes('/profile-tab/logariasmos') || url.includes('/profile-tab/points') || this.previous.includes('/profile-tab'))) {
        this.tabTransition(this.tabBar)
      }
      this.previous = e['url'];
      
    })
   
  }


  ionViewDidEnter() {
    console.log('Listing DidEnter')

  }

  navigate() {

  }

  tabTransition(tabBar) {
    if(this.showTabs) {
      let anA = this.animationCtrl.create()
      .addElement(tabBar.el)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'translateY(100%)' },
        { offset: 1, opacity: '1', transform: 'translateY(0px)'},
        
      ])
      this.animationCtrl.create()
      .duration(500)
      .addAnimation([anA])
      .play();

      setTimeout(() => {
        this.tabBar.el.style.display = 'flex';
      }, 200);
      
    } else if(!this.showTabs) {
      let anA = this.animationCtrl.create()
      .addElement(tabBar.el)
      .keyframes([
        { offset: 0, opacity: '1', transform: 'translateY(0px)' },
        { offset: 1, opacity: '0', transform: 'translateY(100%)' },
      ])
      this.animationCtrl.create()
      .duration(200)
      .addAnimation([anA])
      .play();
      
      if(this.tabBar.el.offsetHeight > 0 ) {
        this.storage.set('tabBarHeight', this.tabBar.el.offsetHeight);
      }
      
      setTimeout(() => {
        this.tabBar.el.style.display = 'none';
      }, 200);

      
    }
  }

  ionViewDidLoad() {
    console.log("Listing Did load")

    // Fired only when a view is stored in memory. This event is NOT fired on entering a view that is already cached. It’s a nice place for init related tasks.
  }

  ionViewWillEnter() {
    console.log("Listing will enter")
  }

  ngOnDestroy() {
    this.closed$.next();
  }
}

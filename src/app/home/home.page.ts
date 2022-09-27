import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AnimationController,  ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton, IonRouterOutlet, IonTabBar, ActionSheetController, AlertController, LoadingController, MenuController } from '@ionic/angular';
import { StorageService } from '../shared/services/storage.service';
import { StoresService } from '../shared/services/stores.service';
import * as _ from 'lodash';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { RouteView, StackEvent } from '@ionic/angular/directives/navigation/stack-utils';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { LocationService } from '../shared/services/location.service';
import { SharedDataService } from '../shared/services/shared-data.service';
import { Notifications } from '../shared/models/Notifications.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [IonTabs]
})
export class HomePage implements OnInit, OnDestroy {

  open: boolean;
  logo = '../../assets/img/reserve.jpg'
  @ViewChild('tabsHome') tabs: IonTabs;
  @ViewChild('tabBarHome') tabBar;
  showTabs: boolean = true;
  closed$ = new Subject<any>();
  previous: string = '';
  notificationsNumber: number = 0;

  constructor(
    private router: Router,
    private routerOutlet: IonRouterOutlet,
    private storage: StorageService,
    private sharedDataService: SharedDataService,
    private animationCtrl: AnimationController,
  ) {
  }


  ngOnInit(): void {
    this.open = false;
    console.log("Listing on int")
    this.router.events
    .pipe(
      filter(e => e instanceof NavigationEnd),
      takeUntil(this.closed$)
    )
    .subscribe(e => {
      
      const url: string = e['url'];
      if(
        url.includes('/stores-tab') ||
        url.includes('/reservation/') || 
        url.includes('/notifications-tab/') ||
        url.includes('/profile-tab/logariasmos') || 
        url.includes('/profile-tab/favourites') || 
        url.includes('/profile-tab/points') || 
        url.includes('/profile-tab/reviews')) {
        this.showTabs = false;
      } else {
        this.showTabs = true;
      }

      if ((url.includes('reservations-tab') && url.includes('/reservation/')) || this.previous.includes('/reservation/')) { // check for reservation only
        this.tabTransition(this.tabBar);
      } else if( (url.includes('/profile-tab') && (url.includes('/logariasmos')) || this.previous.includes('/profile-tab/'))) {
        this.tabTransition(this.tabBar);
      } else if( (url.includes('/profile-tab') && (url.includes('/favourites')) || this.previous.includes('/profile-tab/'))) {
        this.tabTransition(this.tabBar);
      } else if((url.includes('/profile-tab') && (url.includes('/points')) || this.previous.includes('/profile-tab/'))) {
        this.tabTransition(this.tabBar);
      } else if((url.includes('/profile-tab') && (url.includes('/reviews')) || this.previous.includes('/profile-tab/'))) {
        this.tabTransition(this.tabBar);
      } else if(url.includes('/stores-tab') || this.previous.includes('/stores-tab')) {
        this.tabTransition(this.tabBar);
      } else if(url.includes('/notifications-tab/') || this.previous.includes('/notifications-tab/')) {
        this.tabTransition(this.tabBar);
      } 

      this.previous = e['url'];
    });

    this.sharedDataService.notifications.subscribe(notifications => {
      if(notifications?.length > 0) {
        this.notificationsNumber = notifications.length ;
      } else {
        this.notificationsNumber = 0;
      }
    });
    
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
    console.log("Home Did load")

    // Fired only when a view is stored in memory. This event is NOT fired on entering a view that is already cached. It’s a nice place for init related tasks.
  }
  
  // ionViewDidEnter() {
  //   this.menuCtrl.enable(true, 'm1'); 

  // }

  ngOnDestroy() {
    this.closed$.next();
  }
}

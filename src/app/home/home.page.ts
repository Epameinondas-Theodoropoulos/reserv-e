import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AnimationController,  ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton, IonRouterOutlet, IonTabBar } from '@ionic/angular';

import { Item } from '../shared/models/item.model';
import { StorageService } from '../shared/services/storage.service';
import { enter_leavingAnimation } from '../shared/animation';
import { StoresService } from '../shared/services/stores.service';
import { Store } from '../shared/models/store.model';


import * as _ from 'lodash';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { RouteView, StackEvent } from '@ionic/angular/directives/navigation/stack-utils';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [IonTabs]
})
export class HomePage implements OnInit, OnDestroy {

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
    private storesService: StoresService,
    private rd: Renderer2,
    private elementRef: ElementRef,
    // private iontab: IonTabs
    
  ) {

  }

  previous: string = '';

  ngOnInit() {
    console.log("Home on int")
    this.router.events
    .pipe(
      filter(e => e instanceof NavigationEnd),
      takeUntil(this.closed$)
    )
    .subscribe(e => {
      // console.log(e)
      console.log(this.previous)
      
      const url: string = e['url'];
      if(url.includes('stores-tab/store/') || url === '/auth' ) {
        this.showTabs = false;
      } else {
        this.showTabs = true;
      }
      // debugger;
      if(!url.includes('reservations-tab') && !url.includes('profile-tab') && !url.includes('notifications-tab') 
      && (this.previous == '/home/tabs/stores-tab' && url.includes('stores-tab/store/'))
      || (this.previous.includes('stores-tab/store/') && url.includes('/home/tabs/stores-tab'))
      ) {
        this.tabTransition(this.tabBar)
        // debugger;
      }
      this.previous = e['url'];
      
    })
   
  }


  ionViewDidEnter() {
    console.log('Home DidEnter')
    console.log(this.tabs)
  }

  navigate() {

  }

  tabTransition(tabBar) {
    if(this.showTabs) {
      let anA = this.animationCtrl.create()
      .addElement(tabBar.el)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'translateY(100%)' },
        { offset: 1, opacity: '1', transform: 'translateY(0px)' }
      ])
      this.animationCtrl.create()
      .duration(500)
      .addAnimation([anA])
      .play();
    } else if(!this.showTabs) {
      // debugger;
      let anA = this.animationCtrl.create()
      .addElement(tabBar.el)
      .keyframes([
        { offset: 0, opacity: '1', transform: 'translateY(0px)' },
        { offset: 1, opacity: '0', transform: 'translateY(100%)' }
      ])
      this.animationCtrl.create()
      .duration(200)
      .addAnimation([anA])
      .play();
    }
  }

  ionViewDidLoad() {
    console.log("Home Did load")

    // Fired only when a view is stored in memory. This event is NOT fired on entering a view that is already cached. It’s a nice place for init related tasks.
  }

  ionViewWillEnter() {
    console.log("Home will enter")
    // this.storage.get('map_perioxi').then((perioxi) => {
    //   this.perioxi = perioxi;
    // })
  }

  ngOnDestroy() {
    this.closed$.next();
  }

}

import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController,  ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton, IonRouterOutlet } from '@ionic/angular';

import { Item } from '../shared/models/item.model';
import { StorageService } from '../shared/services/storage.service';
import { enter_leavingAnimation } from '../shared/animation';
import { StoresService } from '../shared/services/stores.service';
import { Store } from '../shared/models/store.model';


import * as _ from 'lodash';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { RouteView, StackEvent } from '@ionic/angular/directives/navigation/stack-utils';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [IonTabs]
})
export class HomePage implements OnInit {

  perioxi: string = '';
  @ViewChild('tabs') tabs: IonTabs;
  name: string = 'stores-tab';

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



  ngOnInit() {
    console.log("Home on int")
   
  }


  ionViewDidEnter() {
    console.log('Home DidEnter')
    console.log(this.tabs)

    

    this.tabs.ionTabsWillChange.subscribe(resp => {
      if(this.name == 'stores-tab') {
        this.name = 'profile-tab';
      } else {
        this.name = 'stores-tab';
      }
    })
    
  }

  transition(event, name?: string) {

  }

  ionViewDidLoad() {
    console.log("Home Did load")

    // Fired only when a view is stored in memory. This event is NOT fired on entering a view that is already cached. It’s a nice place for init related tasks.
  }

  ionViewWillEnter() {
    console.log("Home will enter")
    this.storage.get('map_perioxi').then((perioxi) => {
      this.perioxi = perioxi;
    })
  }

}

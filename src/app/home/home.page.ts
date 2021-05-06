import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AnimationController,  ModalController, NavController, Animation, createAnimation, IonSlides, IonSegment, IonTabs, IonTabButton, IonRouterOutlet, IonTabBar, ActionSheetController, AlertController, LoadingController } from '@ionic/angular';
import { StorageService } from '../shared/services/storage.service';
import { StoresService } from '../shared/services/stores.service';
import * as _ from 'lodash';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { RouteView, StackEvent } from '@ionic/angular/directives/navigation/stack-utils';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { LocationService } from '../shared/services/location.service';
import { AuthModalService } from '../auth-modal/auth-modal.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [IonTabs]
})
export class HomePage implements OnInit {

  perioxi: string = 'Αθήνα';
  open: boolean;
  logo = '../../assets/img/reserve.jpg'

  constructor(
    private authService: AuthModalService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private routerOutlet: IonRouterOutlet,
    private navCtrl: NavController,
    private actionSheetController: ActionSheetController,
    private storage: StorageService,
    private locationService: LocationService,
    private renderer: Renderer2,
  ) {

  }


  ngOnInit() {
    this.open = false;
  }

  ngAfterViewInit() {
  }

}

import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import SwiperCore, { Autoplay, Keyboard, Pagination, Scrollbar, SwiperOptions, Zoom, EffectCoverflow, EffectFade, Navigation } from 'swiper';
import { TabsEnum } from '../../models/enums.model';
import { StorageService } from '../../services/storage.service';
import { StoresService } from '../../services/stores.service';
import { IonicSlides } from '@ionic/angular';
SwiperCore.use([EffectFade, Navigation, EffectCoverflow, Pagination, IonicSlides]);

@Component({
  selector: 'app-store-navigation',
  templateUrl: './store-navigation.page.html',
  styleUrls: ['./store-navigation.page.scss'],
})
export class StoreNavigationPage implements OnInit, OnDestroy {

  show: string;
  isLoading: boolean = true;
  fromTab: string;
  fromPage: string;
  storeId: number;
  // imagesArr: number[];
  imagesArr: string[];
  subs: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private menuCtrl: MenuController,
    private storage: StorageService,
    private navCtrl: NavController,
    private storesService: StoresService,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadingCtrl.create({
      keyboardClose: true,
      backdropDismiss: false
    }).then((loadingEl: HTMLIonLoadingElement) => {
      loadingEl.present();
      this.subs.push(this.route.queryParams
      .pipe(
        switchMap(queryParams => {
          this.show = queryParams.show;
          this.fromTab = queryParams.fromTab;
          this.fromPage = queryParams.fromPage;
          return this.route.paramMap;
        }),
        switchMap(paramMap => {
          if (!paramMap.has("storeId")) {
            this.navCtrl.navigateBack("/home/tabs/" + this.fromTab);
            return;
          }
          this.storeId = Number(paramMap.get("storeId"));
          return this.storesService.fetchMenuTourImages(this.storeId, this.show);
        })
      )
      .subscribe(imagesArr => {
        this.imagesArr = imagesArr;
        this.isLoading = false;
        loadingEl.dismiss();
      }));
    })

  }

  ionViewWillEnter(): void {
    this.menuCtrl.enable(false, 'm1'); 
  }

  back(): void {
    const animations: NavigationOptions = { 
      queryParamsHandling: 'merge',
      queryParams: {
        show: null,
        fromTab: this.fromTab,
        fromPage: this.fromPage
      }
    }
    this.storage.set('back-to-store', true);
    if(this.fromTab === TabsEnum.PROFILE) {
      this.navCtrl.navigateBack(['/', 'home', 'tabs', this.fromTab, this.fromPage, 'store', this.storeId], animations);
    } else if(this.fromTab === TabsEnum.STORES) {
      this.navCtrl.navigateBack(['/', 'home', 'tabs', this.fromTab, 'store', this.storeId], animations);
    } else if(this.fromTab === TabsEnum.NOTIFICATIONS) {
      this.navCtrl.navigateBack(['/', 'home', 'tabs', this.fromTab, 'store', this.storeId], animations);
    }
    
  }

  getIcon(imgId: number): string {
    return this.storesService.getIcon(imgId);
  }

  ngOnDestroy(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

}

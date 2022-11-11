import { Injectable, Renderer2 } from "@angular/core";
import { AlertController, MenuController, NavController } from "@ionic/angular";
import { StoreTypeIdEnum, TabsEnum } from "src/app/shared/models/enums.model";
import { CitiesData } from "src/app/shared/models/location.model";
import { LocationService } from "src/app/shared/services/location.service";
import { SharedDataService } from "src/app/shared/services/shared-data.service";
import { StorageService } from "src/app/shared/services/storage.service";
import { SwiperOptions } from "swiper";
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from '../../shared/animation';
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { FeaturedEvents } from "src/app/shared/models/FeaturedEvents.model";

@Injectable()
export class HomeChoicesPresenter {
    logo = '../../assets/img/reserve.jpg';
    perioxi: CitiesData;
    open: boolean;
    slideOpts: SwiperOptions = {
        slidesPerView: 1,
        speed: 1000,
        loop: true,
        pagination: { clickable: true },
        lazy: {
            enabled: true,
            loadPrevNext: true
        },
        autoplay: {
            delay: 2000,
            disableOnInteraction: false        }
    };

    slideOptsEvents: SwiperOptions = {
        slidesPerView: 1,
        speed: 1000,
        loop: true,
        pagination: { clickable: true },
        lazy: {
            enabled: true,
            loadPrevNext: true
        },
        autoplay: {
            delay: 2000,
            disableOnInteraction: false        }
    };

    newEntrysStores: ListingStores[] = [];
    newEntryEvents: FeaturedEvents[] = [];

    constructor(
    private alertCtrl: AlertController,
    private navCtrl: NavController,
    private storage: StorageService,
    private locationService: LocationService,
    private menuCtrl: MenuController,
    private sharedDataService: SharedDataService
    ) {}

    init(): void {
        this.open = false;
        // this.locationService.getCurrentCoordinates();
        this.locationService.address.subscribe(perioxi => {
            if(perioxi) {
                this.perioxi = perioxi;
            }
        });

        this.sharedDataService.newEntrysStoresObs.subscribe(newEntrysStores => {
            if(newEntrysStores) {
                this.newEntrysStores = newEntrysStores;
                this.slideOpts.initialSlide = Math.floor(Math.random() * newEntrysStores.length);
            }
        });

        this.sharedDataService.newEntrysEventsObs.subscribe(newEntryEvents => {
            if(newEntryEvents) {
                this.newEntryEvents = newEntryEvents;
                this.slideOptsEvents.initialSlide = Math.floor(Math.random() * newEntryEvents.length);
            }
        });
    }

    didEnter(): void {
        this.menuCtrl.enable(true, 'm1'); 
    }

    homePageImages(renderer: Renderer2, barEl, clubsEl, liveStagesEl, rakadikaEl): void {
        this.sharedDataService.homePageImagesObs.subscribe(homePageImages => {
            if(homePageImages?.length > 0) {
                renderer.setAttribute(clubsEl, 'style', 'background-image: url('+ homePageImages[0] +')');
                renderer.setAttribute(liveStagesEl, 'style', 'background-image: url('+ homePageImages[1] +')');
                renderer.setAttribute(rakadikaEl, 'style', 'background-image: url('+ homePageImages[2] +')');
                renderer.setAttribute(barEl, 'style', 'background-image: url('+ homePageImages[3] +')');
            }
        });

    }

    navigateHome(storeType: string): void {
        if(this.perioxi) {
            this.storage.set('storeType', StoreTypeIdEnum[storeType]);
            this.navCtrl.navigateForward('/home/tabs/stores-tab');
        } else {
            this.alertCtrl.create({
            header: 'Ooυπς',
            message: ' Δεν εντοπίστηκε σε ποιά περιοχή είστε',
            buttons: [
                {
                    text: 'ΟΚ',
                    handler: () => {
                    }
                }
                
            ],
        
            }).then((alertEl: HTMLIonAlertElement) => {
                alertEl.present();
            })
        }
    }

    goToStore(store: ListingStores): void {
        const animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParams: {
            fromTab: TabsEnum.STORES
          },
        };
        if(store.storeType === StoreTypeIdEnum.BAR_CLUBS || store.storeType === StoreTypeIdEnum.BEACH_BARS || store.storeType === StoreTypeIdEnum.BAR_RAKADIKA) {
            this.storage.set('storeType', StoreTypeIdEnum.BARS);
        } else if(store.storeType === StoreTypeIdEnum.CLUBS_BARS) {
            this.storage.set('storeType', StoreTypeIdEnum.CLUBS);
        } else if(store.storeType === StoreTypeIdEnum.LIVESTAGES_BARS) {
            this.storage.set('storeType', StoreTypeIdEnum.LIVESTAGES);
        } else {
            this.storage.set('storeType', store.storeType);
        }
        

        this.navCtrl.navigateForward(['/home/tabs/stores-tab/store', store.id], animations); 
    }
    
}
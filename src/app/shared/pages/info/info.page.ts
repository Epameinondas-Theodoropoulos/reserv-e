import { Component, ElementRef, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonInfiniteScroll, LoadingController, MenuController, NavController, Platform } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from '../../animation';
import { InfoServiceService } from '../../services/info-service.service';

import { Geolocation } from '@ionic-native/geolocation/ngx';
import { NativeGeocoder, NativeGeocoderOptions, NativeGeocoderResult } from '@ionic-native/native-geocoder/ngx';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { StoreTabService } from 'src/app/shared/services/store-tab.service';
import { DetailTypeEnum, StarsClassificationEnum, StoreTypeIdEnum, TabsEnum } from '../../models/enums.model';
import { ListingStore } from '../../models/ListingStore.model';
import { StoresService } from '../../services/stores.service';
import { Subscription } from 'rxjs';
import { ReviewResp } from '../../models/Review.model';
import { ClassificationStars } from '../../models/Classification.model';
import { StorageService } from '../../services/storage.service';
import { Days } from '../../models/Days.model';
import { MARKER_ARROW } from '../../services/Files.service';

declare var google;
@Component({
  selector: 'app-info',
  templateUrl: './info.page.html',
  styleUrls: ['./info.page.scss'],
})
export class InfoPage implements OnInit, OnDestroy {

  selectedSegment: string = 'informations';
  storeId: number;
  fromPage: string;
  fromTab: string;
  storeType: StoreTypeIdEnum;
  store: ListingStore;
  isLoading: boolean;
  isLoadingReviews: boolean;
  days: Days[];
  infoWindow: any;
  reviews: ReviewResp[] = [];
  subs: Subscription[] = [];
  classificationValue: ClassificationStars;

  classificationValues: ClassificationStars[] = [
    {value: StarsClassificationEnum.default , label: 'Προκαθορισμένο'},
    {value: StarsClassificationEnum.MoreStars , label: 'Περισσότερα αστέρια'},
    {value: StarsClassificationEnum.LessStars, label: 'Λιγότερα αστέρια'},
  ]


  @ViewChild('map') mapElement: ElementRef;
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  map: any;
  address: string;
  latitude: number;
  longitude: number;
  detailTypeEnum = DetailTypeEnum;
  onlyWithComments: {
    isChecked: boolean;
    value: string;
  } = {
    isChecked: false,
    value: 'isChecked'
  };
  terms: string;
  page_number: number = 1;
  page_limit: number = 5;
  reviewsLoadingCtrl;

  constructor (
    private infoServiceService: InfoServiceService,
    private menuCtrl: MenuController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
    private storeTabService: StoreTabService,
    private storesService: StoresService,
    private loadingCtrl: LoadingController,
    private storage: StorageService
  ) { }

  ngOnInit(): void {
    // this.loadingControl();
    this.days = this.storesService.days;
    this.isLoading = true;
    this.isLoadingReviews = true;
    this.classificationValue = this.classificationValues[0];
    this.onlyWithComments = {
      isChecked: false,
      value: 'isChecked'
    };

    this.route.queryParams.subscribe(queryParams => {
      this.fromPage = queryParams.fromPage;
      this.fromTab = queryParams.fromTab;
    });

    this.route.fragment.subscribe(fragment => {
      if(fragment === 'reviews') {
        this.selectedSegment = 'reviews';
        
      }
    });

    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/home/tabs/" + this.fromTab);
          return;
        }

        this.storeId = Number(paramMap.get("storeId"));
        this.isLoading = true;
        this.subs.push(this.storesService.fetchStore(this.storeId)
        .subscribe(storeDetails => {
          if(storeDetails) {
            this.storeType = storeDetails.storeType;
            this.store = storeDetails;
            this.isLoading = false;
            if(this.selectedSegment === 'reviews') {
              this.getReviews(false, null);
            } else {
              this.loadMap();
            }
          }
        },
        error => {
        }))
      }
    });
  }

  ionViewWillEnter(): void {
    this.menuCtrl.enable(false, 'm1'); 
  }

  checkSummerMonths(): boolean {
    const now = new Date();
    if (now.getMonth() >= 4 &&  now.getMonth() <= 8) {
      if (now.getHours() >= 20 || now.getHours() <= 6 ) {
        return true;
      } else {
        return false;
      }
    } else {
      if (now.getHours() >= 19 || now.getHours() <= 7 ) {
        return true;
      } else {
        return false;
      }
    }
  }

  loadMap(): void {
    let position = new google.maps.LatLng(this.store.address.coordinates.lat, this.store.address.coordinates.lon);
    let mapOptions = {
      center: position,
      zoom: 15,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      disableDefaultUI: true,
      zoomControl: true,
      styles: this.checkSummerMonths() ? this.nightModeMapStyle() : null
    }
    this.map = new google.maps.Map(this.mapElement.nativeElement, mapOptions);
    this.addMarker(position);
  }

  addMarker(position): void {
    let marker = new google.maps.Marker({
      position: position,
      title: this.store.name ,//tooltip,
      animation: google.maps.Animation.DROP,
      icon: MARKER_ARROW
    } 
    );

    marker.setMap(this.map);
    this.addInfoWindowToMarker(marker);
  }

  addInfoWindowToMarker(marker): void {
    const infoWindowContent = '<ion-chip id="content" style="--color: #694dcf; --background: black; font-weight: bold;">' + 
                                marker.title +
                              '</ion-chip>';
   
    this.infoWindow = new google.maps.InfoWindow({
      content: infoWindowContent
    });

    this.infoWindow.open(this.map, marker);

    marker.addListener('click', () => {
      this.closeInfoWindow();
      this.infoWindow.open(this.map, marker);
    });

  }

  closeInfoWindow(): void {
    this.infoWindow.close();
  }

  navigateToStore(): void {
    this.geolocation.getCurrentPosition().then((resp) => {
      
      this.latitude = resp.coords.latitude;
      this.longitude = resp.coords.longitude;

      let options: LaunchNavigatorOptions = {
        start: [ this.latitude, this.longitude],
        app: this.launchNavigator.APP.GOOGLE_MAPS
      }
      
      this.launchNavigator.navigate([this.store.address.coordinates.lat, this.store.address.coordinates.lon], options)
        .then(
          success => console.log('Launched navigator'),
          error => console.log('Error launching navigator', error)
        );

    }).catch((error) => {
      console.log('Error getting location', error);
    });
  }

  getInformations(): void {
    this.loadMap();
  }

  getReviews(isFirstLoad, event): void {
    if (!isFirstLoad) {
      this.isLoadingReviews = true;
      // this.loadingPresent();
    }
    
    this.loadingCtrl.create({keyboardClose: true}).then(loadingEl => {
      loadingEl.present();
      this.subs.push(this.infoServiceService.fetchStoreReviews(this.store.id, this.fromTab+'/'+this.fromPage, this.page_number, this.page_limit, this.classificationValue, this.onlyWithComments.isChecked).subscribe(reviews => {
        for (let i = 0; i < reviews.length; i++) {
          this.reviews.push(reviews[i]);
        }

        if (isFirstLoad) {
          event.target.complete();
        }

        if (reviews.length === 0) {
          event.target.disabled = true;
        }
          
        this.page_number++;

        this.isLoadingReviews = false;
        loadingEl.dismiss();
        // if (!isFirstLoad) {
        //   this.loadingDismiss();
        // }
        
      }));
    });

  }

  // async loadingControl() {
  //   this.reviewsLoadingCtrl = await this.loadingCtrl.create({keyboardClose: true});
  //   return this.reviewsLoadingCtrl;
  //   // await this.reviewsLoadingCtrl.present();
  // }

  // async loadingPresent() {
  //   await this.reviewsLoadingCtrl.present();
  // }

  // async loadingDismiss() {
  //   await this.reviewsLoadingCtrl.dismiss();
  // }

  doInfinite(event): void {
    this.getReviews(true, event);
  }

  initReviews(): void {
    
    // this.filteredReviews();
    this.page_number = 1;
    this.reviews = [];
    this.infiniteScroll.disabled = false;
    this.getReviews(false, null);
  }

  radioValueGroup(event: CustomEvent): void {
    
    if (!event.detail?.hasOwnProperty('checked')) {
      this.classificationValue = this.classificationValues.find(cv => cv.value === event.detail?.value);
      this.reviews = [];
      this.page_number = 1;
      this.infiniteScroll.disabled = false;
      this.getReviews(false, null);
    }

    // this.filteredReviews();
  }

  filteredReviews(): void {
    // this.loadingCtrl.create({keyboardClose: true}).then(loadingEl => {
    //   loadingEl.present();
    //   this.subs.push(this.infoServiceService.fetchStoreReviewsFiltered(this.store.id, this.onlyWithComments, this.classificationValue, this.fromTab+'/'+this.fromPage).subscribe(reviews => {
    //     this.reviews = reviews;
    //     loadingEl.dismiss();
    //   }));
    // });
  }

  back(): void {
    const animations: NavigationOptions = { 
      queryParamsHandling: 'preserve'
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

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }

  private nightModeMapStyle() {
    return  [
      { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
      {
        featureType: "administrative.locality",
        elementType: "labels.text.fill",
        stylers: [{ color: "#694dcf" }],
      },
      {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#694dcf" }],
      },
      {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#263c3f" }],
      },
      {
        featureType: "poi.park",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6b9a76" }],
      },
      {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#38414e" }],
      },
      {
        featureType: "road",
        elementType: "geometry.stroke",
        stylers: [{ color: "#212a37" }],
      },
      {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9ca5b3" }],
      },
      {
        featureType: "road.highway",
        elementType: "geometry",
        stylers: [{ color: "#746855" }],
      },
      {
        featureType: "road.highway",
        elementType: "geometry.stroke",
        stylers: [{ color: "#1f2835" }],
      },
      {
        featureType: "road.highway",
        elementType: "labels.text.fill",
        stylers: [{ color: "#f3d19c" }],
      },
      {
        featureType: "transit",
        elementType: "geometry",
        stylers: [{ color: "#2f3948" }],
      },
      {
        featureType: "transit.station",
        elementType: "labels.text.fill",
        stylers: [{ color: "#694dcf" }],
      },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#17263c" }],
      },
      {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#515c6d" }],
      },
      {
        featureType: "water",
        elementType: "labels.text.stroke",
        stylers: [{ color: "#17263c" }],
      },
    ]
  }

}

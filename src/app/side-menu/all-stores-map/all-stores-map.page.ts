import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { LoadingController, MenuController, ModalController, NavController } from "@ionic/angular";
import { Subscription } from "rxjs";
import { StoresMap } from "../../shared/models/StoresMap.model";
import { MARKER_ARROW } from "../../shared/services/Files.service";
import { SharedDataService } from "../../shared/services/shared-data.service";
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { StoreMapComponent } from "src/app/shared/components/store-map/store-map.component";

declare var google;

@Component({
    selector: 'all-stores-map',
    templateUrl: 'all-stores-map.page.html',
    styleUrls: ['all-stores-map.page.scss']
  })
  export class AllStoresMapPage implements OnInit, OnDestroy {

    @ViewChild('map') mapElement: ElementRef;
    map: any;
    // infoWindow: any;
    loading: boolean = true;
    storesMap: StoresMap[] = [];
    subs: Subscription[] = [];
    InforObj: any[] = [];

    constructor(
        private sharedDataService: SharedDataService,
        private loadingCtrl: LoadingController,
        private modalCtrl: ModalController,
        private navCtrl: NavController
    ) {}
    
    ngOnInit(): void {
        this.loadingCtrl.create({
                keyboardClose: true,
                message: "Φόρτωση καταστημάτων..."
            }).then(loadingEl => {
            loadingEl.present();
            this.subs.push(this.sharedDataService.fetchStoreCoordinations().subscribe(storesMap => {
                this.storesMap = storesMap;
                this.loading = false;
                this.loadMap();
                loadingEl.dismiss();
            }));
        });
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
        let position = new google.maps.LatLng(37.971625, 23.726379);
        let mapOptions = {
          center: position,
          zoom: 15,
          mapTypeId: google.maps.MapTypeId.ROADMAP,
          disableDefaultUI: true,
          zoomControl: true,
          styles: this.checkSummerMonths() ? this.nightModeMapStyle() : null
        }
        this.map = new google.maps.Map(this.mapElement.nativeElement, mapOptions);
        this.storesMap.forEach(stm => {
            let positions = new google.maps.LatLng(stm.address.coordinates.lat, stm.address.coordinates.lon);
            this.addMarker(positions, stm.name, stm);
        })
    }
    
    addMarker(position, name: string, stm: StoresMap): void {
        let marker = new google.maps.Marker({
          position: position,
          title: name ,//tooltip,
          animation: google.maps.Animation.DROP,
          icon: MARKER_ARROW
        } 
        );
    
        marker.setMap(this.map);
        this.addInfoWindowToMarker(marker, stm);
    }
    
    addInfoWindowToMarker(marker, stm: StoresMap): void {
        const infoWindowContent = '<ion-chip id="content" style="--color: #694dcf; --background: black; font-weight: bold;">' + 
                                    marker.title +
                                  '</ion-chip>'
       
        const infoWindow = new google.maps.InfoWindow({
          content: infoWindowContent
        });
    
        // infoWindow.open(this.map, marker);
    
        marker.addListener('click', () => {
          // this.closeOtherInfo();
          // infoWindow.open(this.map, marker);
          this.InforObj[0] = stm;
          this.storeModal(stm);
        });

        google.maps.event.addListener(infoWindow,'click', () => {

            debugger;
        })
    
    }

    closeOtherInfo(): void {
        if (this.InforObj.length > 0) {
            this.InforObj[0].set("marker", null);
            this.InforObj[0].close();
            this.InforObj.length = 0;
        }
    }

    // closeInfoWindow(): void {
    //     this.infoWindow.close();
    //   }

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

    close() {
        this.modalCtrl.dismiss();
    }

    storeModal(storeMap: StoresMap): void {
      this.modalCtrl.create({
        component: StoreMapComponent,
        componentProps: {
          storeMap: storeMap
        },
        cssClass: "store-deal-modal",
      })
      .then((modalEl: HTMLIonModalElement) => {
        modalEl.present();
      });
    }

    back(): void {
      let animations: NavigationOptions = {
        animation: leavingAnimation,
      }
  
      this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations);
    }

    ngOnDestroy(): void {
        
    }
  }
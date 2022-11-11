import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { StoresMap } from '../../models/StoresMap.model';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../animation';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { TabsEnum } from '../../models/enums.model';


@Component({
    selector: 'app-store-map',
    templateUrl: './store-map.component.html',
    styleUrls: ['./store-map.component.scss'],
  })
  export class StoreMapComponent implements OnInit {

    @Input() storeMap: StoresMap;

    constructor(
        private modalCtrl: ModalController,
        private navCtrl: NavController,
        private route: ActivatedRoute,
        private geolocation: Geolocation,
        private launchNavigator: LaunchNavigator,
        
    ) {}

    ngOnInit(): void {
        
    }

    navigateToStore(): void {
        this.close();
        let animations: NavigationOptions = {
            animation: enter_leavingAnimation,        
            queryParams: {
                fromTab: TabsEnum.STORES
            }
        }
        this.navCtrl.navigateRoot(['/', 'home', 'tabs', 'stores-tab', 'store', this.storeMap.id], animations);
    }

    navigateToStoreByMap(): void {
        this.geolocation.getCurrentPosition().then((resp) => {
      
          // this is the position of the user
          const latitude = resp.coords.latitude;
          const longitude = resp.coords.longitude;
    
    
          let options: LaunchNavigatorOptions = {
            start: [ latitude, longitude],
            app: this.launchNavigator.APP.GOOGLE_MAPS
          };
          
          // this is the position of the store
          this.launchNavigator.navigate([this.storeMap.address.coordinates.lat, this.storeMap.address.coordinates.lon], options)
            .then(
              success => console.log('Launched navigator'),
              error => console.log('Error launching navigator', error)
            );
    
    
        }).catch((error) => {
          console.log('Error getting location', error);
        });
      }

    close(): void {
        this.modalCtrl.dismiss();
    }

  }
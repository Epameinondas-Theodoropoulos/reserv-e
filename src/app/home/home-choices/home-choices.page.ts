import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { LocationService } from 'src/app/shared/services/location.service';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-home-choices',
  templateUrl: './home-choices.page.html',
  styleUrls: ['./home-choices.page.scss'],
})
export class HomeChoicesPage implements OnInit {

  perioxi: string = 'Αθήνα';
  open: boolean;
  @ViewChild('clubs') clubs;
  @ViewChild('mpouzoukia') mpouzoukia;
  @ViewChild('rakadika') rakadika;
  clubsimg = '../../assets/img/clubs/club-image.jpg';
  mpouzoukiaimg = '../../assets/img/clubs/mpouzoukia.jpg';
  rakadikaimg = '../../assets/img/clubs/rakadika.jpg';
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
    // private iontab: IonTabs
    
  ) {

  }


  ngOnInit() {
    this.open = false;
    // this.locationService.getCurrentCoordinates(); // Pairnei tis sintetagmenes kai thn perioxi pou einai kapoios
    this.locationService.address.subscribe(perioxi => {
      // latitude: 37.422017
      // longitude: -122.0840703
      // countryCode: "US"
      // countryName: "United States"
      // postalCode: "94043"
      // administrativeArea: "California"
      // subAdministrativeArea: "Santa Clara County"
      // locality: "Mountain View"
      // subLocality: ""
      // thoroughfare: "Amphitheatre Parkway"
      // subThoroughfare: "1600"
      // areasOfInterest: Array(1)
      //   0: "1600"

      // latitude: 38.0270498
      // longitude: 23.6974923
      // countryCode: "GR"
      // countryName: "Greece"
      // postalCode: "131 21"
      // administrativeArea: ""
      // subAdministrativeArea: ""
      // locality: "Ilion"
      // subLocality: ""
      // thoroughfare: "Thivon"
      // subThoroughfare: "457"
      // areasOfInterest: Array(1)
      //   0: "457"  

      // latitude: 38.042057199999995
      // longitude: 23.6849554
      // countryCode: "GR"
      // countryName: "Greece"
      // postalCode: "132 31"
      // administrativeArea: ""
      // subAdministrativeArea: ""
      // locality: "Petroupoli"
      // subLocality: ""
      // thoroughfare: "25is Martiou"
      // subThoroughfare: "87"
      // areasOfInterest: Array(1)
      //   0: "87" 

      debugger;
      this.perioxi = perioxi;
      // this.storage.set('map_perioxi', this.perioxi);
      // this.addre = addr;
      // this.address = Object.keys(addr);
    })
   
  }

  ngAfterViewInit() {
    this.renderer.setAttribute(this.clubs.el, 'style', 'background-image: url('+ this.clubsimg +')')
    this.renderer.setAttribute(this.mpouzoukia.el, 'style', 'background-image: url('+ this.mpouzoukiaimg +')')
    this.renderer.setAttribute(this.rakadika.el, 'style', 'background-image: url('+ this.rakadikaimg +')')
    console.log(this.mpouzoukia.el)
  
  }

  navigateHome(storeType: string) {
    // let navigationExtras: NavigationExtras = {
    //   state: {
    //   }
    // };
    // this.router.navigate(['/home'], navigationExtras)
    // storeTypeIdEnum[storeType]
    if(storeType === 'clubs') {
      this.storage.set('storeType', StoreTypeIdEnum[storeType]);
    }
    
    // this.storage.set('map_perioxi', this.perioxi) // pros to paron to exw edw gia na douleuei
    let navigationOptions: NavigationOptions = {
      state: {
      }
    };
    this.navCtrl.navigateForward('/listing/tabs/stores-tab', navigationOptions);
  }
}

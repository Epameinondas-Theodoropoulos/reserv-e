import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import { ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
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
    debugger;
    // this.locationService.getCurrentCoordinates(); // Pairnei tis sintetagmenes kai thn perioxi pou einai kapoios
    this.locationService.address.subscribe(perioxi => {

      if(perioxi) {
        this.perioxi = perioxi;
      }
      debugger;
      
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
    debugger;
    if(this.perioxi !== ErrorCodes.NO_PLACE_FOUND) {
      // if(storeType === 'clubs') {
      //   this.storage.set('storeType', StoreTypeIdEnum[storeType]);
      // } else if('mpouzoukia') {
      //   this.storage.set('storeType', StoreTypeIdEnum[storeType]);
      // }
      this.storage.set('storeType', StoreTypeIdEnum[storeType]);
      // this.storage.set('map_perioxi', this.perioxi) // pros to paron to exw edw gia na douleuei
      let navigationOptions: NavigationOptions = {
        state: {
        }
      };
      this.navCtrl.navigateForward('/listing/tabs/stores-tab', navigationOptions);
    } else {
      this.alertCtrl.create({
        header: 'Ooυπς',
        message: ' Δεν εντοπίστηκε σε ποιά περιοχή είστε',
        buttons: [
          {
            text: 'ΟΚ',
            handler: () => {
              debugger;
              // const options: NavigationOptions = {
              //   replaceUrl: true
              // }
              // this.navCtrl.navigateRoot('home', options);
            }
          }
          
        ],
  
      }).then((alertEl: HTMLIonAlertElement) => {
          alertEl.present();
      })
    }

  }
}

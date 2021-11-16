import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ModalController, IonRouterOutlet, NavController, ActionSheetController, MenuController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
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
  logo = '../../assets/img/reserve.jpg';

  constructor(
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
    private menuCtrl: MenuController,
    // private iontab: IonTabs
    
  ) {

  }


  ngOnInit() {
    this.open = false;
    // this.locationService.getCurrentCoordinates();
    this.locationService.address.subscribe(perioxi => {

      if(perioxi) {
        this.perioxi = perioxi;
      }
      
      this.storage.set('map_perioxi', this.perioxi);

    })
    
   
  }

  ionViewWillEnter(): void {
    console.log("Home Choices will enter");  
 
  }

  ionViewDidEnter() {
    this.menuCtrl.enable(true, 'm1'); 

  }


  ngAfterViewInit() {
    this.renderer.setAttribute(this.clubs.el, 'style', 'background-image: url('+ this.clubsimg +')')
    this.renderer.setAttribute(this.mpouzoukia.el, 'style', 'background-image: url('+ this.mpouzoukiaimg +')')
    this.renderer.setAttribute(this.rakadika.el, 'style', 'background-image: url('+ this.rakadikaimg +')')
    console.log(this.mpouzoukia.el)
  
  }

  navigateHome(storeType: string) {
    if(this.perioxi !== ErrorCodes.NO_PLACE_FOUND) {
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
}

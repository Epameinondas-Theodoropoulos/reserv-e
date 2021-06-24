import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReservationsService } from '../reservations.service';
import { LoadingController, NavController } from '@ionic/angular';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
})
export class ReservationPage implements OnInit {

  isLoading;
  reservation: Reservations
  baseUrl: string;
  timeDiff: number;
  wishDate: Date;
  @ViewChild("toolbar") toolbar;
  
  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private reservationsService: ReservationsService,
    private errorService: ErrorService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService
  ) { }

  ngOnInit() {
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    this.isLoading = true;
    
    if (this.router.getCurrentNavigation().extras.state) {
      let dat = new Date(Date.now());
      const currentNavigation = this.router.getCurrentNavigation();
      this.reservation = currentNavigation.extras.state.reservation;
      this.wishDate = new Date(this.reservation.wishDate);
      let test = new Date('2021-06-20')

      console.log(dat)
      let diff: any = dat.getTime() - this.wishDate.getTime() ;
      this.timeDiff = Math.floor(diff / 1000 / 60 / 60);



      this.isLoading = false;
      debugger;
    }
  }

  ionViewWillEnter() {
    if(this.reservation.companyBannerId === 10) {
      this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+ '../../../assets/img/rakadika/ilisia1.jpg'+")");
    } else {
      this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation.companyBannerId)+")");
    }
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  editReservation() {
    let animations: NavigationOptions;
    this.storage.set('reservationId', this.reservation.id).then(() => {
      // if(this.router.url.includes('listing')) {
      //   console.log(this.activatedRoute.children)
      //   // this.activatedRoute.parent.url.subscribe(resp => {
      //   //   console.log(resp)
      //   //   debugger;
      //   // })
      //   this.activatedRoute.root.url.subscribe(resp => {
      //     console.log(resp)
      //     debugger;
      //   })
        
      //   animations = {
      //     animation: enter_leavingAnimation,
      //     fragment: 'reservation-page-listing',
      //     relativeTo: this.activatedRoute
      //    }
      //    this.navCtrl.navigateBack(['/', 'listing', 'tabs', 'stores-tab', 'store', this.reservation.companyId , 'store-step2'], animations);
      // }
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation,
        // fragment: this.router.url.includes('listing') ? 'reservation-page-listing' : 'reservation-page-home',
        relativeTo: this.activatedRoute
       }
       
       debugger;

      // this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', this.reservation.companyId , 'store-step2'], animations);
      // this.navCtrl.navigateForward('listing/tabs/stores-tab/store/' + this.reservation.companyId + '/store-step2', animations);
      // this.navCtrl.navigateForward(['../../../../../../stores-tab/store/1/store-step2'], animations); //douleuei
      this.navCtrl.navigateForward(['editStore/'+ this.reservation.companyId +'/store-step2'], animations); 
      // this.router.navigate(['../../../../../../stores-tab/store/1'], {relativeTo: this.activatedRoute})
      // this.router.navigateByUrl([])
    })

  }

  cancelReservation() {
    this.reservationsService.cancelReservation(this.reservation.id).subscribe(resp => {

    }, 
    error => {
      this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης')
    })
  }

  goRatings() {
    // mono otan exoyn perasei 6 ores apo thn wra kratisis
    if(this.timeDiff > 6) {
      
    }
  }

}

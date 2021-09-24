import { AnimationBuilder } from '@angular/animations';
import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRange, IonRouterOutlet, LoadingController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { map, mergeMap, switchMap } from 'rxjs/operators';
// import { StorePage } from 'src/app/listing/stores-tab/store/store.page';
import { enter_leavingAnimation, enter_leavingAnimationSamePage } from 'src/app/shared/animation';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { PointsService } from './points.service';

@Component({
  selector: 'app-points',
  templateUrl: './points.page.html',
  styleUrls: ['./points.page.scss'],
})
export class PointsPage implements OnInit, OnDestroy {

  baseUrl: string;
  points: number;
  loading: boolean;
  reservations: any[];
  fromTab: string;
  storeType: number;
  pointsOffers: any;
  subs: Subscription[] = [];

  constructor(
    private router: Router,
    private pointsService: PointsService,
    private storesService: StoresService,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private navCtrl: NavController,
    private storageService: StorageService,
    private renderer: Renderer2,
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.loading = true;
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';

    this.subs.push(
      this.pointsService.allPoints
      .pipe(
        switchMap(allPoints => {
          return this.pointsService.reservations.pipe(
            map(reservations => { 

              const pointsOffers = {
                points: allPoints,
                pointsInfo: [
                    {
                        pointElement: 300,
                        description: 'Πρώτη κράτηση'
                    },
                    {
                        pointElement: 200,
                        description: 'Επόμενες κρατήσεις'
                    },
                    {
                        pointElement: 20,
                        description: 'Κριτική'
                    },
                ]
              }
              
              return {reservations, pointsOffers}
            })
          )
        })
      ).subscribe((results: {reservations: any, pointsOffers: any}) => {

        this.reservations = results.reservations;
        this.pointsOffers = results.pointsOffers;
        this.loading = false;
        this.loadingCtrl.dismiss();
      })

    );

  }

  ionViewWillEnter() {
    this.storageService.get('storeType').then(storeType => {
      this.storeType = storeType;
    })
    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.subs.push(this.pointsService.fetchPoints().subscribe(points => this.points = points));
      this.subs.push(this.pointsService.fetchReservations().subscribe());
      // this.subs.push(this.pointsService.fetchPointsOffers(true).subscribe());
      // this.subs.push(this.pointsService.fetchPointsOffersR(true).subscribe());
      this.subs.push(this.pointsService.fetchAllPointsOffers(true).subscribe());
    })

  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  goToStore(reservation: any) {
    // let test  = this.renderer.selectRootElement('ion-router-outlet#main-content.menu-content.menu-content-overlay.hydrated')
    // let testEnter  = this.renderer.selectRootElement('app-listing')
    let test2 = this.routerOutlet.nativeEl;
    let test3 = document.querySelector('app-listing.ion-page');
    let test4 = document.querySelector('ion-router-outlet#main-content.menu-content.menu-content-overlay.hydrated');
    let animations: NavigationOptions;
    this.fromTab = 'points';

    animations = {
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromTab: this.fromTab
      }
    }

    // this.storageService.set('storeType')
    this.navCtrl.navigateForward(['../store/'+reservation.companyId], animations)
    .then(resp => {

    })

  }

  toggleDetailsPoints(title: string) {
    let text;

    this.modalCtrl.create({
      component: DetailsModalPage,
      componentProps: {
        title: title,
        text: 'test',
        from: 'points',
        pointsOffers: this.pointsOffers
      }
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
    });
  }

  ngOnDestroy() {
    debugger;
    this.subs.forEach(sub => sub.unsubscribe());
  }

}





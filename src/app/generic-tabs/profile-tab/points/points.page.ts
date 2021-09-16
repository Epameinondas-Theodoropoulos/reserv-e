import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonRange, LoadingController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { map, mergeMap, switchMap } from 'rxjs/operators';
import { enter_leavingAnimation } from 'src/app/shared/animation';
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
    private storageService: StorageService
  ) { }

  ngOnInit() {
    this.loading = true;
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';

    this.subs.push(this.pointsService.pointsOffers.pipe(
        mergeMap((mapPoints: any[]) => {
          return this.pointsService.pointsOffersR.pipe(
            mergeMap(mapPopintsR => {
              return this.pointsService.reservations.pipe(
                map(reservations => { 
                  debugger;
                  const pointsOffers = {
                    points: mapPoints.concat(mapPopintsR),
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
        )
        })
      )
    .subscribe((results: {reservations: any, pointsOffers: any}) => {
      debugger;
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
      this.pointsService.fetchPoints().subscribe(points => this.points = points);
      this.pointsService.fetchReservations().subscribe();
      this.pointsService.fetchPointsOffers(true).subscribe();
      this.pointsService.fetchPointsOffersR(true).subscribe();
    })

  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  goToStore(reservation: any) {
    let animations: NavigationOptions;
    this.fromTab = 'points';
    if(this.fromTab) {
      debugger;
      animations = { 
        queryParams: {
          tab: this.fromTab,
          fromTabUrl: this.baseUrl
        },
        animation: enter_leavingAnimation
        // animationDirection: "forward",
        // animated: true
      }
    } else {
      animations = {
        animation: enter_leavingAnimation
      }
    }

    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', reservation.companyId], animations);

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





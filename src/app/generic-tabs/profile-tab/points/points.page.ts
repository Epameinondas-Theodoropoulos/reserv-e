import { AnimationBuilder } from '@angular/animations';
import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRange, IonRouterOutlet, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { map, mergeMap, switchMap } from 'rxjs/operators';
import { enter_leavingAnimation, enter_leavingAnimationSamePage, leavingAnimation } from 'src/app/shared/animation';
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

  points: number;
  loading: boolean;
  reservations: any[];
  fromTab: string;
  fromPage: string;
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
    private route: ActivatedRoute,
    private menuCtrl: MenuController
  ) { }

  ngOnInit() {
    this.loading = true;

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
                        pointElement: 250,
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
    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.subs.push(this.pointsService.fetchPoints().subscribe(points => this.points = points));
      this.subs.push(this.pointsService.fetchReservations().subscribe());
      this.subs.push(this.pointsService.fetchAllPointsOffers(true).subscribe());
    });
    this.menuCtrl.enable(false, 'm1');

  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  goToStore(reservation: any) {
    
    this.fromPage = 'points';
    this.fromTab = 'profile-tab';
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromPage: this.fromPage,
        fromTab: this.fromTab
      }
    };

    

    this.navCtrl.navigateForward(['../store/'+reservation.companyId], animations);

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

  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

  ngOnDestroy() {
    
    this.subs.forEach(sub => sub.unsubscribe());
  }

}





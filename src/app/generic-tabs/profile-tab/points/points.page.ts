import { AnimationBuilder } from '@angular/animations';
import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonRange, IonRouterOutlet, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { of, Subscription } from 'rxjs';
import { map, mergeMap, switchMap, take } from 'rxjs/operators';
import { enter_leavingAnimation, enter_leavingAnimationSamePage, leavingAnimation } from 'src/app/shared/animation';
import { StoreTypeIdEnum, TabsEnum } from 'src/app/shared/models/enums.model';
import { PointsOffers } from 'src/app/shared/models/PointsOffers.model';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { SelectedSeatsInfo } from 'src/app/shared/models/SeatsInfo.model';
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
  reservations: Reservations[] = [];
  fromTab: string;
  fromPage: string;
  storeType: StoreTypeIdEnum;
  pointsOffers: PointsOffers;
  subs: Subscription[] = [];
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private pointsService: PointsService,
    private storesService: StoresService,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private menuCtrl: MenuController
  ) { }

  ngOnInit(): void {
    this.loading = true;
    this.loadingCtrl.create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.subs.push(this.pointsService.fetchPoints().subscribe(points => this.points = points));

      this.subs.push(this.pointsService.reservationsAllPoints.subscribe(resp => {
        if(resp && resp.reservations && resp.pointsOffers) {
          this.reservations = resp.reservations;
          this.pointsOffers = resp.pointsOffers;
          this.loading = false;
        }
        this.loadingCtrl.dismiss();
      }));
    });
  }

  ionViewWillEnter(): void {
    this.menuCtrl.enable(false, 'm1');
  }

  getIcon(attachmentId: number): string {
    return this.storesService.getIcon(attachmentId);
  }

  goToStore(reservation: Reservations): void {
    this.fromPage = 'points';
    this.fromTab = TabsEnum.PROFILE;
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromPage: this.fromPage,
        fromTab: this.fromTab
      }
    };

    this.navCtrl.navigateForward(['../store/'+reservation.storeId], animations);
  }

  toggleDetailsPoints(title: string): void {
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

  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/home/tabs/profile-tab', animations);
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }

}





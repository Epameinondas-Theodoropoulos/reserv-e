import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { StoreStep3PagePresenter } from 'src/app/shared/presenters/store-step3.presenter';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoreStep3Service } from '../../../../shared/services/store-step3.service';
import { LogariasmosService } from '../../logariasmos/logariasmos.service';
import { Geolocation } from '@ionic-native/geolocation/ngx';

@Component({
  selector: 'app-store-step3',
  templateUrl: './store-step3.page.html',
  styleUrls: ['./store-step3.page.scss'],
})
export class StoreStep3Page implements OnInit, OnDestroy {

  storeId: string;
  reservationForm: FormGroup
  fromPage: string;

  get isLoading() {
    return this.presenter.isLoading;
  }

  get preReservationDetails() {
    return this.presenter.preReservationDetails;
  }

  get points() {
    return this.presenter.points;
  }  
  
  get details() {
    return this.presenter.details;
  }  
  
  get userPoints() {
    return this.presenter.userPoints;
  }  
  
  get openDetails() {
    return this.presenter.openDetails;
  }

  get userProfilePhone() {
    return this.presenter.userProfilePhone;
  }

  get phoneValidation() {
    return this.presenter.phoneValidation;
  }

  get fullname () {
    return this.reservationForm.get('fullname');
  }

  get phone() {
    return this.reservationForm.get('phone');
  }

  get couponcode() {
    return this.reservationForm.get('couponcode');
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navCtrl: NavController,
    private storage: StorageService,
    private fb: FormBuilder,
    private modalCtrl: ModalController,
    private storeStep3Service: StoreStep3Service,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController, 
    private logariasmosService: LogariasmosService,
    private presenter: StoreStep3PagePresenter,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator,
  ) { 
  }

  ngOnInit() {
    this.route.queryParams.subscribe(queryParams => {
      this.fromPage = queryParams.fromPage;
    });

    this.route.paramMap.subscribe({
      next: (paramMap) => {
        if (!paramMap.has("storeId")) {
          const animations: NavigationOptions = { 
            animation: leavingAnimation,
            queryParamsHandling: 'preserve'
          }
          this.navCtrl.navigateBack("/home/tabs/profile-tab", animations);
          return;
        }
        this.storeId = paramMap.get("storeId");
        this.presenter.init(this.menuCtrl);
      }
    });
  }

  ionViewWillEnter() {
    this.reservationForm = this.presenter.initForm(this.fb);
    this.presenter.initInformationsStep3(this.storage, this.router, this.navCtrl, this.loadingCtrl, this.storeStep3Service, this.reservationForm);
  }

  back() {
    this.presenter.back(this.storage, this.router, this.navCtrl);
  }

  toggleDetailsReservation(title: string) {
    this.presenter.toggleDetailsReservation(title, this.modalCtrl);
  }


  sendSms() {
    this.presenter.sendSms(this.phone, this.logariasmosService, this.modalCtrl);
  }

  completeReservation() {
    this.presenter.completeReservation('profile-tab', this.reservationForm, this.router, this.navCtrl, 0);
  }

  navigateToStore() {
    this.presenter.navigateToStore(this.geolocation, this.launchNavigator);
  }

  ngOnDestroy() {
  }


}



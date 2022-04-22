import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { IonSegment, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { StoreStep3PagePresenter } from './store-step3.presenter';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoreStep3Service } from '../../../shared/services/store-step3.service';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { LogariasmosService } from 'src/app/generic-tabs/profile-tab/logariasmos/logariasmos.service';
import { CountdownComponent, CountdownConfig, CountdownEvent, CountdownStatus } from 'ngx-countdown';
import { ChargeEnum } from '../../models/enums.model';

@Component({
  selector: 'app-store-step3',
  templateUrl: './store-step3.page.html',
  styleUrls: ['./store-step3.page.scss'],
})
export class StoreStep3Page implements OnInit, OnDestroy {

  @ViewChild('cd', { static: false }) private countdown: CountdownComponent;
  @ViewChild(IonSegment) ionsegment: IonSegment;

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
    return this.presenter.fullname;
  }

  get phone() {
    return this.presenter.phone;
  }

  get couponcode() {
    return this.presenter.couponcode;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  get floorPlanChoicesEnum() {
    return this.presenter.floorPlanChoicesEnum;
  }

  get selectedSeats() {
    return this.presenter.selectedSeats;
  }

  get reservationForm() {
    return this.presenter.reservationForm;
  }

  get url() {
    return this.presenter.url;
  }

  get config() {
    return this.presenter.config;
  }

  get reservationId() {
    return this.presenter.reservationId;
  }

  get enableCountdown() {
    return this.presenter.enableCountdown;
  }

  get barSelectedSeats() {
    return this.presenter.barSelectedSeats;
  }

  get wishDate() {
    return this.presenter.wishDate;
  }

  get comment() {
    return this.presenter.comment;
  }

  // get selectedSegment() {
  //   return this.presenter.selectedSegment;
  // }

  // set selectedSegment(selectedSegment) {
  //   this.presenter.selectedSegment = selectedSegment;
  // }

  get chargeEnum() {
    return this.presenter.chargeEnum;
  }

  constructor(
    private route: ActivatedRoute,
    private presenter: StoreStep3PagePresenter
  ) { 
  }

  ngOnInit(): void {

    this.presenter.init(this.route);
  }

  ionViewWillEnter(): void {
    this.presenter.initForm(this.ionsegment);
    this.presenter.initInformationsStep3(this.countdown);
  }

  back(): void {
    this.presenter.back();
  }

  toggleDetailsReservation(title: string): void {
    this.presenter.toggleDetailsReservation(title);
  }

  sendSms(): void {
    this.presenter.sendSms();
  }

  completeReservation(): void {
    if (this.url.includes('profile-tab')) {
      this.presenter.completeReservation('profile-tab', 0, this.route);
    } else if (this.url.includes('reservations-tab')) {
      this.presenter.completeReservation('reservations-tab', this.reservationId, this.route);
    } else if (this.url.includes('stores-tab')) {
      this.presenter.completeReservation('stores-tab', 0, this.route);
    } else if (this.url.includes('notifications-tab')) {
      this.presenter.completeReservation('notifications-tab', 0, this.route);
    }
  }

  navigateToStore(): void {
    this.presenter.navigateToStore();
  }

  ngOnDestroy(): void {
    this.presenter.onDestroy();
  }

  countdownEvent(event: CountdownEvent): void {
    this.presenter.countdownEvent(event);
  }

  // changeSegment(): void {
  //   this.presenter.changeSegment(this.ionsegment.value);
  // }

}



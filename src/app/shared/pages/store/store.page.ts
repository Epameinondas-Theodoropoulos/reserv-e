import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { Deals } from '../../../shared/models/deals.model';
import { Days } from '../../models/Days.model';
import { ScheduleEvent } from '../../models/ListingSchedule.model';
import { StorePagePresenter } from './store-page.presenter';

@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
})
export class StorePage implements OnInit {

  get isLoading() {
    return this.presenter.isLoading;
  }

  get storeListingDetails() {
    return this.presenter.storeListingDetails;
  }

  get averageRatings() {
    return this.presenter.averageRatings;
  }

  get storesRating() {
    return this.presenter.storesRating;
  }

  get slideOpts() {
    return this.presenter.slideOpts;
  }

  get favouriteflag() {
    return this.presenter.favouriteflag;
  }

  get storeType() {
    return this.presenter.storeType;
  }

  get currentHeaderHeight() {
    return this.presenter.currentHeaderHeight;
  }

  get findDay() {
    return this.presenter.findDay;
  }

  get originalHeaderHeight() {
    return this.presenter.originalHeaderHeight;
  }

  get parties_livesBooleanArr() {
    return this.presenter.parties_livesBooleanArr;
  }

  get showTitle() {
    return this.presenter.showTitle;
  }

  get fromTab() {
    return this.presenter.fromTab;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  get alreadyReservation() {
    return this.presenter.alreadyReservation;
  }

  @ViewChild("header") header;
  @ViewChild("toolbar") toolbar;
  @ViewChild("headerTitle") headerTitle;
  @ViewChild("nameItem") nameItem;
  @ViewChild(IonContent) content: IonContent;

  constructor(    
    private route: ActivatedRoute,
    private presenter: StorePagePresenter,
    private renderer2: Renderer2
    ) { }

  ngOnInit(): void {
    this.presenter.init(this.route);
  }

  ionViewWillEnter(): void {
    this.presenter.menu();
    this.presenter.willEnter(this.header, this.content, this.toolbar, this.nameItem, this.renderer2);
  }

  logScrollStart(event): void {
    
  }

  logScrolling(event): void {
    this.presenter.logScrolling(event, this.content, this.toolbar, this.header, this.headerTitle, this.nameItem, this.renderer2);
  }

  logScrollEnd(event): void {
  }

  // scrolling(): void {
  //   this.presenter.scrolling(this.header, this.content, this.toolbar, this.nameItem,  this.renderer2);
  // }

  ionViewDidEnter(): void {

  }

  favourite(): void {
    this.presenter.favourite();
  }

  goInfo(): void {
    this.presenter.goInfo(this.route);
  }

  goReviews(): void {
    this.presenter.goReviews(this.route);
  }

  navigateToStore(): void {
    this.presenter.navigateToStore();
  }

  showDeal(deals: Deals[], day: Date): void {
    this.presenter.showDeal(deals, day);
  }

  reservationNow(): void {
    this.presenter.reservationNow(this.route);
  }

  // checkDay(scheduleDay: Date): Days {
  //   return this.presenter.checkDay(scheduleDay);
  // }

  back(): void {
    this.presenter.back();
  }

  getIcon(attachmentId: number): string {
    return this.presenter.getIcon(attachmentId);
  }

  goMenuAndTour(goto: string): void {
    this.presenter.goMenuAndTour(goto, this.route);
  }

  showPartyLive(event: ScheduleEvent): void {
    this.presenter.showPartyLive(event)
  }

}
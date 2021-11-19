// import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { IonContent, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
// import { Days, StoresService } from 'src/app/shared/services/stores.service';
// import { StorageService } from 'src/app/shared/services/storage.service';
// import { Deals } from 'src/app/shared/models/deals.model';
// import { StoreTabService } from '../../stores-tab/store-tab.service';
// import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
// import { Geolocation } from '@ionic-native/geolocation/ngx';
// import { StorePagePresenter } from 'src/app/shared/pages/store/store-page.presenter';
// @Component({
//   selector: 'app-store',
//   templateUrl: './store.page.html',
//   styleUrls: ['./store.page.scss'],
// })
// export class StorePage implements OnInit {

//   get isLoading() {
//     return this.presenter.isLoading;
//   }

//   get storeListingDetails() {
//     return this.presenter.storeListingDetails;
//   }

//   get averageRatings() {
//     return this.presenter.averageRatings;
//   }

//   get storesRating() {
//     return this.presenter.storesRating;
//   }

//   get slideOpts() {
//     return this.presenter.slideOpts;
//   }

//   get favouriteflag() {
//     return this.presenter.favouriteflag;
//   }

//   get storeType() {
//     return this.presenter.storeType;
//   }

//   get currentHeaderHeight() {
//     return this.presenter.currentHeaderHeight;
//   }

//   get findDay() {
//     return this.presenter.findDay;
//   }

//   get originalHeaderHeight() {
//     return this.presenter.originalHeaderHeight;
//   }

//   get parties_livesBooleanArr() {
//     return this.presenter.parties_livesBooleanArr;
//   }

//   get showTitle() {
//     return this.presenter.showTitle;
//   }

//   @ViewChild("header") header;
//   @ViewChild("toolbar") toolbar;
//   @ViewChild("headerTitle") headerTitle;
//   @ViewChild(IonContent) content: IonContent;

//   constructor(    
//     private route: ActivatedRoute,
//     private presenter: StorePagePresenter,
//     private renderer2: Renderer2
//     ) { }

//   ngOnInit(): void {
//     debugger;
//     this.presenter.init(this.route);
//   }

//   ionViewWillEnter(): void {
//     this.presenter.menu();
//     this.presenter.willEnter(this.header, this.content, this.toolbar, this.renderer2);
//   }

//   logScrollStart(event): void {
    
//   }

//   logScrolling(event): void {
//     this.presenter.logScrolling(event, this.content, this.toolbar, this.header, this.headerTitle, this.renderer2);
//   }

//   logScrollEnd(event): void {
//   }

//   scrolling(): void {
//     this.presenter.scrolling(this.header, this.content, this.toolbar, this.renderer2);
//   }

//   ionViewDidEnter(): void {

//   }

//   favourite(): void {
//     this.presenter.favourite();
//   }

//   goInfo(): void {
//     this.presenter.goInfo(this.route);
//   }

//   goReviews(): void {
//     this.presenter.goReviews(this.route);
//   }

//   navigateToStore(): void {
//     this.presenter.navigateToStore();
//   }

//   kleiseXana(): void {

//   }

//   showDeal(deals: Deals[], eventName:string, hasEvent: boolean): void {
//     this.presenter.showDeal(deals, eventName, hasEvent);
//   }

//   reservationNow(): void {
//     this.presenter.reservationNow(this.route);
//   }

//   checkDay(scheduleDay): Days {
//     return this.presenter.checkDay(scheduleDay);
//   }

//   back(): void {
//     this.presenter.back();
//   }

//   getIcon(attachmentId: number): string {
//     return this.presenter.getIcon(attachmentId);
//   }

// }
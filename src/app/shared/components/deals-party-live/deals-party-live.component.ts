import { Component, Input, OnInit } from '@angular/core';
import { FloorPlanChoicesEnum, StoreTypeIdEnum, TabsEnum } from '../../models/enums.model';
import { CalendarEvent, MonthViewDay } from "calendar-utils";
import { DealModal } from '../../models/DealModal.model';
import { DealModalPage } from '../../pages/deal-modal/deal-modal.page';
import { ModalController, NavController, } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { enter_leavingAnimation } from '../../animation';
import { EventModalPage } from '../../pages/event-modal/event-modal.page';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Days } from '../../models/Days.model';
import { ListingStore } from '../../models/ListingStore.model';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-deals-party-live',
  templateUrl: './deals-party-live.component.html',
  styleUrls: ['./deals-party-live.component.scss'],
})
export class DealsPartyLiveComponent implements OnInit {

  @Input() storeType: StoreTypeIdEnum;
  @Input() reservationDay: MonthViewDay<any>;
  @Input() fromTab: TabsEnum;
  @Input() days: Days[];
  @Input() selectedEvent: CalendarEvent<any>;
  @Input() store: ListingStore;
  @Input() selectedSegment: FloorPlanChoicesEnum;
  @Input() barPlacesEnumArr: string[];
  @Input() storeId: string;
  @Input() reservationId: number;
  @Input() fromPage: string;
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private modalCtrl: ModalController,
    private route: ActivatedRoute,
    private router: Router,
    private storage: StorageService,
    private navCtrl: NavController
  ) { }

  ngOnInit() {}

  enableEvents(id: string): boolean {
    if(id === "deal") {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'deal')) || !this.reservationDay?.inMonth;
    } else if(id === 'party') {
      return !(!!this.reservationDay?.events?.find(e => e.id === 'party')) || !this.reservationDay?.inMonth;
    }
  }

  eventClicked(id: string): void {
    if (id === "deal") {
      this.selectedEvent = this.reservationDay.events.find(e => e.id === 'deal');
      // const eventDay = this.selectedEvent.start.getDay();
      const eventDay = this.selectedEvent.start.getDate();
      const schedule = this.store.weeklySchedule.find(
        (storeSchedule) => storeSchedule.day.getDate() === eventDay
      );
      // const findDay = this.days.find((day) => day.id === eventDay);

      this.modalCtrl
        .create({
          component: DealModalPage,
          componentProps: {
            deals: schedule.deals,
            storeType: this.store.storeType,
            findDay: this.selectedEvent.start,
            open: true,
          },
          cssClass: "store-deal-modal",
        })
        .then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
          modalEl.onWillDismiss().then((data) => {
            if (data.data.open) {
              let deal: DealModal = {
                dealId: data.data.deal.id,
                // findDay: this.selectedEvent.start,
                name: this.store.name,
                address: this.store.address,
                date: new Date(this.selectedEvent.start),
                storeType: this.store.storeType,
                participationPoints: this.store.participationPoints,
                floorPlanEnabled: this.store.floorPlanEnabled,
                peopleEnabled: this.store.peopleEnabled
              };

              if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
                deal.barDealInfo = {
                  barPlacesEnumArr: this.barPlacesEnumArr,
                  barSeatsInfo: this.store.barSeats.barSeatsInfo,
                }
              }

              this.storage.set("dealModal", deal).then((resp) => {
                const animations: NavigationOptions = {
                  animation: enter_leavingAnimation,
                  relativeTo: this.route,
                  queryParamsHandling: "preserve",
                };
                const url = this.router.url.replace(
                  "store-step2",
                  "store-step-deals"
                );

                this.selectedSegment = FloorPlanChoicesEnum.SEAT;

                if(this.fromTab === TabsEnum.STORES) {
                    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', this.storeId, 'store-step-deals'], animations);
                } else if(this.fromTab === TabsEnum.PROFILE) {
                    this.navCtrl.navigateForward(['/', 'home', 'tabs', 'profile-tab', this.fromPage, 'store', this.storeId, 'store-step-deals'], animations);
                } else if(this.fromTab === TabsEnum.RESERVATIONS) {
                  this.navCtrl.navigateForward(
                      [
                        "/",
                        "home",
                        "tabs",
                        "reservations-tab",
                        "reservation",
                        this.reservationId,
                        "editStore",
                        this.store.id,
                        "store-step-deals",
                      ],
                      animations
                    );
                } else if(this.fromTab === TabsEnum.NOTIFICATIONS) {
                  this.navCtrl.navigateForward(['/', 'home', 'tabs', 'notifications-tab', 'store', this.storeId, 'store-step-deals'], animations);
                }

              });
            } else {
              this.selectedEvent = null;
            }
          });
        });
    } else if(id === 'party') {
      this.selectedEvent = this.reservationDay.events.find(e => e.id === 'party');
      // const eventDay = this.selectedEvent.start.getDay();
      const eventDay = this.selectedEvent.start.getDate();
      const schedule = this.store.weeklySchedule.find(
        (storeSchedule) => storeSchedule.day.getDate() === eventDay
      );
      // const findDay = this.days.find((day) => day.id === eventDay);

      this.modalCtrl
        .create({
          component: EventModalPage,
          componentProps: {
            storeType: this.store.storeType,
            open: true,
            event: schedule.event,
            findDay: this.selectedEvent.start,
          },
          cssClass: "store-deal-modal",
        })
        .then((modalEl: HTMLIonModalElement) => {
          modalEl.present();
        });
    }
  }

}

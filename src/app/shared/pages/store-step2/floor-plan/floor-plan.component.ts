import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { ActionSheetButton, ActionSheetController } from '@ionic/angular';
import { BehaviorSubject, Subject, Subscription } from 'rxjs';
import { FloorPlanChoicesEnum, StoreTypeIdEnum, TabsEnum } from 'src/app/shared/models/enums.model';
import { SeatInfoDetails, SeatsInfo, SelectedSeatsInfo } from 'src/app/shared/models/SeatsInfo.model';
import { MonthViewDay } from "calendar-utils";
import { StoreStep2Service } from 'src/app/shared/services/store-step2.service';
import { GREY_COLOR, LOGO_ANAVAILABLE, LOGO_IMAGE } from 'src/app/shared/services/Files.service';
import { FloorPlanInfo, ReservedSeatsInfo } from 'src/app/shared/models/FloorPlanInfo.model';
import { ListingStore, Seats } from 'src/app/shared/models/ListingStore.model';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';

@Component({
  selector: 'app-floor-plan',
  templateUrl: './floor-plan.component.html',
  styleUrls: ['./floor-plan.component.scss'],
})
export class FloorPlanComponent implements OnInit, OnDestroy, AfterViewInit {

  @Input() storeType: StoreTypeIdEnum;
  @Input() selectedSegment: FloorPlanChoicesEnum = FloorPlanChoicesEnum.SEAT;
  @Input() selectedSeats: SelectedSeatsInfo[] = [];
  @Input() planLoading: boolean = false;
  @Input() reservationDay$: BehaviorSubject<MonthViewDay>;
  @Input() _floorPlan: BehaviorSubject<string>;
  @Input() refresh: Subject<any>;
  @Input() store: ListingStore;
  @Input() fromTab: string;
  @Input() userId: number;
  @Input() _fetchStorePlanInfoSubject: Subject<ListingSchedule>;
  @Output() selectedSeatsEvent = new EventEmitter<SelectedSeatsInfo[]>();
  @Output() availabilityLoadingEvent = new EventEmitter<boolean>();
  @Output() planLoadingEvent = new EventEmitter<boolean>();
  @Output() plus_minus_clickedEvent = new EventEmitter<boolean>();
  @Output() triggerScrollToBottomEvent = new EventEmitter<boolean>();
  @ViewChild('floorPlanContainer') floorPlanContainer: ElementRef;
  storeSchedule: ListingSchedule;
  reservationDay: MonthViewDay = null;
  subs: Subscription[] = [];
  reservedSeatsInfo: ReservedSeatsInfo[];
  storeTypeIdEnum = StoreTypeIdEnum;
  userImage: string;
  first: boolean;
  floorPlan: { // To geniko floorPlan pou tha exei gia to evomadiaio programma
    maxSeats: number;
    plan: string;
    seats: Seats;
  } 

  constructor(
    private rendered: Renderer2,
    private actionSheetController: ActionSheetController,
    private storeStep2Service: StoreStep2Service
  ) { }

  ngOnInit() {
    this.first = true;


    this.subs.push(this.storeStep2Service.getImage().subscribe(userImage => {
      this.userImage = userImage;
    }));

    this.reservationDay$.subscribe(reservationDay => {
      if(this.fromTab !== TabsEnum.RESERVATIONS && this.first) {
        this.reservationDay = null;
        this.first = false;
      } else {
        this.reservationDay = reservationDay;
      }
      
    })

    this.subs.push(this._fetchStorePlanInfoSubject.subscribe(storeSchedule => {
      this.storeSchedule = storeSchedule;
      console.log('------> Floor Plan Reservation Day:  ',this.reservationDay);
      this.fetchStorePlanInfo();
    }));
  }

  ngAfterViewInit(): void {
    // Take the default Floor Plan because the user has not selected any day yet.
    this.subs.push(this._floorPlan.subscribe(floorPlan => {
      if(floorPlan) {
        if(this.floorPlanContainer) {
          this.floorPlanContainer.nativeElement.innerHTML = floorPlan;
        }
      }
    }));
  }
  
  fetchStorePlanInfo(): void {
    this.planLoading = true;
    this.planLoadingEvent.next(this.planLoading);
    this.availabilityLoadingEvent.next(true);
    this.subs.push(this.storeStep2Service.fetchStorePlanInfo(this.reservationDay.date, this.store.id).subscribe((floorPlanInfo: FloorPlanInfo) => {
      const plan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan.plan : this.store.floorPlan.plan;
      this.floorPlan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan : this.store.floorPlan;
      this.floorPlanContainer.nativeElement.innerHTML = plan;
      this.reservedSeatsInfo = floorPlanInfo.reservedSeatsInfo;
      // Fill the seats in svg with the reserved seats
      this.reservedSeatsInfo.forEach(rs => {
        if(!rs.isAvailable) {
          if(rs.image === null) {
            if(document.querySelector('#'+rs.id+' image')) {
              this.rendered.setAttribute(document.querySelector('#'+rs.id+' image'), 'href', GREY_COLOR);
            }
          } else if(rs.image){
            if(document.querySelector('#'+rs.id+' image')) {
              this.rendered.setAttribute(document.querySelector('#'+rs.id+' image'), 'href', rs.image);
            }
          }
        } else {
          // keep the selected seat with the current user image
          if(document.querySelector('#'+rs.id+' image')) {
            const floorSeat: SeatsInfo = this.floorPlan.seats?.seatsInfo.find(se => se.id === rs.id);
            const haveAlreadyPickedSeatAndShowItMineAfterRefresh: SelectedSeatsInfo = this.selectedSeats.find(si => si.id === floorSeat.id);
            if(haveAlreadyPickedSeatAndShowItMineAfterRefresh) {
              this.rendered.setAttribute(document.querySelector('#'+floorSeat.id+' image'), 'href', this.userImage);
            }
          }
        }
      });
      this.listenSeats();

      if(this.reservationDay) {
        this.plus_minus_clickedEvent.next(true);
      }
      this.planLoading = false;
      this.planLoadingEvent.next(this.planLoading);
      this.refresh.next();
    }));
  }
  
  listenSeats(): void {
    for( let i = 1; i <= this.floorPlan.seats?.seatsNumber; i++) {
      this.rendered.listen(document.getElementById('g'+i), 'click', (resp) => {
        if(!this.planLoading) {
          this.clickedSeat(i);
        }
      });
    }
  }

  clickedSeat(i: number): void {
    const reservedSeatInfo: ReservedSeatsInfo = this.reservedSeatsInfo.find(s => s.id === 'g'+i);
    if(this.reservationDay && reservedSeatInfo.isAvailable) {
      this.planLoading = true;
      this.planLoadingEvent.next(this.planLoading);

      // xana kane klisi na deis an isxyei i thesi oti einai diathesimi
      this.subs.push(this.storeStep2Service.fetchStorePlanInfo(this.reservationDay.date, this.store.id).subscribe((floorPlanInfo: FloorPlanInfo) => {
        const plan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan.plan : this.store.floorPlan.plan;
        this.floorPlan = this.storeSchedule?.specialFloorPlan ? this.storeSchedule?.specialFloorPlan : this.store.floorPlan;
        this.floorPlanContainer.nativeElement.innerHTML = plan;
        this.reservedSeatsInfo = floorPlanInfo.reservedSeatsInfo;

        // Fill the seats in svg with the reserved seats
        this.reservedSeatsInfo.forEach(rs => {
          if(!rs.isAvailable) {
            if(rs.image === null) {
              if(document.querySelector('#'+rs.id+' image')) {
                this.rendered.setAttribute(document.querySelector('#'+rs.id+' image'), 'href', GREY_COLOR);
              }
            } else if(rs.image) {
              if(document.querySelector('#'+rs.id+' image')) {
                this.rendered.setAttribute(document.querySelector('#'+rs.id+' image'), 'href', rs.image);
                const haveAlreadyPickedSeatButNowIsAnvailiable: SelectedSeatsInfo = this.selectedSeats.find(se => se.id === rs.id);
                if(haveAlreadyPickedSeatButNowIsAnvailiable) {
                  this.removeSeatDetail(haveAlreadyPickedSeatButNowIsAnvailiable, true);
                }
              }
            } 
          } else {
            // keep the selected seat with the current user image
            if(document.querySelector('#'+rs.id+' image')) {
              const floorSeat: SeatsInfo = this.floorPlan.seats?.seatsInfo.find(se => se.id === rs.id);
              const haveAlreadyPickedSeatAndShowItMineAfterRefresh: SelectedSeatsInfo = this.selectedSeats.find(si => si.id === floorSeat.id);
              if(haveAlreadyPickedSeatAndShowItMineAfterRefresh) {
                this.rendered.setAttribute(document.querySelector('#'+floorSeat.id+' image'), 'href', this.userImage);
              }
            }
          }
        });

        this.listenSeats();

        let tempSeat: SeatsInfo = this.floorPlan.seats?.seatsInfo.find(s => s.id === 'g'+i);

        const reservedSeatInfoNew: ReservedSeatsInfo = this.reservedSeatsInfo.find(s => s.id === 'g'+i);
  
        const haveAlreadyPickedSeat: SelectedSeatsInfo  = this.selectedSeats.find(s => s.id === tempSeat.id);
       
        if(this.floorPlan.maxSeats > this.selectedSeats.length) {
          if(reservedSeatInfoNew.isAvailable && !haveAlreadyPickedSeat && tempSeat) {
            this.presentActionSheet(tempSeat);
          } else if(!reservedSeatInfoNew.isAvailable && !haveAlreadyPickedSeat && this.fromTab === TabsEnum.RESERVATIONS && reservedSeatInfoNew.userId === this.userId) {
            this.presentActionSheet(tempSeat);
          } else {
            //if The seat is already taken then initialize it again with null
            tempSeat = null;
          }
        } else {
          tempSeat = null;
          this.storeStep2Service.maxSeatsToast(this.floorPlan.maxSeats);
        } 

        this.planLoading = false;
        this.planLoadingEvent.next(this.planLoading);
      }));
    }
  }

  async presentActionSheet(tempSeat: SeatsInfo): Promise<void> {
    const actionSheet = await this.actionSheetController.create({
      header: 'Θέσεις',
      cssClass: 'seats-action-sheet',
      buttons: this.seatsInfoDetails(tempSeat)
    });
    await actionSheet.present();

    const { role, data } = await actionSheet.onDidDismiss();
  }

  seatsInfoDetails(tempSeat: SeatsInfo): ActionSheetButton[] {
    let actionSheetSeatsInfo: ActionSheetButton[] = [];
    tempSeat.seatInfoDetails.forEach((s: SeatInfoDetails) => {
      let actionText: string;
      const text = s.minPeople !== s.maxPeople ? 
        (s.minPrice > 0 ? 
          s.minPeople + '-' + s.maxPeople + ' άτομα με ελάχιστη κατανάλωση ' + s.minPrice + '€' : 
          s.minPeople + '-' + s.maxPeople + ' άτομα χωρίς ελάχιστη κατανάλωση'
        ) : 
        (s.minPrice > 0 ? 
          s.maxPeople + ' άτομα με ελάχιστη κατανάλωση ' + s.minPrice + '€' : 
          s.maxPeople + ' άτομα χωρίς ελάχιστη κατανάλωση'
        );
      
      let barText: string;
      if(this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.CLUBS_BARS) {
        barText = s.seatName + ': ';
      }

      actionText = barText ? barText + text : text;
      
      let info: ActionSheetButton = {
        text: actionText,
        icon: 'accessibility-sharp',
        data: 'Data value',
        handler: () => {
          this.selectedSeats.push({
            id: tempSeat.id,
            infoId: s.infoId,
            ...s
          });
          this.rendered.setAttribute(document.querySelector('#'+tempSeat.id+' image'), 'href', this.userImage);

          console.log('Seat reserved: ', this.selectedSeats);
          this.selectedSeatsEvent.next(this.selectedSeats);
          this.triggerScrollToBottomEvent.next(true);
        }
      }
      actionSheetSeatsInfo.push(info);
    });
    const closeButton: ActionSheetButton = {
        text: 'Ακύρωση',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          console.log('Cancel clicked');
        }
    }
    actionSheetSeatsInfo.push(closeButton);
    return actionSheetSeatsInfo;
  }

  removeSeat(selectedSeat: SelectedSeatsInfo): void {
    this.removeSeatDetail(selectedSeat, false);
  }

  removeSeatDetail(selectedSeat: SelectedSeatsInfo, alreadyTaken: boolean): void {
    const index = this.selectedSeats.indexOf(selectedSeat);
    if(index > -1) {
      this.selectedSeats.splice(index, 1);
      if(!alreadyTaken) {
        this.rendered.setAttribute(document.querySelector('#'+selectedSeat.id+' image'), 'href', LOGO_ANAVAILABLE);
      }
      this.selectedSeatsEvent.next(this.selectedSeats);
    }
  }

  ngOnDestroy(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

}

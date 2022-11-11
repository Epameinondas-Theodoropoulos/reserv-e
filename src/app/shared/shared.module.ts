import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalCitiesPageModule } from './pages/modal-perioxes/modal-cities.module';
import { StoresComponent } from './components/stores/stores.component';
import { ApplicationHttpClient } from './services/base-data.service';
import { DealModalPageModule } from './pages/deal-modal/deal-modal.module';
import { RatingComponent } from './components/rating/rating.component';

import { FaIconComponent, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DetailsModalPageModule } from './pages/details/details-modal.module';
import { PassowordStrengthBarComponent } from './components/password-strength-bar/password-strength-bar.component';
import { StarsAveragePipe } from './pipes/stars-average.pipe';
import { InfoPageModule } from './pages/info/info.module';
import { ConfirmPhoneModalPageModule } from './pages/confirm-phone-modal/confirm-phone-modal.module';
import { FilterTimePipe } from './pipes/filterTime.pipe';
import { ReservationDetailComponent } from './components/reservation-detail/reservation-detail.component';
import { EventModalPageModule } from './pages/event-modal/event-modal.module';
import { UserReviewComponent } from './components/user-review/user-review.component';
import { DealsPartyLiveComponent } from './components/deals-party-live/deals-party-live.component';
import { ReviewReservationUserDetailComponent } from './components/review-reservation-user-detail/review-reservation-user-detail.component';
import { LocalizedMonthDatePipe } from './pipes/LocalizedMonthDatePipe';
import { OnlyTestUsersComponent } from './components/only-test-users/only-test-users.component';
import { LocalizedDealDayDetailDatePipe } from './pipes/LocalizedDealDayDetailDate.pipe';
import { LocalizedOnlyDayPipe } from './pipes/localized-only-day.pipe';
import { LocalizedShortTimePipe } from './pipes/localized-short-time.pipe';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { TranslateModule } from '@ngx-translate/core';
import { StoreMapComponent } from './components/store-map/store-map.component';

@NgModule({
  declarations: [
    ModalBaseComponent, 
    StoresComponent, 
    RatingComponent,
    PassowordStrengthBarComponent,
    StarsAveragePipe,
    FilterTimePipe,
    ReservationDetailComponent,
    UserReviewComponent,
    DealsPartyLiveComponent,
    ReviewReservationUserDetailComponent,
    LocalizedMonthDatePipe,
    OnlyTestUsersComponent,
    LocalizedDealDayDetailDatePipe,
    LocalizedOnlyDayPipe,
    LocalizedShortTimePipe,
    StoreMapComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    ModalCitiesPageModule,
    DealModalPageModule,
    FontAwesomeModule,
    DetailsModalPageModule,
    ConfirmPhoneModalPageModule,
    EventModalPageModule,
    ScrollingModule,
    TranslateModule
    // InfoPageModule
  ],
  exports: [
    ModalBaseComponent,
    StoresComponent,
    RatingComponent,
    PassowordStrengthBarComponent,
    StarsAveragePipe,
    FaIconComponent,
    FilterTimePipe,
    ReservationDetailComponent,
    UserReviewComponent,
    DealsPartyLiveComponent,
    ReviewReservationUserDetailComponent,
    LocalizedMonthDatePipe,
    LocalizedDealDayDetailDatePipe,
    LocalizedOnlyDayPipe,
    LocalizedShortTimePipe,
    TranslateModule,
    StoreMapComponent
  ],
  providers: []
})
export class SharedModule { }

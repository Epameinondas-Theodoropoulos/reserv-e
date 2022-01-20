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
import { CalendarComponent } from './components/calendar/calendar.component';
import { FilterTimePipe } from './pipes/filterTime.pipe';

@NgModule({
  declarations: [
    ModalBaseComponent, 
    StoresComponent, 
    RatingComponent,
    PassowordStrengthBarComponent,
    StarsAveragePipe,
    CalendarComponent,
    FilterTimePipe
  ],
  imports: [
    CommonModule,
    IonicModule,
    ModalCitiesPageModule,
    DealModalPageModule,
    FontAwesomeModule,
    DetailsModalPageModule,
    ConfirmPhoneModalPageModule
    // InfoPageModule
  ],
  exports: [ModalBaseComponent, StoresComponent, RatingComponent, PassowordStrengthBarComponent, StarsAveragePipe, CalendarComponent, FaIconComponent, FilterTimePipe],
  providers: []
})
export class SharedModule { }

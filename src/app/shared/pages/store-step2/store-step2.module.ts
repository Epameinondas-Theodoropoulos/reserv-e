import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep2PageRoutingModule } from './store-step2-routing.module';

import { StoreStep2Page } from './store-step2.page';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';


import { StoreStep2Service } from 'src/app/shared/services/store-step2.service';
import { StoreStep2Presenter } from 'src/app/shared/pages/store-step2/store-step2.presenter';
import { FocusHideDirective } from './test.directive';
import { FilterTimePipe } from '../../pipes/filterTime.pipe';
import { SharedModule } from '../../shared.module';
import { CalendarComponent } from '../../components/calendar/calendar.component';
import { FloorPlanComponent } from './floor-plan/floor-plan.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    // FontAwesomeModule,
    StoreStep2PageRoutingModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
    SharedModule
  ],
  declarations: [StoreStep2Page, FocusHideDirective, CalendarComponent, FloorPlanComponent],
  providers: [StoreStep2Service, StoreStep2Presenter]
})
export class StoreStep2PageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStepDealsPageRoutingModule } from './store-step-deals-routing.module';

import { StoreStepDealsPage } from './store-step-deals.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { StoreStepDealsService } from 'src/app/shared/services/store-step-deals.service';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StoreStepDealsPageRoutingModule,
    FontAwesomeModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
  ],
  declarations: [StoreStepDealsPage],
  providers: [StoreStepDealsService]
})
export class StoreStepDealsPageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep2PageRoutingModule } from './store-step2-routing.module';

import { StoreStep2Page } from './store-step2.page';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

import { FocusHideDirective } from './test.directive';
import { StoreStep2Service } from 'src/app/shared/services/store-step2.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FontAwesomeModule,
    StoreStep2PageRoutingModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
  ],
  declarations: [StoreStep2Page, FocusHideDirective],
  providers: [StoreStep2Service]
})
export class StoreStep2PageModule {}

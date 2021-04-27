import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep2PageRoutingModule } from './store-step2-routing.module';

import { StoreStep2Page } from './store-step2.page';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { StoreStep2Service } from './store-step2.service';


import { LOCALE_ID } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from 'src/app/app.module';


// platformBrowserDynamic().bootstrapModule(AppModule, {
//   providers: [{provide: LOCALE_ID, useValue: 'el-GR' }]
// });

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FontAwesomeModule,
    StoreStep2PageRoutingModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
  ],
  declarations: [StoreStep2Page],
  providers: [StoreStep2Service]
})
export class StoreStep2PageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FinalPageRoutingModule } from './final-routing.module';

import { FinalPage } from './final.page';
import { Calendar } from '@ionic-native/calendar/ngx';
import { FinalService } from 'src/app/shared/services/final.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FinalPageRoutingModule
  ],
  declarations: [FinalPage],
  providers: [
    FinalService,
    Calendar
  ]
})
export class FinalPageModule {}

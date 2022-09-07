import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FinalPageRoutingModule } from './final-routing.module';

import { FinalPage } from './final.page';
import { FinalService } from '../../services/final.service';
import { Calendar } from '@ionic-native/calendar/ngx';
import { FinalPresenter } from './final.page.presenter';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    FinalPageRoutingModule,
  ],
  declarations: [FinalPage],
  providers: [
    FinalService,
    Calendar,
    FinalPresenter
  ]
})
export class FinalPageModule {}

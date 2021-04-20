import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep2PageRoutingModule } from './store-step2-routing.module';

import { StoreStep2Page } from './store-step2.page';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FontAwesomeModule,
    StoreStep2PageRoutingModule
  ],
  declarations: [StoreStep2Page]
})
export class StoreStep2PageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HomeChoicesPageRoutingModule } from './home-choices-routing.module';

import { HomeChoicesPage } from './home-choices.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomeChoicesPageRoutingModule
  ],
  declarations: [HomeChoicesPage]
})
export class HomeChoicesPageModule {}

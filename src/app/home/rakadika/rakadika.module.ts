import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RakadikaPageRoutingModule } from './rakadika-routing.module';

import { RakadikaPage } from './rakadika.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RakadikaPageRoutingModule
  ],
  declarations: [RakadikaPage]
})
export class RakadikaPageModule {}

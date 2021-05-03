import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FiltersModalPage } from './filters-modal.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { ApplicationHttpClient } from 'src/app/shared/services/base-data.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  declarations: [FiltersModalPage],
  providers: [ ]
})
export class FiltersModalPageModule {}

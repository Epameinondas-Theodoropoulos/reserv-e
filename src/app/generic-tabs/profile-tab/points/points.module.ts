import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PointsPageRoutingModule } from './points-routing.module';

import { PointsPage } from './points.page';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { DetailsModalPageModule } from 'src/app/shared/pages/details/details-modal.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PointsPageRoutingModule,
    SharedModule,
  ],
  declarations: [PointsPage],
  entryComponents: [DetailsModalPage]
})
export class PointsPageModule {}

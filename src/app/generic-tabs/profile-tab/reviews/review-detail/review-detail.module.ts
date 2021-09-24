import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReviewDetailPageRoutingModule } from './review-detail-routing.module';

import { ReviewDetailPage } from './review-detail.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReviewsService } from '../reviews.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReviewDetailPageRoutingModule,
    SharedModule
  ],
  declarations: [ReviewDetailPage],
  providers: [ReviewsService]
})
export class ReviewDetailPageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReviewsPageRoutingModule } from './reviews-routing.module';

import { ReviewsPage } from './reviews.page';
import { ReviewsService } from './reviews.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReviewComponent } from './review/review.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReviewsPageRoutingModule,
    SharedModule
  ],
  declarations: [ReviewsPage, ReviewComponent],
  providers: [ReviewsService]
})
export class ReviewsPageModule {}

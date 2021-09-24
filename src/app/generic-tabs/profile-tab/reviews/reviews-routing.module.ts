import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReviewsPage } from './reviews.page';

const routes: Routes = [
  {
    path: '',
    component: ReviewsPage
  },
  {
    path: 'review-detail/:id',
    loadChildren: () => import('./review-detail/review-detail.module').then( m => m.ReviewDetailPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReviewsPageRoutingModule {}

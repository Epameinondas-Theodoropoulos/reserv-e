import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReviewDetailPage } from './review-detail.page';

const routes: Routes = [
  {
    path: '',
    component: ReviewDetailPage
  },
  {
    path: 'store/:storeId',
    loadChildren: () => import('../../store/store.module').then( m => m.StorePageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReviewDetailPageRoutingModule {}

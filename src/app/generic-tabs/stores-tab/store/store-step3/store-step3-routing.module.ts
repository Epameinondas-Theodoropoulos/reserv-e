import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StoreStep3Page } from './store-step3.page';

const routes: Routes = [
  {
    path: '',
    component: StoreStep3Page
  },
  // {
  //   path: 'details',
  //   loadChildren: () => import('../../../../shared/pages/details/details.module').then( m => m.DetailsPageModule)
  // }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StoreStep3PageRoutingModule {}

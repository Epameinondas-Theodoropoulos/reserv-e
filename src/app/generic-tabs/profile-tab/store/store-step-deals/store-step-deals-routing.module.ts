import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StoreStepDealsPage } from './store-step-deals.page';

const routes: Routes = [
  {
    path: '',
    component: StoreStepDealsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StoreStepDealsPageRoutingModule {}

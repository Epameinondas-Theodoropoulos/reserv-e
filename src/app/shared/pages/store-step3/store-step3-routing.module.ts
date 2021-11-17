import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StoreStep3Page } from './store-step3.page';

const routes: Routes = [
  {
    path: '',
    component: StoreStep3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StoreStep3PageRoutingModule {}

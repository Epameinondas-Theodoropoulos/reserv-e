import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StoreStep2Page } from './store-step2.page';

const routes: Routes = [
  {
    path: '',
    component: StoreStep2Page,
    
  },
  {
    path: '**',
    redirectTo: 'reservations-tab',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StoreStep2PageRoutingModule {}

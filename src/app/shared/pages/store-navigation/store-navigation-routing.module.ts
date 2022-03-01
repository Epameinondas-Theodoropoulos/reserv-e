import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StoreNavigationPage } from './store-navigation.page';

const routes: Routes = [
  {
    path: '',
    component: StoreNavigationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StoreNavigationPageRoutingModule {}

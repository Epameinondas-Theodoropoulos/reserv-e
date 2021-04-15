import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeChoicesPage } from './home-choices.page';

const routes: Routes = [
  {
    path: '',
    component: HomeChoicesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeChoicesPageRoutingModule {}

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RakadikaPage } from './rakadika.page';

const routes: Routes = [
  {
    path: '',
    component: RakadikaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RakadikaPageRoutingModule {}

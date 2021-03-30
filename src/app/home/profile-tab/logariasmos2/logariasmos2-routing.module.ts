import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Logariasmos2Page } from './logariasmos2.page';

const routes: Routes = [
  {
    path: '',
    component: Logariasmos2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Logariasmos2PageRoutingModule {}

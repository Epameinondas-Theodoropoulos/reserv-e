import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LogariasmosPage } from './logariasmos.page';

const routes: Routes = [
  {
    path: '',
    component: LogariasmosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LogariasmosPageRoutingModule {}

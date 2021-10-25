import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfirmPasswordUuidPage } from './confirm-password-uuid.page';

const routes: Routes = [
  {
    path: '',
    component: ConfirmPasswordUuidPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConfirmPasswordUuidPageRoutingModule {}

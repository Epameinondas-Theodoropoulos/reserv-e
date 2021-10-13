import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LogariasmosPage } from './logariasmos.page';

const routes: Routes = [
  {
    path: '',
    component: LogariasmosPage
  },
  {
    path: 'change-phone',
    loadChildren: () => import('./change-phone/change-phone.module').then( m => m.ChangePhonePageModule)
  },  {
    path: 'confirm-phone',
    loadChildren: () => import('./confirm-phone/confirm-phone.module').then( m => m.ConfirmPhonePageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LogariasmosPageRoutingModule {}

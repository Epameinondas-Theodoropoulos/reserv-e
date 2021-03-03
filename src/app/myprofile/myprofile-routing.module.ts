import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyprofilePage } from './myprofile.page';

const routes: Routes = [
  {
    path: '',
    component: MyprofilePage
  },  {
    path: 'logariasmos2',
    loadChildren: () => import('./logariasmos2/logariasmos2.module').then( m => m.Logariasmos2PageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyprofilePageRoutingModule {}

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PointsPage } from './points.page';

const routes: Routes = [
  {
    path: '',
    component: PointsPage
  },
  {
    path: 'store/:storeId',
    loadChildren: () => import('../store/store.module').then( m => m.StorePageModule)
  },
  {
    path: '',
    redirectTo: '/profile-tab',
    pathMatch: 'full'
  }, 
  {
    path: '**',
    redirectTo: '/profile-tab',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PointsPageRoutingModule {}

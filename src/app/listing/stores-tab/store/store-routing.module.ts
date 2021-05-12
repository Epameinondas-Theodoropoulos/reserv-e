import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
// import { AuthGuard } from 'src/app/auth-modal/auth.guard';
import { StoreStep2Guard } from './store-step2/store-step2.guard';

import { StorePage } from './store.page';

const routes: Routes = [
  {
    path: '',
    component: StorePage,
  },
  {
    path: 'store-step2',
    loadChildren: () => import('./store-step2/store-step2.module').then( m => m.StoreStep2PageModule),
    // canLoad: [AuthGuard]
    canLoad: [StoreStep2Guard]
  },
  {
    path: '**',
    redirectTo: 'stores-tab',
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StorePageRoutingModule {}

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConfirmationGuard } from '../../../shared/guards/confirmation.guard';
import { StoreStepDealsGuard } from '../../../shared/guards/store-step-deals.guard';
// import { AuthGuard } from 'src/app/auth-modal/auth.guard';
import { StoreStep2Guard } from '../../../shared/guards/store-step2.guard';
import { StoreStep3Guard } from '../../../shared/guards/store-step3.guard';

import { StorePage } from './store.page';
import { FinalGuard } from 'src/app/shared/guards/final.guard';

const routes: Routes = [
  {
    path: '',
    component: StorePage,
  },
  {
    path: 'store-step2',
    
    loadChildren: () => import('./store-step2/store-step2.module').then( m => m.StoreStep2PageModule),
    // canLoad: [AuthGuard]
    canActivate: [StoreStep2Guard],
    // runGuardsAndResolvers: 'always'
  },
  {
    path: 'store-step-deals',
    loadChildren: () => import('./store-step-deals/store-step-deals.module').then( m => m.StoreStepDealsPageModule),
    canActivate: [StoreStepDealsGuard]
  },
  {
    path: 'store-step3',
    loadChildren: () => import('./store-step3/store-step3.module').then( m => m.StoreStep3PageModule),
    canActivate: [StoreStep3Guard],
    // runGuardsAndResolvers: 'always'
  },
  {
    path: 'confirmation',
    loadChildren: () => import('./confirmation/confirmation.module').then( m => m.ConfirmationPageModule),
    // canActivate: [ConfirmationGuard],
  },
  {
    path: 'final',
    loadChildren: () => import('../../../shared/pages/final/final.module').then( m => m.FinalPageModule),
    canActivate: [FinalGuard]
  },
  {
    path: 'info',
    loadChildren: () => import('../../../shared/pages/info/info.module').then( m => m.InfoPageModule)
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

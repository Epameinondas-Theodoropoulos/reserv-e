import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { StoreStepDealsGuard } from '../../../shared/guards/store-step-deals.guard';
import { StoreStep2Guard } from '../../../shared/guards/store-step2.guard';
import { StoreStep3Guard } from '../../../shared/guards/store-step3.guard';
import { StorePage } from '../../../shared/pages/store/store.page';
import { FinalGuard } from 'src/app/shared/guards/final.guard';
// import { StorePage } from './store.page';

const routes: Routes = [
  {
    path: '',
    component: StorePage,
  },
  {
    path: 'store-step2',
    loadChildren: () => import('../../../shared/pages/store-step2/store-step2.module').then( m => m.StoreStep2PageModule),
    canActivate: [StoreStep2Guard],
    runGuardsAndResolvers: 'always'
  },
  {
    path: 'store-step-deals',
    loadChildren: () => import('../../../shared/pages/store-step-deals/store-step-deals.module').then( m => m.StoreStepDealsPageModule),
    canActivate: [StoreStepDealsGuard]
  },
  {
    path: 'store-step3',
    loadChildren: () => import('../../../shared/pages/store-step3/store-step3.module').then( m => m.StoreStep3PageModule),
    canActivate: [StoreStep3Guard],
    runGuardsAndResolvers: 'always'
  },
  {
    path: 'confirmation',
    loadChildren: () => import('../../../shared/pages/confirmation/confirmation.module').then( m => m.ConfirmationPageModule),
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
    path: 'store-navigation',
    loadChildren: () => import('../../../shared/pages/store-navigation/store-navigation.module').then( m => m.StoreNavigationPageModule)
  },
  {
    path: '**',
    redirectTo: 'stores-tab',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StorePageRoutingModule {}

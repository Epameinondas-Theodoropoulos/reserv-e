import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { StoreStep2Guard } from 'src/app/listing/stores-tab/store/store-step2/store-step2.guard';
import { StoreStep3Guard } from 'src/app/listing/stores-tab/store/store-step3/store-step3.guard';
import { FinalGuard } from 'src/app/shared/guards/final.guard';
import { StoreStepDealsGuard } from 'src/app/shared/guards/store-step-deals.guard';

import { ReservationPage } from './reservation.page';

const routes: Routes = [
  {
    path: '',
    component: ReservationPage
  },
  {
    path: 'editStore/:storeId/store-step2',
    
    loadChildren: () => import('./store-step2/store-step2.module').then( m => m.StoreStep2PageModule),
    // canLoad: [AuthGuard]
    canActivate: [StoreStep2Guard],
    // runGuardsAndResolvers: 'always'
  },
  {
    path: 'editStore/:storeId/store-step-deals',
    loadChildren: () => import('./store-step-deals/store-step-deals.module').then( m => m.StoreStepDealsPageModule),
    canActivate: [StoreStepDealsGuard]
  },
  {
    path: 'editStore/:storeId/store-step3',
    loadChildren: () => import('./store-step3/store-step3.module').then( m => m.StoreStep3PageModule),
    canActivate: [StoreStep3Guard],
    // runGuardsAndResolvers: 'always'
  },
  {
    path: 'editStore/:storeId/confirmation',
    loadChildren: () => import('./confirmation/confirmation.module').then( m => m.ConfirmationPageModule),
    // canActivate: [ConfirmationGuard],
  },
  {
    path: 'editStore/:storeId/final',
    loadChildren: () => import('../../../shared/pages/final/final.module').then( m => m.FinalPageModule),
    canActivate: [FinalGuard]
  },
  {
    path: 'review',
    loadChildren: () => import('./review/review.module').then( m => m.ReviewPageModule)
  },
  {
    path: '**',
    redirectTo: 'reservations-tab',
    pathMatch: 'full'
  }
  // {
  //   path: '**',
  //   redirectTo: 'tabs/reservations-tab',
  //   pathMatch: 'full'
  // }, 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReservationPageRoutingModule {}

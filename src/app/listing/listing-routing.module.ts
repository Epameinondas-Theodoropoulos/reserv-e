import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
// import { AuthGuard } from '../auth-modal/auth.guard';
import { ProfileTabGuard } from '../generic-tabs/profile-tab/profile-tab.guard';
import { ReservationsTabGuard } from '../generic-tabs/reservations-tab/reservations-tab.guard';

import { ListingPage } from './listing.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: ListingPage,
    children: [
      {
        path: "stores-tab",
        loadChildren: () => import('./stores-tab/stores-tab.module').then( m => m.StoresTabPageModule),
        // canLoad: [AuthGuard]
      },
      {
        path: "reservations-tab",
        loadChildren: () => import('../generic-tabs/reservations-tab/reservations-tab.module').then( m => m.ReservationsTabPageModule),
        canActivate: [ReservationsTabGuard]
      },
      {
        path: "profile-tab",
        loadChildren: () => import('../generic-tabs/profile-tab/profile-tab.module').then( m => m.ProfileTabPageModule),
        canActivate: [ProfileTabGuard]
      },
      {
        path: "notifications-tab",
        loadChildren: () => import('../generic-tabs/notifications-tab/notifications-tab.module').then( m => m.NotificationsTabPageModule)
      },
      {
        path: '',
        redirectTo: 'tabs/stores-tab',
        pathMatch: 'full'
      }, 
      {
        path: '**',
        redirectTo: 'tabs/stores-tab',
        pathMatch: 'full'
      }
    ]
  },
  //gia na fygei to tab me ton tropo pou to exoume twra
  // {
  //   path: 'stores-tab/store/:storeId',
  //   loadChildren: () => import('./stores-tab/store/store.module').then( m => m.StorePageModule)
  // },
  {
    path: '',
    redirectTo: 'tabs/stores-tab',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'tabs/stores-tab'
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListingPageRoutingModule {}

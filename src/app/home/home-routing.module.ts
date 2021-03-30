import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: HomePage,
    children: [
      {
        path: "stores-tab",
        loadChildren: () => import('./stores-tab/stores-tab.module').then( m => m.StoresTabPageModule)
      },
      {
        path: "reservations-tab",
        loadChildren: () => import('./reservations-tab/reservations-tab.module').then( m => m.ReservationsTabPageModule)
      },
      {
        path: "profile-tab",
        loadChildren: () => import('./profile-tab/profile-tab.module').then( m => m.ProfileTabPageModule)
      },
      {
        path: "notifications-tab",
        loadChildren: () => import('./notifications-tab/notifications-tab.module').then( m => m.NotificationsTabPageModule)
      },
      {
        path: '',
        redirectTo: '/home/tabs/stores-tab',
        pathMatch: 'full'
      }, 
      {
        path: '**',
        redirectTo: '/home/tabs/stores-tab',
      }
    ]
  },
  {
    path: '',
    redirectTo: '/home/tabs/stores-tab',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/home/tabs/stores-tab'
  },
  {
    path: 'reservations-tab',
    loadChildren: () => import('./reservations-tab/reservations-tab.module').then( m => m.ReservationsTabPageModule)
  },
  {
    path: 'notifications-tab',
    loadChildren: () => import('./notifications-tab/notifications-tab.module').then( m => m.NotificationsTabPageModule)
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}

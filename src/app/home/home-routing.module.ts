import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotificationsTabGuard } from '../generic-tabs/notifications-tab/notifications-tab.guard';
import { ProfileTabGuard } from '../generic-tabs/profile-tab/profile-tab.guard';
import { ReservationsTabGuard } from '../generic-tabs/reservations-tab/reservations-tab.guard';
import { HomePage } from './home.page';

const routes: Routes = [
  // {
  //   path: '',
  //   component: HomePage,

  // },

  {
    path: 'tabs',
    component: HomePage,
    children: [
      {
        path: 'home-choices',
        loadChildren: () => import('./home-choices/home-choices.module').then( m => m.HomeChoicesPageModule)
      },
      {
        path: "stores-tab",
        loadChildren: () => import('../generic-tabs/stores-tab/stores-tab.module').then( m => m.StoresTabPageModule),
      },
      {
        path: "reservations-tab",
        loadChildren: () => import('../generic-tabs/reservations-tab/reservations-tab.module').then( m => m.ReservationsTabPageModule),
        canLoad: [ReservationsTabGuard],
        runGuardsAndResolvers: 'always'
      },
      {
        path: "profile-tab",
        loadChildren: () => import('../generic-tabs/profile-tab/profile-tab.module').then( m => m.ProfileTabPageModule),
        canLoad: [ProfileTabGuard],
        runGuardsAndResolvers: 'always'
      },
      {
        path: "notifications-tab",
        loadChildren: () => import('../generic-tabs/notifications-tab/notifications-tab.module').then( m => m.NotificationsTabPageModule),
        // canLoad: [NotificationsTabGuard],
        // runGuardsAndResolvers: 'always'
      },
      {
        path: '',
        redirectTo: 'tabs/home-choices',
        pathMatch: 'full'
      }, 
      {
        path: '**',
        redirectTo: 'tabs/home-choices',
        pathMatch: 'full'
      }
    ]
},
{
  path: '',
  redirectTo: 'tabs/home-choices',
  pathMatch: 'full'
}, 
{
  path: '**',
  redirectTo: 'tabs/home-choices',
  pathMatch: 'full'
}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}

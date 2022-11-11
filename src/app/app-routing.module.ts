import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full'},
  { path: 'auth', loadChildren: () => import('./auth/auth.module').then( m => m.AuthPageModule),
    
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canActivate: [AuthGuard],
    // canLoad: [AuthGuard],
    
    runGuardsAndResolvers: 'always'
    //canActivate: [] // mporei na fortwsei to module.
  },
  {
    path: 'privacy',
    loadChildren: () => import('./side-menu/privacy/privacy.module').then( m => m.PrivacyPageModule),
    canLoad: [AuthGuard],
    runGuardsAndResolvers: 'always'
  },
  {
    path: 'about',
    loadChildren: () => import('./side-menu/about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'communication',
    loadChildren: () => import('./side-menu/communication/communication.module').then( m => m.CommunicationPageModule)
  },
  {
    path: 'error-report',
    loadChildren: () => import('./side-menu/error-report/error-report.module').then( m => m.ErrorReportPageModule)
  },
  {
    path: 'all-stores-map',
    loadChildren: () => import('./side-menu/all-stores-map/all-stores-map.module').then( m => m.AllStoresMapModule)
  },

  // {path: '404', component: NotFoundComponent},
  {path: '**', redirectTo: 'home'},
  {
    path: 'store-navigation',
    loadChildren: () => import('./shared/pages/store-navigation/store-navigation.module').then( m => m.StoreNavigationPageModule)
  },






];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, relativeLinkResolution: 'legacy' })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

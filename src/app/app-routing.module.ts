import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuardOld } from './auth/authOld.guard';
import { ConnectivityGuard } from './auth/connectivity.guard';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full'},
  { path: 'auth', loadChildren: () => import('./auth/auth.module').then( m => m.AuthPageModule),
    
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canLoad: [AuthGuardOld],
    runGuardsAndResolvers: 'always'
    //canActivate: [] // mporei na fortwsei to module.
  },
  // {
  //   path: 'listing',
  //   loadChildren: () => import('./listing/listing.module').then( m => m.ListingPageModule),
  //   canLoad: [AuthGuardOld],
  //   // canActivate: [ConnectivityGuard], //vgazei panta false ston ypologisti giati den leitoyrgei to cordova plugin /***Desktop***/
  //   runGuardsAndResolvers: 'always'
  // },



  // {path: '404', component: NotFoundComponent},
  {path: '**', redirectTo: 'home'},






];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

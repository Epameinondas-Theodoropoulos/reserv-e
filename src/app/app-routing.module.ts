import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full'},
  { path: 'auth', loadChildren: () => import('./auth/auth.module').then( m => m.AuthPageModule)},
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'myprofile',
    loadChildren: () => import('./myprofile/myprofile.module').then( m => m.MyprofilePageModule),
    canLoad: [AuthGuard]
    //canActivate: [] // mporei na fortwsei to module. 
  },
  {
    path: "details/:id",
    loadChildren: () =>
      import("./details/details.module").then(m => m.DetailsPageModule)
  },  {
    path: 'calendar',
    loadChildren: () => import('./shared/pages/calendar/calendar.module').then( m => m.CalendarPageModule)
  },





  // {path: '404', component: NotFoundComponent},
  // {path: '**', redirectTo: '/404'}

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

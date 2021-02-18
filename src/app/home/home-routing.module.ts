import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  // {
  //   path: '',
  //   component: HomePage,
  // },
  {
    path: '',
    component: HomePage,
    children: [
      {
        path: 'clubs',
        children: [
          {
            path: '',
            loadChildren: () => import('./clubs/clubs.module').then( m => m.ClubsPageModule)
          }
        ],
      },
      {
        path: 'rakadika',
        children: [
          {
            path: '',
            loadChildren: () => import('./rakadika/rakadika.module').then( m => m.RakadikaPageModule)
          }
        ],
        
      },
    ]
  },
  {
    path: '',
    redirectTo: '/home/clubs',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/home/clubs'
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}

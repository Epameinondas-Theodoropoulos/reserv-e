import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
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
    path: 'search',
    loadChildren: () => import('./search/search.module').then( m => m.SearchPageModule)
    // children: [
    //   {
    //     path: '',
    //     loadChildren: () => import('./search/search.module').then( m => m.SearchPageModule)
    //   }
    // ]
    
  },
  {
    path: '',
    redirectTo: '/home/clubs',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/home/clubs'
  },
  {
    path: 'store',
    loadChildren: () => import('./store/store.module').then( m => m.StorePageModule)
  },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}

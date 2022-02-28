import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProfileTabPage } from './profile-tab.page';
import { SharedModule } from '../../shared/shared.module';
import { RouterModule, Routes } from '@angular/router';
import { DealModalPage } from 'src/app/shared/pages/deal-modal/deal-modal.page';
import { ProfileTabGuard } from './profile-tab.guard';

const routes: Routes = [
  {
    path: '',
    component: ProfileTabPage,
    
  },
  {
    path: 'logariasmos',
    loadChildren: () => import('./logariasmos/logariasmos.module').then( m => m.LogariasmosPageModule),
    canActivate: [ProfileTabGuard]
  },
  {
    path: 'favourites',
    loadChildren: () => import('./favourites/favourites.module').then( m => m.FavouritesPageModule),
    canActivate: [ProfileTabGuard]
  },
  {
    path: 'points',
    loadChildren: () => import('./points/points.module').then( m => m.PointsPageModule),
    canActivate: [ProfileTabGuard]
  },
  {
    path: 'reviews',
    loadChildren: () => import('./reviews/reviews.module').then( m => m.ReviewsPageModule),
    canActivate: [ProfileTabGuard]
  },
  {
    path: '**',
    redirectTo: '/home/tabs/profile-tab'
  }

];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    SharedModule,
  ],
  declarations: [ProfileTabPage ],
  entryComponents: [DealModalPage]
})
export class ProfileTabPageModule {}

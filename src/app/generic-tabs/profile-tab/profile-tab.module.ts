import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

//import { MyprofilePageRoutingModule } from './myprofile-routing.module';

import { ProfileTabPage } from './profile-tab.page';
import { SharedModule } from '../../shared/shared.module';
import { RouterModule, Routes } from '@angular/router';
import { DealModalPage } from 'src/app/shared/pages/deal-modal/deal-modal.page';

const routes: Routes = [
  {
    path: '',
    component: ProfileTabPage,
    
  },
  {
    path: 'logariasmos',
    loadChildren: () => import('./logariasmos2/logariasmos.module').then( m => m.LogariasmosPageModule)
  },
  {
    path: 'favourites',
    loadChildren: () => import('./favourites/favourites.module').then( m => m.FavouritesPageModule)
  },
  {
    path: 'points',
    loadChildren: () => import('./points/points.module').then( m => m.PointsPageModule)
  },
  {
    path: 'reviews',
    loadChildren: () => import('./reviews/reviews.module').then( m => m.ReviewsPageModule)
  },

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

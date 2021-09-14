import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

//import { MyprofilePageRoutingModule } from './myprofile-routing.module';

import { ProfileTabPage } from './profile-tab.page';
import { SharedModule } from '../../shared/shared.module';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: ProfileTabPage,
    
  },
  {
    path: 'logariasmos2',
    loadChildren: () => import('./logariasmos2/logariasmos.module').then( m => m.Logariasmos2PageModule)
  },
  {
    path: 'favourites',
    loadChildren: () => import('./favourites/favourites.module').then( m => m.FavouritesPageModule)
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
  entryComponents:[ ]
})
export class ProfileTabPageModule {}

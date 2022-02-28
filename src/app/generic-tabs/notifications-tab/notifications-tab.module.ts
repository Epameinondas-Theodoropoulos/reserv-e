import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NotificationsTabPage } from './notifications-tab.page';
import { RouterModule, Routes } from '@angular/router';
import { NotificationsTabService } from './notifications-tab.service';

const routes: Routes = [
  {
    path: '',
    component: NotificationsTabPage
  },
  {
    path: 'settings',
    loadChildren: () => import('./settings/settings.module').then( m => m.SettingsPageModule)
  },
  {
    path: 'store/:storeId',
    loadChildren: () => import('./store/store.module').then( m => m.StorePageModule)
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
  ],
  declarations: [NotificationsTabPage],
  providers: [NotificationsTabService]
})
export class NotificationsTabPageModule {}

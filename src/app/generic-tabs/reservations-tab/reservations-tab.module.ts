import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReservationsTabPage } from './reservations-tab.page';
import { RouterModule, Routes } from '@angular/router';
import { ReservationsService } from './reservations.service'


const routes: Routes = [
  {
    path: '',
    component: ReservationsTabPage
  },
  {
    path: 'reservation/:id',
    loadChildren: () => import('./reservation/reservation.module').then( m => m.ReservationPageModule)
  },
  
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
  ],
  declarations: [ReservationsTabPage],
  providers: [ReservationsService]
})
export class ReservationsTabPageModule {}

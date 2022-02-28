import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReservationsTabPage } from './reservations-tab.page';
import { RouterModule, Routes } from '@angular/router';
import { ReservationsService } from './reservations.service'
import { ReservationInfoComponent } from 'src/app/shared/components/reservation-info/reservation-info.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReservationsTabGuard } from './reservations-tab.guard';


const routes: Routes = [
  {
    path: '',
    component: ReservationsTabPage
  },
  {
    path: 'reservation/:id',
    loadChildren: () => import('./reservation/reservation.module').then( m => m.ReservationPageModule),
    canActivate: [ReservationsTabGuard],
  },
  
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FontAwesomeModule,
    RouterModule.forChild(routes),
    SharedModule
  ],
  declarations: [ReservationsTabPage, ReservationInfoComponent],
  providers: [ReservationsService]
})
export class ReservationsTabPageModule {}

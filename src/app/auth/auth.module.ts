import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { AuthPage } from './auth.page';
import { MyprofilePageModule } from '../myprofile/myprofile.module';
import { SharedModule } from '../shared/shared.module';
import { MyprofilePage } from '../myprofile/myprofile.page';
// import { ModalpagePageModule } from './modalpage/modalpage.module';
// import { ModalpagePage } from './modalpage/modalpage.page';
// import { ModalpagePageModule } from '../shared/pages/modalpage/modalpage.module';
import { ModalPerioxesPage } from "../shared/pages/modal-perioxes/modal-perioxes.page";
// geolocation and native-geocoder




const routes: Routes = [
  {
    path: '',
    component: AuthPage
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
  declarations: [AuthPage],
  entryComponents: [ModalPerioxesPage],
})
export class AuthPageModule {}

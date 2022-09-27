import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { AuthPage } from './auth.page';
import { SharedModule } from '../shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: AuthPage
  },
  // {
  //   path: 'register',
  //   loadChildren: () => import('./register/register.module').then( m => m.RegisterPageModule)
  // },
  // {
  //   path: 'forget-password',
  //   loadChildren: () => import('./forget-password/forget-password.module').then( m => m.ForgetPasswordPageModule)
  // },
  // {
  //   path: 'confirm-password',
  //   loadChildren: () => import('./confirm-password/confirm-password.module').then( m => m.ConfirmPasswordPageModule)
  // },
  // {
  //   path: 'confirm-password-uuid',
  //   loadChildren: () => import('./confirm-password-uuid/confirm-password-uuid.module').then( m => m.ConfirmPasswordUuidPageModule)
  // },
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule
  ],
  declarations: [AuthPage],
})
export class AuthPageModule {}

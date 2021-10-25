import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfirmPasswordPageRoutingModule } from './confirm-password-routing.module';

import { ConfirmPasswordPage } from './confirm-password.page';
import { ForgetPasswordService } from '../forget-password/forget-password.service';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfirmPasswordPageRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ],
  declarations: [ConfirmPasswordPage],
  providers: [ForgetPasswordService]
})
export class ConfirmPasswordPageModule {}

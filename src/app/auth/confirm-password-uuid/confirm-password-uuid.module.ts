import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfirmPasswordUuidPageRoutingModule } from './confirm-password-uuid-routing.module';

import { ConfirmPasswordUuidPage } from './confirm-password-uuid.page';
import { NgOtpInputModule } from 'ng-otp-input';
import { ForgetPasswordService } from '../forget-password/forget-password.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfirmPasswordUuidPageRoutingModule,
    NgOtpInputModule
  ],
  declarations: [ConfirmPasswordUuidPage],
  providers: [ForgetPasswordService]
})
export class ConfirmPasswordUuidPageModule {}

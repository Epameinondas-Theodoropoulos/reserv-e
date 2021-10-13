import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfirmPhonePageRoutingModule } from './confirm-phone-routing.module';

import { ConfirmPhonePage } from './confirm-phone.page';

import { NgOtpInputModule } from  'ng-otp-input';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfirmPhonePageRoutingModule,
    NgOtpInputModule
  ],
  declarations: [ConfirmPhonePage]
})
export class ConfirmPhonePageModule {}

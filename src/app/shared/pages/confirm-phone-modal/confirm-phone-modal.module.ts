import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';


import { ConfirmPhoneModalPage } from './confirm-phone-modal.page';
import { IonIntlTelInputModule } from 'ion-intl-tel-input';
import { NgOtpInputModule } from 'ng-otp-input';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NgOtpInputModule
  ],
  declarations: [ConfirmPhoneModalPage]
})
export class ConfirmPhoneModalPageModule {}

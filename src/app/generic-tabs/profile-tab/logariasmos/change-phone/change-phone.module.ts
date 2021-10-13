import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChangePhonePageRoutingModule } from './change-phone-routing.module';
import { ChangePhonePage } from './change-phone.page';

import { IonIntlTelInputModule } from 'ion-intl-tel-input';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChangePhonePageRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    IonIntlTelInputModule,
    
  ],
  declarations: [ChangePhonePage],
})
export class ChangePhonePageModule {}
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LogariasmosPageRoutingModule } from './logariasmos-routing.module';

import { LogariasmosPage } from './logariasmos.page';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ChangePhoneComponent } from './change-phone/change-phone.component';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LogariasmosPageRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ],
  declarations: [LogariasmosPage,ChangePasswordComponent, ChangePhoneComponent],
  entryComponents: [ChangePasswordComponent, ChangePhoneComponent]
})
export class LogariasmosPageModule {}

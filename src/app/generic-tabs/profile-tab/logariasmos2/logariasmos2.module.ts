import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Logariasmos2PageRoutingModule } from './logariasmos2-routing.module';

import { Logariasmos2Page } from './logariasmos2.page';
import { ChangePasswordComponent } from './change-password/change-password.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Logariasmos2PageRoutingModule
  ],
  declarations: [Logariasmos2Page,ChangePasswordComponent],
  entryComponents: [ChangePasswordComponent]
})
export class Logariasmos2PageModule {}

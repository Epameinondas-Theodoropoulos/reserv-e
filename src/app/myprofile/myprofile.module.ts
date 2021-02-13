import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

//import { MyprofilePageRoutingModule } from './myprofile-routing.module';

import { MyprofilePage } from './myprofile.page';
import { LogariasmosComponent } from './logariasmos/logariasmos.component';
import { ChangePasswordComponent } from './logariasmos/change-password/change-password.component';
import { MyprofilePageRoutingModule } from './myprofile-routing.module';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyprofilePageRoutingModule,
    SharedModule
  ],
  declarations: [MyprofilePage, LogariasmosComponent, ChangePasswordComponent],
  entryComponents:[LogariasmosComponent, ChangePasswordComponent]
})
export class MyprofilePageModule {}

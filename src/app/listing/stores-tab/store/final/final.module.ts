import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FinalPageRoutingModule } from './final-routing.module';

import { FinalPage } from './final.page';
import { FinalService } from './final.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenInterceptor2 } from 'src/app/auth/token.interceptor.copy';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FinalPageRoutingModule
  ],
  declarations: [FinalPage],
  providers: [
    FinalService,

  ]
})
export class FinalPageModule {}

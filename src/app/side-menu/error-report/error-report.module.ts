import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ErrorReportPageRoutingModule } from './error-report-routing.module';

import { ErrorReportPage } from './error-report.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    ErrorReportPageRoutingModule
  ],
  declarations: [ErrorReportPage],
  exports: [ErrorReportPage]
})
export class ErrorReportPageModule {}

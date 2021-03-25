import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalPerioxesPage } from './modal-perioxes.page';
// import { PerioxesComponent } from '../../components/perioxes/perioxes.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  declarations: [
    ModalPerioxesPage, 
    // PerioxesComponent
  ],
})
export class ModalPerioxesPageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { StorePageRoutingModule } from './store-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { InfoPageModule } from 'src/app/shared/pages/info/info.module';
import { StorePageModuleShared } from 'src/app/shared/pages/store/store.module';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StorePageRoutingModule,
    SharedModule,
    InfoPageModule,
    StorePageModuleShared
  ],
  // declarations: [StorePage],
  // entryComponents: [DealModalPage],
  // providers: [StorePagePresenter]
})
export class StorePageModule {}

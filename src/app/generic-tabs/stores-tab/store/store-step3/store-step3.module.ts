import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep3PageRoutingModule } from './store-step3-routing.module';

import { StoreStep3Page } from './store-step3.page';
import { StoreStep3Service } from '../../../../shared/services/store-step3.service';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { StoreStep3PagePresenter } from 'src/app/shared/presenters/store-step3.presenter';
import { IonIntlTelInputModule } from 'ion-intl-tel-input';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    StoreStep3PageRoutingModule,
    IonIntlTelInputModule
  ],
  declarations: [StoreStep3Page],
  providers: [StoreStep3Service, StoreStep3PagePresenter],
  entryComponents: [DetailsModalPage]
})
export class StoreStep3PageModule {}

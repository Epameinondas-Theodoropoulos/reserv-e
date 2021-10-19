import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep3PageRoutingModule } from './store-step3-routing.module';

import { StoreStep3Page } from './store-step3.page';
import { StoreStep3Service } from '../../../../shared/services/store-step3.service';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { ConfirmPhoneModalPage } from 'src/app/shared/pages/confirm-phone-modal/confirm-phone-modal.page';
import { IonIntlTelInputModule } from 'ion-intl-tel-input';
import { StoreStep3PagePresenter } from 'src/app/shared/presenters/store-step3.presenter';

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
  entryComponents: [DetailsModalPage, ConfirmPhoneModalPage]
})
export class StoreStep3PageModule {}

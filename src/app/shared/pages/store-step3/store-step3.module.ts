import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreStep3PageRoutingModule } from './store-step3-routing.module';

import { StoreStep3Page } from './store-step3.page';
import { StoreStep3Service } from '../../../shared/services/store-step3.service';
import { DetailsModalPage } from 'src/app/shared/pages/details/details-modal.page';
import { ConfirmPhoneModalPage } from 'src/app/shared/pages/confirm-phone-modal/confirm-phone-modal.page';
import { IonIntlTelInputModule } from 'ion-intl-tel-input';
import { StoreStep3PagePresenter } from './store-step3.presenter';
import { CountdownModule } from 'ngx-countdown';
import { SharedModule } from '../../shared.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        ReactiveFormsModule,
        StoreStep3PageRoutingModule,
        IonIntlTelInputModule,
        CountdownModule,
        SharedModule
    ],
    declarations: [StoreStep3Page],
    providers: [StoreStep3Service, StoreStep3PagePresenter]
})
export class StoreStep3PageModule {}

import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { IonIntlTelInputModel } from 'ion-intl-tel-input';
import { LogariasmosService } from 'src/app/generic-tabs/profile-tab/logariasmos/logariasmos.service';
import { ServerRespEnum } from '../../models/enums.model';

@Component({
  selector: 'app-confirm-phone-modal',
  templateUrl: './confirm-phone-modal.page.html',
  styleUrls: ['./confirm-phone-modal.page.scss'],
})
export class ConfirmPhoneModalPage implements OnInit {

  @Input() phone: IonIntlTelInputModel;
  loading: boolean;
  optInput: string;
  isFiveDigits: boolean = false;

  constructor(
    private logariasmosService: LogariasmosService,
    private modalCtrl: ModalController,
  ) { }

  ngOnInit() {
  }

  onOtpChange(event) {
    this.optInput = event;
    this.isFiveDigits = this.optInput.length === 5;
  }

  sendAgain() {
    this.logariasmosService.changePhoneSendSms(this.phone).subscribe(resp => {
      if(resp === ServerRespEnum.SUCCESS) {
        
      }
    });
  }

  back() {
    this.modalCtrl.dismiss(false);
  }

  continue() {
    this.logariasmosService.confirmationUuidSms(this.optInput).subscribe(resp => {
      if(resp === ServerRespEnum.SUCCESS) {
        this.modalCtrl.dismiss(true);
      }
    })
  }

}

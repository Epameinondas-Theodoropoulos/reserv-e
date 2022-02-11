import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonIntlTelInputModel } from 'ion-intl-tel-input';
import { leavingAnimation } from 'src/app/shared/animation';
import { ServerRespEnum } from 'src/app/shared/models/enums.model';
import { LogariasmosService } from '../logariasmos.service';

@Component({
  selector: 'app-confirm-phone',
  templateUrl: './confirm-phone.page.html',
  styleUrls: ['./confirm-phone.page.scss'],
})
export class ConfirmPhonePage implements OnInit {

  phone: IonIntlTelInputModel;
  loading: boolean;
  optInput: string;
  isFiveDigits: boolean = false;

  constructor(
    private modalController: ModalController,
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.loading = true;
    this.route.queryParams.subscribe(queryParamsPhone => {
      this.phone = queryParamsPhone as IonIntlTelInputModel; 
      this.loading = false;
    });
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

  continue() {

    this.alertController.create({
      backdropDismiss: false,
      keyboardClose: true
    }).then((alertEl: HTMLIonAlertElement) => {
      alertEl.present();
      this.logariasmosService.confirmationUuidSms(this.optInput).subscribe(resp => {
        if(resp === ServerRespEnum.SUCCESS) {
          this.alertController.dismiss();
          let animations: NavigationOptions = {
            animation: leavingAnimation
          }
          this.navCtrl.navigateRoot('/home/tabs/profile-tab/logariasmos/', animations);
        }
      });
    });
  }

  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/home/tabs/profile-tab/logariasmos/change-phone', animations);
  }

}

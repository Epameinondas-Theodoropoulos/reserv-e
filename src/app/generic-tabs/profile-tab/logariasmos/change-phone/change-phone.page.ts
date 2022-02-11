import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonIntlTelInputModel, IonIntlTelInputValidators } from 'ion-intl-tel-input';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ServerRespEnum } from 'src/app/shared/models/enums.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { LogariasmosService } from '../logariasmos.service';

@Component({
  selector: 'app-change-phone',
  templateUrl: './change-phone.page.html',
  styleUrls: ['./change-phone.page.scss'],
})
export class ChangePhonePage implements OnInit {

  form: FormGroup;
  originalPhone: IonIntlTelInputModel;
  openSendSms: boolean;
  selectedSegment: string;

  constructor(
    private modalController: ModalController,
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private storage: StorageService
  ) { }

  ngOnInit() {

    this.openSendSms = true;
    this.form = this.fb.group({ 
      // phone:  [null, [Validators.required, Validators.pattern(/^69[0-9]{8}$/),  Validators.minLength(10),  Validators.maxLength(10)] ]
      phone:  [null, [Validators.required, IonIntlTelInputValidators.phone] ]
    });

    this.logariasmosService.phone
    .subscribe(phone => {
      this.originalPhone = phone;
      this.form.patchValue({phone: phone});
    });

    this.form.valueChanges.subscribe(changes => {
      if(this.phone.value?.nationalNumber !== this.originalPhone?.nationalNumber) {
        this.openSendSms = false;
      } else {
        this.openSendSms = true;
      }
      
    })
  }

  ionViewWillEnter() {
    this.logariasmosService.fetchPhone().subscribe();
  }

  back() {

    let animations: NavigationOptions = {
      animation: leavingAnimation,

    }
    this.navCtrl.navigateBack('/home/tabs/profile-tab/logariasmos', animations);

  }

  onSubmit() {
    
    if(!this.form.valid) {
      return;
    }

    this.logariasmosService.changePhoneSendSms(this.phone.value).subscribe(resp => {

      if(resp === ServerRespEnum.SUCCESS) {
        // this.modalCtrl.dismiss(this.phone.value);
        const phone = this.phone.value;
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParams: {
            ...phone
          },
          queryParamsHandling: 'preserve'
        }
    
        this.navCtrl.navigateForward('/home/tabs/profile-tab/logariasmos/confirm-phone', animations);
      }
    });

  }

  get phone() {
    return this.form.get('phone');
  }

}

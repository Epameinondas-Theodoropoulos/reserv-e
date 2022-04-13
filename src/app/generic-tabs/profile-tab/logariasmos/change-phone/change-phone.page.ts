import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonIntlTelInputModel, IonIntlTelInputValidators } from 'ion-intl-tel-input';
import { Subscription } from 'rxjs';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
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
  subs: Subscription[] = [];

  constructor(
    private modalController: ModalController,
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private storage: StorageService
  ) { }

  ngOnInit(): void {

    this.openSendSms = true;
    this.form = this.fb.group({ 
      phone:  [null, [Validators.required, IonIntlTelInputValidators.phone] ]
    });

    this.subs.push(this.logariasmosService.phone
    .subscribe(phone => {
      this.originalPhone = phone;
      this.form.patchValue({phone: phone});
    }));

    this.subs.push(this.form.valueChanges.subscribe(changes => {
      if(this.phone.value && this.originalPhone) {
        let trimNationalNumber = this.phone.value?.nationalNumber.replace(/\s/g, '');
        if(trimNationalNumber !== this.originalPhone?.nationalNumber) {
          this.openSendSms = false;
        } else {
          this.openSendSms = true;
        }
      }
    }));
  }

  ionViewWillEnter(): void {
    this.subs.push(this.logariasmosService.fetchPhone().subscribe());
  }

  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation,
    }
    this.navCtrl.navigateBack('/home/tabs/profile-tab/logariasmos', animations);
  }

  onSubmit(): void {
    
    if(!this.form.valid) {
      return;
    }

    this.subs.push(this.logariasmosService.changePhoneSendSms(this.phone.value).subscribe(resp => {

      if(resp) {
        // this.modalCtrl.dismiss(this.phone.value);
        const phone: IonIntlTelInputModel = this.phone.value;
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParams: {
            ...phone
          },
          queryParamsHandling: 'preserve'
        }
    
        this.navCtrl.navigateForward('/home/tabs/profile-tab/logariasmos/confirm-phone', animations);
      }
    }));
  }

  get phone() {
    return this.form.get('phone');
  }

  ionViewWillLeave(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

}

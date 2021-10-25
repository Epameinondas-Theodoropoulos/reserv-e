import { Component, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ForgetPasswordService } from './forget-password.service';
import { ModalController, NavController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.page.html',
  styleUrls: ['./forget-password.page.scss'],
})
export class ForgetPasswordPage implements OnInit {

  emailForm: FormGroup;

  constructor(
    private forgetPasswordService: ForgetPasswordService,
    private navCtrl: NavController,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.emailForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]]
    })
  }

  
  continue() {

    this.forgetPasswordService.forgetPasswordSendUuidToEmail(this.email.value).subscribe(resp => {
      if(resp) {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
          queryParams: {
            email: this.email.value
          },
          queryParamsHandling: 'preserve'
        }
        this.navCtrl.navigateForward('/auth/confirm-password-uuid', animations);
      }
    })

  }

  get email() {
    return this.emailForm.get('email');
  }

  back() {
    this.navCtrl.navigateBack('/auth');
  }

}

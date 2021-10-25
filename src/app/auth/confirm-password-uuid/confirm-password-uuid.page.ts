import { Component, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonIntlTelInputModel } from 'ion-intl-tel-input';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { AuthService } from '../auth.service';
import { ForgetPasswordService } from '../forget-password/forget-password.service';
import { ModalController, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-confirm-password-uuid',
  templateUrl: './confirm-password-uuid.page.html',
  styleUrls: ['./confirm-password-uuid.page.scss'],
})
export class ConfirmPasswordUuidPage implements OnInit {

  loading: boolean;
  optInput: string;
  isFiveDigits: boolean = false;
  email: string;

  constructor(
    private forgetPasswordService: ForgetPasswordService,
    private authService: AuthService,
    private navCtrl: NavController,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(queryParamsEmail => {
      this.email = queryParamsEmail.email as string;
    });
  }

  onOtpChange(event) {
    this.optInput = event;
    this.isFiveDigits = this.optInput.length === 5;
  }

  sendAgain() {
    this.forgetPasswordService.forgetPasswordSendUuidToEmail(this.email).subscribe(resp => {
      if(resp) {
      }
    });
  }

  continue() {

    this.forgetPasswordService.confirmationSendUuidFromEmail(this.optInput).subscribe(resp => {
      if(resp === 'Success') {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation
        }
        this.navCtrl.navigateForward('/auth/confirm-password');
      }
    })

  }

  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation
    }

    this.navCtrl.navigateBack('/auth/forget-password', animations);
  }

}

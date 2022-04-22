import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController, NavController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { ForgetPasswordService } from '../forget-password/forget-password.service';

@Component({
  selector: 'app-confirm-password',
  templateUrl: './confirm-password.page.html',
  styleUrls: ['./confirm-password.page.scss'],
})
export class ConfirmPasswordPage implements OnInit, OnDestroy {

  passwordsForm: FormGroup;
  subs: Subscription[] = [];

  get newPassword() {
    return this.passwordsForm.get('newPassword');
  }

  get confirmNewPassword() {
    return this.passwordsForm.get('confirmNewPassword');
  }

  constructor(
    private modalController: ModalController,
    private fb: FormBuilder,
    private forgetPasswordService: ForgetPasswordService,
    private navCtrl: NavController,
    ) { }

  ngOnInit(): void {
    this.passwordsForm = this.fb.group({
      newPassword: ['aaaaaaaaaaa', [Validators.required, Validators.minLength(8)]],
      confirmNewPassword: ['Aa1!45Fda', [Validators.required, Validators.minLength(8)]]
    });
    
    this.newPassword.valueChanges.subscribe(newPass => {
      if(this.checkPassword(newPass)) {
        this.newPassword.setErrors(
          this.newPassword.errors
        )
      } else {
        this.newPassword.setErrors({
          ...this.newPassword.errors,
          variations: true
        })
      }
      console.log(this.newPassword.errors)
    });

    this.confirmNewPassword.valueChanges.subscribe(confirmNewPass => {
      
      if(confirmNewPass !== this.newPassword.value) {
        this.confirmNewPassword.setErrors({
          ...this.confirmNewPassword.errors,
          notSame: true
        });
      } else {
        this.confirmNewPassword.setErrors(
          this.confirmNewPassword.errors
        );
        console.log(this.confirmNewPassword.errors)
      }
    })
  }

  private checkPassword(pass): boolean {
    const digits = /\d/.test(pass);
    const lower = /[a-z]/.test(pass); 
    const upper = /[A-Z]/.test(pass);  
    const special = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return digits && lower && upper && special;
  }

  onSubmit(): void {
    if(!this.passwordsForm.valid) {
      return;
    }

    this.subs.push(this.forgetPasswordService.confirmPassword(this.confirmNewPassword.value).subscribe(resp => {
      if(resp) {
        this.forgetPasswordService.passwordChangeToast(!!resp);
        this.navCtrl.navigateBack('/auth');
      }
    }));
  }

  ngOnDestroy(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

  ionViewWillLeave(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

}

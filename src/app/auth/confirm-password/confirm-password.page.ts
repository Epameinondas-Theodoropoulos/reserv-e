import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController, NavController } from '@ionic/angular';
import { ForgetPasswordService } from '../forget-password/forget-password.service';

@Component({
  selector: 'app-confirm-password',
  templateUrl: './confirm-password.page.html',
  styleUrls: ['./confirm-password.page.scss'],
})
export class ConfirmPasswordPage implements OnInit {

  passwordsForm: FormGroup;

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

  ngOnInit() {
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
        debugger;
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

  onSubmit() {
    if(!this.passwordsForm.valid) {
      return;
    }

    this.forgetPasswordService.confirmPassword(this.confirmNewPassword.value).subscribe(resp => {
      
      if(resp) {
        this.forgetPasswordService.passwordChangeToast(!!resp);
        this.navCtrl.navigateRoot('/auth');
      }
    })
  }

  back() {

  }
  

}

import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AnimationBuilder, IonNav, IonNavLink, ModalController } from '@ionic/angular';
import { leavingAnimation } from '../../../../shared/animation';
import { LogariasmosService } from '../logariasmos.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {

  // level: number = 0;
  leavingAnimation = leavingAnimation;
  passwordsForm: FormGroup;


  constructor(
    private nav: IonNav,
    private modalController: ModalController,
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService
    ) { }

  ngOnInit(): void {
    this.passwordsForm = this.fb.group({
      oldPassword: ['aaaaaaaaaaa', [Validators.required, Validators.minLength(8)]],
      newPassword: ['Aa1!45Fda', [Validators.required, Validators.minLength(8)]]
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
  }

  private checkPassword(pass): boolean {
    const digits = /\d/.test(pass);
    const lower = /[a-z]/.test(pass); 
    const upper = /[A-Z]/.test(pass);  
    const special = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return digits && lower && upper && special;
  }

  close(): void {
    this.modalController.dismiss();
  }

  onSubmit(): void {
    if(!this.passwordsForm.valid) {
      return;
    }

    this.logariasmosService.changePassword(this.oldPassword.value, this.newPassword.value).subscribe(resp => {
      if(resp) {
        this.logariasmosService.passwordChangeToast(resp).then(() => {
          this.close();
        });
      }
    })

  }

  get oldPassword(): AbstractControl {
    return this.passwordsForm.get('oldPassword');
  }

  get newPassword(): AbstractControl {
    return this.passwordsForm.get('newPassword');
  }

}

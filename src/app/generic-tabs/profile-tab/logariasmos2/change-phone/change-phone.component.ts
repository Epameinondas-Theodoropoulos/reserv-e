import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { LogariasmosService } from '../logariasmos.service';

@Component({
  selector: 'app-change-phone',
  templateUrl: './change-phone.component.html',
  styleUrls: ['./change-phone.component.scss'],
})
export class ChangePhoneComponent implements OnInit {

  form: FormGroup

  constructor(
    private modalController: ModalController,
    private fb: FormBuilder,
    private logariasmosService: LogariasmosService,
    private modalCtrl: ModalController,
  ) { }

  ngOnInit() {
    this.form = this.fb.group({ 
      phone:  [null, [Validators.required, Validators.pattern(/^69[0-9]{8}$/),  Validators.minLength(10),  Validators.maxLength(10)] ]
    });

    this.logariasmosService.fetchPhone()
    .subscribe(phone => {
       ;
      this.form.patchValue({phone: phone});
    });
  }

  close() {
    this.modalController.dismiss();
  }

  onSubmit() {
    
    if(!this.form.valid) {
      return;
    }

    this.logariasmosService.changePhone(this.phone.value).subscribe(resp => {

      if(resp === 'Success') {
        this.modalCtrl.dismiss(this.phone.value);
      }
    });

  }

  get phone() {
    return this.form.get('phone');
  }

}

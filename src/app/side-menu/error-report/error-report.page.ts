import { Component, OnDestroy, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, MenuController, ModalController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { LOGO_IMAGE } from 'src/app/shared/services/Files.service';
import { SideMenuService } from 'src/app/shared/services/side-menu.service';

@Component({
  selector: 'app-error-report',
  templateUrl: './error-report.page.html',
  styleUrls: ['./error-report.page.scss'],
})
export class ErrorReportPage implements OnInit, OnDestroy {

  logariasmosForm: FormGroup;
  loading: boolean;
  logo_image: string = LOGO_IMAGE;
  @Input() testUserReport: boolean = false;

  get email() {
    return this.logariasmosForm.get('email');
  }

  get fullname() {
    return this.logariasmosForm.get('fullname');
  }

  get desciption() {
    return this.logariasmosForm.get('desciption');
  }

  constructor(
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private fb: FormBuilder,
    private modalCtrl: ModalController,
  ) { }

  ngOnInit(): void {
    this.logariasmosForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      fullname: [null, [Validators.required, Validators.minLength(5)]],
      desciption: [null, [Validators.required, Validators.minLength(40), Validators.maxLength(600)]],
    });

    this.loading = true;
    this.sideMenuService.fetchUserProperties().subscribe(userProperties => {
      if(userProperties) {
        this.logariasmosForm.patchValue({fullname: userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname});
        this.logariasmosForm.patchValue({email: userProperties.email});
      }
      this.loading = false;
    });
  }


  onSubmit(): void {
      if(!this.logariasmosForm.valid) {
        return;
      }

      this.sideMenuService.sendErrorReport(this.logariasmosForm).subscribe(resp => {
        this.back();
      })
  }

  back(): void {
    if (this.testUserReport) {
      this.modalCtrl.dismiss();
    } else {
      let animations: NavigationOptions = {
        animation: leavingAnimation,
        replaceUrl: true
      }
  
      // this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations).finally(() => {
      //   this.menuCtrl.open('m1');
      // });

      this.navCtrl.navigateRoot('/home/tabs/home-choices', animations).then(resp => {
      }) 
    }

  }

  ngOnDestroy() {

  }

}

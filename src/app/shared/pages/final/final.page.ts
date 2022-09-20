import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from '../../animation';
import { LOGO_IMAGE } from '../../services/Files.service';
import { SideMenuService } from '../../services/side-menu.service';
import { FinalPresenter } from './final.page.presenter';

@Component({
  selector: 'app-final',
  templateUrl: './final.page.html',
  styleUrls: ['./final.page.scss']
})
export class FinalPage implements OnInit, OnDestroy {

  get finalReservationInfo() {
    return this.presenter.finalReservationInfo;
  }

  get loading() {
    return this.presenter.loading;
  }

  get storeTypeIdEnum() {
    return this.presenter.storeTypeIdEnum;
  }

  constructor(
    private menuCtrl: MenuController,
    private presenter: FinalPresenter,
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private fb: FormBuilder,
    private loadingCtrl: LoadingController
  )  {}

  ngOnInit() {
    this.presenter.init();

    this.logariasmosForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      fullname: [null, [Validators.required, Validators.minLength(5)]],
      description: [null, [Validators.required, Validators.minLength(40), Validators.maxLength(600)]],
    });

    this.loadingErrorReport = true;
    this.sideMenuService.fetchUserProperties().subscribe(userProperties => {
      if(userProperties) {
        this.logariasmosForm.patchValue({fullname: userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname});
        this.logariasmosForm.patchValue({email: userProperties.email});
      }
      this.loadingErrorReport = false;
    });
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');
  }

  goHome() {
    this.presenter.presentLoading();
  }

  scheduleCalendarEvent() {
    this.presenter.scheduleCalendarEvent();
  }

  sharedReservation() {
    // θα φτιαχνει ενα ωραιο γραφικο για να το βαζει στο story και για κοινοποιηση στο fb
  }

  ngOnDestroy() {
    this.presenter.destroy();
  }

  logariasmosForm: FormGroup;
  loadingErrorReport: boolean;
  logo_image: string = LOGO_IMAGE;
  @Input() testUserReport: boolean = false;

  get email() {
    return this.logariasmosForm.get('email');
  }

  get fullname() {
    return this.logariasmosForm.get('fullname');
  }

  get description() {
    return this.logariasmosForm.get('description');
  }


  onSubmit(): void {
      if(!this.logariasmosForm.valid) {
        return;
      }

      this.loadingCtrl.create({
        backdropDismiss: false,
        keyboardClose: true,
        showBackdrop: true
      }).then(loadingEl => {
        loadingEl.present();
        this.sideMenuService.sendErrorReport(this.logariasmosForm.value).subscribe(resp => {
          if (resp.success) {
            this.back();
          }
          loadingEl.dismiss();
        });
      });

  }

  back(): void {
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

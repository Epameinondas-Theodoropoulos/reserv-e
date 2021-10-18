import { Component, OnInit } from '@angular/core';
import { LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AuthService } from 'src/app/auth/auth.service';
import { leavingAnimation } from 'src/app/shared/animation';
import { SideMenuService } from 'src/app/shared/services/side-menu.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { DeleteModalComponent } from './delete-modal/delete-modal.component';

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.page.html',
  styleUrls: ['./privacy.page.scss'],
})
export class PrivacyPage implements OnInit {

  newsletters: boolean;

  constructor(
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private storage: StorageService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    
  }

  deleteAccount() {
    this.modalCtrl.create({
      component: DeleteModalComponent,
      showBackdrop: true,
      cssClass: 'delete-modal'
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
      modalEl.onWillDismiss().then((isDeleted) => {
        if(isDeleted.data) {
          this.loadingCtrl.create({showBackdrop: true}).then(loadingEl => {
            loadingEl.present();
            this.sideMenuService.deleteAccount().subscribe(resp => {
              this.loadingCtrl.dismiss();
            });
          })
          
        }
      })
    });
    
  }

  saveNewsLetter() {
    this.sideMenuService.saveNewsLetters(this.newsletters).subscribe();
  }

  back() {
    let animations: NavigationOptions = {
      animation: leavingAnimation,
    }

    this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations).finally(() => {
      this.menuCtrl.open('m1');
    })
  }

}

import { Component, OnInit } from '@angular/core';
import { LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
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

  newsLetters: boolean;
  subs: Subscription[] = [];

  constructor(
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private storage: StorageService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadingCtrl.create({showBackdrop: true, backdropDismiss: true}).then(loadingEl => {
      loadingEl.present();
      this.sideMenuService.fetchNewsLetters().subscribe(newsLetters => {
        this.newsLetters = newsLetters;
        this.loadingCtrl.dismiss();
      });
    });
  }

  deleteAccount(): void {
    this.modalCtrl.create({
      component: DeleteModalComponent,
      showBackdrop: true,
      cssClass: 'delete-modal'
    }).then((modalEl: HTMLIonModalElement) => {
      modalEl.present();
      modalEl.onWillDismiss().then((isDeleted) => {
        if(isDeleted.data) {
          this.loadingCtrl.create({showBackdrop: true, backdropDismiss: false}).then(loadingEl => {
            loadingEl.present();
            this.sideMenuService.deleteAccount().subscribe(resp => {
              this.loadingCtrl.dismiss();
            });
          });
          
        }
      })
    });
    
  }

  saveNewsLetter(): void {
    this.sideMenuService.saveNewsLetters(this.newsLetters).subscribe();
  }

  back(): void {
    let animations: NavigationOptions = {
      animation: leavingAnimation,
    }

    this.navCtrl.navigateBack(['/home/tabs/home-choices'], animations).finally(() => {
      this.menuCtrl.open('m1');
    })
  }

}

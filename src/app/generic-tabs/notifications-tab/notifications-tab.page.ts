import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonVirtualScroll, LoadingController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Subscription } from 'rxjs';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { NotificationTypeEnum, TabsEnum } from 'src/app/shared/models/enums.model';
import { Notifications } from 'src/app/shared/models/Notifications.model';
import { SharedDataService } from 'src/app/shared/services/shared-data.service';
import { NotificationsTabService } from './notifications-tab.service';

@Component({
  selector: 'app-notifications-tab',
  templateUrl: './notifications-tab.page.html',
  styleUrls: ['./notifications-tab.page.scss'],
})
export class NotificationsTabPage implements OnInit {

  loading: boolean;
  notifications: Notifications[];
  subs: Subscription[] = [];
  notificationTypeEnum = NotificationTypeEnum;
  @ViewChild('virtualScroll') virtualScroll: IonVirtualScroll;
  first: boolean = false;

  constructor(
    private notificationsTabService: NotificationsTabService,
    private sharedDataService: SharedDataService,
    private loadingCtrl: LoadingController,
    private rendered: Renderer2,
    private navCtrl: NavController,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // this.notificationsTabService.notificationsAfter.subscribe(notificationsAfter => {
    //   this.notifications = notificationsAfter;
    //   debugger;
    // })
  }

  ionViewWillEnter() {
    // this.subs.push(this.sharedDataService.generalNotifications.subscribe(generalNotifications => {
    //   this.generalNotifications = generalNotifications;
    // }));

    // this.subs.push(this.sharedDataService.userNotifications.subscribe(userNotifications => {
    //   this.userNotifications = userNotifications ;
    // }));
    this.notifications = [];
    this.loading = true;
    this.first = false;
    this.loadingCtrl.create({
      keyboardClose: true,
      backdropDismiss: false
    }).then((loadingEl: HTMLIonLoadingElement) => {
      loadingEl.present();
      this.subs.push(this.sharedDataService.notifications.subscribe(notifications => {
        this.notifications = notifications;
        this.loading = false;
        if(this.first) {
        }
        this.first= true;
        
        loadingEl.dismiss();
      }));
    })

  }

  goSettings() {

  }

  getImage(notification: Notifications): boolean {
    if(notification.img) {
      let e = document.getElementById('image'+notification.id)
      debugger;
      this.rendered.setStyle(document.getElementById('image'+notification.id), 'background-image',  'url('+ notification.img +')');
      return true;
    }
    return false;
  }

  deleteNotification(notification: Notifications): void {
    this.sharedDataService.deleteNotification(notification, this.notifications).subscribe(resp => {
      if(resp) {

      }
    });
  }

  goToStore(notification: Notifications): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route,
      queryParams: {
        fromTab: TabsEnum.NOTIFICATIONS
      }
     }
    this.navCtrl.navigateForward(['../store', notification.storeId], animations); 
  }

  ionViewWillLeave(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

}

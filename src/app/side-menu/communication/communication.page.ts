import { Component, OnInit } from '@angular/core';
import { NavController, MenuController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
import { SideMenuService } from 'src/app/shared/services/side-menu.service';
import { CallNumber } from '@ionic-native/call-number/ngx';

@Component({
  selector: 'app-communication',
  templateUrl: './communication.page.html',
  styleUrls: ['./communication.page.scss'],
})
export class CommunicationPage implements OnInit {

  constructor(
    private sideMenuService: SideMenuService,
    private navCtrl: NavController,
    private menuCtrl: MenuController,
    private callNumber: CallNumber,
  ) { }

  ngOnInit() {
  }


  telephone() {
    this.callNumber.callNumber("21234567890", false)
    .then(res => console.log('Launched dialer!', res))
    .catch(err => console.log('Error launching dialer', err));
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

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from '../../animation';
import { InfoServiceService } from '../../services/info-service.service';

@Component({
  selector: 'app-info',
  templateUrl: './info.page.html',
  styleUrls: ['./info.page.scss'],
})
export class InfoPage implements OnInit {

  selectedSegment: string = 'informations';
  storeId: number;
  fromPage: string;
  fromTab: string;

  constructor (
    private infoServiceService: InfoServiceService,
    private menuCtrl: MenuController,
    private navCtrl: NavController,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {

    this.route.queryParams.subscribe(queryParams => {
      
      this.fromPage = queryParams.fromPage;
      this.fromTab = queryParams.fromTab;
    });

    this.route.paramMap.subscribe({
      next: (paramMap) => {
                  //
        if (!paramMap.has("storeId")) {
          this.navCtrl.navigateBack("/home/tabs/stores-tab");
          return;
        }

        this.storeId = Number(paramMap.get("storeId"));
      }
    });
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');    
  }

  getInformations() {

  }

  getReviews() {

  }

  getTerms() {

  }

  back() {
    const animations: NavigationOptions = { 
      queryParamsHandling: 'preserve'
    }

    if(this.fromTab === 'profile-tab') {
      this.navCtrl.navigateBack(['/', 'home', 'tabs', this.fromTab, this.fromPage, 'store', this.storeId], animations);
    } else if(this.fromTab === 'stores-tab') {
      this.navCtrl.navigateBack(['/', 'home', 'tabs', this.fromTab, 'store', this.storeId], animations);
    }
    
  }

}

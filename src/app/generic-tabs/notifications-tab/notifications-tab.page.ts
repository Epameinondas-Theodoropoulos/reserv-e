import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notifications-tab',
  templateUrl: './notifications-tab.page.html',
  styleUrls: ['./notifications-tab.page.scss'],
})
export class NotificationsTabPage implements OnInit {

  loading: number;
  notifications: any;

  constructor() { }

  ngOnInit() {
  }

  goSettings() {
    
  }

}

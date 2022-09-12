import { Component, Input, OnInit } from '@angular/core';

import { ModalController, NavController, } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-only-test-users',
  templateUrl: './only-test-users.component.html',
  styleUrls: ['./only-test-users.component.scss'],
})
export class OnlyTestUsersComponent implements OnInit {

  constructor(
    private modalCtrl: ModalController,
    private route: ActivatedRoute,
    private router: Router,
    private storage: StorageService,
    private navCtrl: NavController
  ) { }

  ngOnInit() {
  }

  confirm() {
    this.modalCtrl.dismiss('confirm');
  }

}

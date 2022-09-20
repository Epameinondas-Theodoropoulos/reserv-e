import { Component, Input, OnInit } from '@angular/core';

import { ModalController, NavController, } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { LOGO_IMAGE } from '../../services/Files.service';

@Component({
  selector: 'app-only-test-users',
  templateUrl: './only-test-users.component.html',
  styleUrls: ['./only-test-users.component.scss'],
})
export class OnlyTestUsersComponent implements OnInit {

  logo_image: string = LOGO_IMAGE;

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

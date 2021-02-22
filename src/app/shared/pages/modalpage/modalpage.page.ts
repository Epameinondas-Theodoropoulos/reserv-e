import { Component, Input, OnInit, Output } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modalpage',
  templateUrl: './modalpage.page.html',
  styleUrls: ['./modalpage.page.scss'],
})
export class ModalpagePage implements OnInit {

  // @Input() currentModal: ModalController;
  @Input() radioValue: string;

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {
    
  }

  onSelected(id: any) {
    // debugger;
    this.modalCtrl.dismiss(id.value);
  }

  newPerioxi() {
    console.log('new Perioxi')
  }

}

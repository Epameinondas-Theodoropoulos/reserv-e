import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-modal-base',
  templateUrl: './modal-base.component.html',
  styleUrls: ['./modal-base.component.scss'],
})
export class ModalBaseComponent implements OnInit {

  rootPage: any;
  about: string;
  from: string;
  title: string;
  text: string;

  constructor() { }

  ngOnInit() {}

}

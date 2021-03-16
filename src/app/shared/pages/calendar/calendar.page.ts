import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {

  date: string;
  type: 'string';
  @Input() title: string;
  @Input() color: string;

  constructor() { }

  ngOnInit() {
    console.log(this.title)
    debugger;
  }

  onChange($event) {
    console.log($event);
  }

}

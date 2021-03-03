import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, createAnimation, Animation } from '@ionic/angular';
import { leavingAnimation } from '../shared/animation';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {

  leavingAnimation: AnimationBuilder;
  constructor() { }

  ngOnInit() {
    this.leavingAnimation = leavingAnimation;
    this.setSearch('club');
  }

  setSearch(searchItem: string) {

  }

  goSearch(searchText: string) {
  }

}

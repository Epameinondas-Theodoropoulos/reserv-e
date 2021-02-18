import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, createAnimation, Animation } from '@ionic/angular';
import { leavingAnimation } from '../shared/animation';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {

  enterAnimation: AnimationBuilder;
  constructor() { }

  ngOnInit() {
    this.enterAnimation = leavingAnimation;
    this.setSearch('club');
  }

  setSearch(searchItem: string) {

  }

  goSearch(searchText: string) {
  }

}

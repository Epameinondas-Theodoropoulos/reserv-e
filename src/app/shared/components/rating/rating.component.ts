import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

enum COLORS {
  GREY = '#E0E0E0',
  YELLOW = '#ffC977'
}

@Component({
  selector: 'app-rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.scss'],
})
export class RatingComponent implements OnInit {

  rating: number ;

  @Output() ratingChange: EventEmitter<number> = new EventEmitter();

  constructor() { }

  ngOnInit() {
    this.rating = 0;
  }

  rate(num: number) {
    this.rating = num;
    this.ratingChange.emit(this.rating);
  }

  getColor(num: number ) {
    if(this.isAboveRating(num)) {
      return COLORS.GREY;
    }

    return COLORS.YELLOW;
  }

  isAboveRating(index: number): boolean {
    // returns whether or not the selected index is above ,the current rating
    // function is called from the getColor function.

    return index > this.rating;
  }

}

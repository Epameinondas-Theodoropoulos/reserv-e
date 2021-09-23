import { Pipe, PipeTransform } from '@angular/core';
import { ReviewDetail } from '../models/Review.model';

@Pipe({
  name: 'starsAverage'
})
export class StarsAveragePipe implements PipeTransform {

  transform(reviewDetail: ReviewDetail[], ...args: unknown[]): number {
    let detailsAverage: number = 0;
    reviewDetail.forEach(de => {
      detailsAverage += de.stars
    })
    detailsAverage = detailsAverage/reviewDetail.length;
    return detailsAverage;
  }

}

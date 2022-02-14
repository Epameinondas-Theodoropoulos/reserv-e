import { Component, Input, OnInit } from '@angular/core';
import { DetailTypeEnum } from '../../models/enums.model';
import { ReviewResp } from '../../models/Review.model';

@Component({
  selector: 'app-user-review',
  templateUrl: './user-review.component.html',
  styleUrls: ['./user-review.component.scss'],
})
export class UserReviewComponent implements OnInit {

  @Input() review: ReviewResp;
  @Input() isInfo: boolean;
  detailTypeEnum = DetailTypeEnum;

  constructor() {
  }

  ngOnInit(): void {
  }
}
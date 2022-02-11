import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../animation';
import { DetailTypeEnum, StoreTypeIdEnum } from '../../models/enums.model';
import { ListingStores } from '../../models/listingStores.model';
import { ReviewResp } from '../../models/Review.model';
import { Store } from '../../models/store.model';
import { Days, StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-user-review',
  templateUrl: './user-review.component.html',
  styleUrls: ['./user-review.component.scss'],
})
export class UserReviewComponent implements OnInit {

  @Input() review: ReviewResp;
  detailTypeEnum = DetailTypeEnum;

  constructor() {

  }

  ngOnInit(): void {
      
  }
}
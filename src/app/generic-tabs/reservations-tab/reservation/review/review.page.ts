import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, NavController } from '@ionic/angular';
import { DetailsType } from 'src/app/shared/models/DetailsType.model';
import { Review, ReviewDetail } from 'src/app/shared/models/Review.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { ReviewService } from './review.service';

@Component({
  selector: 'app-review',
  templateUrl: './review.page.html',
  styleUrls: ['./review.page.scss'],
})
export class ReviewPage implements OnInit {

  baseUrl: string;
  storeName: string;
  loading: boolean;
  companyId: number;
  reservationId:number;
  reviewDetail: ReviewDetail[]

  detailsType: DetailsType[];

  @ViewChild('area') area;
  sendLoading: boolean ;

  constructor(
    private reviewService: ReviewService,
    private router: Router,
    private storage: StorageService,
    private loadingCtrl: LoadingController,
    private navCtrl: NavController
  ) { }

  ngOnInit() {
    this.loading = true;
    this.sendLoading = true;
    this.reviewDetail = [];
    this.baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    this.storage.get('reviewed-store-details').then(reviewedSstoreDetails => {
      this.storeName = reviewedSstoreDetails.storeName;
      this.companyId = reviewedSstoreDetails.companyId;
      this.reservationId = reviewedSstoreDetails.reservationId;
    })
    this.reviewService.fetchReviewDetailTypes().subscribe((detailsType: any) => {
      if(detailsType) {
        this.detailsType = detailsType;
        this.detailsType.forEach(type => this.reviewDetail.push({stars: 0, type: type.code}))
        this.loading = false;
      }
      debugger;
    })
  }

  ionViewWillEnter() {
    
  }

  check() {
    let val: boolean = true;
    val = !this.reviewDetail.every(detail => detail.stars >= 1); 
    return val;
  }

  ratingChange(rating:number, detailType: number) {

    let detail = this.reviewDetail.find(reviewdetail => detailType === reviewdetail.type);
    const index =  this.reviewDetail.indexOf(detail);
    detail.stars = rating;
    this.reviewDetail[index] = detail;
    console.log(detail)
    console.log(rating)
    console.log(detailType)
    debugger;
  }

  back() {
    this.storage.remove('reviewed-store-details');
  }

  sendReview() {
    console.log(this.area)
    
    const review: Review = {
      header: {
        companyid: this.companyId,
        reservationid: this.reservationId,
        comment: this.area.value
      },
      detail: this.reviewDetail
    }
    debugger;
    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.reviewService.sendUserReview(review).subscribe(resp => {
        if(resp) {
          this.storage.remove('reviewed-store-details').then(resp => {
            this.navCtrl.navigateBack('/'+this.baseUrl+"/tabs/reservations-tab/reservation/" + this.reservationId );
            this.sendLoading = false;
          })
        }
        
        this.loadingCtrl.dismiss();
      })
    })

  }

}

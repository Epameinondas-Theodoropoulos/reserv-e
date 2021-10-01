import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { leavingAnimation } from 'src/app/shared/animation';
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
    private navCtrl: NavController, 
    private menuCtrl: MenuController,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.loading = true;
    this.sendLoading = true;
    this.reviewDetail = [];

    this.activatedRoute.paramMap.subscribe(params => {
      if(!params.has('id')) {
        const animations: NavigationOptions = { 
          animation: leavingAnimation
        }
        this.navCtrl.navigateBack("/home/tabs/reservations-tab", animations);
        return;
      }
      this.reservationId = parseInt(params.get('id'));



    });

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
      
    })
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false, 'm1');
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
    
    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.reviewService.sendUserReview(review).subscribe(resp => {
        if(resp) {
          this.storage.remove('reviewed-store-details').then(resp => {
            this.navCtrl.navigateBack("/home/tabs/reservations-tab/reservation/" + this.reservationId );
            this.sendLoading = false;
          })
        }
        
        this.loadingCtrl.dismiss();
      })
    })

  }

}

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { AuthService } from 'src/app/auth/auth.service';
import { leavingAnimation } from 'src/app/shared/animation';
import { DetailsType } from 'src/app/shared/models/DetailsType.model';
import { DetailTypeEnum } from 'src/app/shared/models/enums.model';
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
  storeId: number;
  reservationId: number;
  reviewDetail: ReviewDetail[]
  detailsType: DetailsType[];
  sendLoading: boolean;
  form: FormGroup;

  constructor(
    private reviewService: ReviewService,
    private storage: StorageService,
    private loadingCtrl: LoadingController,
    private navCtrl: NavController, 
    private menuCtrl: MenuController,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loading = true;
    this.sendLoading = true;
    this.reviewDetail = [];

    this.form = this.fb.group({
      detail: new FormControl(null, Validators.required),
      comment: new FormControl(null)
    });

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
      this.storeName = reviewedSstoreDetails?.storeName;
      this.storeId = reviewedSstoreDetails?.storeId;
      // this.reservationId = reviewedSstoreDetails.reservationId;
      if(!this.storeId || !this.storeName) {
        this.navCtrl.navigateBack("/home/tabs/reservations-tab/reservation/" + this.reservationId );
      }
    })
    this.reviewService.fetchReviewDetailTypes().subscribe((detailsType: DetailsType[]) => {
      if(detailsType) {
        this.detailsType = detailsType;
        this.detailsType.forEach(type => this.reviewDetail.push({stars: 0, type: type.code}))
        this.loading = false;
      }
      
    })
  }

  ionViewWillEnter(): void {
    this.menuCtrl.enable(false, 'm1');
  }

  check(): boolean {
    let val: boolean = true;
    val = !this.reviewDetail.every(detail => detail.stars >= 1); 
    return val;
  }

  ratingChange(rating: number, detailType: DetailTypeEnum): void {

    let detail = this.reviewDetail.find(reviewdetail => detailType === reviewdetail.type);
    const index =  this.reviewDetail.indexOf(detail);
    detail.stars = rating;
    this.reviewDetail[index] = detail;
    this.form.get('detail').patchValue(this.reviewDetail);
  }

  back(): void {
    this.storage.remove('reviewed-store-details');
  }

  sendReview(): void {

    if(!this.form.valid) {
      return;
    }
    
    const review: Review = {
      header: {
        storeId: this.storeId,
        reservationId: this.reservationId,
        comment: this.form.get('comment').value
      },
      detail: this.form.get('detail').value
    }
    
    this.loadingCtrl
    .create({ 
      keyboardClose: true,
      message: 'Ευχαριστούμε πολύ για την αξιολόγηση ❤'
    }).then(loadingel => {
      loadingel.present();
      this.reviewService.sendUserReview(review).subscribe(newPoints => {
        if(newPoints) {
          this.authService.updatePoints(newPoints);
          this.storage.remove('reviewed-store-details').then(resp => {
            this.navCtrl.navigateBack("/home/tabs/reservations-tab/reservation/" + this.reservationId );
            this.sendLoading = false;
          });
        }
        
        this.loadingCtrl.dismiss();
      })
    })

  }

}

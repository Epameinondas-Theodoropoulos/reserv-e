import { AfterViewInit, Component, Input, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { ReviewResp } from 'src/app/shared/models/Review.model';
import { ErrorService } from 'src/app/shared/services/error.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss'],
})
export class ReviewComponent implements OnInit, OnDestroy, AfterViewInit {

  isLoading;
  @Input() reservation: Reservations;
  baseUrl: string;
  timeDiff: number;
  wishDate: Date;
  @ViewChild("toolbar") toolbar;
  @Input() review: ReviewResp;
  existing: boolean;
  selectedSegment: string;
  reservationId: number;
  subs: Subscription[] = [];


  constructor(
    private router: Router,
    private renderer2: Renderer2,
    private storesService: StoresService,
    private errorService: ErrorService,
    private navCtrl: NavController,
    private activatedRoute: ActivatedRoute,
    private storage: StorageService,
    private loadingCtrl: LoadingController, 
    private modalController: ModalController
  ) { }

  ngOnInit() {
    // debugger;
    // console.log(this.review)
  }

  ngAfterViewInit() {
    this.renderer2.setStyle(this.toolbar.el, 'background-image', "url("+this.getIcon(this.reservation?.companyBannerId)+")");
  }

  
  getIcon(attachmentId: number) {
    if(attachmentId) {
      return this.storesService.getIcon(attachmentId);
    }
   
  }

  reservationAgain() {

  }

  close() {
    this.modalController.dismiss();
  }

  ngOnDestroy() {
    debugger;
    this.subs.forEach(sub => sub.unsubscribe());
  }

}

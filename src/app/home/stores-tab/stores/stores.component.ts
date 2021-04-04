import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../../shared/animation';
import { MinimumReservation } from '../../../shared/models/minimumReservation.model';
import { Schedule } from '../../../shared/models/schedule.model';
import { Store } from '../../../shared/models/store.model';
import { StoresService } from '../../../shared/services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss'],
})
export class StoresComponent implements OnInit, AfterViewInit, AfterViewChecked, AfterContentInit {

  @Input('storeType') storeType: string;
  @Input('Stores') Stores: Store[];
  @Input('storesRating') storesRating: number[];
  @Input('storeLoading') storeLoading: boolean;
  @Input('storesScheduling') storesScheduling: Schedule[];
  stores: Store[];
  isLoading: boolean = false;
  refresh: boolean = false;
  parties_lives: string;


  constructor(
    private storesService: StoresService,
    private navCtrl: NavController 
  ) { }

  ngOnInit() {
    console.log('Stores Oninit')


  }

  reducer(acc:string , item:any) {
    if(acc === '') {
      return acc + item.day;
    }
    return acc + '-'+item.day;
  }

  ngAfterViewInit() {
    console.log('Stores AfterViewInit')

   
  }

  ngAfterContentInit() {
    console.log('Stores AfterContentInit')
  }
  ngAfterViewChecked() {
    // console.log('Stores AfterViewChecked')
    this.isLoading = true;
    // this.stores = [];
        // this.initRegularPostsSubscription = this.postsService.fetchPosts(false).subscribe(() => {
    //   this.isLoading = false;
       
    //  });

    


  }

  onClickStore(store: Store) {
    console.log("clicked store");
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation
    }

    // this.navCtrl.navigateForward(['/', 'home', 'tabs', 'stores-tab', 'store', store.id], animations); //evala to paidi apo exw gia na figei i tab-bar apo to store.page
    this.navCtrl.navigateForward(['/', 'home', 'stores-tab', 'store', store.id], animations);

  }

  //   // fortwnei siga siga to infinitive scroll
  loadData(event) {
    console.log("loadData");

    // this.postsService.fetchPosts(false).subscribe(reguralPosts => {
      console.log("Done");

      event.target.complete();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      if (this.Stores.length === 5) {
        event.target.disabled = true;
      }
    // });
  }

}
import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { MinimumReservation } from '../../models/minimumReservation.model';
import { Store } from '../../models/store.model';
import { StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss'],
})
export class StoresComponent implements OnInit, AfterViewInit, AfterViewChecked, AfterContentInit {

  @Input('storeType') storeType: string;
  @Input('Stores') Stores: Store[];
  @Input('storesRating') storesRating: number[];
  stores: Store[];
  isLoading: boolean = false;
  refresh: boolean = false;


  constructor(
    private storesService: StoresService
  ) { }

  ngOnInit() {
    console.log('Stores Oninit')
    // this.stores = this.storesService.stores;
  }



  ngAfterViewInit() {
    console.log('Stores AfterViewInit')
   
  }

  ngAfterContentInit() {
    console.log('Stores AfterContentInit')
  }
  ngAfterViewChecked() {
    console.log('Stores AfterViewChecked')
    this.isLoading = true;
    // this.stores = [];
        // this.initRegularPostsSubscription = this.postsService.fetchPosts(false).subscribe(() => {
    //   this.isLoading = false;
       
    //  });
  }

  onClickStore(store: Store) {
    console.log("clicked store");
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

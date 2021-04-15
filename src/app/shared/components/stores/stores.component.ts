import { AfterContentInit, AfterViewChecked, AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { enter_leavingAnimation } from '../../animation';
import { MinimumReservation } from '../../models/minimumReservation.model';
import { Schedule } from '../../models/schedule.model';
import { Store } from '../../models/store.model';
import { StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.scss'],
})
export class StoresComponent implements OnInit, AfterViewInit, AfterViewChecked, AfterContentInit {

  @Input('Stores') Stores: Store[];
  @Input('storesRating') storesRating: number[];
  @Input('storeLoading') storeLoading: boolean;
  @Input('storesScheduling') storesScheduling: Schedule[];
  @Input('currentDay') currentDay: string;
  @Input('filteredFlag') filteredFlag: boolean;

  days = [
    {id: '0', value: 'Κυριακή', number: 0},
    {id: '1', value:'Δευτέρα', number: 1},
    {id: '2', value:'Τρίτη', number: 2},
    {id: '3', value:'Τετάρτη', number: 3},
    {id: '4', value:'Πέμπτη', number: 4},
    {id: '5', value:'Παρασκευή', number: 5},
    {id: '6', value:'Σάββατο', number: 6},
    
  ]; 
  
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
    console.log(this.storesScheduling)

  }

  reducer(acc:string , item:any) {
    if(acc === '') {
      return acc + item;
    }
    return acc + '-'+item;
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

    this.navCtrl.navigateForward(['/', 'listing', 'tabs', 'stores-tab', 'store', store.id], animations); //evala to paidi apo exw gia na figei i tab-bar apo to store.page
    // this.navCtrl.navigateForward(['/', 'listing', 'stores-tab', 'store', store.id], animations);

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
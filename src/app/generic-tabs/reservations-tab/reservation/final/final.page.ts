import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonDatetime, LoadingController, MenuController, ModalController, NavController, Platform } from '@ionic/angular';
import { ErrorCodes, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { Calendar } from '@ionic-native/calendar/ngx';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-final',
  templateUrl: './final.page.html',
  styleUrls: ['./final.page.scss'],
})
export class FinalPage implements OnInit, OnDestroy {

  preReservationDetails: ReservationDetails;
  loading: boolean;
  platformSub$: Subscription;
  theEnd: boolean = true;

  constructor(
    private storage: StorageService,
    private navCtrl: NavController,
    private calendar: Calendar,
    private platform: Platform,
    private menuCtrl: MenuController,
    private router: Router,
    private loadingCtrl: LoadingController
  )  {
    this.menuCtrl.enable(false, 'm1');
  }

  ngOnInit() {
    this.loading = true;
    this.theEnd = true;
    this.storage.get('preReservationDetails').then(preReservationDetails => {
      this.preReservationDetails = preReservationDetails;
      this.loading = false;
      this.storage.remove('preReservationDetails');
      this.storage.remove('storeDetails');
    });

    this.platformSub$ = this.platform.backButton.subscribeWithPriority(1000, () => {
    });
  }

  async presentLoading() {
    const loading = await this.loadingCtrl.create({
      duration: 2000
    });
    await loading.present();
    this.theEnd = false;
    const options: NavigationOptions = {
      animationDirection: 'forward'
    }
    
    const baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
    if(baseUrl === 'home') {
      // It comes from reservation-tab of home. So need to go to home-tab. But when we go again to the reservation-tab has remained
      // the same state (final) from previous because we are at the sames tabs. So we go to listing ( the second tabs)
      debugger;
      this.navCtrl.navigateRoot('/listing', options).then(resp => {
        this.navCtrl.navigateRoot('/home/tabs/reservations-tab', options).then(resp => {
          this.loadingCtrl.dismiss();
        }) //problima sthn metavasi sto home. me ayton ton tropo fainetai gia ligo na kanei swsti metavasi. Ligo bakalistiko
      })
    } else {
      debugger;
      this.navCtrl.navigateRoot('/home', options);
      this.loadingCtrl.dismiss();
    }

  }

  goHome() {

    this.presentLoading();
    // const options: NavigationOptions = {
    //   animationDirection: 'forward'
    // }
    // const baseUrl = this.router.url.includes('/home/') ? 'listing' : 'home';
    // this.navCtrl.navigateRoot('/listing', options).then(resp => {
    //   this.navCtrl.navigateRoot('/home', options); //problem προβλημα με την μεταβαση οταν ειναι στο home
    //   debugger;
    //   this.loadingCtrl.dismiss();
    // })
    
  }

  // iOS specifics
  // Supported methods: find, create, modify, delete, ..
  // All methods work without showing the native calendar. Your app never loses control.
  // Tested on iOS 6+.
  // On iOS 10+ you need to provide a reason to the user for Calendar access. This plugin adds an empty NSCalendarsUsageDescription key to the /platforms/ios/*-Info.plist file which you can override with your custom string. To do so, pass the following variable when installing the plugin:
  // cordova plugin add cordova-plugin-calendar --variable CALENDAR_USAGE_DESCRIPTION="This app uses your calendar"


  // Android specifics
  // Supported methods on Android 4: find, create (silent and interactive), delete, ..
  // Supported methods on Android 2 and 3: create interactive only: the user is presented a prefilled Calendar event. Pressing the hardware back button will give control back to your app.

  addToCalendar() {
    let title: string;
    let notes: string;
    if(this.preReservationDetails.storeType === StoreTypeIdEnum.rakadika) {
      title = 'Κράτηση στο ' + this.preReservationDetails.name;
      notes = 'Θα ξεσαλώσουμε';
    } else {
      title = 'Κράτηση στο ' + this.preReservationDetails.name + ' Club';
      notes = 'Θα παρτάρουμε τρελά';
    }
    
    const location = this.preReservationDetails.address.address + ', ' + this.preReservationDetails.address.city;
    const wishDate: Date = new Date(this.preReservationDetails.reservationDay.date);
    let newDate = new Date( wishDate.getTime() + (1000 * 60 * 60 * 24));
    newDate.setHours(0,0,0,0);
    const endDate: Date = newDate;
    // this.calendar.createCalendar(title).then(resp => {
    //   debugger;
    //   // this.goHome();
    // })
    // debugger;
    // this.calendar.createEvent(title, location, notes, wishDate, endDate).then(resp => {
    //   debugger;
    //   // this.goHome();
    // })
    // debugger;
    this.calendar.createEventInteractively(title, location, notes, wishDate, endDate).then(resp => {
      debugger;
      // this.goHome();
    })
  }

  scheduleCalendarEvent() {
    this.calendar.hasReadWritePermission().then((result)=>{
    if(!result) {
        this.calendar.requestReadWritePermission().then((v)=>{
            this.addToCalendar();
        },(r)=>{
            console.log("Rejected");
        })
    }
    else {
        this.addToCalendar();
    }
    })
  }

  sharedReservation() {
    // θα φτιαχνει ενα ωραιο γραφικο για να το βαζει στο story και για κοινοποιηση στο fb
  }

  ngOnDestroy() {
    this.platformSub$.unsubscribe();
  }

}

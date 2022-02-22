import { Component, Input, OnInit } from '@angular/core';
import { StoreTypeIdEnum } from '../../models/enums.model';
import { Reservations } from '../../models/Reservations.model';
import { StoresService } from '../../services/stores.service';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { LaunchNavigator, LaunchNavigatorOptions } from '@ionic-native/launch-navigator/ngx';

@Component({
  selector: 'app-review-reservation-user-detail',
  templateUrl: './review-reservation-user-detail.component.html',
  styleUrls: ['./review-reservation-user-detail.component.scss'],
})
export class ReviewReservationUserDetailComponent implements OnInit {

  @Input() reservation: Reservations;
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private storesService: StoresService,
    private geolocation: Geolocation,
    private launchNavigator: LaunchNavigator
  ) { }

  ngOnInit(): void {}

  getIcon(attachmentId: number): string {
    if(attachmentId) {
      return this.storesService.getIcon(attachmentId);
    }
  }

  navigateToStore(): void {
    this.geolocation.getCurrentPosition().then((resp) => {
  
      // this is the position of the user
      const latitude = resp.coords.latitude;
      const longitude = resp.coords.longitude;


      let options: LaunchNavigatorOptions = {
        start: [ latitude, longitude],
        app: this.launchNavigator.APP.GOOGLE_MAPS
      };
      
      // this is the position of the store
      this.launchNavigator.navigate([this.reservation.address.coordinates.lat, this.reservation.address.coordinates.lon], options)
        .then(
          success => console.log('Launched navigator'),
          error => console.log('Error launching navigator', error)
        );


    }).catch((error) => {
      console.log('Error getting location', error);
    });
  }

}

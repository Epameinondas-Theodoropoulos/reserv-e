import { Injectable } from "@angular/core";
import { NativeGeocoder, NativeGeocoderResult, NativeGeocoderOptions } from '@ionic-native/native-geocoder/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';

import { Item } from "../models/item.model";
import { BehaviorSubject, EMPTY, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { StorageService } from "./storage.service";
import { ErrorCodesEnum } from "../models/enums.model";
import { Platform } from "@ionic/angular";
import { CITIES } from "./mock-data.service";
import { ErrorService } from "./error.service";
import { CitiesData } from "../models/location.model";

@Injectable({ providedIn: "root" })
export class LocationService {

    latitude: any = 0; //latitude
    longitude: any = 0; //longitude
    _address = new BehaviorSubject<CitiesData>(null);
    _position = new Subject<NativeGeocoderResult>();
    private geolocation: Geolocation = new Geolocation();
    private nativeGeocoder: NativeGeocoder = new NativeGeocoder();
    options = {
        timeout: 10000, 
        enableHighAccuracy: true, 
        maximumAge: 3600
      };

      constructor(
        private appHttpClient: ApplicationHttpClient,
        private storage: StorageService,
        private platform: Platform,
        private errorService: ErrorService
    ) {}

    get address() {
        return this._address.asObservable();
    }

    get position() {
        return this._position.asObservable();
    }

        // use geolocation to get user's device coordinates
    getCurrentCoordinates() {
       return this.geolocation.getCurrentPosition(this.options).then((resp) => {
            
            console.log(resp)
            this.latitude = resp.coords.latitude;
            this.longitude = resp.coords.longitude;
            return this.getAddress(this.latitude, this.longitude);
        }).catch((error) => {
            console.log('Error getting location 1 ', error);
        });
    }

      // geocoder options
    nativeGeocoderOptions: NativeGeocoderOptions = {
        useLocale: true,
        maxResults: 5
    };


    // get address using coordinates
    getAddress(lat,long) {
       return this.nativeGeocoder.reverseGeocode(lat, long, this.nativeGeocoderOptions)
        .then((res: NativeGeocoderResult[]) => {
            
           this._position.next(res[0]);

        // let addr = this.pretifyAddress(res[0]);

            return this.getPerioxi(res[0])
            .subscribe({
              next: (perioxi: CitiesData) => {
                
                this._address.next(perioxi);
              },
              error: (error) => {
                console.log(error)
              }
            }
            );
        }).catch((error: any) => {
            alert('Error getting location 2'+ JSON.stringify(error));
        // 
        });
    }

    updateCity(city: CitiesData) {
      this._address.next(city);
    }


    getPerioxi(position?: NativeGeocoderResult) {

      let geocoder;
      if(this.platform.is('desktop')) {
        /***Desktop***/
        geocoder = {
          "postalCode": 13123,
          "latitude": 38.042057199999995,
          "longitude": 23.6849554,
          "countryCode": "GR",
          "locality": "Ilion"
        };
      } else {
        geocoder = {
          "postalCode": position.postalCode,
          "latitude": position.latitude,
          "longitude": position.longitude,
          "countryCode": position.countryCode,
          "locality": position.locality
        };
      }

      return of(CITIES)
      // return this.appHttpClient.post(environment.endpoints.listing.areas, geocoder) //epistrefei me to kinito tis poleis, apla den epistrefei ta swsta dedomena gia Athina
      .pipe(
        tap((cities: any) => {
          // 
          if(cities) {
            this.storage.set('perioxesList', cities.cities);
            console.log(cities.cities)
          }
        }),
        map((cities: any) => {
          console.log('CITIES: ',cities);
          console.log('Current City: ',cities.currentCity);
          if(cities) { //to vazeis (false) an theleis na elenxeis ti ginetai an den vriskei perioxi
            this.storage.set('map_current_city', cities.currentCity);
            this._address.next(cities.currentCity); // prosorino
            return cities.currentCity;
          } 
          return throwError(ErrorCodesEnum.NO_PLACE_FOUND);
          // throw ErrorCodesEnum.NO_PLACE_FOUND;
        }),
        catchError(err => {
          
          // this._address.next(err); //test an den vrethei perioxi
          this.errorService.generalFailedAlert('Οουπς...', 'Δεν μπορούμε να βρούμε σε πιο μέρος βρίσκεστε');
          return EMPTY;
        }),

      );
    }

    
    // address
    pretifyAddress(address){
        
        let obj = [];
        let data = "";
        for (let key in address) {
        obj.push(address[key]);
        }
        obj.reverse();
        for (let val in obj) {
        if(obj[val].length)
        data += obj[val]+', ';
        }
        return address;
        // return address.slice(0, -2);
    }

}

      // latitude: 37.422017
      // longitude: -122.0840703
      // countryCode: "US"
      // countryName: "United States"
      // postalCode: "94043"
      // administrativeArea: "California"
      // subAdministrativeArea: "Santa Clara County"
      // locality: "Mountain View"
      // subLocality: ""
      // thoroughfare: "Amphitheatre Parkway"
      // subThoroughfare: "1600"
      // areasOfInterest: Array(1)
      //   0: "1600"

      // latitude: 38.0270498
      // longitude: 23.6974923
      // countryCode: "GR"
      // countryName: "Greece"
      // postalCode: "131 21"
      // administrativeArea: ""
      // subAdministrativeArea: ""
      // locality: "Ilion"
      // subLocality: ""
      // thoroughfare: "Thivon"
      // subThoroughfare: "457"
      // areasOfInterest: Array(1)
      //   0: "457"  

      // latitude: 38.042057199999995
      // longitude: 23.6849554
      // countryCode: "GR"
      // countryName: "Greece"
      // postalCode: "132 31"
      // administrativeArea: ""
      // subAdministrativeArea: ""
      // locality: "Petroupoli"
      // subLocality: ""
      // thoroughfare: "25is Martiou"
      // subThoroughfare: "87"
      // areasOfInterest: Array(1)
      //   0: "87" 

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

@Injectable({ providedIn: "root" })
export class LocationService {

    latitude: any = 0; //latitude
    longitude: any = 0; //longitude
    _address = new BehaviorSubject<string>('');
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
        private platform: Platform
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
    getAddress(lat,long){
       return this.nativeGeocoder.reverseGeocode(lat, long, this.nativeGeocoderOptions)
        .then((res: NativeGeocoderResult[]) => {
            
           this._position.next(res[0]);

        // let addr = this.pretifyAddress(res[0]);

            return this.getPerioxi(res[0])
            .subscribe({
              next: (perioxi: string) => {
                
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

    _perioxes = [
        {
          id: 1,
          onoma: 'Αθήνα',
          subPerioxes: [
            {
                id: 1.1,
              onoma: 'Ανατολική Αττική'
            },
            {
                id: 1.2,
              onoma: 'Κέντρο'
            },
            {
                id: 1.3,
              onoma: 'Δυτικά Προάστια',
              subMeroi: [
                {
                    id: 1.31,
                  onoma: 'Ίλιον'
                },
                {
                    id: 1.32,
                  onoma: 'Πετρούπολη'
                },
                {
                    id: 1.33,
                  onoma: 'Αιγάλεω'
                },
                {
                    id: 1.34,
                  onoma: 'Χαιδάρι'
                },
                {
                    id: 1.35,
                  onoma: 'Καματερό'
                },
                {
                    id: 1.36,
                  onoma: 'Άγιοι Ανάργυροι'
                },
              ]
            },
            {
                id: 1.4,
              onoma: 'Νότια Προάστια'
            },
            {
                id: 1.5,
              onoma: 'Μεσόγεια'
            },
            {
                id: 1.6,
              onoma: 'Πειραιάς και Περίχωρα'
            },
            {
                id: 1.7,
              onoma: 'Βόρεια Προάστια',
              subMeroi: [
                {
                    id: 1.71,
                  onoma: 'Κηφησιά'
                },
                {
                    id: 1.72,
                  onoma: 'Άνοιξη'
                },
                {
                    id: 1.73,
                  onoma: 'Χαλάνδρι'
                },
              ]
            },
            {
                id: 1.8,
              onoma: 'Βορειοδυτικά Προάστια'
            },
          ]
        },
        {
            id: 2,
          onoma: 'Θεσσαλονίκη',
          subPerioxes: [
            {
                id: 2.1,
              onoma: 'Ανατολική Θεσσαλονίκη',
              subMeroi: [
                {
                    id: 2.11,
                  onoma: 'Ανάληψη'
                },
                {
                    id: 2.12,
                  onoma: 'Χαριλάου'
                },
                {
                    id: 2.13,
                  onoma: 'Καλαμαριά'
                },
                {
                    id: 2.14,
                  onoma: 'Τούμπα'
                },
              ]
            },
            {
                id: 2.2,
              onoma: 'Δυτική Θεσσαλονίκη',
              subMeroi: [
                {
                    id: 2.21,
                  onoma: 'Διαβατά'
                },
                {
                    id: 2.22,
                  onoma: 'ΑνάΕύοσμοςληψη'
                },
                {
                    id: 2.23,
                  onoma: 'Νεάπολη'
                },
              ]
            },
            {
                id: 2.3,
              onoma: 'Κεντρική Θεσσαλονίκη'
            },
            {
                id: 2.4,
              onoma: 'Περίχωρα Θεσσαλονίκης'
            },
            {
                id: 2.5,
              onoma: 'Υπόλοιπο Νομού Θεσσαλονίκης'
            },
          ]
        },
        {
            id: 3,
          onoma: 'Πάτρα'
        }
    ]

    perioxes = {
        currentCityId: 1,
        currentCity: 'Αθήνα',
        perioxes: this._perioxes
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


      return this.appHttpClient.post(environment.endpoints.listing.areas, geocoder) //epistrefei me to kinito tis poleis, apla den epistrefei ta swsta dedomena gia Athina
      .pipe(
        tap((cities: any) => {
          // 
          if(cities) {
            this.storage.set('perioxesList', cities.cities);
            console.log(cities.cities)
          }
        }),
        map((cities: any) => {
          console.log(cities)
          if(cities) { //to vazeis (false) an theleis na elenxeis ti ginetai an den vriskei perioxi
            return cities.currentCity;
          } 
          // return of('athina');
          return throwError(ErrorCodesEnum.NO_PLACE_FOUND);
          // throw ErrorCodesEnum.NO_PLACE_FOUND;
        }),
        // catchError(err => {
        //   
        //   // this._address.next(err); //test an den vrethei perioxi
        //   return EMPTY;
        // }),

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

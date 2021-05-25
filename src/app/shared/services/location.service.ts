import { Injectable } from "@angular/core";
import { NativeGeocoder, NativeGeocoderResult, NativeGeocoderOptions } from '@ionic-native/native-geocoder/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';

import { Item } from "../models/item.model";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";
import { delay, map, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { StorageService } from "./storage.service";

@Injectable({ providedIn: "root" })
export class LocationService {

    latitude: any = 0; //latitude
    longitude: any = 0; //longitude
    _address = new Subject<string>();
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
    ) {}

    get address() {
        return this._address.asObservable();
    }

    get position() {
        return this._position.asObservable();
    }

        // use geolocation to get user's device coordinates
    getCurrentCoordinates() {
        debugger
       return this.geolocation.getCurrentPosition(this.options).then((resp) => {
            debugger;
            console.log(resp)
            this.latitude = resp.coords.latitude;
            this.longitude = resp.coords.longitude;
            return this.getAddress(this.latitude, this.longitude);
        }).catch((error) => {
            console.log('Error getting location 1 ', error);
            debugger;
        });
    }

      // geocoder options
    nativeGeocoderOptions: NativeGeocoderOptions = {
        useLocale: true,
        maxResults: 5
    };


    // get address using coordinates
    getAddress(lat,long){
        debugger;
       return this.nativeGeocoder.reverseGeocode(lat, long, this.nativeGeocoderOptions)
        .then((res: NativeGeocoderResult[]) => {
            debugger;
           this._position.next(res[0]);

        // let addr = this.pretifyAddress(res[0]);

            return this.getPerioxi(res[0])
            .subscribe(perioxi => {
                debugger;
                this._address.next(perioxi);
            });
        }).catch((error: any) => {
            alert('Error getting location 2'+ JSON.stringify(error));
        debugger;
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
      let temp = {
        "postalCode": 14231,
        "latitude": 38.042057199999995,
        "longitude": 23.6849554,
        "countryCode": "GR",
        "locality": "Petroupoli"
      }
      return this.appHttpClient.post(environment.endpoints.listing.areas, temp)
      .pipe(
        tap((cities: any) => {
          // debugger;
            this.storage.set('perioxesList', cities.cities)
        }),
          map((perioxes: any) => {
            // debugger;
            return perioxes.currentCity;
        })
      );
    }

    
    // address
    pretifyAddress(address){
        debugger;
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

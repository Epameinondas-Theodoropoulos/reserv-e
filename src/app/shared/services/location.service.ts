import { Injectable } from "@angular/core";
import { NativeGeocoder, NativeGeocoderResult, NativeGeocoderOptions } from '@ionic-native/native-geocoder/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';

import { Item } from "../models/item.model";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";
import { delay } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class LocationService {

    latitude: any = 0; //latitude
    longitude: any = 0; //longitude
    address = new Subject<string>();
    private geolocation: Geolocation = new Geolocation();
    private nativeGeocoder: NativeGeocoder = new NativeGeocoder();
    options = {
        timeout: 10000, 
        enableHighAccuracy: true, 
        maximumAge: 3600
      };

    addr() {
        return this.address.asObservable();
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

    obs: Observable<string>;
    // get address using coordinates
    getAddress(lat,long){
        debugger;
       return this.nativeGeocoder.reverseGeocode(lat, long, this.nativeGeocoderOptions)
        .then((res: NativeGeocoderResult[]) => {
            debugger;
        // let addr = this.pretifyAddress(res[0]);
            const locality = res[0].locality;
            // this.obs = 
            return this.getPerioxi(locality).subscribe(perioxi => {
                debugger;
                this.address.next(perioxi);
            });
        }).catch((error: any) => {
            alert('Error getting location 2'+ JSON.stringify(error));
        debugger;
        });
    }

    getPerioxi(locality: string) {
        return of('Αθηνα').pipe(delay(2000));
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

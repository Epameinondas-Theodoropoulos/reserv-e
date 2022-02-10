import { Injectable } from "@angular/core";
import { NativeGeocoderResult } from "@ionic-native/native-geocoder/ngx";
import { BehaviorSubject, EMPTY, Observable, of } from "rxjs";
import { catchError, delay, map, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import { MusicFilters } from "../models/music-filters.model";
import { Music } from "../models/Music.model";
import { LocationService } from "./location.service";
import * as moment from 'moment';
import { HOME_PAGE_IMAGES, MUSIC, NEW_ENTRY_STORES } from "./mock-data.service";
import { ListingStores } from "../models/listingStores.model";

@Injectable({ providedIn: "root" })
export class SharedDataService {



    private _musicsList = new BehaviorSubject<MusicFilters[]>([]);
    
    get musicsListObs() {
      return this._musicsList.asObservable();
    }

    private _homePageImages = new BehaviorSubject<string[]>([]);

    get homePageImagesObs() {
      return this._homePageImages.asObservable();
    }

    private _newEntrysStores = new BehaviorSubject<ListingStores[]>([]);

    get newEntrysStoresObs() {
      return this._newEntrysStores.asObservable();
    }

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private locationService: LocationService
    ) {}

    fetchSharedData() {
        this.fetchMusic().subscribe(musicFilters => {
            this._musicsList.next(musicFilters);
        });

        this.fetchHomePageImages().subscribe(gomePageImages => {
          this._homePageImages.next(gomePageImages);
        });

        this.fetchNewEntrysStores().subscribe(newEntrysStores => {
          this._newEntrysStores.next(newEntrysStores);
        })
        
        //vazoume kai alla paromoia pou theloume na ta paroume me to pou xekinisei h efarmogi kai na ta kalesoume opou theloume 
        // mesa sthn efarmogi gia na ta paroume kateytheian
    }

    private fetchNewEntrysStores(): Observable<ListingStores[]> {
      return of(NEW_ENTRY_STORES).pipe(delay(1000));
    }

    private fetchHomePageImages(): Observable<string[]> {
      return of(HOME_PAGE_IMAGES).pipe(delay(1000));
    }

    private fetchMusic(): Observable<any> {

      return of(MUSIC)
        // return this.appHttpClient.get(environment.endpoints.listing.musics)
        .pipe(
          delay(1000),
            map((musics: Music[]) => {
               let musicFilters: MusicFilters [] = [];
               musics.forEach(music => {
                musicFilters.push({
                  music: music.name,
                  isChecked: false,
                  id: music.id
                })
               })
               return musicFilters;
            }),
            catchError(error => {
              // console.log('Error to fetch musics: ' + error);
              
              return EMPTY;
            })
        )
      }

      getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

}
import { Injectable } from "@angular/core";
import { NativeGeocoderResult } from "@ionic-native/native-geocoder/ngx";
import { BehaviorSubject, Observable, of } from "rxjs";
import { delay, map, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import { musicFilters } from "../models/music-filters.model";
import { LocationService } from "./location.service";

@Injectable({ providedIn: "root" })
export class SharedDataService {



    private _musicsList = new BehaviorSubject<musicFilters[]>([]);

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private locationService: LocationService
    ) {}

    fetchSharedData() {
        this.fetchMusic().subscribe(musicFilters => {
            this._musicsList.next(musicFilters);
        })
        
        //vazoume kai alla paromoia pou theloume na ta paroume me to pou xekinisei h efarmogi kai na ta kalesoume opou theloume 
        // mesa sthn efarmogi gia na ta paroume kateytheian
    }

    get musicsListObs() {
      return this._musicsList.asObservable();
  }

    musics = [
        {music: "Mainstream", id: 1},
        {music: "RnB", id: 2},
        {music: "Τσιφτετέλια", id: 3},
        {music: "House", id: 4},
        {music: "Λαικα", id: 5},
        {music: "Rock/Metal", id: 6},
        {music: "Trap", id: 7},
        {music: "Hip Hop", id: 8},
      ];
  

    private fetchMusic(): Observable<any> {
        
        // return of(this.musics)
        // .pipe(
        //   delay(500),
        //     map(musics => {
        //        let musicFilters: musicFilters [] = [];
        //        musics.forEach(music => {
        //         musicFilters.push({
        //           music: music.music,
        //           isChecked: false,
        //           id: music.id
        //         })
        //        })
        //        return musicFilters;
        //     })
        // )

        return this.appHttpClient.get(environment.endpoints.listing.musics)
        .pipe(
            map((musics: {name: string, id: number }[]) => {
               let musicFilters: musicFilters [] = [];
               musics.forEach(music => {
                musicFilters.push({
                  music: music.name,
                  isChecked: false,
                  id: music.id
                })
               })
               return musicFilters;
            })
        )
      }

      

}
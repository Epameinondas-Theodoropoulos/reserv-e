import { Injectable } from "@angular/core";
import { BehaviorSubject, EMPTY, Observable, of, throwError, timer } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { MusicFilters } from "../models/music-filters.model";
import { Music } from "../models/Music.model";
import * as moment from 'moment';
import { HOME_PAGE_IMAGES, MUSIC, NEW_ENTRY_EVENTS, NEW_ENTRY_STORES, NOTIFICATIONS, STORES_COORDINATIONS } from "./mock-data.service";
import { ListingStores } from "../models/listingStores.model";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "../models/enums.model";
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { Notifications } from "../models/Notifications.model";
import * as _ from 'lodash';
import { FeaturedEvents } from "../models/FeaturedEvents.model";
import { StoresMap } from "../models/StoresMap.model";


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

    private _newEntrysEvents = new BehaviorSubject<FeaturedEvents[]>([]);

    get newEntrysEventsObs() {
      return this._newEntrysEvents.asObservable();
    }

    private _generalNotifications = new BehaviorSubject<number>(0);

    // get generalNotifications() {
    //   return this._generalNotifications.asObservable();
    // }

    // private _userNotifications = new BehaviorSubject<any>('');

    // get userNotifications() {
    //   return this._userNotifications.asObservable();
    // }

    private _notifications = new BehaviorSubject<Notifications[]>([]);

    get notifications() {
      return this._notifications.asObservable();
    }

    constructor(
      private authService: AuthService,
      private appHttpClient: ApplicationHttpClient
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
        });

        this.fetchNewEntrysEvents().subscribe(newEntryEvents => {
          this._newEntrysEvents.next(newEntryEvents);
        })
        
        //vazoume kai alla paromoia pou theloume na ta paroume me to pou xekinisei h efarmogi kai na ta kalesoume opou theloume 
        // mesa sthn efarmogi gia na ta paroume kateytheian
    }

    getNotifications(): void {
      let interval$ = timer(0, 30000);
      interval$.pipe(
        switchMap(() => this.authService.userIsAuthneticated),
        switchMap((userIsAuthneticated) => this.fetchNotifications(userIsAuthneticated))
      ).subscribe(userNotifications => {
        console.log('FETCH_NOTIFICATIONS');
        this._notifications.next(userNotifications);
      })
    } 

    private fetchNewEntrysStores(): Observable<ListingStores[]> {
      return of(NEW_ENTRY_STORES).pipe(delay(1000));
    }

    private fetchNewEntrysEvents(): Observable<FeaturedEvents[]> {
      return of(NEW_ENTRY_EVENTS).pipe(delay(1000));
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
              
              return EMPTY;
            })
        )
      }

    getUtcOffset(date: Date): Date {
      return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    deleteNotification(notification: Notifications, notifications: Notifications[]) {
      // this.appHttpClient.delete(notification.id)
      return of(true).pipe(
          tap(() => {
              const index = notifications.indexOf(notification);
              notifications.splice(index,1);
              this._notifications.next(notifications);
          }),
          catchError(error => {              
            return EMPTY;
          })
      );
  }

    private fetchNotifications(userIsAuthneticated: boolean): Observable<Notifications[]> {
      const not = _.cloneDeep(NOTIFICATIONS);
      return of(not)
      // return this.appHttpClient.get<Notifications[]>()
      .pipe(
        catchError(error => {          
          return EMPTY;
        })
      );
    }

    fetchStoreCoordinations(): Observable<StoresMap[]> {
      return of(STORES_COORDINATIONS).pipe(delay(1500));
    }
}
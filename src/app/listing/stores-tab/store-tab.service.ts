import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthModalService } from "src/app/auth-modal/auth-modal.service";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingReq } from "src/app/shared/models/listingReq.model";
import { ListingStore } from "src/app/shared/models/ListingStore.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentReservations } from "src/app/shared/models/RecentReservations.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class StoreTabService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService
    ) {}


    listingStores: ListingStores[] = [
        {
            id: 1,
            name: 'Mylos',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 5,
            hasParties: false,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 61,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 2,
            name: 'Jojo',
            city: 'Αθήνα',
            stars: 2,
            starsCount: 7,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 62,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: false
        },
        {
            id: 3,
            name: 'Voodoo',
            city: 'Αθήνα',
            stars: 3.5,
            starsCount: 34,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 63,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 4,
            name: 'Dirty Blonde',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 453,
            hasParties: false,
            hasDeals: false,
            attachmentId: 7,
            minimumReservationPrice: 64,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 5,
            name: 'Why Sleep',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 6787,
            hasParties: false,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 65,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: false
        },
        {
            id: 6,
            name: 'Kolasi',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 123,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 66,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        }
    ]

    listingStore: ListingStore[] = [
        {
            id: 1,
            storeType: StoreTypeIdEnum.clubs,
            name: 'Mylos',  
            attachmentId: 7,
            bannerId: 7, 
            isFavourite: false,
            stars: 4.5,
            starsCount: 2345,
            address: {
                address: 'Κώστα Βάρναλη 67',
                city: 'Πετρούπολη',
                postalCode: '13123'
            },
            lastReservations: [
                {
                    bottles: 3,
                    persons: 10,
                    offerDescription: null
                    
                },
                {
                    bottles: 5,
                    persons: 12,
                    offerDescription: null
                },
                {
                    bottles: 4,
                    persons: 11,
                    offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
                },

            ],
            weeklySchedule: [
                {
                    day: 2,
                    isOpen: true,
                    hasEvent: true,
                    deals: [
                        {
                            id: 1,
                            maxPeople: 12,
                            price: 240,
                            description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια'

                        },
                    ],
                    eventName: 'Τα σπάμε όλα',
                    musics: [
                        {
                            id: 1,
                            name: 'Mainstream Ελληνικα'
                        },
                        {
                            id: 2,
                            name: 'Λαικα'
                        },
                        {
                            id: 3,
                            name: 'Τσιφτετέλια'
                        }
                    ] ,
                    person: 6,
                    price: 81.1,
                    
                },
                {
                    day: 5,
                    isOpen: true,
                    hasEvent: true,
                    deals: [
                        {
                            id: 1,
                            maxPeople: 12,
                            price: 240,
                            description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια'

                        },
                        {
                            id: 2,
                            maxPeople: 12,
                            price: 320,
                            description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια'

                        }
                    ],
                    eventName: 'Τα σπάμε όλα',
                    musics: [
                        {
                            id: 1,
                            name: 'Mainstream Ελληνικα'
                        },
                        {
                            id: 2,
                            name: 'Λαικα'
                        },
                        {
                            id: 3,
                            name: 'Τσιφτετέλια'
                        }
                    ] ,
                    person: 6,
                    price: 82.1,
                    
                }
            ]
        },   
    ]

    step2StoresDetails = {
        id: 10,
        storeType: StoreTypeIdEnum.rakadika,
        name: 'Aigaleraki', 
        bannerId: 7, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123'
        },
        lastReservations: [
            {
                bottles: 3,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 5,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 4,
                persons: 11,
                offerDescription: 'ΔΩΡΟ 2 μπασκέτες υποβρήχεια'
            },

        ], 
        weeklySchedule: [
            {
                day: 1,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια'

                    },
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 81,
                times: [
                    {
                        hours: '18',
                        minutes: '00',
                        discount: '20'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        discount: '10'
                    },
                    {
                        hours: '20',
                        minutes: '30',
                        discount: '5'
                    },
                ]
            },
            {
                day: 4,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια'

                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια'

                    }
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 82,
                times: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '35'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '5'
                    },
                ]
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια'

                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια'

                    }
                ],
                eventName: 'Τα σπάμε όλα',
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                person: 6,
                price: 83,
                times: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '5'
                    },
                ]
            }
        ],
        
    }

    private _listingStores = new BehaviorSubject<ListingStores[]>([]);
    private _filteredListingStores = new BehaviorSubject<ListingStores[]>([]);
    private _recentReservations = new BehaviorSubject<RecentReservations[]>([]);

    get listingStoresObs() {
        return this._listingStores.asObservable();
    }

    get filteredListingStoresObs() {
        return this._filteredListingStores.asObservable();
    }

    get recentReservationsObs() {
        return this._recentReservations.asObservable();
    }

    fetchListingStores(currentDate: string, currentDay: number, type: number): Observable<any> {
        const request: ListingReq = {
            currentDate: currentDate,
            daysOfWeek: currentDay,
            storeType: type
        }
        debugger;
        return this.appHttpClient.post(environment.endpoints.listing.storeListing, request)
        // return of(this.listingStores)
        .pipe (
            tap(stores =>{
                this._listingStores.next(stores)
            })
        )
    }

    fetchStore(storeId: number): Observable<ListingStore> {
    
        // return this.authService.userId
        // .pipe(
        //     take(1),
        //     switchMap((userId: number) => {
        //         // debugger;
        //         // if(!userId) {
        //         //     // debugger;
        //         //     return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
        //         // }   
        //         return this.appHttpClient.get(environment.endpoints.listing.storeListing + '/' + storeId);
        //     }),
        //     map((store: any) => {
        //         console.log(store)
        //         debugger;
        //         let storeDetails: ListingStore = store;
        //         return storeDetails;
        //     })
        // )
        const store =  this.listingStore.find(store => store.id === storeId);
        return of(store).pipe(
            delay(500),
            map(store => {
                debugger;
                let storeDetails: ListingStore = store;
                return storeDetails;
            })
        );
    }

    getFilteredListing(currentDate: string, daysOfWeek: number, type: number, hasDeals: boolean, hasParties: boolean, musicIds: number[], sortBy: number): Observable<ListingStores[]> {
        const request: ListingReq = {
            currentDate: currentDate,
            daysOfWeek: daysOfWeek,
            storeType: type,
            hasDeals: hasDeals,
            hasParties: hasParties,
            musicIds: musicIds,
            sortBy: sortBy
        }
        // debugger;

        // return this.appHttpClient.post(environment.endpoints.listing.filteresStoreListing, request)
        // .pipe (
        //     tap(stores =>{
        //         this._filteredListingStores.next(stores)
        //     })
        // )

        return of(this.listingStores)
        .pipe(
            delay(1000)
        );
    }

    fetchRecentReservations(): Observable<any> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
                }   
                return this.appHttpClient.get(environment.endpoints.listing.recentReservations);
                // return of(this.mockRecentReservations);
            }),
            tap(recentReservations =>{
                debugger;
                this._recentReservations.next(recentReservations);
            })
        )

    }

    setFavouriteStore(storeId: number, favouriteflag: boolean): Observable<any> {
        const request = {
            companyId: storeId
        }

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   
                if(!favouriteflag) {
                    return this.appHttpClient.post(environment.endpoints.store.favourite, request);
                }
                
                return this.appHttpClient.delete(environment.endpoints.store.favourite + '/' + storeId);
            })
        )
    
    }

    // getFavouriteStore(storeId: number): Observable<any> {
    //     const request = {
    //         companyId: storeId
    //     }
    //     return this.authService.userId
    //     .pipe(
    //         take(1),
    //         switchMap((userId: number) => {
    //             debugger;
    //             if(!userId) {
    //                 return throwError(ErrorCodes.UNAUTHORIZED_USER);
    //             }   
    //             return this.appHttpClient.get(environment.endpoints.store.favourite, request);
    //         })
    //     )

    // }

    mockRecentReservations: RecentReservations[] = [
        {
            id: 1,
            attachmentId: 7,
            name: 'Mylos'
        },        
        {
            id: 1,
            attachmentId: 8,
            name: 'Voodoo'
        },
        {
            id: 1,
            attachmentId: 9,
            name: 'Boutique'
        },
    ]


    fetchStepStoreDetails(storeId: number) {
        return of(this.step2StoresDetails)
        .pipe(
            delay(500)
        )
    }
}
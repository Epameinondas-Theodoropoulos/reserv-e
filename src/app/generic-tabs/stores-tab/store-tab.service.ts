import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { BehaviorSubject, EMPTY, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { DetailType, ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingReq } from "src/app/shared/models/listingReq.model";
import { ListingStore } from "src/app/shared/models/ListingStore.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentReservations } from "src/app/shared/models/RecentReservations.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { mockRecentReservations, reservationsMock } from "src/app/shared/services/mock-data.service";
import { SharedDataService } from "src/app/shared/services/shared-data.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class StoreTabService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService,
        private sharedDataService: SharedDataService
    ) {}


    listingStores: ListingStores[] = [
        {
            id: 5,
            name: 'Ηλύσια Πεδία',
            city: 'Ζωγράφου',
            stars: 4.5,
            starsCount: 2345,
            hasParties: true,
            hasDeals: true,
            attachmentId: 9,
            minimumReservationPrice: 10,
            minimumReservationPersons: 5,
            storeType: 2,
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
        // {
        //     id: 3,
        //     name: 'Voodoo',
        //     city: 'Αθήνα',
        //     stars: 3.5,
        //     starsCount: 34,
        //     hasParties: true,
        //     hasDeals: true,
        //     attachmentId: 7,
        //     minimumReservationPrice: 63,
        //     minimumReservationPersons: 5,
        //     storeType: 1,
        //     isOpen: true
        // },
        // {
        //     id: 4,
        //     name: 'Dirty Blonde',
        //     city: 'Αθήνα',
        //     stars: 5,
        //     starsCount: 453,
        //     hasParties: false,
        //     hasDeals: false,
        //     attachmentId: 7,
        //     minimumReservationPrice: 64,
        //     minimumReservationPersons: 5,
        //     storeType: 1,
        //     isOpen: true
        // },
        // {
        //     id: 5,
        //     name: 'Why Sleep',
        //     city: 'Αθήνα',
        //     stars: 5,
        //     starsCount: 6787,
        //     hasParties: false,
        //     hasDeals: true,
        //     attachmentId: 7,
        //     minimumReservationPrice: 65,
        //     minimumReservationPersons: 5,
        //     storeType: 1,
        //     isOpen: false
        // },
        // {
        //     id: 6,
        //     name: 'Kolasi',
        //     city: 'Αθήνα',
        //     stars: 5,
        //     starsCount: 123,
        //     hasParties: true,
        //     hasDeals: true,
        //     attachmentId: 7,
        //     minimumReservationPrice: 66,
        //     minimumReservationPersons: 5,
        //     storeType: 1,
        //     isOpen: true
        // }
    ]

    listingStore: ListingStore[] = [
        {
            id: 1,
            storeType: StoreTypeIdEnum.clubs,
            name: 'Mylos',  
            attachmentId: 7,
            bannerId: 7, 
            isFavourite: true,
            stars: 4.5,
            starsCount: 2345,
            reviewsDetail: [
                {
                    stars: 5,
                    type: DetailType.entairainment
                },
                {
                    stars: 3.8,
                    type: DetailType.service
                },
                {
                    stars: 4.7,
                    type: DetailType.place
                }
            ],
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
                            description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
                            quantity: 3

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
                    dayTimes: []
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
                            description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                            quantity: 5

                        },
                        {
                            id: 2,
                            maxPeople: 12,
                            price: 320,
                            description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
                            quantity: 4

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
                    dayTimes: []
                }
            ]
        },   
        {
            id: 5,
            storeType: StoreTypeIdEnum.rakadika,
            name: 'Ηλύσια Πεδία',  
            attachmentId: 9,
            bannerId: 10, 
            isFavourite: false,
            stars: 4.5,
            starsCount: 2345,
            reviewsDetail: [
                {
                    stars: 5,
                    type: DetailType.entairainment
                },
                {
                    stars: 3.8,
                    type: DetailType.service
                },
                {
                    stars: 4.7,
                    type: DetailType.place
                }
            ],
            address: {
                address: 'Αδελφών Πιερράκου 50',
                city: 'Ζωγράφου',
                postalCode: '157 71'
            },
            lastReservations: [
                {
                    bottles: 0,
                    persons: 10,
                    offerDescription: null
                    
                },
                {
                    bottles: 0,
                    persons: 12,
                    offerDescription: null
                },
                {
                    bottles: 0,
                    persons: 8,
                    offerDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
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
                            maxPeople: 4,
                            price: 8,
                            description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'

                        },
                    ],
                    eventName: 'Τα τρώμε όλα',
                    musics: [] ,
                    person: 6,
                    price: 10,
                    dayTimes: [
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
                            discount: '50'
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
                            maxPeople: 6,
                            price: 10,
                            description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'

                        },
                        {
                            id: 2,
                            maxPeople: 6,
                            price: 10,
                            description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'

                        }
                    ],
                    eventName: 'Το έντεχνο το Live',
                    musics: [] ,
                    person: 6,
                    price: 10,
                    dayTimes: [
                        {
                            hours: '20',
                            minutes: '00',
                            discount: '5'
                        },
                        {
                            hours: '18',
                            minutes: '30',
                            discount: '20'
                        },
                        {
                            hours: '22',
                            minutes: '00',
                            discount: '0'
                        },
                    ]
                }
            ]
        },  
    ]

    step2StoresDetails = [
        {
        id: 1,
        storeType: StoreTypeIdEnum.clubs,
        name: 'Mylos', 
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
                day: 3,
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
                eventName: 'Τα σπάμε όλα 1',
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
                times: [ ]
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
                eventName: 'Τα σπάμε όλα 2',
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
                times: [ ]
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
                eventName: 'Τα σπάμε όλα 3',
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
                times: [ ]
            }
        ]
        
    },
    {
        id: 5,
        storeType: StoreTypeIdEnum.rakadika,
        name: 'Ηλύσια Πεδία', 
        bannerId: 10, 
        isFavourite: true,
        stars: 4.5,
        starsCount: 2345,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71'
        },
        lastReservations: [
            {
                bottles: 0,
                persons: 10,
                offerDescription: null
                
            },
            {
                bottles: 0,
                persons: 12,
                offerDescription: null
            },
            {
                bottles: 0,
                persons: 8,
                offerDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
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
                        maxPeople: 4,
                        price: 8,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 1 λίτρο κρασί'
    
                    },
                ],
                eventName: 'Τα τρώμε όλα',
                musics: [] ,
                person: 6,
                price: 10,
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
            },
            {
                day: 5,
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'
    
                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'
    
                    }
                ],
                eventName: 'Το έντεχνο το Live',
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
                price: 10,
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


        ]
    }
]





    private _listingStores = new Subject<ListingStores[]>();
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
        if(type === 5) {
            return of(this.listingStores).pipe(
                tap(stores => {
                    this._listingStores.next(stores)
                })
            )
        } else {
            const request: ListingReq = {
                currentDate: currentDate,
                daysOfWeek: currentDay,
                storeType: type,
                // hasDeals: ,
                // hasParties: 
            }
            return of(this.listingStores)
            // return this.appHttpClient.post(environment.endpoints.listing.storeListing, request)
            .pipe (
                tap((stores: ListingStores[]) =>{
                    this._listingStores.next(stores);
                }),
                catchError(error => {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση μαγαζιών');
                    return of([]);
                   
                    // return of(null);
                    // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
                })

            )
        }

    }

    fetchStore(storeId: number): Observable<ListingStore> {
    
        // return this.authService.userId
        // .pipe(
        //     take(1),
        //     switchMap((userId: number) => {
        //         // 
        //         if(!userId) {
        //             // 
        //             return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
        //         }   
        //         return this.appHttpClient.get(environment.endpoints.listing.storeListing + '/' + storeId);
        //     }),
        //     map((store: any) => {
        //         console.log(store)
                    //  
        //             // den epistrefei swsta ta deals maxPeople & price den yparxoun
        //         
        //         let storeDetails: ListingStore = store;
        //         return storeDetails;
        //     })
        // )
         ;
        const store =  this.listingStore.find(store => store.id === storeId);
        return of(store).pipe(
            delay(500),
            map(store => {
                // 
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
        

        // return this.appHttpClient.post<ListingStores[]>(environment.endpoints.listing.storeListing, request)
        // .pipe (
        //     tap(stores =>{
                
        //         this._filteredListingStores.next(stores)
        //     })
        // );

        return of(this.listingStores)
        .pipe(
            delay(1000)
        );
    }

    fetchRecentReservations(storeType: StoreTypeIdEnum): Observable<any> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
                }   
                const request = {
                    storeType
                }
                const params: HttpParams = this.appHttpClient.transformParams(request);
                const options: IRequestOptions = {
                    params: params
                }
                return of(mockRecentReservations);
                // return this.appHttpClient.get(environment.endpoints.listing.recentReservations, options); //returns the last 8 reservations
            }),
            // map((reservations: any) => {
            //     let mapReservations = [];

            //     // the last 8 reservations only
            //     for(let i = 0; i < reservations.length;  i++) {
            //         if(i < 8) {
            //             const newWishDate = this.sharedDataService.getUtcOffset(new Date(reservations[i].wishDate))
            //             reservations[i].wishDate = newWishDate;
                        
            //             mapReservations.push(reservations[i]);
            //         }
            //     } 

            //     return mapReservations;
            // }),
            tap((recentReservations: any) =>{
                this._recentReservations.next(recentReservations);
            }),
            catchError(error => {
                this.errorService.generalFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πρόσφατων κρατήσεων');
                return of(undefined);
               
                // return of(null);
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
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
    //             
    //             if(!userId) {
    //                 return throwError(ErrorCodes.UNAUTHORIZED_USER);
    //             }   
    //             return this.appHttpClient.get(environment.endpoints.store.favourite, request);
    //         })
    //     )

    // }


    fetchStepStoreDetails(storeId: number) {
        const store =  this.listingStore.find(store => store.id === storeId);
        return of(store)
        .pipe(
            delay(500)
        )
    }
}
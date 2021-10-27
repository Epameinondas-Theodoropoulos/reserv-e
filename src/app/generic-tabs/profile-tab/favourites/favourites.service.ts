import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { catchError, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { DetailType, ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingStore } from "src/app/shared/models/ListingStore.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class FavouritesService {
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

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
    ];

    getFavouritesStores(): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                // return this.appHttpClient.get(environment.endpoints.store.favourite); 
                return of(this.listingStore);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των Αγαπημέων σας μαγαζιών','profile-tab/favourites');
                return of(undefined);
            })
        )
    }
}
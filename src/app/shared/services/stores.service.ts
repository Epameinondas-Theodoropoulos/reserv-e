import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { delay, map, tap } from "rxjs/operators";
import { Store } from "../models/store.model";

@Injectable({ providedIn: "root" })
export class StoresService {

    
    stores: Store[] = [
        {
            id: 1,
            type: 'clubs',
            name: 'Mylos',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια' ],
            icon: '../../assets/img/clubs/1.jpg',
            banner: '../../assets/img/clubs/1.jpg',
            apostasi: 2,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Mylos 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Mylos 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Mylos 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Mylos 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Mylos 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
            ],
            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                // {
                //     id: '2',
                //     day: 'Fri',
                //     description: '2 Spasta Ελληνικη Βραδια',
                // },
                {
                    id: '3',
                    day: 'Sat',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Sun',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Mon',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Kosta Varnali',
                    number: 67,
                    postcode: 13122,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 50,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 6
                        },
                    },
                    // {
                    //     day: 'Fri',
                    //     hours: '23:00 - 08:00',
                    //     minimumReservation: {
                    //         timiBoukaliou: 80,
                    //         atoma: 6
                    //     },
                    // },
                    {
                        day: 'Sat',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 2,
            type: 'clubs',
            name: 'Jojo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια', 'RnB' ],
            icon: '../../assets/img/clubs/2.jpg',
            banner: '../../assets/img/clubs/2.jpg',
            apostasi: 5,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Jojo 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Jojo 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Jojo 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 4,
                        xwros: 4
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Jojo 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Jojo 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],
            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Fri',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Mon',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 2',
                    number: 32,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Tus',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 5
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 3,
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            deals: [
                {
                    id: '1',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Wen',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 3',
                    number: 32,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Sat',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 70,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 4
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 4,
            type: 'clubs',
            name: 'Dirty Blonde',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'RnB'],
            icon: '../../assets/img/clubs/4.jpg',
            banner: '../../assets/img/clubs/4.jpg',
            apostasi: 6,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Dirty Blonde 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Dirty Blonde 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Dirty Blonde 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 2
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Dirty Blonde 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 4,
                        xwros: 3
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Dirty Blonde 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 1,
                        exipiretisi: 1,
                        xwros: 1
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 3',
                    number: 32,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 50,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 70,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 40,
                            atoma: 8
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 5,
            type: 'clubs',
            name: 'Why Sleep',
            perioxi: 'Petroupoli',
            musicType: ['Trap', 'Hip Hop', 'RnB'],
            icon: '../../assets/img/clubs/5.jpg',
            banner: '../../assets/img/clubs/5.jpg',
            apostasi: 10,
            optionsFilters: ['Deals'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Why Sleep 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 1,
                        exipiretisi: 5,
                        xwros: 1
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Why Sleep 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 5,
                        xwros: 2
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Why Sleep 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 2
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Why Sleep 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 1
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Why Sleep 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Wen',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Fri',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Sat',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Sun',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Tus',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 4',
                    number: 78,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 6
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 6,
            type: 'clubs',
            name: 'Kolasi',
            perioxi: 'Μπουρναζι',
            musicType: ['Mainstream Ελληνικα', 'Τσιφτετέλια', 'Λαικα' ],
            icon: '../../assets/img/clubs/5.jpg',
            banner: '../../assets/img/clubs/5.jpg',
            apostasi: 2,
            optionsFilters: ['Deals'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Kolasi 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 1
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Kolasi 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Kolasi 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Kolasi 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 4,
                        xwros: 4
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Kolasi 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],

            deals: [
                {
                    id: '1',
                    day: 'Wen',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 5',
                    number: 89,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Wen',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: 7,
            type: 'clubs',
            name: 'Mylos',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια' ],
            icon: '../../assets/img/clubs/1.jpg',
            banner: '../../assets/img/clubs/1.jpg',
            apostasi: 2,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Mylos 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Mylos 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Mylos 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Mylos 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Mylos 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Fri',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Sat',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Sun',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Thu',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 6',
                    number: 12,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 100,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Sat',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 40,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 8,
            type: 'clubs',
            name: 'Jojo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια', 'RnB' ],
            icon: '../../assets/img/clubs/2.jpg',
            banner: '../../assets/img/clubs/2.jpg',
            apostasi: 5,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Jojo 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Jojo 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 5
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Jojo 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 4,
                        xwros: 4
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Jojo 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Jojo 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Fri',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Mon',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Wen',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 7',
                    number: 32,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Tus',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 100,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 120,
                            atoma: 5
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 5
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 9,
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],

            deals: [
                {
                    id: '1',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },

            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 8',
                    number: 234,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 120,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Sat',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 60,
                            atoma: 4
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 90,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 200,
                            atoma: 5
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 10,
            type: 'clubs',
            name: 'Dirty Blonde',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'RnB'],
            icon: '../../assets/img/clubs/4.jpg',
            banner: '../../assets/img/clubs/4.jpg',
            apostasi: 6,
            optionsFilters: ['Deals', 'Προσφορά'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Dirty Blonde 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Dirty Blonde 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Dirty Blonde 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 2
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Dirty Blonde 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 4,
                        xwros: 3
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Dirty Blonde 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 1,
                        exipiretisi: 1,
                        xwros: 1
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Fri',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 9',
                    number: 872,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 8
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 8
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 11,
            type: 'clubs',
            name: 'Why Sleep',
            perioxi: 'Petroupoli',
            musicType: ['Trap', 'Hip Hop', 'RnB'],
            icon: '../../assets/img/clubs/5.jpg',
            banner: '../../assets/img/clubs/5.jpg',
            apostasi: 10,
            optionsFilters: ['Deals'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Why Sleep 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 1,
                        exipiretisi: 5,
                        xwros: 1
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Why Sleep 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 5,
                        xwros: 2
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Why Sleep 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 2
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Why Sleep 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 1
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Why Sleep 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],

            parties_lives: [
                {
                    id: '1',
                    day: 'Mon',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Wen',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Fri',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Sat',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Sun',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 10',
                    number: 875,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Sun',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 12,
            type: 'clubs',
            name: 'Kolasi',
            perioxi: 'Μπουρναζι',
            musicType: ['Mainstream Ελληνικα', 'Τσιφτετέλια', 'Λαικα' ],
            icon: '../../assets/img/clubs/5.jpg',
            banner: '../../assets/img/clubs/5.jpg',
            apostasi: 2,
            optionsFilters: ['Deals'],
            ratings: [
                {
                    id: '1',
                    description: 'Perigrafi Kolasi 1',
                    onoma: 'Nwntas',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 2,
                        xwros: 1
                    }]

                },
                {
                    id: '2',
                    description: 'Perigrafi Kolasi 2',
                    onoma: 'Kwstas',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 3,
                        xwros: 3
                    }]

                },
                {
                    id: '3',
                    description: 'Perigrafi Kolasi 3',
                    onoma: 'Nikos',
                    stars: [{
                        diskedasi: 3,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
                {
                    id: '4',
                    description: 'Perigrafi Kolasi 4',
                    onoma: 'Agathi',
                    stars: [{
                        diskedasi: 4,
                        exipiretisi: 4,
                        xwros: 4
                    }]

                },
                {
                    id: '5',
                    description: 'Perigrafi Kolasi 5',
                    onoma: 'Alexandra',
                    stars: [{
                        diskedasi: 5,
                        exipiretisi: 5,
                        xwros: 4
                    }]

                },
            ],

            deals: [
                {
                    id: '1',
                    day: 'Sat',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Sun',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                address: {
                    streetName: 'Dieuthinsi 11',
                    number: 92,
                    postcode: 131232,
                    location: {
                        lat: 5,
                        lng: 5
                    }
                },
                weeklySchedule: [
                    {
                        day: 'Mon',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Thu',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Wen',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    {
                        day: 'Fri',
                        hours: '23:00 - 08:00',
                        minimumReservation: {
                            timiBoukaliou: 80,
                            atoma: 6
                        },
                    },
                    // {
                    //     day: 'Sun',
                    //     hours: '23:00 - 08:00',
                    //     minimumReservation: {
                    //         timiBoukaliou: 80,
                    //         atoma: 6
                    //     },
                    // },
                ]
            },
            cancelation: [
                {
                    day: 'Mon',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Tus',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Wen',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Thu',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Fri',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sat',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Sun',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        
    ]
    private _stores = new BehaviorSubject<Store[]>([]);

    get storesObs() {
        return this._stores.asObservable();
      }
    
    public fetchStores(type: string): Observable<Store[]> {
        return of(this.stores).pipe(
            delay(2000),
            map(stores => {
                const storeData: Store[] = stores.filter(store => store.type === type);
                return storeData;
            }),
            tap(storeData =>{
                this._stores.next(storeData);
            })
        );
    }

    public fetchStore(storeId: number): Observable<Store> {
        const store =  this.stores.find(store => store.id === storeId);
        return of(store).pipe(
            // delay(500),
            map(store => {
                let storeDetails: Store = store;
                return storeDetails;
            })
        );
    }

}
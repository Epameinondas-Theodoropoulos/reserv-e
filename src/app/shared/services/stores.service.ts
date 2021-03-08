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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια Party',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 2,
            type: 'clubs',
            name: 'Jojo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια', 'RnB' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 3,
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/2.jpg',
            banner: '../../assets/img/clubs/2.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 4,
            type: 'clubs',
            name: 'Dirty Blonde',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'RnB'],
            icon: '../../assets/img/clubs/6.jpg',
            banner: '../../assets/img/clubs/6.jpg',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 6,
            type: 'clubs',
            name: 'Kolasi',
            perioxi: 'Μπουρναζι',
            musicType: ['Mainstream Ελληνικα', 'Τσιφτετέλια', 'Λαικα' ],
            icon: '../../assets/img/clubs/7.jpg',
            banner: '../../assets/img/clubs/7.jpg',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: 7,
            type: 'clubs',
            name: 'Mylos7',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 8,
            type: 'clubs',
            name: 'Jojo8',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια', 'RnB' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 9,
            type: 'clubs',
            name: 'Voodoo9',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/2.jpg',
            banner: '../../assets/img/clubs/2.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 10,
            type: 'clubs',
            name: 'Dirty Blonde10',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'RnB'],
            icon: '../../assets/img/clubs/6.jpg',
            banner: '../../assets/img/clubs/6.jpg',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 11,
            type: 'clubs',
            name: 'Why Sleep11',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: 12,
            type: 'clubs',
            name: 'Kolasi12',
            perioxi: 'Μπουρναζι',
            musicType: ['Mainstream Ελληνικα', 'Τσιφτετέλια', 'Λαικα' ],
            icon: '../../assets/img/clubs/7.jpg',
            banner: '../../assets/img/clubs/7.jpg',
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        /*{
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 60,
                atoma: 5
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τρι',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
            type: 'clubs',
            name: 'Voodoo',
            perioxi: 'Petroupoli',
            musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
            icon: '../../assets/img/clubs/3.jpg',
            banner: '../../assets/img/clubs/3.jpg',
            apostasi: 3,
            optionsFilters: ['Deals', 'Προσφορά'],
            minimumReservation: {
                timiBoukaliou: 90,
                atoma: 4
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '4',
                    day: 'Κυρ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Σαβ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 8
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
                {
                    id: '3',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
            ],
            offers: [
                {
                    id: '1',
                    day: 'Παρ',
                    description: 'Με καθε παραγγελια με 3 μπουκάλια ΔΩΡΟ 1 μπασκέτα υποβρήχεια'
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            parties_lives: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: '1 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '2',
                    day: 'Τετ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '3',
                    day: 'Παρ',
                    description: '2 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '4',
                    day: 'Σαβ',
                    description: '3 Spasta Ελληνικη Βραδια',
                },
                {
                    id: '5',
                    day: 'Κυρ',
                    description: '4 Spasta Ελληνικη Βραδια',
                },
            ],
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },        {
            id: Math.random(),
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
            minimumReservation: {
                timiBoukaliou: 80,
                atoma: 6
            },
            deals: [
                {
                    id: '1',
                    day: 'Δευ',
                    description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
                    maxPeople: 20,
                    price: 240
                },
                {
                    id: '2',
                    day: 'Parakeuh',
                    description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
                    maxPeople: 20,
                    price: 220
                },
            ],
            informations: {
                id: '1',
                description: '',
                location: {
                    lat: 5,
                    lng: 5
                },
                weeklySchedule: [
                    {
                        day: 'Δευ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Πεμ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Τετ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Παρ',
                        hours: '23:00 - 08:00'
                    },
                    {
                        day: 'Κυρ',
                        hours: '23:00 - 08:00'
                    },
                ]
            },
            cancelation: [
                {
                    day: 'Δευ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τρι',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Τετ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Πεμ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Παρ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Σαβ',
                    hours: '09:00 - 15:00'
                },
                {
                    day: 'Κυρ',
                    hours: '09:00 - 15:00'
                }
            ]
        },
          */
    ]
    private _stores = new BehaviorSubject<Store[]>([]);

    get storesObs() {
        return this._stores.asObservable();
      }
    
    public fetchStores(): Observable<Store[]> {
        return of(this.stores).pipe(
            delay(2000),
            map(stores => {
                const storeData: Store[] = stores;
                return storeData;
            }),
            tap(storeData =>{
                // debugger;
                this._stores.next(storeData);
            })
            );
    }

    public fetchStore(storeId: number): Observable<Store> {
        const store =  this.stores.find(store => store.id === storeId);
        return of(store).pipe(
            delay(2000),
            map(store => {
                let storeDetails: Store = store;
                return storeDetails;
            })
        );
    }

}
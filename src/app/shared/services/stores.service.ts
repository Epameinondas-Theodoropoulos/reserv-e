import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { delay, map, tap } from "rxjs/operators";
import { Schedule } from "../models/schedule.model";
import { Store } from "../models/store.model";
import RRule, { Weekday } from 'rrule';
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { ListingStores } from "../models/listingStores.model";

import { StoreTypeIdEnum } from "../models/enums.model";
import { ListingStore } from "../models/ListingStore.model";
import { StorePageStoreMock } from "./mock-data.service";

export interface Days {
    id: number, 
    value: string, 
    rruleDay: Weekday
}

@Injectable({ providedIn: "root" })
export class StoresService {

    constructor(
        private appHttpClient: ApplicationHttpClient
    ) {}

    days:Days[] = [
        {id: 0, value: 'Κυριακή',rruleDay: RRule.SU},
        {id: 1, value:'Δευτέρα', rruleDay: RRule.MO},
        {id: 2, value:'Τρίτη', rruleDay: RRule.TU},
        {id: 3, value:'Τετάρτη', rruleDay: RRule.WE},
        {id: 4, value:'Πέμπτη', rruleDay: RRule.TH},
        {id: 5, value:'Παρασκευή', rruleDay: RRule.FR},
        {id: 6, value:'Σάββατο', rruleDay: RRule.SA},
        
      ]; 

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



    
    // stores: Store[] = [
    //     {
    //         id: 1,
    //         type: 'clubs',
    //         name: 'Mylos',  
    //         musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια' ],
    //         icon: '../../assets/img/clubs/1.jpg',
    //         banner: '../../assets/img/clubs/1.jpg',
    //         apostasi: 2,
    //         optionsFilters: ['Deals',  'Parties'],
    //         ratings: [
    //             {
    //                 id: '1',
    //                 description: 'Perigrafi Mylos 1',
    //                 onoma: 'Nwntas',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '2',
    //                 description: 'Perigrafi Mylos 2',
    //                 onoma: 'Kwstas',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '3',
    //                 description: 'Perigrafi Mylos 3',
    //                 onoma: 'Nikos',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '4',
    //                 description: 'Perigrafi Mylos 4',
    //                 onoma: 'Agathi',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '5',
    //                 description: 'Perigrafi Mylos 5',
    //                 onoma: 'Alexandra',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //         ],
    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 50,
    //                     atoma: 6
    //                 },
    //                 deals: [{
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                     maxPeople: 20,
    //                     price: 240
    //                 },
    //                 {
    //                     id: 2,
    //                     description: 'Με 3 μπουκαλια δωρο 2 μπασκετες με υποβρυχεια',
    //                     maxPeople: 20,
    //                     price: 240
    //                 }
    //                 ],
    //                 parties_lives:                 {
    //                     id: '1',
    //                     description: '1 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 62,
    //                     atoma: 6
    //                 },
    //                 parties_lives:                 {
    //                     id: '3',
    //                     description: '3 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 6,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //                 parties_lives:                 {
    //                     id: '4',
    //                     description: '4 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Kosta Varnali',
    //                 number: 67,
    //                 postcode: 13122,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Petroupoli',
    //             },

    //         },

    //     },        
    //     {
    //         id: 2,
    //         type: 'clubs',
    //         name: 'Jojo',
    //         musicType: ['Mainstream Ελληνικα', 'Λαικα', 'Τσιφτετέλια', 'RnB' ],
    //         icon: '../../assets/img/clubs/2.jpg',
    //         banner: '../../assets/img/clubs/2.jpg',
    //         apostasi: 5,
    //         optionsFilters: ['Deals', 'Προσφορά', 'Parties'],
    //         ratings: [
    //             {
    //                 id: '1',
    //                 description: 'Perigrafi Jojo 1',
    //                 onoma: 'Nwntas',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '2',
    //                 description: 'Perigrafi Jojo 2',
    //                 onoma: 'Kwstas',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 5
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '3',
    //                 description: 'Perigrafi Jojo 3',
    //                 onoma: 'Nikos',
    //                 stars: [{
    //                     diskedasi: 4,
    //                     exipiretisi: 4,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '4',
    //                 description: 'Perigrafi Jojo 4',
    //                 onoma: 'Agathi',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 3,
    //                     xwros: 3
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '5',
    //                 description: 'Perigrafi Jojo 5',
    //                 onoma: 'Alexandra',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //         ],
    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 60,
    //                     atoma: 5
    //                 },
    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 66,
    //                     atoma: 5
    //                 },
    //                 deals: [                
    //                     {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                     maxPeople: 20,
    //                     price: 240
    //                 }],
    //             },
    //             {
    //                 day: 2,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 60,
    //                     atoma: 5
    //                 },
    //                 deals: [                
    //                     {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
    //                     maxPeople: 20,
    //                     price: 240
    //                 }],
    //                 parties_lives:                 
    //                 {
    //                     id: '2',
    //                     description: '2 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 5,
    //                 hours: '23:00 - 09:00',
    //                 minimumReservation: {
    //                     price: 100,
    //                     atoma: 3
    //                 },
    //                 parties_lives:                 {
    //                     id: '1',
    //                     description: '1 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 90,
    //                     atoma: 5
    //                 },
    //                 deals: [                {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                     maxPeople: 20,
    //                     price: 240
    //                 },
    //                 {
    //                     id: 2,
    //                     description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
    //                     maxPeople: 20,
    //                     price: 220
    //                 }],
    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Dieuthinsi 2',
    //                 number: 32,
    //                 postcode: 131232,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Peristeri',
    //             },

    //         },

    //     },        
    //     {
    //         id: 3,
    //         type: 'clubs',
    //         name: 'Voodoo',
    //         musicType: ['Mainstream Ελληνικα', 'House', 'RnB', 'Λαικα' ],
    //         icon: '../../assets/img/clubs/3.jpg',
    //         banner: '../../assets/img/clubs/3.jpg',
    //         apostasi: 3,
    //         optionsFilters: ['Deals', 'Προσφορά'],
    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 90,
    //                     atoma: 4
    //                 },
    //                 deals: [                
    //                     {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                     maxPeople: 20,
    //                     price: 240
    //                 }],

    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 81,
    //                     atoma: 4
    //                 },
    //                 deals: [                
    //                     {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
    //                     maxPeople: 20,
    //                     price: 220
    //                 }],
    //             },
    //             {
    //                 day: 6,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 70,
    //                     atoma: 4
    //                 },
    //                 deals: [
    //                     {
    //                         id: 3,
    //                         description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                         maxPeople: 20,
    //                         price: 240
    //                     }
    //                 ],
    //             },
    //             {
    //                 day: 5,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 60,
    //                     atoma: 4
    //                 },
    //                 deals: [
    //                     {
    //                         id: 4,
    //                         description: 'Με 3 μπουκαλια δωρο 1 μπουκάλι ακόμη',
    //                         maxPeople: 20,
    //                         price: 240
    //                     }
    //                 ],
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 90,
    //                     atoma: 4
    //                 },
    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Dieuthinsi 3',
    //                 number: 32,
    //                 postcode: 131232,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Gkazi',
    //             },

    //         },

    //     },        
    //     {
    //         id: 4,
    //         type: 'clubs',
    //         name: 'Dirty Blonde',

    //         musicType: ['Mainstream Ελληνικα', 'RnB'],
    //         icon: '../../assets/img/clubs/4.jpg',
    //         banner: '../../assets/img/clubs/4.jpg',
    //         apostasi: 6,
    //         optionsFilters: ['Deals', 'Προσφορά', , 'Parties'],
    //         ratings: [
    //             {
    //                 id: '1',
    //                 description: 'Perigrafi Dirty Blonde 1',
    //                 onoma: 'Nwntas',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '2',
    //                 description: 'Perigrafi Dirty Blonde 2',
    //                 onoma: 'Kwstas',
    //                 stars: [{
    //                     diskedasi: 4,
    //                     exipiretisi: 3,
    //                     xwros: 3
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '3',
    //                 description: 'Perigrafi Dirty Blonde 3',
    //                 onoma: 'Nikos',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 2,
    //                     xwros: 2
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '4',
    //                 description: 'Perigrafi Dirty Blonde 4',
    //                 onoma: 'Agathi',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 4,
    //                     xwros: 3
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '5',
    //                 description: 'Perigrafi Dirty Blonde 5',
    //                 onoma: 'Alexandra',
    //                 stars: [{
    //                     diskedasi: 1,
    //                     exipiretisi: 1,
    //                     xwros: 1
    //                 }],
    //                 date: new Date()

    //             },
    //         ],

    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 50,
    //                     atoma: 8
    //                 },

    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 60,
    //                     atoma: 8
    //                 },

    //             },
    //             {
    //                 day: 5,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 70,
    //                     atoma: 8
    //                 },
    //                 deals: [
    //                     {
    //                         id: 1,
    //                         description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                         maxPeople: 20,
    //                         price: 240
    //                     },
    //                     {
    //                         id: 2,
    //                         description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
    //                         maxPeople: 20,
    //                         price: 220
    //                     }
    //                 ],
    //                 parties_lives:                 
    //                 {
    //                     id: '1',
    //                     description: '1 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 40,
    //                     atoma: 8
    //                 },

    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Dieuthinsi 3',
    //                 number: 32,
    //                 postcode: 131232,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Gkazi',
    //             },

    //         },

    //     },        
    //     {
    //         id: 5,
    //         type: 'clubs',
    //         name: 'Why Sleep',
            
    //         musicType: ['Trap', 'Hip Hop', 'RnB'],
    //         icon: '../../assets/img/clubs/5.jpg',
    //         banner: '../../assets/img/clubs/5.jpg',
    //         apostasi: 10,
    //         optionsFilters: ['Deals', 'Parties'],
    //         ratings: [
    //             {
    //                 id: '1',
    //                 description: 'Perigrafi Why Sleep 1',
    //                 onoma: 'Nwntas',
    //                 stars: [{
    //                     diskedasi: 1,
    //                     exipiretisi: 5,
    //                     xwros: 1
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '2',
    //                 description: 'Perigrafi Why Sleep 2',
    //                 onoma: 'Kwstas',
    //                 stars: [{
    //                     diskedasi: 4,
    //                     exipiretisi: 5,
    //                     xwros: 2
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '3',
    //                 description: 'Perigrafi Why Sleep 3',
    //                 onoma: 'Nikos',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 2,
    //                     xwros: 2
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '4',
    //                 description: 'Perigrafi Why Sleep 4',
    //                 onoma: 'Agathi',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 2,
    //                     xwros: 1
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '5',
    //                 description: 'Perigrafi Why Sleep 5',
    //                 onoma: 'Alexandra',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //         ],             
    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //                 parties_lives:                 
    //                 {
    //                     id: '2',
    //                     description: '4 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 4
    //                 },
    //                 parties_lives:                 
    //                 {
    //                     id: '1',
    //                     description: '1 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 5,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 8
    //                 },
    //                 deals: [
    //                     {
    //                         id: 2,
    //                         description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
    //                         maxPeople: 20,
    //                         price: 220
    //                     }
    //                 ],
    //                 parties_lives:                 
    //                 {
    //                     id: '3',
    //                     description: '2 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 90,
    //                     atoma: 6
    //                 },
    //                 deals: [
    //                     {
    //                         id: 1,
    //                         description: 'Με 3 μπουκαλια δωρο 1 μπασκετα με υποβρυχεια',
    //                         maxPeople: 20,
    //                         price: 240
    //                     }
    //                 ],
    //                 parties_lives:                 
    //                 {
    //                     id: '4',
    //                     description: '3 Spasta Ελληνικη Βραδια',
    //                 }
    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Dieuthinsi 4',
    //                 number: 78,
    //                 postcode: 131232,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Gkazi',
    //             },

    //         },

    //     },        
    //     {
    //         id: 6,
    //         type: 'clubs',
    //         name: 'Kolasi',
            
    //         musicType: ['Mainstream Ελληνικα', 'Τσιφτετέλια', 'Λαικα' ],
    //         icon: '../../assets/img/clubs/5.jpg',
    //         banner: '../../assets/img/clubs/5.jpg',
    //         apostasi: 2,
    //         optionsFilters: ['Deals'],
    //         ratings: [
    //             {
    //                 id: '1',
    //                 description: 'Perigrafi Kolasi 1',
    //                 onoma: 'Nwntas',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 2,
    //                     xwros: 1
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '2',
    //                 description: 'Perigrafi Kolasi 2',
    //                 onoma: 'Kwstas',
    //                 stars: [{
    //                     diskedasi: 4,
    //                     exipiretisi: 3,
    //                     xwros: 3
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '3',
    //                 description: 'Perigrafi Kolasi 3',
    //                 onoma: 'Nikos',
    //                 stars: [{
    //                     diskedasi: 3,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '4',
    //                 description: 'Perigrafi Kolasi 4',
    //                 onoma: 'Agathi',
    //                 stars: [{
    //                     diskedasi: 4,
    //                     exipiretisi: 4,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //             {
    //                 id: '5',
    //                 description: 'Perigrafi Kolasi 5',
    //                 onoma: 'Alexandra',
    //                 stars: [{
    //                     diskedasi: 5,
    //                     exipiretisi: 5,
    //                     xwros: 4
    //                 }],
    //                 date: new Date()

    //             },
    //         ],
    //         weeklySchedule: [
    //             {
    //                 day: 1,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //             },
    //             {
    //                 day: 4,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //             },
    //             {
    //                 day: 3,
    //                 hours: '23:00 - 08:10',
    //                 minimumReservation: {
    //                     price: 85,
    //                     atoma: 6
    //                 },
    //                 deals: [                
    //                     {
    //                     id: 1,
    //                     description: 'Με 3 μπουκαλια δωρο 5 μπασκετα με υποβρυχεια',
    //                     maxPeople: 12,
    //                     price: 240
    //                 }],

    //             },
    //             {
    //                 day: 5,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //             },
    //             {
    //                 day: 0,
    //                 hours: '23:00 - 08:00',
    //                 minimumReservation: {
    //                     price: 80,
    //                     atoma: 6
    //                 },
    //                 deals: [
    //                     {
    //                         id: 2,
    //                         description: 'Με 3 μπουκαλια δωρο 2 γύρες σφηνάκια',
    //                         maxPeople: 20,
    //                         price: 220
    //                     }
    //                 ],
    //             },
    //         ],
    //         informations: {
    //             id: '1',
    //             description: '',
    //             address: {
    //                 streetName: 'Dieuthinsi 5',
    //                 number: 89,
    //                 postcode: 131232,
    //                 location: {
    //                     lat: 5,
    //                     lng: 5
    //                 },
    //                 perioxi: 'Μπουρναζι',
    //             },
    //         },

    //     },      
        
        
    // ]
    private _stores = new BehaviorSubject<Store[]>([]);


    get storesObs() {
        return this._stores.asObservable();
    }

    getIcon(attachmentId: number) {
        return this.appHttpClient.getAttachments(environment.endpoints.listing.attachment + '/' + attachmentId);
    }

    fetchStore(storeId: number): Observable<ListingStore> {
    
        // return this.authService.userId
        // .pipe(
        //     take(1),
        //     switchMap((userId: number) => {
        //         // 
        //         if(!userId) {
        //             // 
        //             return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION);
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
        const store =  StorePageStoreMock.find(store => store.id === storeId);
        return of(store).pipe(
            delay(500),
            map(store => {
                // 
                let storeDetails: ListingStore = store;
                return storeDetails;
            })
        );
    }

    fetchStepStoreDetails(storeId: number) {
        const store = StorePageStoreMock.find(store => store.id === storeId);
        return of(store)
        .pipe(
            delay(500)
        )
    }

}
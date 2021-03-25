// import { getLocaleNumberSymbol } from '@angular/common';
// import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
// import { AnimationBuilder, IonNav } from '@ionic/angular';
// import { of, Subject, Subscription } from 'rxjs';
// import { delay } from 'rxjs/operators';
// import { enteringAnimation, leavingAnimation } from 'src/app/shared/animation';
// import { StorageService } from '../../services/storage.service';

// export interface subMeroi {
//   onoma: string;
//   depth: number;
//   isChecked: boolean;
// }

// export interface subPerioxes {
//   onoma: string;
//   depth: number;
//   subMeroi?: subMeroi[] ;
//   isChecked: boolean;
//   indeterPerioxes: boolean;
// }

// export interface Perioxes {
//   onoma: string;
//   depth: number;
//   subPerioxes?: subPerioxes[]
//   isChecked: boolean;
// }

// @Component({
//   selector: 'app-perioxes',
//   templateUrl: './perioxes.component.html',
//   styleUrls: ['./perioxes.component.scss'],
// })
// export class PerioxesComponent implements OnInit, OnDestroy {

//   level: number = 0;
//   nextPage = PerioxesComponent;
//   leavingAnimation:AnimationBuilder = null;
//   currentLevelSubject; //mpainei apo to kentriko
//   perioxi: Perioxes; // level 0 -> level 1
//   subPerioxi: subPerioxes // level 1 -> level 2

//   perioxes: Perioxes[] = [];
//   _perioxes: Perioxes[] = [
//     {
//       onoma: 'Αθήνα',
//       depth: 0,
//       isChecked: false,
//       subPerioxes: [
//         {
//           onoma: 'Ανατολική Αττική',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Κέντρο',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Δυτικά Προάστια',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false,
//           subMeroi: [
//             {
//               onoma: 'Ίλιον',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Πετρούπολη',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Αιγάλεω',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Χαιδάρι',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Καματερό',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Άγιοι Ανάργυροι',
//               depth: 2,
//               isChecked: false
//             },
//           ]
//         },
//         {
//           onoma: 'Νότια Προάστια',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Μεσόγεια',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Πειραιάς και Περίχωρα',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Βόρεια Προάστια',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false,
//           subMeroi: [
//             {
//               onoma: 'Κηφησιά',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Άνοιξη',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Χαλάνδρι',
//               depth: 2,
//               isChecked: false
//             },
//           ]
//         },
//         {
//           onoma: 'Βορειοδυτικά Προάστια',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//       ]
//     },
//     {
//       onoma: 'Θεσσαλονίκη',
//       depth: 0,
//       isChecked: false,
//       subPerioxes: [
//         {
//           onoma: 'Ανατολική Θεσσαλονίκη',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false,
//           subMeroi: [
//             {
//               onoma: 'Ανάληψη',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Χαριλάου',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Καλαμαριά',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Τούμπα',
//               depth: 2,
//               isChecked: false
//             },
//           ]
//         },
//         {
//           onoma: 'Δυτική Θεσσαλονίκη',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false,
//           subMeroi: [
//             {
//               onoma: 'Διαβατά',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'ΑνάΕύοσμοςληψη',
//               depth: 2,
//               isChecked: false
//             },
//             {
//               onoma: 'Νεάπολη',
//               depth: 2,
//               isChecked: false
//             },
//           ]
//         },
//         {
//           onoma: 'Κεντρική Θεσσαλονίκη',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Περίχωρα Θεσσαλονίκης',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//         {
//           onoma: 'Υπόλοιπο Νομού Θεσσαλονίκης',
//           depth: 1,
//           isChecked: false,
//           indeterPerioxes: false
//         },
//       ]
//     }

//   ]

//   subPerioxes: subPerioxes[]; // level 0 -> level 1
//   subPerioxesArr: subPerioxes[] = [];

//   subMeroiArr: subMeroi[] = [];

//   checkUnCheckAllLevel1Subject;

//   sentCheckAllsubPerioxesEvent;
 
  


//   resetFlag: boolean = false;
  
//   constructor( 
//     private nav: IonNav,
//     private storage: StorageService,
//     ) { }

//   ngOnInit() {
    
//     if(this.level === 0) {
//       this.storage.get('map_perioxi').then((perioxi) => {
//         this.perioxi = perioxi;
//       })
//       this.getPerioxes().subscribe(perioxes => {
//         this.perioxes = perioxes;
//       }, error => {

//       }, () => {
//       })
//     }

//     this.currentLevelSubject.next(this.level);

//     if(this.level === 1) { 
//       this.sentCheckAllsubPerioxesEvent.subscribe(flag => {
//         this.checkUnCheckAllLevel1();
//       })

//     } 


//     if(this.level > 0 ) {
//       this.leavingAnimation = leavingAnimation;
//     }
//   }

//   goForward(perioxi: any) {
//     if(this.level === 0 && perioxi?.subPerioxes) {
//       const subPerioxes = perioxi?.subPerioxes;
//       this.nav.push(this.nextPage, { 
//         level: this.level + 1, 
//         perioxi: perioxi, 
//         subPerioxes: subPerioxes, 
//         currentLevelSubject: this.currentLevelSubject,
//         checkUnCheckAllLevel1Subject: this.checkUnCheckAllLevel1Subject,
//         sentCheckAllsubPerioxesEvent: this.sentCheckAllsubPerioxesEvent,
//       }, 
//       {animationBuilder: enteringAnimation});
//     }
//   }

//   verifysubPerioxes(perioxi: subPerioxes, soleclick?: boolean) {

//     if(perioxi.isChecked) {
//       const index = this.subPerioxesArr.indexOf(perioxi);
//       if(index === -1) {
//         this.subPerioxesArr.push(perioxi);
//         // this.checkAllFlag = true; // Επαναφορα
//       }
//     } else {
//       const index = this.subPerioxesArr.indexOf(perioxi);
//       debugger;
//       if(soleclick) {
//         if(perioxi.subMeroi){
//           perioxi.subMeroi.map(meros => meros.isChecked = false);
//         }
//       }
//       if(index > -1 && !perioxi.indeterPerioxes) {
//         this.subPerioxesArr.splice(index, 1);
//         // this.sentCheckAllsubMeroiEvent.emit(false);
//         if(this.subPerioxesArr.length === 0) {
//           // this.checkAllFlag = false; // Επιλογη Ολων 
//         }
//       }
//     }



//     // this.storage.get('subMeroiData').then(subMeroiData => {
//     //   if(subMeroiData) {
//     //     // subMeroiData.subPerioxi.onoma === 
//     //     // if(subMeroiData.subMeroi.length > 0) {
//     //     //   let perioxiForEdit = subMeroi.filter(meros => meros.onoma === perioxi.onoma)
//     //     // }
//     //   }
//     // })
    

    
//     if(this.subPerioxesArr.length > 0 ) {
//       this.checkUnCheckAllLevel1Subject.next(true)
//     } else {
//       this.checkUnCheckAllLevel1Subject.next(false);
//     }

//    }

//    changeSubMeroi(meros: subMeroi) {
//     if(meros.isChecked) {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index === -1) {
//         this.subMeroiArr.push(meros);
//       }
//     } else {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index > -1) {
//         this.subMeroiArr.splice(index, 1);
//       }
//     }
//     if (this.subMeroiArr.length > 0 && this.subMeroiArr.length < allItems) {
//       // One item is selected among all checkbox elements
//       this.subPerioxi.indeterPerioxes = true;
//       this.subPerioxi.isChecked = false;
//     } else if (this.subMeroiArr.length == allItems) {
//       // All item selected
//       this.subPerioxi.indeterPerioxes = false;
//       this.subPerioxi.isChecked = true;
//     } else {
//       // No item is selected
//       this.subPerioxi.indeterPerioxes = false;
//       this.subPerioxi.isChecked = false;
//     }
//    }

//   verifysubMeroi(meros: subMeroi) {
//     let allItems: number = this.subMeroi.length;

//     if(meros.isChecked) {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index === -1) {
//         this.subMeroiArr.push(meros);
//       }
//     } else {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index > -1) {
//         this.subMeroiArr.splice(index, 1);
//       }
//     }

//     if(this.subMeroiArr.length > 0 ) {
      
//     } else {
      
//     }

//     // kath fora pou allazei to isChecked gia thn subperioxi xtipaei kai to ionchange tou level 1. 
//     if (this.subMeroiArr.length > 0 && this.subMeroiArr.length < allItems) {
//       // One item is selected among all checkbox elements
//       this.subPerioxi.indeterPerioxes = true;
//       this.subPerioxi.isChecked = false;
//     } else if (this.subMeroiArr.length == allItems) {
//       // All item selected
//       this.subPerioxi.indeterPerioxes = false;
//       this.subPerioxi.isChecked = true;
//     } else {
//       // No item is selected
//       this.subPerioxi.indeterPerioxes = false;
//       this.subPerioxi.isChecked = false;
//     }
    
//   }

//   goBack() {

//     if(this.level === 1) {

//     } else if( this.level === 2) {
//       let perioxesData: Array<any>;
//       this.storage.get('perioxesData').then(perioxesData => {
//         perioxesData = JSON.parse(perioxesData || "[]")
//         debugger;
//       })
//       // if(this.subMeroiArr.length > 0) {
//       //   const data = {
//       //     [this.subPerioxi.onoma]: {
//       //       subMeroi: this.subMeroiArr
//       //     }
//       //   }
//       //   perioxesData.push(data);
//       //   debugger;
//       //   this.storage.set('perioxesData', perioxesData);
//       // } else {
//       //   this.storage.get('subMeroiData').then(subMeroiData => {
//       //     if(this.subPerioxi.onoma === subMeroiData)
//       //   })
//       //   this.storage.remove('subMeroiData');
//       // }
//     }

//     this.currentLevelSubject.next(this.level-1);
//     this.nav.pop({animationBuilder: leavingAnimation});
//   }

//   checkUnCheckAllLevel1() {
//     if(this.subPerioxesArr.length > 0) {
//       this.subPerioxes.map(item => {
//         item.isChecked = false;
//         item.indeterPerioxes = false;
//       });
//       this.subPerioxesArr = [];
//     } else {
//       this.subPerioxes.map(item => item.isChecked = true);
//     }
//   }

//   efarmogi() {

//   }

//   reset() {

//   }


//   ngOnDestroy() {
//     if(this.level === 1) {

//     }

//     if(this.level === 2) {

//     }
//   }

  
//   getPerioxes() {
//     return of(this._perioxes).pipe(
//       delay(1000)
//     )
//   }


// }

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
//   perioxi: Perioxes;
//   subPerioxi: subPerioxes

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

//   subPerioxes: subPerioxes[];
//   subPerioxesArr: subPerioxes[] = [];
//   subMeroiArr: subMeroi[] = [];
//   subMeroi: subMeroi[];

  
//   checkAllFlag: boolean;


//   respFromPerioxes;
//   checkAllFlagSub;
//   sentCheckAllsubPerioxes;
//   sentCheckAllsubMeroi;
//   checkAllFlagSubPerioxes;
//   checkAllFlagSubMeroi;

//   sub1: Subscription;
//   sub2: Subscription;

//   resetFlag: boolean = false;
  
//   constructor( 
//     private nav: IonNav,
//     private storage: StorageService,
//     ) { }

//   ngOnInit() {
//     this.checkAllFlag = false;
    
    
//     if(this.level === 0) {
//       this.getPerioxes().subscribe(perioxes => {
//         this.perioxes = perioxes;
//       }, error => {

//       }, () => {
        
//         if(this.perioxi.depth === 0 ) {
//           this.perioxes.find(per => {
//             if(per.onoma === this.perioxi.onoma) {
//               return true;
//             }
//             return false;
//           })
//           // this.goForward(newPerioxi)
//         }
//       })
//     }

//     this.respFromPerioxes.next({currentLevel:this.level});
//     // this.checkAllFlagSub.next({checkAllFlag: this.checkAllFlag})

//     if(this.level === 1) { 
//       debugger
//       this.checkAllFlagSubPerioxes.next({checkAllFlag: this.checkAllFlag});
//       this.sub1 = this.sentCheckAllsubPerioxes.subscribe(resp => {
//         debugger;
//         if(resp === this.level) {
//           this.checkAll();
//         }
//       })
//     } else if(this.level === 2 ) {
//       debugger
//       this.checkAllFlagSubMeroi.next({checkAllFlag: this.checkAllFlag});
//       this.sub2 = this.sentCheckAllsubMeroi.subscribe(resp => {
//         debugger;
//         if(resp === this.level) {
//           this.checkAll();
//         }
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
//         respFromPerioxes: this.respFromPerioxes, 
//         checkAllFlagSubPerioxes: this.checkAllFlagSubPerioxes,
//         checkAllFlagSubMeroi: this.checkAllFlagSubMeroi,
//         sentCheckAllsubPerioxes: this.sentCheckAllsubPerioxes,
//         sentCheckAllsubMeroi: this.sentCheckAllsubMeroi
//       }, 
//       {animationBuilder: enteringAnimation});
//     } else if (this.level === 1 && perioxi?.subMeroi) {
//       const subMeroi = perioxi?.subMeroi;
//       this.nav.push(this.nextPage, { 
//         level: this.level + 1, 
//         subPerioxi: perioxi, 
//         subMeroi: subMeroi, 
//         respFromPerioxes: this.respFromPerioxes, 
//         checkAllFlagSubMeroi: this.checkAllFlagSubMeroi,
//         sentCheckAllsubMeroi: this.sentCheckAllsubMeroi
//       }, 
//       {animationBuilder: enteringAnimation});
//     } 
//   }

//   /**
//    * Xreiazomaste dyo diaforetika giati otan ginetai push i selida kai ginetia mia allagi epireazei kai to allo. Giati trexei to ionchange sthn mia selida
//    * kai meta trexei kai to ionchange kai stin alli selida
//    */

//   verifysubPerioxes(perioxi: subPerioxes) {

//     if(perioxi.isChecked) {
//       const index = this.subPerioxesArr.indexOf(perioxi);
//       if(index === -1) {
//         this.subPerioxesArr.push(perioxi);
        
//         this.checkAllFlag = true; // Επαναφορα
//         debugger;
//         this.storage.set('checkAllFlagsubPerioxes', this.checkAllFlag)
//       }
//     } else {
//       const index = this.subPerioxesArr.indexOf(perioxi);
//       if(index > -1 && !perioxi.indeterPerioxes) {
//         this.subPerioxesArr.splice(index, 1);
//         debugger;
//         if(this.subPerioxesArr.length === 0) {
//           this.checkAllFlag = false; // Επιλογη Ολων 
//           this.storage.set('checkAllFlagsubPerioxes', this.checkAllFlag)
//         }
//       }
//     }
//     debugger;
//     this.checkAllFlagSubPerioxes.next({checkAllFlag: this.checkAllFlag});

//    }

//   verifysubMeroi(meros: subMeroi) {
//     let allItems: number = this.subMeroi.length;

//     if(meros.isChecked) {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index === -1) {
//         this.subMeroiArr.push(meros);
//         this.checkAllFlag = true; // Επαναφορα
//         this.storage.set('checkAllFlagsubMeroi', this.checkAllFlag)
//       }
//     } else {
//       const index = this.subMeroiArr.indexOf(meros);
//       if(index > -1) {
//         this.subMeroiArr.splice(index, 1);
//         if(this.subMeroiArr.length === 0) {
//           this.checkAllFlag = false; // Επιλογη Ολων 
//           this.storage.set('checkAllFlagsubMeroi', this.checkAllFlag)
//         }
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
//     this.checkAllFlagSubMeroi.next({checkAllFlag: this.checkAllFlag});
    
//   }

//   goBack() {
//     let topothesies;
//     if(this.level === 1) {
//       topothesies = this.subPerioxes;
//       this.storage.set('checkAllFlagsubPerioxes', false);
//       this.subPerioxesArr = [];
//       topothesies.map(item => item.isChecked = false) ;
//       this.checkAllFlagSubPerioxes.next({checkAllFlag: false});
//     } else if( this.level === 2) {
//       // topothesies = this.subMeroi;
//       // this.storage.set('checkAllFlagsubMeroi', false)
//     }
//     debugger;
//     this.respFromPerioxes.next({currentLevel:this.level-1});
//     this.nav.pop({animationBuilder: leavingAnimation});
//   }

//   getPerioxes() {
//     return of(this._perioxes).pipe(
//       delay(1000)
//     )
//   }

//   checkAll() {
//     if(!this.checkAllFlag) {
//       this.checkAllFlag = true;
//       if(this.level === 1) {
//         this.subPerioxes.map(item => item.isChecked = true);
//         this.storage.set('checkAllFlagsubPerioxes', this.checkAllFlag)
//         this.checkAllFlagSubPerioxes.next({checkAllFlag: true});
//       } else if( this. level === 2) {
//         this.subMeroi.map(item => item.isChecked = true);
//         this.storage.set('checkAllFlagsubMeroi', this.checkAllFlag);
//         this.checkAllFlagSubMeroi.next({checkAllFlag: true});
//       }
//     } else if (this.checkAllFlag) {
//       this.checkAllFlag = false;
//       if(this.level === 1) {
//         this.subPerioxes.map(item => {
//           item.isChecked = false;
//           item.indeterPerioxes = false;
//         });
//         this.storage.set('checkAllFlagsubPerioxes', this.checkAllFlag)
//         this.checkAllFlagSubPerioxes.next({checkAllFlag: false});
//       } else if( this. level === 2) {
//         this.subMeroi.map(item => item.isChecked = false);
//         this.storage.set('checkAllFlagsubMeroi', this.checkAllFlag);
//         this.checkAllFlagSubMeroi.next({checkAllFlag: true});
//       }
//     }
//   }

//   efarmogi() {

//   }

//   reset() {

//   }


//   ngOnDestroy() {

//     if(this.level === 1) {
//       if( this.sub1) {
//         this.sub1.unsubscribe();
//       }
//     }

//     if(this.level === 2) {
//       if(this.sub2) {
//         this.sub2.unsubscribe();
//       }
//     }
     

    
//     // debugger;
//     // this.respFromPerioxes.unsubscribe();
//   }


// }

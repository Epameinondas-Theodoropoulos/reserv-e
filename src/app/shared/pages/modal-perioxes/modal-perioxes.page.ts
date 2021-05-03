import { Component, Input, OnInit, Output, ViewChild, EventEmitter, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { AnimationBuilder, createAnimation, IonNav, IonRouterOutlet, ModalController, NavController, Animation, IonIcon, AnimationController } from '@ionic/angular';
import { ModalBaseComponent } from '../../components/modal-base/modal-base.component';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../animation';
import {enterModalAnimation as enterAnimation}  from '../../animation';
import { enteringAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from '../../services/storage.service';
import { of, Subject } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface subMeroi {
  id: number;
  onoma: string;
  isChecked: boolean;
}

export interface subPerioxes {
  id: number;
  onoma: string;
  subMeroi?: subMeroi[] ;
  isChecked: boolean;
  indeterPerioxes: boolean;
  open: boolean;
}

export interface Perioxes {
  id: number;
  onoma: string;
  subPerioxes?: subPerioxes[]
  isChecked: boolean;
  open: boolean;
}

export interface PerioxesData {
  perioxi:string
  subPerioxes?: [
    {
      subPerioxi: string;
      subMeroi?: string[]
    }
  ]
}


@Component({
  selector: 'app-modal-perioxes',
  templateUrl: './modal-perioxes.page.html',
  styleUrls: ['./modal-perioxes.page.scss'],
})
export class ModalPerioxesPage implements OnInit {

  perioxi: Perioxes;
  subPerioxi: subPerioxes

  perioxes: Perioxes[] = [];
  /*
  _perioxes = [
    {
      onoma: 'Αθήνα',
      open: false,
      isChecked: false,
      subPerioxes: [
        {
          onoma: 'Ανατολική Αττική',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Κέντρο',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Δυτικά Προάστια',
          isChecked: false,
          open: false,
          indeterPerioxes: false,
          subMeroi: [
            {
              onoma: 'Ίλιον',
              isChecked: false
            },
            {
              onoma: 'Πετρούπολη',
              isChecked: false
            },
            {
              onoma: 'Αιγάλεω',
              isChecked: false
            },
            {
              onoma: 'Χαιδάρι',
              isChecked: false
            },
            {
              onoma: 'Καματερό',
              isChecked: false
            },
            {
              onoma: 'Άγιοι Ανάργυροι',
              isChecked: false
            },
          ]
        },
        {
          onoma: 'Νότια Προάστια',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Μεσόγεια',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Πειραιάς και Περίχωρα',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Βόρεια Προάστια',
          isChecked: false,
          open: false,
          indeterPerioxes: false,
          subMeroi: [
            {
              onoma: 'Κηφησιά',
              
              isChecked: false
            },
            {
              onoma: 'Άνοιξη',
              
              isChecked: false
            },
            {
              onoma: 'Χαλάνδρι',
              
              isChecked: false
            },
          ]
        },
        {
          onoma: 'Βορειοδυτικά Προάστια',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
      ]
    },
    {
      onoma: 'Θεσσαλονίκη',
      open: false,
      isChecked: false,
      subPerioxes: [
        {
          onoma: 'Ανατολική Θεσσαλονίκη',
          isChecked: false,
          open: false,
          indeterPerioxes: false,
          subMeroi: [
            {
              onoma: 'Ανάληψη',
              isChecked: false
            },
            {
              onoma: 'Χαριλάου',
              isChecked: false
            },
            {
              onoma: 'Καλαμαριά',
              isChecked: false
            },
            {
              onoma: 'Τούμπα',
              isChecked: false
            },
          ]
        },
        {
          onoma: 'Δυτική Θεσσαλονίκη',
          isChecked: false,
          open: false,
          indeterPerioxes: false,
          subMeroi: [
            {
              onoma: 'Διαβατά',
              isChecked: false
            },
            {
              onoma: 'ΑνάΕύοσμοςληψη',
              isChecked: false
            },
            {
              onoma: 'Νεάπολη',
              isChecked: false
            },
          ]
        },
        {
          onoma: 'Κεντρική Θεσσαλονίκη',
          
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Περίχωρα Θεσσαλονίκης',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
        {
          onoma: 'Υπόλοιπο Νομού Θεσσαλονίκης',
          isChecked: false,
          open: false,
          indeterPerioxes: false
        },
      ]
    },
    {
      onoma: 'Πάτρα',
      open: false,
      isChecked: false,
    }
  ]
  */
  
  _perioxes = [
    {
      onoma: 'Αθήνα',
      subPerioxes: [
        {
          onoma: 'Ανατολική Αττική'
        },
        {
          onoma: 'Κέντρο'
        },
        {
          onoma: 'Δυτικά Προάστια',
          subMeroi: [
            {
              onoma: 'Ίλιον'
            },
            {
              onoma: 'Πετρούπολη'
            },
            {
              onoma: 'Αιγάλεω'
            },
            {
              onoma: 'Χαιδάρι'
            },
            {
              onoma: 'Καματερό'
            },
            {
              onoma: 'Άγιοι Ανάργυροι'
            },
          ]
        },
        {
          onoma: 'Νότια Προάστια'
        },
        {
          onoma: 'Μεσόγεια'
        },
        {
          onoma: 'Πειραιάς και Περίχωρα'
        },
        {
          onoma: 'Βόρεια Προάστια',
          subMeroi: [
            {
              onoma: 'Κηφησιά'
            },
            {
              onoma: 'Άνοιξη'
            },
            {
              onoma: 'Χαλάνδρι'
            },
          ]
        },
        {
          onoma: 'Βορειοδυτικά Προάστια'
        },
      ]
    },
    {
      onoma: 'Θεσσαλονίκη',
      subPerioxes: [
        {
          onoma: 'Ανατολική Θεσσαλονίκη',
          subMeroi: [
            {
              onoma: 'Ανάληψη'
            },
            {
              onoma: 'Χαριλάου'
            },
            {
              onoma: 'Καλαμαριά'
            },
            {
              onoma: 'Τούμπα'
            },
          ]
        },
        {
          onoma: 'Δυτική Θεσσαλονίκη',
          subMeroi: [
            {
              onoma: 'Διαβατά'
            },
            {
              onoma: 'ΑνάΕύοσμοςληψη'
            },
            {
              onoma: 'Νεάπολη'
            },
          ]
        },
        {
          onoma: 'Κεντρική Θεσσαλονίκη'
        },
        {
          onoma: 'Περίχωρα Θεσσαλονίκης'
        },
        {
          onoma: 'Υπόλοιπο Νομού Θεσσαλονίκης'
        },
      ]
    },
    {
      onoma: 'Πάτρα'
    }
  ]

  resetFlag: boolean = false;
  automaticClose: boolean = true;
  checking: boolean = false;
  openOptions: boolean = false;
  currentPerioxi: Perioxes;
  currentSubPerioxi: subPerioxes;
  singleEfarmogi = false;

  subPerioxesArr: subPerioxes[] = [];
  subMeroiArr: subMeroi[] = [];
  @Input() map_perioxi: string;
  @Input() perioxesList = [];
  firstTime: boolean = true;
  radioValue = 'Θεσσαλονίκη';

  @ViewChildren('subperioxes') subper : QueryList<ElementRef>;

  constructor(
    private modalCtrl: ModalController, 
    private navCtr: NavController,
    private storage: StorageService,
    private animationCtrl: AnimationController
    ) { }

  ngOnInit() {


  }

  transformSubPerioxes(_subPerioxes) {
    let subPerioxes: subPerioxes[] = _subPerioxes.map(_subPerioxi => {
      let meroiFlag = false;
      if(_subPerioxi.subMeroi) {
        meroiFlag = true;
      }
      let subPerioxi:subPerioxes = {
        id: _subPerioxi.id,
        onoma: _subPerioxi.onoma,
        isChecked: false,
        open: false,
        indeterPerioxes: false,
        subMeroi: meroiFlag? this.transformSubMeroi(_subPerioxi.subMeroi) : null
      }
      
      if(!meroiFlag) {
        delete subPerioxi['subMeroi'];
      }
      return subPerioxi;
    })
    return subPerioxes;
  }

  transformSubMeroi(_subMeroi) {
    let subMeroi: subMeroi[] = _subMeroi.map(_subMeros => {
      let subMeros:subMeroi = {
        id: _subMeros.id,
        onoma: _subMeros.onoma,
        isChecked: false
      };
      return subMeros;
    })
    return subMeroi;
  }

  ionViewWillEnter() {
    
    this.storage.get('perioxiData').then((data) => {


      // this.getPerioxes().subscribe( perioxes => {

        let mapPerioxes = this.perioxesList.map<Perioxes>(_perioxi => {
          let subPerioxesFlag = false;
          if(_perioxi.subPerioxes) {
            subPerioxesFlag = true;
          }
          let perioxi: Perioxes = {
            id: _perioxi.id,
            onoma: _perioxi.onoma,
            isChecked: false,
            open: false,
            subPerioxes: subPerioxesFlag? this.transformSubPerioxes(_perioxi.subPerioxes) : null
          }
          
          if(!subPerioxesFlag) {
            delete perioxi['subPerioxes'];
          }
          return perioxi;
        })

 
        this.perioxes = mapPerioxes;
        let index = this.perioxes.findIndex(perioxi => perioxi.onoma === this.map_perioxi);
        if(index > -1) {
          this.perioxes[index].open = true;
          this.currentPerioxi =  this.perioxes[index];
          this.openOptions = true;
          this.radioValue = this.currentPerioxi.onoma;
          if(!this.currentPerioxi.subPerioxes) {
            this.singleEfarmogi = true;
          }

          if(data) {
            const perioxiData: PerioxesData = data.perioxiData;
            if(perioxiData.perioxi === this.currentPerioxi.onoma) {
              if(this.currentPerioxi.subPerioxes && perioxiData.subPerioxes) {
                this.currentPerioxi.subPerioxes.map(subPerioxi => {
    
                    perioxiData.subPerioxes.forEach(storagesubPerioxi => {
                    if(subPerioxi.onoma === storagesubPerioxi.subPerioxi) {
                      subPerioxi.isChecked = true;
                    }
                    if(subPerioxi.subMeroi && storagesubPerioxi.subMeroi) {
                      subPerioxi.subMeroi.map(subMeros => {
                        storagesubPerioxi.subMeroi.forEach(storageSubMeros => {
                          if(subMeros.onoma === storageSubMeros) {
                            subMeros.isChecked = true;
                          }
                        });
                      });
                    }
                  });
                });
              }
            }
          }
        }


      // })
    })

  }
  

  getPerioxes() {
    return of(this._perioxes).pipe(
      delay(500)
    )
  }

  subPerioxesClass1(perioxi,subperioxes) {

    if(perioxi.subPerioxes && perioxi.open) {
      // subperioxes.classList.add('')
      // let anA = this.animationCtrl.create()
      // .addElement(subperioxes)
      // .keyframes([
      //   { offset: 0, transform: 'scaleY(0)', height: '0' },
      //   { offset: 0.5, transform: 'scaleY(0.5)', height: '50%' },
      //   { offset: 1, transform: 'scaleY(1)', height: '100%' }
      // ])
      // this.animationCtrl.create()
      // .duration(500)
      // .easing('ease-in')
      // .addAnimation([anA])
      // .play();
      return true;
    } 
    return false;
  }

  subPerioxesClass2(perioxi,subperioxes) {
    console.log(subperioxes.classList)
    if(perioxi.subPerioxes && !perioxi.open ) {
      
      if(perioxi.onoma !== this.currentPerioxi.onoma && this.firstTime) {
        this.firstTime = false;
        return false
      }
      // let anA = this.animationCtrl.create()
      // .addElement(subperioxes)
      // .keyframes([
      //   { offset: 0, transform: 'scaleY(1)', height: '100%' },
      //   { offset: 0.5, transform: 'scaleY(0.5)', height: '50%' },
      //   { offset: 1, transform: 'scaleY(0)', height: '0' }
      // ])
      // this.animationCtrl.create()
      // .duration(500)
      // .easing('ease-out')
      // .addAnimation([anA])
      // .play();
      return true;
    }
    return false;
  }

  toggleSection(index,subperioxes) {

    // debugger;
    // if(this.perioxes[index].open) {
    //   let anA = this.animationCtrl.create()
    //   .addElement(subperioxes)
    //   .keyframes([
    //     { offset: 0, transform: 'scaleY(1)', height: '100%' },
    //     { offset: 0.5, transform: 'scaleY(0.5)', height: '50%' },
    //     { offset: 1, transform: 'scaleY(0)', height: '0' }
    //   ])
    //   this.animationCtrl.create()
    //   .duration(500)
    //   .easing('ease-out')
    //   .addAnimation([anA])
    //   .play();
    // } else {
    //   let anA = this.animationCtrl.create()
    //   .addElement(subperioxes)
    //   .keyframes([
    //     { offset: 0, transform: 'scaleY(0)', height: '0' },
    //     { offset: 0.5, transform: 'scaleY(0.5)', height: '50%' },
    //     { offset: 1, transform: 'scaleY(1)', height: '100%' }
    //   ])
    //   this.animationCtrl.create()
    //   .duration(500)
    //   .easing('ease-in')
    //   .addAnimation([anA])
    //   .play();
    // }


    //prepei analoga me to an einai anoixto i oxi na ginetai to analogo rotation. me to pou mpainei kai einai idi anoixto efarmozetai swsta alal gia alli perioxi iparxei thema 
    this.perioxes[index].open = !this.perioxes[index].open;
    if(this.automaticClose &&  this.perioxes[index].open) {
      this.perioxes
      .filter((perioxi, itemIndex) => itemIndex != index)
      .map(perioxi => {
        perioxi.open = false;
        if(perioxi.subPerioxes) {
          this.singleEfarmogi = false;
          perioxi.subPerioxes.map(subPerioxi => {
            subPerioxi.isChecked = false;
            subPerioxi.open = false;
            if(subPerioxi.subMeroi) {
              subPerioxi.subMeroi.map(subMeros => subMeros.isChecked = false);
            }
          });
        }
      })
      this.openOptions = true;
    } else {
      this.openOptions = false;
    }
    if(!this.perioxes[index].subPerioxes) {
      this.singleEfarmogi = true;
    } else {
      this.singleEfarmogi = false;
    }
    this.currentPerioxi = this.perioxes[index];
    this.checking = false;
    this.radioValue = this.currentPerioxi.onoma;
  }

  toggleSubPerioxes(index, subPerioxesIndex) {
    this.perioxes[index].subPerioxes[subPerioxesIndex].open = !this.perioxes[index].subPerioxes[subPerioxesIndex].open;

  }

  changeSubPerioxes(subPerioxi) {
    if(subPerioxi.isChecked) {
      if(subPerioxi.subMeroi) {
        subPerioxi.subMeroi.map(subMeros => subMeros.isChecked = true)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index === -1) {
        this.subPerioxesArr.push(subPerioxi);
      }
    } else {
      if(subPerioxi.subMeroi && !subPerioxi.indeterPerioxes) {

        subPerioxi.subMeroi.map(subMeros => subMeros.isChecked = false)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index > -1) {
        this.subPerioxesArr.splice(index, 1);
      }
    }

    let selected = 0;
    if(this.currentPerioxi.subPerioxes) {
      this.currentPerioxi.subPerioxes.map(subPerioxi => {
        if(subPerioxi.isChecked) {
          selected++;
        }
      })
    }

    if(selected > 0 ){
      this.checking = true;
    } else {
      this.checking = false;
    }
  }

  changeSubMeroi(subMeros, subPerioxi) {

    if(subMeros.isChecked) {
      const index = this.subMeroiArr.indexOf(subMeros);
      if(index === -1) {
        this.subMeroiArr.push(subMeros);
      }
    } else {
      const index = this.subMeroiArr.indexOf(subMeros);
      if(index > -1) {
        this.subMeroiArr.splice(index, 1);
      }
    }

    const allItems = subPerioxi.subMeroi.length;
    let selected = 0;
    subPerioxi.subMeroi.map(subMeros => {
      if(subMeros.isChecked) {
        selected++;
      }
    })

    
    if (selected > 0 && selected < allItems) {
      // One item is selected among all checkbox elements
      subPerioxi.indeterPerioxes = true;
      subPerioxi.isChecked = false;
    } else if (selected === allItems) {
      // All item selected
      subPerioxi.indeterPerioxes = false;
      subPerioxi.isChecked = true;
    } else {
      // No item is selected
      subPerioxi.indeterPerioxes = false;
      subPerioxi.isChecked = false;
    }
  }

  checkAll() {
    if(this.checking) {
      this.resetFlag = true;
      this.currentPerioxi.subPerioxes.map(subPerioxi => {
        subPerioxi.isChecked = false;
        if(subPerioxi.subMeroi) {
          subPerioxi.subMeroi.map(subMeros => subMeros.isChecked = false)
        }
      }); //Epanafora
    } else {
      this.currentPerioxi.subPerioxes.map(subPerioxi => {
        subPerioxi.isChecked = true;
        if(subPerioxi.subMeroi) {
          subPerioxi.subMeroi.map(subMeros => subMeros.isChecked = true)
        }
      }); // Epilogi olwn
    }
  }


  closeModalPerioxes(id: any) {
    this.storage.get('perioxiData').then(perioxiData => {
      let data = {}
      if(perioxiData) {
        data = perioxiData;
      } else {
        data = null;
      }
      this.modalCtrl.dismiss(data);
    });
    
  }

  efarmogi() {
    // an oles oi subperioxes einai checked tote stelnoume mono thn perioxi
    // An mia subPerioxi einai checked thn stelnoume xwris ta submeroi. An den einai checked kai einai to indeterminate energopoimeno stelnoume kai ta subMeroi ths
    let perioxesData:PerioxesData;
    let perioxiData = {};
    let data = {};
    if(this.currentPerioxi.subPerioxes) {
      let subPerioxesChecked = this.currentPerioxi.subPerioxes.filter(subPerioxi => subPerioxi.isChecked === true || subPerioxi.indeterPerioxes === true);
      if(subPerioxesChecked.length === this.currentPerioxi.subPerioxes.length || subPerioxesChecked.length === 0) {
        perioxiData["perioxi"] = this.currentPerioxi.onoma;
      } else { // Athina: Dytika Proastia, Peiraias
        let subPerioxesData = [];
        subPerioxesChecked.forEach(subPerioxi => {
          
          if(subPerioxi.subMeroi) {
            let subMeroiChecked = subPerioxi.subMeroi.filter(subMeros => subMeros.isChecked === true);
            if(subMeroiChecked.length === subPerioxi.subMeroi.length) {
              perioxiData["perioxi"] = this.currentPerioxi.onoma;
              subPerioxesData.push({
                subPerioxi: subPerioxi.onoma
              })
              perioxiData["subPerioxes"] = subPerioxesData;
            } else { // Ilion, Petroupoli
              let subMeroiData: string[] = subMeroiChecked.map(subMeros => subMeros.onoma);
              perioxiData["perioxi"] = this.currentPerioxi.onoma;
              subPerioxesData.push({
                subPerioxi: subPerioxi.onoma,
                subMeroi: subMeroiData
              })
              perioxiData["subPerioxes"] = subPerioxesData;
            }
          } else {//den exei subMeroi opote pairnei mono to onoma
            perioxiData["perioxi"] = this.currentPerioxi.onoma;
            subPerioxesData.push({
              subPerioxi: subPerioxi.onoma
            })
            perioxiData["subPerioxes"] = subPerioxesData;
          }
          
        })

      }
    } else { //den exei subPerioxes opote pairnei mono to onoma
      perioxiData["perioxi"] = this.currentPerioxi.onoma;
    }

    if(Object.keys(perioxiData).length === 0) {
      this.modalCtrl.dismiss();
    } else {
      data = {
        perioxiData: perioxiData
      }
      this.storage.set('perioxiData', data);
      this.modalCtrl.dismiss(data);
    }
    
  }

}

import { Component, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { AnimationBuilder, IonNav, IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { ModalBaseComponent } from '../../components/modal-base/modal-base.component';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../animation';
import {enterModalAnimation as enterAnimation}  from '../../animation';
import { enteringAnimation, leavingAnimation } from 'src/app/shared/animation';
// import { PerioxesComponent } from '../../components/perioxes/perioxes.component';
import { StorageService } from '../../services/storage.service';
import { of, Subject } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface subMeroi {
  onoma: string;
  isChecked: boolean;
}

export interface subPerioxes {
  onoma: string;
  subMeroi?: subMeroi[] ;
  isChecked: boolean;
  indeterPerioxes: boolean;
  open: boolean;
}

export interface Perioxes {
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
  _perioxes: Perioxes[] = [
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
    }

  ]

  resetFlag: boolean = false;
  automaticClose: boolean = true;
  checking: boolean = false;
  openOptions: boolean = false;
  currentPerioxi: Perioxes;
  currentSubPerioxi: subPerioxes;

  subPerioxesArr: subPerioxes[] = [];
  subMeroiArr: subMeroi[] = [];
  map_perioxi: string;

  constructor(
    private modalCtrl: ModalController, 
    private navCtr: NavController,
    private storage: StorageService,
    ) { }

  ngOnInit() {


  }

  ionViewWillEnter() {
    this.storage.get('perioxiData').then((data) => {
      this.getPerioxes().subscribe( perioxes => {
        this.perioxes = perioxes;
        let index = this.perioxes.findIndex(perioxi => perioxi.onoma === this.map_perioxi);
        if(index > -1) {
          this.perioxes[index].open = true;
          this.currentPerioxi =  this.perioxes[index];
          this.openOptions = true;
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
      })
    })

  }

  getPerioxes() {
    return of(this._perioxes).pipe(
      delay(1000)
    )
  }

  toggleSection(index) {
    this.perioxes[index].open = !this.perioxes[index].open;
    if(this.automaticClose &&  this.perioxes[index].open) {
      this.perioxes
      .filter((perioxi, itemIndex) => itemIndex != index)
      .map(perioxi => {
        perioxi.open = false;
        if(perioxi.subPerioxes) {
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
    this.currentPerioxi = this.perioxes[index];
    this.checking = false;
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
      debugger;
      if(perioxiData) {
        data = perioxiData;
      } else {
        data = null;
      }
      this.modalCtrl.dismiss(data);
    });
    
  }

  efarmogi() {

    if(this.resetFlag) {
      this.storage.remove('perioxiData');
      this.resetFlag = false;
      this.modalCtrl.dismiss();
    } else {
      // an oles oi subperioxes einai checked tote stelnoume mono thn perioxi
      // An mia subPerioxi einai checked thn stelnoume xwris ta submeroi. An den einai checked kai einai to indeterminate energopoimeno stelnoume kai ta subMeroi ths
      let perioxesData:PerioxesData;
      let perioxiData = {};
      let data = {};
      if(this.currentPerioxi.subPerioxes) {
        let subPerioxesChecked = this.currentPerioxi.subPerioxes.filter(subPerioxi => subPerioxi.isChecked === true || subPerioxi.indeterPerioxes === true);
        if(subPerioxesChecked.length === this.currentPerioxi.subPerioxes.length) {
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
      }
    }
  }

}

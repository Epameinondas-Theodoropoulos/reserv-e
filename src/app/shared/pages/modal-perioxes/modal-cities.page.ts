import { Component, Input, OnInit, Output, ViewChild, EventEmitter, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { AnimationBuilder, createAnimation, IonNav, IonRouterOutlet, ModalController, NavController, Animation, IonIcon, AnimationController } from '@ionic/angular';
import { ModalBaseComponent } from '../../components/modal-base/modal-base.component';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../animation';
import {enterModalAnimation as enterAnimation}  from '../../animation';
import { enteringAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from '../../services/storage.service';
import { of, Subject } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface SubAreas {
  id: number;
  name: string;
  isChecked: boolean;
}

export interface Areas {
  id: number;
  name: string;
  subareas?: SubAreas[] ;
  isChecked: boolean;
  indeterPerioxes: boolean;
  open: boolean;
}

export interface Cities {
  id: number;
  name: string;
  areas?: Areas[]
  isChecked: boolean;
  open: boolean;
}

export interface CitiesData {
  perioxi:string
  Areas?: [
    {
      area: string;
      SubAreas?: string[]
    }
  ]
}


@Component({
  selector: 'app-modal-cities',
  templateUrl: './modal-cities.page.html',
  styleUrls: ['./modal-cities.page.scss'],
})
export class ModalCitiesPage implements OnInit {

  perioxi: Cities;
  subPerioxi: Areas

  Cities: Cities[] = [];


  resetFlag: boolean = false;
  automaticClose: boolean = true;
  checking: boolean = false;
  openOptions: boolean = false;
  currentPerioxi: Cities;
  currentSubPerioxi: Areas;
  singleEfarmogi = false;

  subPerioxesArr: Areas[] = [];
  subMeroiArr: SubAreas[] = [];
  @Input() map_perioxi: string;
  @Input() perioxesList = [];
  firstTime: boolean = true;
  radioValue = 'Θεσσαλονίκη';

  @ViewChildren('Areas') subper : QueryList<ElementRef>;

  constructor(
    private modalCtrl: ModalController, 
    private navCtr: NavController,
    private storage: StorageService,
    private animationCtrl: AnimationController
    ) { }

  ngOnInit() {


  }

  transformSubPerioxes(_subPerioxes: Areas[]) {
    let Areas: Areas[] = _subPerioxes.map(_subPerioxi => {
      let meroiFlag = false;
      if(_subPerioxi.subareas) {
        meroiFlag = true;
      }
      let subPerioxi:Areas = {
        id: _subPerioxi.id,
        name: _subPerioxi.name,
        isChecked: false,
        open: false,
        indeterPerioxes: false,
        subareas: meroiFlag? this.transformSubMeroi(_subPerioxi.subareas) : null
      }
      
      if(!meroiFlag) {
        delete subPerioxi['subareas'];
      }
      return subPerioxi;
    })
    return Areas;
  }

  transformSubMeroi(_subMeroi: SubAreas[]) {
    let SubAreas: SubAreas[] = _subMeroi.map(_subMeros => {
      let subMeros:SubAreas = {
        id: _subMeros.id,
        name: _subMeros.name,
        isChecked: false
      };
      return subMeros;
    })
    return SubAreas;
  }

  ionViewWillEnter() {
    
    this.storage.get('perioxiData').then((data) => {


      // this.getPerioxes().subscribe( Cities => {

      // debugger;
        let mapPerioxes = this.perioxesList.map<Cities>((_perioxi: Cities) => {
          // debugger;
          let subPerioxesFlag = false;
          if(_perioxi.areas) {
            subPerioxesFlag = true;
          }
          let perioxi: Cities = {
            id: _perioxi.id,
            name: _perioxi.name,
            isChecked: false,
            open: false,
            areas: subPerioxesFlag? this.transformSubPerioxes(_perioxi.areas) : null
          }
          
          if(!subPerioxesFlag) {
            delete perioxi['areas'];
          }
          return perioxi;
        })

 
        debugger;
        this.Cities = mapPerioxes;
        let index = this.Cities.findIndex(perioxi => perioxi.name === this.map_perioxi);
        if(index > -1) {
          this.Cities[index].open = true;
          this.currentPerioxi =  this.Cities[index];
          this.openOptions = true;
          this.radioValue = this.currentPerioxi.name;
          if(!this.currentPerioxi.areas) {
            this.singleEfarmogi = true;
          }

          if(data) {
            const perioxiData: CitiesData = data.perioxiData;
            if(perioxiData.perioxi === this.currentPerioxi.name) {
              if(this.currentPerioxi.areas && perioxiData.Areas) {
                this.currentPerioxi.areas.map(area => {
    
                    perioxiData.Areas.forEach(storagesubPerioxi => {
                    if(area.name === storagesubPerioxi.area) {
                      area.isChecked = true;
                    }
                    if(area.subareas && storagesubPerioxi.SubAreas) {
                      area.subareas.map(subarea => {
                        storagesubPerioxi.SubAreas.forEach(storageSubMeros => {
                          if(subarea.name === storageSubMeros) {
                            subarea.isChecked = true;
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

  subPerioxesClass1(perioxi,Areas) {

    if(perioxi.Areas && perioxi.open) {
      // Areas.classList.add('')
      // let anA = this.animationCtrl.create()
      // .addElement(Areas)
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

  subPerioxesClass2(perioxi,Areas) {
    console.log(Areas.classList)
    if(perioxi.Areas && !perioxi.open ) {
      
      if(perioxi.name !== this.currentPerioxi.name && this.firstTime) {
        this.firstTime = false;
        return false
      }
      // let anA = this.animationCtrl.create()
      // .addElement(Areas)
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

  toggleSection(index,Areas) {

    // debugger;
    // if(this.Cities[index].open) {
    //   let anA = this.animationCtrl.create()
    //   .addElement(Areas)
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
    //   .addElement(Areas)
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
    this.Cities[index].open = !this.Cities[index].open;
    if(this.automaticClose &&  this.Cities[index].open) {
      this.Cities
      .filter((perioxi, itemIndex) => itemIndex != index)
      .map(perioxi => {
        perioxi.open = false;
        if(perioxi.areas) {
          this.singleEfarmogi = false;
          perioxi.areas.map(subPerioxi => {
            subPerioxi.isChecked = false;
            subPerioxi.open = false;
            if(subPerioxi.subareas) {
              subPerioxi.subareas.map(subMeros => subMeros.isChecked = false);
            }
          });
        }
      })
      this.openOptions = true;
    } else {
      this.openOptions = false;
    }
    if(!this.Cities[index].areas) {
      this.singleEfarmogi = true;
    } else {
      this.singleEfarmogi = false;
    }
    this.currentPerioxi = this.Cities[index];
    this.checking = false;
    this.radioValue = this.currentPerioxi.name;
  }

  toggleSubPerioxes(index, subPerioxesIndex) {
    this.Cities[index].areas[subPerioxesIndex].open = !this.Cities[index].areas[subPerioxesIndex].open;

  }

  changeSubPerioxes(subPerioxi) {
    if(subPerioxi.isChecked) {
      if(subPerioxi.SubAreas) {
        subPerioxi.SubAreas.map(subMeros => subMeros.isChecked = true)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index === -1) {
        this.subPerioxesArr.push(subPerioxi);
      }
    } else {
      if(subPerioxi.SubAreas && !subPerioxi.indeterPerioxes) {

        subPerioxi.SubAreas.map(subMeros => subMeros.isChecked = false)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index > -1) {
        this.subPerioxesArr.splice(index, 1);
      }
    }

    let selected = 0;
    if(this.currentPerioxi.areas) {
      this.currentPerioxi.areas.map(subPerioxi => {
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

  changeSubMeroi(subArea, area) {

    if(subArea.isChecked) {
      const index = this.subMeroiArr.indexOf(subArea);
      if(index === -1) {
        this.subMeroiArr.push(subArea);
      }
    } else {
      const index = this.subMeroiArr.indexOf(subArea);
      if(index > -1) {
        this.subMeroiArr.splice(index, 1);
      }
    }

    const allItems = area.SubAreas.length;
    let selected = 0;
    area.SubAreas.map(subMeros => {
      if(subMeros.isChecked) {
        selected++;
      }
    })

    
    if (selected > 0 && selected < allItems) {
      // One item is selected among all checkbox elements
      area.indeterPerioxes = true;
      area.isChecked = false;
    } else if (selected === allItems) {
      // All item selected
      area.indeterPerioxes = false;
      area.isChecked = true;
    } else {
      // No item is selected
      area.indeterPerioxes = false;
      area.isChecked = false;
    }
  }

  checkAll() {
    if(this.checking) {
      this.resetFlag = true;
      this.currentPerioxi.areas.map(subPerioxi => {
        subPerioxi.isChecked = false;
        if(subPerioxi.subareas) {
          subPerioxi.subareas.map(subMeros => subMeros.isChecked = false)
        }
      }); //Epanafora
    } else {
      this.currentPerioxi.areas.map(subPerioxi => {
        subPerioxi.isChecked = true;
        if(subPerioxi.subareas) {
          subPerioxi.subareas.map(subMeros => subMeros.isChecked = true)
        }
      }); // Epilogi olwn
    }
  }


  closeModalPerioxes() {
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
    // an oles oi Areas einai checked tote stelnoume mono thn perioxi
    // An mia subPerioxi einai checked thn stelnoume xwris ta SubAreas. An den einai checked kai einai to indeterminate energopoimeno stelnoume kai ta SubAreas ths
    let perioxesData: CitiesData;
    let perioxiData = {};
    let data = {};
    if(this.currentPerioxi.areas) {
      let areasChecked = this.currentPerioxi.areas.filter(subPerioxi => subPerioxi.isChecked === true || subPerioxi.indeterPerioxes === true);
      if(areasChecked.length === this.currentPerioxi.areas.length || areasChecked.length === 0) {
        perioxiData["perioxi"] = this.currentPerioxi.name;
      } else { // Athina: Dytika Proastia, Peiraias
        let areasData = [];
        areasChecked.forEach(area => {
          
          if(area.subareas) {
            let subAreasChecked = area.subareas.filter(subArea => subArea.isChecked === true);
            if(subAreasChecked.length === area.subareas.length) {
              perioxiData["perioxi"] = this.currentPerioxi.name;
              areasData.push({
                area: area.name
              })
              perioxiData["Areas"] = areasData;
            } else { // Ilion, Petroupoli
              let subAreasData: string[] = subAreasChecked.map(subArea => subArea.name);
              perioxiData["perioxi"] = this.currentPerioxi.name;
              areasData.push({
                area: area.name,
                subAreas: subAreasData
              })
              perioxiData["Areas"] = areasData;
            }
          } else {//den exei SubAreas opote pairnei mono to name
            perioxiData["perioxi"] = this.currentPerioxi.name;
            areasData.push({
              area: area.name
            })
            perioxiData["Areas"] = areasData;
          }
          
        })

      }
    } else { //den exei Areas opote pairnei mono to name
      perioxiData["perioxi"] = this.currentPerioxi.name;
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

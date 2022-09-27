import { Component, Input, OnInit, Output, ViewChild, EventEmitter, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { AnimationBuilder, createAnimation, IonNav, IonRouterOutlet, ModalController, NavController, Animation, IonIcon, AnimationController } from '@ionic/angular';
import { StorageService } from '../../services/storage.service';
import { of, Subject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Areas, Cities, CitiesData, SubAreas } from '../../models/location.model';




@Component({
  selector: 'app-modal-cities',
  templateUrl: './modal-cities.page.html',
  styleUrls: ['./modal-cities.page.scss'],
})
export class ModalCitiesPage implements OnInit {

  Cities: Cities[] = [];
  resetFlag: boolean = false;
  automaticClose: boolean = true;
  checking: boolean = false;
  openOptions: boolean = false;
  currentCity: Cities;
  singleEfarmogi = false;

  subPerioxesArr: Areas[] = [];
  subMeroiArr: SubAreas[] = [];
  @Input() map_current_city: CitiesData;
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

  ngOnInit(): void {
  }

  transformSubPerioxes(_areas: Areas[]): Areas[] {
    let Areas: Areas[] = _areas.map(_area => {
      let meroiFlag = false;
      if(_area.subAreas) {
        meroiFlag = true;
      }
      let subArea:Areas = {
        id: _area.id,
        name: _area.name,
        isChecked: false,
        open: false,
        indeterPerioxes: false,
        subAreas: meroiFlag? this.transformSubMeroi(_area.subAreas) : null
      }
      
      if(!meroiFlag) {
        delete subArea['subAreas'];
      }
      return subArea;
    })
    return Areas;
  }

  transformSubMeroi(_subArea: SubAreas[]): SubAreas[] {
    let subAreas: SubAreas[] = _subArea.map(_subArea => {
      let subArea:SubAreas = {
        id: _subArea.id,
        name: _subArea.name,
        isChecked: false
      };
      return subArea;
    })
    return subAreas;
  }

  ionViewWillEnter() {
    
    this.storage.get('perioxiData').then((data) => {


      // this.getPerioxes().subscribe( Cities => {

      // 
        let mapPerioxes = this.perioxesList.map<Cities>((_perioxi: Cities) => {
          // 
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

 
        
        this.Cities = mapPerioxes;
        let index = this.Cities.findIndex(perioxi => perioxi.id === this.map_current_city.id);

        if(index > -1) {
          this.Cities[index].open = true;
          this.currentCity =  this.Cities[index];
          this.openOptions = true;
          this.radioValue = this.currentCity.name;
          if(!this.currentCity.areas) {
            this.singleEfarmogi = true;
          }
         
          if(data) {
            const perioxiData: CitiesData = data.perioxiData;

            if(perioxiData.id === this.currentCity.id) {
              if(this.currentCity.areas && perioxiData.Areas) {
                this.currentCity.areas.map(area => {
    
                    perioxiData.Areas.forEach(storagesubPerioxi => {
                    if(area.name === storagesubPerioxi.area) {
                      area.isChecked = true;
                    }
                    if(area.subAreas && storagesubPerioxi.SubAreas) {
                      area.subAreas.map(subarea => {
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

  subPerioxesClass1(perioxi,Areas): boolean {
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

  subPerioxesClass2(perioxi,Areas): boolean {
    console.log(Areas.classList)
    if(perioxi.Areas && !perioxi.open ) {
      
      if(perioxi.name !== this.currentCity.name && this.firstTime) {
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

  toggleSection(index,Areas): void {

    // 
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
            if(subPerioxi.subAreas) {
              subPerioxi.subAreas.map(subMeros => subMeros.isChecked = false);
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
    this.currentCity = this.Cities[index];
    this.checking = false;
    this.radioValue = this.currentCity.name;
  }

  toggleSubPerioxes(index, subPerioxesIndex): void {
    this.Cities[index].areas[subPerioxesIndex].open = !this.Cities[index].areas[subPerioxesIndex].open;

  }

  changeSubPerioxes(subPerioxi: Areas): void {
    if(subPerioxi.isChecked) {
      if(subPerioxi.subAreas) {
        subPerioxi.subAreas.map(subMeros => subMeros.isChecked = true)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index === -1) {
        this.subPerioxesArr.push(subPerioxi);
      }
    } else {
      if(subPerioxi.subAreas && !subPerioxi.indeterPerioxes) {

        subPerioxi.subAreas.map(subMeros => subMeros.isChecked = false)
      }
      const index = this.subPerioxesArr.indexOf(subPerioxi);
      if(index > -1) {
        this.subPerioxesArr.splice(index, 1);
      }
    }

    let selected = 0;
    if(this.currentCity.areas) {
      this.currentCity.areas.map(subPerioxi => {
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

  changeSubMeroi(subArea: SubAreas, area: Areas): void {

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

    const allItems = area.subAreas.length;
    let selected = 0;
    area.subAreas.map(subMeros => {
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

  checkAll(): void {
    if(this.checking) {
      this.resetFlag = true;
      this.currentCity.areas.map(subPerioxi => {
        subPerioxi.isChecked = false;
        if(subPerioxi.subAreas) {
          subPerioxi.subAreas.map(subMeros => subMeros.isChecked = false)
        }
      }); //Epanafora
    } else {
      this.currentCity.areas.map(subPerioxi => {
        subPerioxi.isChecked = true;
        if(subPerioxi.subAreas) {
          subPerioxi.subAreas.map(subMeros => subMeros.isChecked = true)
        }
      }); // Epilogi olwn
    }
  }

  closeModalPerioxes(): void {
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

  efarmogi(): void {
    // an oles oi Areas einai checked tote stelnoume mono thn perioxi
    // An mia subPerioxi einai checked thn stelnoume xwris ta SubAreas. An den einai checked kai einai to indeterminate energopoimeno stelnoume kai ta SubAreas ths
    let perioxesData: CitiesData;
    let perioxiData = {};
    let data = {};
    if(this.currentCity.areas) {
      let areasChecked = this.currentCity.areas.filter(subPerioxi => subPerioxi.isChecked === true || subPerioxi.indeterPerioxes === true);
      if(areasChecked.length === this.currentCity.areas.length || areasChecked.length === 0) {
        perioxiData["name"] = this.currentCity.name;
      } else { // Athina: Dytika Proastia, Peiraias
        let areasData = [];
        areasChecked.forEach(area => {
          
          if(area.subAreas) {
            let subAreasChecked = area.subAreas.filter(subArea => subArea.isChecked === true);
            if(subAreasChecked.length === area.subAreas.length) {
              perioxiData["name"] = this.currentCity.name;
              areasData.push({
                area: area.name
              })
              perioxiData["Areas"] = areasData;
            } else { // Ilion, Petroupoli
              let subAreasData: string[] = subAreasChecked.map(subArea => subArea.name);
              perioxiData["name"] = this.currentCity.name;
              areasData.push({
                area: area.name,
                subAreas: subAreasData
              })
              perioxiData["Areas"] = areasData;
            }
          } else {//den exei SubAreas opote pairnei mono to name
            perioxiData["name"] = this.currentCity.name;
            areasData.push({
              area: area.name
            })
            perioxiData["Areas"] = areasData;
          }
          
        })

      }
    } else { //den exei Areas opote pairnei mono to name
      perioxiData["name"] = this.currentCity.name;
      perioxiData["id"] = this.currentCity.id;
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

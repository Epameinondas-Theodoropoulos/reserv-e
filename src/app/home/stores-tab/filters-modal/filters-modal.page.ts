import { Component, EventEmitter, OnInit, Output, } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { filter } from 'rxjs/operators';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-filters-modal',
  templateUrl: './filters-modal.page.html',
  styleUrls: ['./filters-modal.page.scss'],
})
export class FiltersModalPage implements OnInit {

  selectedSegment: string = 'music';
  checked: boolean = false;
  musicFilters: string[] = [];
  musics = [
    {label: "Mainstream", isChecked: false},
    {label: "RnB", isChecked: false},
    {label: "Τσιφτετέλια", isChecked: false},
    {label: "House", isChecked: false},
    {label: "Λαικα", isChecked: false},
    {label: "Rock/Metal", isChecked: false},
    {label: "Trap", isChecked: false},
    {label: "Hip Hop", isChecked: false},
  ];

  deals = {label: 'Deals', isChecked: false};
  party = {label: 'Parties', isChecked: false};
  live = {label: 'Lives', isChecked: false};
  prosfores = {label: 'Προσφορά', isChecked: false};
  optionsFilters: string[] = []
  partyDaySelection: string[] = [];
  liveDaySelection: string[] = [];
  selectOptions = [ 
    {value: 'Δευ', label: 'Δευτέρα'},
    {value: 'Τρι', label: 'Τρίτη'},
    {value: 'Τετ', label: 'Τετάρτη'},
    {value: 'Πεμ', label: 'Πέμπτη'},
    {value: 'Παρ', label: 'Παρασκευή'},
    {value: 'Σαβ', label: 'Σάββατο'},
    {value: 'Κυρ', label: 'Κυριακή'},
  ];

  classificationValues = [
    {value: 'predefined', label: 'Προκαθορισμενο'},
    {value: 'minimum', label: 'Ελαχιστη'},
    {value: 'distance', label: 'Αποσταση'},
    {value: 'grade', label: 'Βαθμολογια'},
  ]
  classificationValue: any;
  resetFlag: boolean = false;
  storeType: string = '';


  constructor(private modalCtrl: ModalController,private storage: StorageService,) { }

  ngOnInit() {
    this.classificationValue = this.classificationValues[0];
  }

  ionViewWillEnter() {
    this.storage.get('storeType').then(storeType => {
      if(storeType) {
        this.storeType = storeType;
        if(this.storeType !== 'clubs') {
          this.selectedSegment = 'choices';
        }
      }
    })
    this.storage.get('filtersData')
    .then((filtersData) => {
      if(filtersData) {
        this.optionsFilters = filtersData.optionsFilters.filters;
        this.musicFilters = filtersData.musicFilters;
        this. musics.forEach(music => this.musicFilters.includes(music.label)? music.isChecked = true : music.isChecked = false);
        this.deals.isChecked = this.optionsFilters.includes('Deals') ? true : false;
        if(this.storeType === 'clubs') {
          this.party.isChecked = filtersData.optionsFilters.daySelection.length > 0 ? true : false;
          this.partyDaySelection = filtersData.optionsFilters.daySelection;
        } else {
          this.live.isChecked = filtersData.optionsFilters.daySelection.length > 0 ? true : false;
          this.liveDaySelection = filtersData.optionsFilters.daySelection;
        }

        this.live.isChecked = false;
        this.prosfores.isChecked = this.optionsFilters.includes('Προσφορά') ? true : false;
        // let classification = this.classificationValues.filter(classification => classification.label === filtersData.classification);
        this.classificationValue = filtersData.classification;
      }

    });
  }

  changeMusicFilters(music: {label: string, isChecked: boolean}) {
    if(music.isChecked) {
      const index = this.musicFilters.indexOf(music.label);
      if(index === -1) {
        this.musicFilters.push(music.label);
      } 
    } else {
      debugger;
      const index = this.musicFilters.indexOf(music.label);
      
      if(index > -1) {
        this.musicFilters.splice(index, 1);
      }
    }
  }

  changeOptionsFilters(filter: {label: string, isChecked: boolean}) {
    if(filter.label !== 'Parties' && filter.label !== 'Lives') {
      if(filter.isChecked) {
        const index = this.optionsFilters.indexOf(filter.label);
        if(index === -1) {
          this.optionsFilters.push(filter.label);
        }
      } else {
        const index = this.optionsFilters.indexOf(filter.label);
        if(index > -1) {
          this.optionsFilters.splice(index, 1);
        }
      }  
    }
  }

  radioValueGroup(id: any, label: string) {
    this.classificationValue = {value: id.value, label: label};
  }

  selectChange(event) {
    //isws prepei na to kanw checkbox 
    if(this.storeType === 'clubs') {
      this.partyDaySelection = event.detail.value;
    } else {
      this.liveDaySelection = event.detail.value;
    }
    
  }

  efarmogi() {
    if(this.resetFlag) {
      this.storage.remove('filtersData');
      this.resetFlag = false;
      this.modalCtrl.dismiss();
    } else {
      let classtificationNumber = this.classificationValue.value.includes('predefine') ? 0 : 1;
      let numOfFilters = this.musicFilters.length + this.optionsFilters.length + this.partyDaySelection.length + this.liveDaySelection.length + classtificationNumber ;
      if(numOfFilters > 0) {
        const data = {
          musicFilters: this.musicFilters,
          optionsFilters: {
            filters: this.optionsFilters,
            daySelection: this.storeType === 'clubs'? this.partyDaySelection : this.liveDaySelection
          },
          classification: this.classificationValue,
          numOfFilters: numOfFilters
        }
        this.storage.set('filtersData', data);
        this.modalCtrl.dismiss(data);
      } else {
        this.modalCtrl.dismiss();
      }

    }

  }

  reset() {
    this.optionsFilters = [];
    this.musicFilters = [];
    this. musics.forEach(music => music.isChecked = false);
    this.deals.isChecked = false;
    this.party.isChecked = false;
    this.partyDaySelection = [];
    this.liveDaySelection = [];
    this.live.isChecked = false;
    this.prosfores.isChecked = false;
    this.classificationValue = this.classificationValues[0];
    this.resetFlag = true;
    
  }

  checkDisabled() {
    
    if(this.optionsFilters.length > 0 || 
      this.partyDaySelection.length > 0 ||
      this.liveDaySelection,length > 0 ||
      this.musicFilters.length > 0 || 
      !this.classificationValue.value.includes('predefine')) {
        
        return false;
      }
      return true;
  }

  closeFilters(){
    this.storage.get('filtersData')
    .then((filtersData) => {
      let data = {};
      if(filtersData) {
        let classtificationNumber = filtersData.classification.value.includes('predefine') ? 0 : 1;
        let numOfFilters = filtersData.musicFilters.length + filtersData.optionsFilters.filters.length + filtersData.optionsFilters.daySelection.length +classtificationNumber;
        data = {
          musicFilters: filtersData.musicFilters,
          optionsFilters: {
            filters: filtersData.optionsFilters.filters,
            daySelection: filtersData.optionsFilters.daySelection
          },
          classification: filtersData.classification,
          numOfFilters: numOfFilters
        }
      } else {
        data = null;
      }
      this.modalCtrl.dismiss(data);
    });
  }

}

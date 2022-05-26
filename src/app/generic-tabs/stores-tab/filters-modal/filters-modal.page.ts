import { Component, EventEmitter, OnDestroy, OnInit, Output, } from '@angular/core';
import { MenuController, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Classification } from 'src/app/shared/models/Classification.model';
import { Days } from 'src/app/shared/models/Days.model';
import { ClassificationEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { MusicFilters } from 'src/app/shared/models/music-filters.model';
import { SharedDataService } from 'src/app/shared/services/shared-data.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';


@Component({
  selector: 'app-filters-modal',
  templateUrl: './filters-modal.page.html',
  styleUrls: ['./filters-modal.page.scss'],
})
export class FiltersModalPage implements OnInit, OnDestroy {

  selectedSegment: string = 'music';
  checked: boolean = false;
  musicFilters: MusicFilters[] = [];
  loadMusic: boolean;

  musics: MusicFilters[];
  //  = [
  //   {music: "Mainstream", isChecked: false, id: 1},
  //   {music: "RnB", isChecked: false, id: 2},
  //   {music: "Τσιφτετέλια", isChecked: false, id: 3},
  //   {music: "House", isChecked: false, id: 4},
  //   {music: "Λαικα", isChecked: false, id: 5},
  //   {music: "Rock/Metal", isChecked: false, id: 6},
  //   {music: "Trap", isChecked: false, id: 7},
  //   {music: "Hip Hop", isChecked: false, id: 8},
  // ];

  deals = {label: 'Deals', isChecked: false};
  party = {label: 'Parties', isChecked: false};
  live = {label: 'Lives', isChecked: false};
  prosfores = {label: 'Προσφορά', isChecked: false};
  optionsFilters: string[] = []
  dealsDaySelection: string[] = [];
  radioDaySelection: number;

  days: Days[] = [];

  classificationValues: Classification[] = [
    {value: ClassificationEnum.default , label: 'Προκαθορισμενο'},
    {value: ClassificationEnum.minimum, label: 'Ελαχιστη'},
    {value: ClassificationEnum.distance, label: 'Αποσταση'},
    {value: ClassificationEnum.rating, label: 'Βαθμολογια'},
  ]
  classificationValue: Classification;
  resetFlag: boolean = false;
  storeType: StoreTypeIdEnum;
  storeTypeIdEnum = StoreTypeIdEnum;
  subs: Subscription[] = [];

  constructor(
    private modalCtrl: ModalController,
    private storage: StorageService,
    private storesService: StoresService,
    private sharedDataService: SharedDataService,
    private menuCtrl: MenuController
    ) { }

  ngOnInit(): void {
    this.days = this.storesService.days;
  }

  ionViewWillEnter(): void {
    this.loadMusic = true;
    this.musics = [];
    this.classificationValue = this.classificationValues[0];
    this.radioDaySelection = null;
    this.subs.push(this.sharedDataService.musicsListObs.subscribe(musicsList => {
      if(musicsList) {
        this.musics = musicsList;

        this.storage.get('storeType').then(storeType => {
      
          if(storeType) {
            this.storeType = storeType;
            if(this.storeType === StoreTypeIdEnum.RAKADIKA || this.storeType === StoreTypeIdEnum.LIVESTAGES) {
              this.selectedSegment = 'choices';
            }
          }
        });
        this.storage.get('filtersData')
        .then((filtersData) => {
          
          if(filtersData) {
            this.optionsFilters = filtersData.optionsFilters.filters;
            this.musicFilters = filtersData.musicFilters as MusicFilters[];
            
            this.musics.filter(music => this.musicFilters.some(m => m.id === music.id)).forEach(m => m.isChecked = true);
            this.musics.filter(music => !(this.musicFilters.some(m => m.id === music.id))).forEach(m => m.isChecked = false);
    
            this.deals.isChecked = this.optionsFilters.includes('Deals') ? true : false;
            if(this.storeType === StoreTypeIdEnum.CLUBS || this.storeType === StoreTypeIdEnum.CLUBS_BARS || this.storeType === StoreTypeIdEnum.BARS || this.storeType === StoreTypeIdEnum.BAR_CLUBS) {
              this.party.isChecked = this.optionsFilters.includes('Parties')  ? true : false;
            } else {
              this.live.isChecked = this.optionsFilters.includes('Lives')  ? true : false;
            }
    
            this.radioDaySelection = filtersData.optionsFilters.daySelection;
    
            this.live.isChecked = false;
            this.prosfores.isChecked = this.optionsFilters.includes('Προσφορά') ? true : false;
            this.classificationValue = filtersData.classification;
          }
    
        });
      }
    }));


    this.menuCtrl.enable(false, 'm1');
  }

  changeMusicFilters(music: MusicFilters): void {
    if(music.isChecked) {
      const index = this.musicFilters.indexOf(music);
      if(index === -1) {
        this.musicFilters.push(music);
      } 
    } else {
      const index = this.musicFilters.indexOf(music);
      
      if(index > -1) {
        this.musicFilters.splice(index, 1);
      }
    }
  }

  changeOptionsFilters(filter: {label: string, isChecked: boolean}): void {
    // if(filter.label !== 'Parties' && filter.label !== 'Lives') 
    {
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

  radioValueGroup(id: any, label: string): void {
    this.classificationValue = {value: id.value, label: label};
  }

  filtersDayChange(event): void {
    this.radioDaySelection = event.detail.value;

  }

  efarmogi(): void {
    if(this.resetFlag) {
      this.storage.remove('filtersData');
      this.resetFlag = false;
      this.modalCtrl.dismiss();
    } else {
      let classtificationNumber = this.classificationValue.value === ClassificationEnum.default ? 0 : 1;
      let dayNumber = this.radioDaySelection === null ? 0 : 1;
      let numOfFilters = this.musicFilters.length + this.optionsFilters.length + dayNumber + classtificationNumber ;
      if(numOfFilters > 0) {
        const data = {
          musicFilters: this.musicFilters,
          optionsFilters: {
            filters: this.optionsFilters,
            daySelection: this.radioDaySelection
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

  reset(): void {
    this.optionsFilters = [];
    this.musicFilters = [];
    this. musics.forEach(music => music.isChecked = false);
    this.deals.isChecked = false;
    this.party.isChecked = false;
    this.radioDaySelection = null;
    this.live.isChecked = false;
    this.prosfores.isChecked = false;
    this.classificationValue = this.classificationValues[0];
    this.resetFlag = true;
    
  }

  checkDisabled(): boolean {
    
    if(this.optionsFilters.length > 0 || 
      this.musicFilters.length > 0 || 
      this.radioDaySelection !== null ||
      !(this.classificationValue.value === ClassificationEnum.default)) {
        
        return false;
      }
      return true;
  }

  closeFilters(): void {
    this.storage.get('filtersData')
    .then((filtersData) => {
      let data = {};
      if(filtersData) {
        let classtificationNumber = filtersData.classification.value === ClassificationEnum.default ? 0 : 1;
        let dayNumber = filtersData.optionsFilters.daySelection === null ? 0 : 1;
        let numOfFilters = filtersData.musicFilters.length + filtersData.optionsFilters.filters.length + dayNumber +classtificationNumber;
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

  ngOnDestroy(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

}

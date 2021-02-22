import { Component, EventEmitter, OnInit, Output, } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-filters-modal',
  templateUrl: './filters-modal.page.html',
  styleUrls: ['./filters-modal.page.scss'],
})
export class FiltersModalPage implements OnInit {

  selectedSegment: string = 'music';
  checked: boolean = false;
  // @Output() musicFilter = new EventEmitter<string>();
  musicFilter: string[] = [];
  musics = [
    {label: "Mainstream Ελληνικα", isChecked: false},
    {label: "RnB", isChecked: false},
    {label: "Τσιφτετέλια", isChecked: false},
    {label: "House", isChecked: false},
    {label: "Λαικα", isChecked: false},
    {label: "Rock/Metal", isChecked: false},
    {label: "Trap", isChecked: false},
    {label: "Hip Hop", isChecked: false},
  ]
  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {
  }

  change(music: {label: string, isChecked: boolean}) {
    if(music.isChecked) {
      this.musicFilter.push(music.label);
    } else {
      const index = this.musicFilter.indexOf(music.label);
      if(index > -1) {
        this.musicFilter.splice(index, 1);
      }
    }
    
    // debugger;
  }

  efarmogi() {
    this.modalCtrl.dismiss(this.musicFilter);
  }

  onClick(){
    this.modalCtrl.dismiss();
  }

}

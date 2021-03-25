import { Component, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { AnimationBuilder, IonNav, IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { ModalBaseComponent } from '../../components/modal-base/modal-base.component';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../animation';
import {enterModalAnimation as enterAnimation}  from '../../animation';
import { enteringAnimation, leavingAnimation } from 'src/app/shared/animation';
// import { PerioxesComponent } from '../../components/perioxes/perioxes.component';
import { StorageService } from '../../services/storage.service';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-modal-perioxes',
  templateUrl: './modal-perioxes.page.html',
  styleUrls: ['./modal-perioxes.page.scss'],
})
export class ModalPerioxesPage implements OnInit {

  // @Input() currentModal: ModalController;
  rootPage: any
  perioxi: string;
  currentLevel: number;
  checkUnCheckAllFlagLevel1: boolean;

  currentLevelSubject = new Subject<number>();
  checkUnCheckAllLevel1Subject = new Subject<boolean>();

  checkAllFlagSubPerioxes = new Subject<{checkAllFlag:boolean}>();

  resetFlag: boolean = false;
  sentCheckAllsubPerioxesEvent = new EventEmitter<boolean>();


  constructor(
    private modalCtrl: ModalController, 
    private navCtr: NavController,
    private storage: StorageService,
    // private nav: IonNav, 
    // private routerOutlet: IonRouterOutlet
    ) { }

  ngOnInit() {
    this.currentLevelSubject.subscribe(level => {
      setTimeout(() => {
        this.currentLevel = level;
      });
    })

    this.checkUnCheckAllLevel1Subject.subscribe(checkUnCheckAllFlagLevel1 => {
      this.checkUnCheckAllFlagLevel1 = checkUnCheckAllFlagLevel1;
    })

  }

  ionViewWillEnter() {
    // debugger;
  }

  closeModalPerioxes(id: any) {
    this.storage.get('perioxesData').then(perioxesData => {
      let data = {}
      if(perioxesData) {
        data = {
          perioxi: perioxesData.perioxi,
          subPerioxes: perioxesData.subPerioxes,
          subMeroi: perioxesData.subMeroi,
        }
      } else {
        data = null;
      }
      this.modalCtrl.dismiss(data);
    });
    
  }

  efarmogi() {

    if(this.resetFlag) {
      this.storage.remove('perioxesData');
      this.resetFlag = false;
      this.modalCtrl.dismiss();
    } else {
      const data = {

      }
      this.storage.set('perioxesData', data);
      this.modalCtrl.dismiss(data);
    }
    
    
  }

  checkUnCheckAllLevel1() {
    debugger
    this.sentCheckAllsubPerioxesEvent.emit(true)
  }
}

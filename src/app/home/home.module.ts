import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';

import { HomePageRoutingModule } from './home-routing.module';
import { SharedModule } from '../shared/shared.module';
import { MyprofilePageModule } from '../myprofile/myprofile.module';
import { DetailsPage } from '../details/details.page';
import { NativePageTransitions } from '@ionic-native/native-page-transitions/ngx';
import { enterAnimation2 } from '../shared/animation';
import { ModalpagePage } from '../shared/pages/modalpage/modalpage.page';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
import { FiltersModalPageModule } from './filters-modal/filters-modal.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    SharedModule,
    FiltersModalPageModule
  ],
  declarations: [HomePage, ],
  entryComponents:[ModalpagePage, FiltersModalPage],
  providers: [NativePageTransitions]
})
export class HomePageModule {}

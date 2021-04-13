import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchPageRoutingModule } from './search-routing.module';

import { SearchPage } from './search.page';
import { SearchService } from './search.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { StoresComponent } from '../../../shared/components/stores/stores.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    SearchPageRoutingModule,
  ],
  declarations: [SearchPage],
  providers: [SearchService],
  // entryComponents: [StoresComponent]
})
export class SearchPageModule {}

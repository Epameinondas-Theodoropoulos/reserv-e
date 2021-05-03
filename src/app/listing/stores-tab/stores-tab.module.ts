import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { StoresTabPage } from './stores-tab.page';
import { SharedModule } from '../../shared/shared.module';
import { NativePageTransitions } from '@ionic-native/native-page-transitions/ngx';
import { ModalPerioxesPage } from '../../shared/pages/modal-perioxes/modal-perioxes.page';
import { FiltersModalPage } from './filters-modal/filters-modal.page';
import { FiltersModalPageModule } from './filters-modal/filters-modal.module';
import { RouterModule, Routes } from '@angular/router';
import { StoresComponent } from '../../shared/components/stores/stores.component';
import { StoreTabService } from './store-tab.service';

const routes: Routes = [
  {
    path: '',
    component: StoresTabPage
  },
  {
    path: 'search',
    loadChildren: () => import('./search/search.module').then( m => m.SearchPageModule)
  },
  {
    path: 'store/:storeId',
    loadChildren: () => import('./store/store.module').then( m => m.StorePageModule)
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    RouterModule.forChild(routes),
    FiltersModalPageModule,
    
    
  ],
  declarations: [StoresTabPage],
  entryComponents:[ModalPerioxesPage, FiltersModalPage],
  providers: [NativePageTransitions, DatePipe],
})
export class StoresTabPageModule {}

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllStoresMapPage } from './all-stores-map.page';


const routes: Routes = [
  {
    path: '',
    component: AllStoresMapPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AllStoreMapsPageRoutingModule {}

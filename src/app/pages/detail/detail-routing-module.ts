import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Detail } from './detail';

const routes: Routes = [
  {
    path: ':id',
    component: Detail
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailRoutingModule { }

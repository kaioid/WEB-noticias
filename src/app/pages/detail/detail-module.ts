import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DetailRoutingModule } from './detail-routing-module';
import { Detail } from './detail';


@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    DetailRoutingModule,
    Detail
  ]
})
export class DetailModule { }

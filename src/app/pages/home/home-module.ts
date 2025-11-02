import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing-module';
import { Home } from './home';
import { NewsGrid } from '../../ui/news-grid/news-grid';
import { NewsHighlights } from '../../ui/news-highlights/news-highlights';


@NgModule({
  declarations: [
    Home
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    NewsGrid,
    NewsHighlights
  ]
})
export class HomeModule { }

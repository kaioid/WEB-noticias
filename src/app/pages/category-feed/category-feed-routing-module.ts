import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoryFeed } from './category-feed';

const routes: Routes = [
  { path: ':categoryId', component: CategoryFeed }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryFeedRoutingModule { }

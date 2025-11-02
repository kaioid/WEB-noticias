import { Component, Input } from '@angular/core';
import { NewsGrid } from "../../ui/news-grid/news-grid";

@Component({
  selector: 'app-category-feed',
  imports: [NewsGrid],
  templateUrl: './category-feed.html',
  styleUrl: './category-feed.scss',
})
export class CategoryFeed {
  @Input() categoryId!: string;
}

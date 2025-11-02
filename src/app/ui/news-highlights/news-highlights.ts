import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Skeleton } from '../skeleton/skeleton';
import { ICard } from '../../shared/interfaces';

@Component({
  selector: 'app-news-highlights',
  imports: [CommonModule, Skeleton],
  templateUrl: './news-highlights.html',
  styleUrl: './news-highlights.scss',
})
export class NewsHighlights {
  @Input() loading: boolean = false;
  skeletonItems: Array<{
    type: 'image' | 'line';
    width?: string;
    height?: string;
  }> = [
    { type: 'image', height: '560px' },
    { type: 'line', width: '60%', height: '40px' },
    { type: 'line', width: '90%', height: '18px' },
    { type: 'line', width: '80%', height: '18px' },
    { type: 'line', width: '40%', height: '18px' },
  ];
  highlightedNews: ICard = {
    id: '123',
    category: 'technology',
    title: 'Sample News Title 1',
    text: 'This is a sample news article. It contains brief information about the news. Read more to get the full story. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    author: 'John Doe',
    img: 'https://via.placeholder.com/150',
    publishDate: '2023-10-01',
    active: true,
    hat: '',
  };
}

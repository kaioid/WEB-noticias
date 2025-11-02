import { Component, Input } from '@angular/core';
import { ICard } from '../../shared/interfaces';
import { CommonModule } from '@angular/common';
import { Skeleton } from '../../ui/skeleton/skeleton';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, Skeleton],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
})
export class Detail {
  @Input() loading: boolean = false;
  skeletonItems: Array<{ type: 'image' | 'line'; width?: string; height?: string }> = [
    { type: 'image', height: '300px' },
    { type: 'line', width: '60%', height: '28px' },
    { type: 'line', width: '40%', height: '18px' },
    { type: 'line', width: '100%', height: '16px' },
    { type: 'line', width: '100%', height: '16px' },
  ];
  newsItem: ICard = {
    id: '1',
    title: 'Título da Notícia',
    img: 'assets/news-detail.jpg',
    category: 'politica',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Autor da Notícia',
    publishDate: '2024-06-01',
    active: true,
    hat: ' Manchete da Notícia',
  };
}

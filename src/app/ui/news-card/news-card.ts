import { Component, Input } from '@angular/core';
import { ICard } from '../../shared/interfaces';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Skeleton } from '../skeleton/skeleton';

@Component({
  selector: 'app-news-card',
  imports: [RouterModule, CommonModule, Skeleton],
  templateUrl: './news-card.html',
  styleUrl: './news-card.scss',
})
export class NewsCard {
  @Input() cardData!: ICard;
  @Input() highlighted: boolean = false;
  @Input() loading: boolean = false;
  /** skeleton items (moved from template) */
  skeletonItems: Array<{ type: 'image' | 'line'; width?: string; height?: string }> = [
    { type: 'image', height: '200px' },
    { type: 'line', width: '70%', height: '20px' },
    { type: 'line', width: '50%', height: '16px' },
    { type: 'line', width: '30%', height: '14px' },
  ];
}

import { Component, Input } from '@angular/core';
import { NewsCard } from '../news-card/news-card';
import { ICard } from '../../shared/interfaces';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news-grid',
  imports: [NewsCard, CommonModule],
  templateUrl: './news-grid.html',
  styleUrl: './news-grid.scss',
})
export class NewsGrid {
  @Input() data: ICard[] = [
    {
      id: '123',
      title: 'Sample News Title',
      text: 'This is a sample news article.',
      author: 'John Doe',
      img: 'https://via.placeholder.com/150',
      publishDate: '2023-10-01',
      active: true,
      category: '',
      hat: '',
    },
    {
      id: '124',
      title: 'Another News Title',
      text: 'This is another sample news article.',
      author: 'Jane Doe',
      img: 'https://via.placeholder.com/150',
      publishDate: '2023-10-02',
      active: true,
      category: '',
      hat: '',
    },
    {
      id: '125',
      title: 'Third News Title',
      text: 'This is the third sample news article.',
      author: 'Jim Doe',
      img: 'https://via.placeholder.com/150',
      publishDate: '2023-10-03',
      active: true,
      category: '',
      hat: ' Third News Hat',
    },
    {
      id: '126',
      title: 'Fourth News Title',
      text: 'This is the fourth sample news article.',
      author: 'Jake Doe',
      img: 'https://via.placeholder.com/150',
      publishDate: '2023-10-04',
      active: true,
      category: '',
      hat: 'Fourth News Hat',
    },
    {
      id: '127',
      title: 'Fifth News Title',
      text: 'This is the fifth sample news article.',
      author: 'Jill Doe',
      img: 'https://via.placeholder.com/150',
      publishDate: '2023-10-05',
      active: true,
      category: '',
      hat: 'Fifth News Hat',
    },
  ];
  isLoading = true;
  placeholders = Array.from({ length: 8 });
}

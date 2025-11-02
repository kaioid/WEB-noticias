import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton.html',
  styleUrls: ['./skeleton.scss'],
})
export class Skeleton {
  @Input() image: boolean = false;
  @Input() imageHeight: string = '200px';
  @Input() lines: number = 0;
  @Input() lineWidths: string[] | undefined;
  @Input() lineHeight: string = '16px';
  @Input() linesConfig: Array<{ width?: string; height?: string }> | undefined;
  @Input() items:
    | Array<{
        type: 'image' | 'line';
        width?: string;
        height?: string;
        class?: string;
      }>
    | undefined;
}

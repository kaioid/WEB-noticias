import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsHighlights } from './news-highlights';

describe('NewsHighlights', () => {
  let component: NewsHighlights;
  let fixture: ComponentFixture<NewsHighlights>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsHighlights]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsHighlights);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryFeed } from './category-feed';

describe('CategoryFeed', () => {
  let component: CategoryFeed;
  let fixture: ComponentFixture<CategoryFeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFeed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryFeed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

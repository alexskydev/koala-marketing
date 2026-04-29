import { TestBed } from '@angular/core/testing';
import { ProductsSectionComponent } from './products-section.component';

describe('ProductsSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsSectionComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductsSectionComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});


import { TestBed } from '@angular/core/testing';
import { PricingSectionComponent } from './pricing-section.component';

describe('PricingSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PricingSectionComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(PricingSectionComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});


import { TestBed } from '@angular/core/testing';
import { MultimediaSectionComponent } from './multimedia-section.component';

describe('MultimediaSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultimediaSectionComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MultimediaSectionComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});


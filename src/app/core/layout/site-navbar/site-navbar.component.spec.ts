import { TestBed } from '@angular/core/testing';
import { SiteNavbarComponent } from './site-navbar.component';

describe('SiteNavbarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteNavbarComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SiteNavbarComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});


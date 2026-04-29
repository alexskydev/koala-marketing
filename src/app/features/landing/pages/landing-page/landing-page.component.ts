import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, merge, of } from 'rxjs';
import { SiteFooterComponent } from '../../../../core/layout/site-footer/site-footer.component';
import { SiteNavbarComponent } from '../../../../core/layout/site-navbar/site-navbar.component';
import { ContactSectionComponent } from '../../sections/contact-section/contact-section.component';
import { HeroSectionComponent } from '../../sections/hero-section/hero-section.component';
import { MultimediaSectionComponent } from '../../sections/multimedia-section/multimedia-section.component';
import { PricingSectionComponent } from '../../sections/pricing-section/pricing-section.component';
import { ProductsSectionComponent } from '../../sections/products-section/products-section.component';
import { ServicesSectionComponent } from '../../sections/services-section/services-section.component';

/** Last URL segment → section id (same as in section templates). */
const ROUTE_TO_ANCHOR: Record<string, string> = {
  inicio: 'inicio',
  productos: 'productos',
  servicios: 'servicios',
  multimedia: 'multimedia',
  precios: 'precios',
  contacto: 'contacto',
};

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    SiteNavbarComponent,
    HeroSectionComponent,
    ProductsSectionComponent,
    ServicesSectionComponent,
    MultimediaSectionComponent,
    PricingSectionComponent,
    ContactSectionComponent,
    SiteFooterComponent,
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const urlAfterNav$ = this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    );

    merge(of(null), urlAfterNav$)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((urlFromEvent) => {
        const url = urlFromEvent ?? this.router.url;
        queueMicrotask(() => {
          requestAnimationFrame(() => this.scrollToSectionForRoute(url));
        });
      });
  }

  private scrollToSectionForRoute(url: string): void {
    const pathOnly = url.split('?')[0].split('#')[0];
    const segment = pathOnly.split('/').filter(Boolean).pop() ?? '';
    const anchor = ROUTE_TO_ANCHOR[segment];
    if (!anchor) {
      return;
    }
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }
}


import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type ProductCard = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  bullets: string[];
};

@Component({
  selector: 'app-products-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss',
})
export class ProductsSectionComponent {
  protected readonly products: ProductCard[] = [
    {
      imageSrc: 'assets/product-landing.svg',
      imageAlt: 'Producto: Landing Pro',
      title: 'Landing Pro',
      description: 'Página de alto impacto para campañas. Secciones, CTA y analítica lista.',
      bullets: ['Diseño responsive', 'SEO básico', 'Formulario de contacto'],
    },
    {
      imageSrc: 'assets/product-catalogo.svg',
      imageAlt: 'Producto: Catálogo Express',
      title: 'Catálogo Express',
      description: 'Presentación de productos/servicios con tarjetas, precios y FAQs.',
      bullets: ['Sección de planes', 'Testimonios', 'Iconografía coherente'],
    },
    {
      imageSrc: 'assets/product-branding.svg',
      imageAlt: 'Producto: Kit de Marca',
      title: 'Kit de Marca',
      description: 'Tipografías, colores y componentes para mantener consistencia visual.',
      bullets: ['Guía rápida', 'Componentes Bootstrap', 'Tokens en CSS'],
    },
  ];
}


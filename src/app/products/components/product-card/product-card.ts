import { SlicePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from "@angular/router";
import { Product } from '@products/interfaces/product.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';
import { ProductsService } from '@products/services/products.service';

@Component({
  selector: 'product-card',
  imports: [RouterLink, SlicePipe, ProductImagePipe],
  templateUrl: './product-card.html',
  styles: `
    .hvr-zoomIn:hover {
      transition: transform 0.5 ease-in-out;
      transform: scale(1.03)
    }

    .hover-underline {
      display: inline-block; /* necesario para que el pseudo-elemento se posicione bien */
      position: relative;
    }

    /* Línea invisible por defecto */
    .hover-underline::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 2px; /* grosor del subrayado */
      background-color: currentColor; /* mismo color del texto */
      transform: scaleX(0);
      transform-origin: bottom right;
      transition: transform 0.25s ease-out;
    }

    /* Al hacer hover, se muestra la línea */
    .hover-underline:hover::after {
      transform: scaleX(1);
      transform-origin: bottom left;
    }
    `
})
export class ProductCard {
  product = input<Product>();

  productService = inject(ProductsService);

  imageURL = computed( () => {
    return `http://localhost:3000/api/files/product/${this.product()?.images[0]}`
  });
}

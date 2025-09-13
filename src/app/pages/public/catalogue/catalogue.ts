import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs'; // 1. Importer Subscription
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product';
import { CartService } from '../../../services/cart';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';


@Component({
  selector: 'app-catalogue',
    standalone: true,
    imports: [CommonModule, RouterLink, StorageUrlPipe, CurrencyPipe],
  templateUrl: './catalogue.html',
  styleUrls: ['./catalogue.scss']
})
export class CatalogueComponent implements OnInit, OnDestroy { // 2. Implémenter OnDestroy
  products: Product[] = [];
  private productSubscription!: Subscription; // 3. Déclarer une variable pour la souscription

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    // 4. Souscrire à l'observable pour obtenir les données
    this.productSubscription = this.productService.getProducts().subscribe(
      (productsFromService: Product[]) => {
        this.products = productsFromService; // Assigner les produits une fois reçus
        console.log('Produits chargés :', this.products);
      },
      (error) => {
        console.error('Erreur lors de la récupération des produits :', error);
      }
    );
  }

  // Bonne pratique : se désabonner pour éviter les fuites de mémoire
  ngOnDestroy(): void {
    if (this.productSubscription) {
      this.productSubscription.unsubscribe();
    }
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}

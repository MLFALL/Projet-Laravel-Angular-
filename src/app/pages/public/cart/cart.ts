// DANS : src/app/pages/public/cart/cart.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';
import { CartService, CartItem } from '../../../services/cart';
import { AuthService } from '../../../services/auth';

// Notre pipe pour les images

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    StorageUrlPipe // On aura besoin du pipe pour les images des produits
  ],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss']
})
export class CartComponent implements OnInit {

  // Un Observable qui contiendra la liste des articles du panier
  cartItems$: Observable<CartItem[]>;
    cartTotal$: Observable<number>;

  constructor(private cartService: CartService, private router: Router,private authService: AuthService) {
    // On récupère l'observable des articles directement depuis le service
    this.cartItems$ = this.cartService.items$;
     this.cartTotal$ = this.cartService.total$;
  }

  ngOnInit(): void {
    // Le constructeur s'en est déjà occupé, mais on peut laisser ngOnInit pour de futures logiques
  }

  onCheckout(): void {
     // --- LA CORRECTION ---
    // On appelle la méthode que nous venons de confirmer : isLoggedIn()
    if (this.authService.isLoggedIn()) {
      // Si connecté, on redirige vers la page de validation
      this.router.navigate(['/checkout']);
    } else {
      // Si non connecté, on redirige vers la page de connexion
      alert('Vous devez être connecté pour passer une commande.');
      this.router.navigate(['/login']);
    }
  }

  // --- Méthodes pour gérer le panier (on les ajoutera plus tard) ---

  // Méthode pour augmenter la quantité
  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, 1); // On ajoute 1
  }

  // Méthode pour diminuer la quantité
  decreaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, -1); // On retire 1
  }

  // Méthode pour supprimer un article
  removeItem(item: CartItem): void {
    // On pourrait ajouter une confirmation ici si on le souhaite
    // if (confirm(`Voulez-vous vraiment supprimer "${item.product.nom}" de votre panier ?`)) {
      this.cartService.removeItem(item.product.id);
    // }
  }
}

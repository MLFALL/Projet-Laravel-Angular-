import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product';
import { map } from 'rxjs/operators';

// Interface pour un article dans le panier
export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // On utilise un BehaviorSubject pour que les autres composants puissent "écouter" les changements du panier en temps réel
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.getCartFromStorage());
  public items$: Observable<CartItem[]> = this.itemsSubject.asObservable();
    public total$: Observable<number>;

  constructor() {
    // On initialise total$ en se basant sur les changements de items$
    this.total$ = this.items$.pipe(
      map(items => {
        // Le 'reduce' calcule la somme totale
        return items.reduce((total, item) => {
          return total + (item.product.prix * item.quantity);
        }, 0); // 0 est la valeur initiale du total
      })
    );
   }

  // Récupère le panier depuis le localStorage
  private getCartFromStorage(): CartItem[] {
    const cartJson = localStorage.getItem('cart');
    return cartJson ? JSON.parse(cartJson) : [];
  }

  // Sauvegarde le panier dans le localStorage
  private saveCartToStorage(items: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(items));
    this.itemsSubject.next(items); // Émet le nouveau panier à tous les "écouteurs"
  }

  // Ajoute un produit au panier
  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.getCartFromStorage();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentItems.push({ product, quantity });
    }

    this.saveCartToStorage(currentItems);
    alert(`${product.nom} a été ajouté au panier !`);
  }

   // --- NOUVELLE MÉTHODE : Mettre à jour la quantité ---
  updateQuantity(productId: number, change: number): void {
    const currentItems = this.getCartFromStorage();
    const itemToUpdate = currentItems.find(item => item.product.id === productId);

    if (itemToUpdate) {
      itemToUpdate.quantity += change;

      // Si la quantité tombe à 0 ou moins, on supprime l'article
      if (itemToUpdate.quantity <= 0) {
        this.removeItem(productId);
      } else {
        this.saveCartToStorage(currentItems);
      }
    }
  }

  // --- NOUVELLE MÉTHODE : Supprimer un article ---
  removeItem(productId: number): void {
    let currentItems = this.getCartFromStorage();
    // On filtre le tableau pour ne garder que les articles qui n'ont pas l'ID du produit à supprimer
    currentItems = currentItems.filter(item => item.product.id !== productId);
    this.saveCartToStorage(currentItems);
  }

  // Calcule le nombre total d'articles dans le panier
  getTotalItems(): number {
    return this.getCartFromStorage().reduce((total, item) => total + item.quantity, 0);
  }

   public clearCart(): void {
    const emptyCart: CartItem[] = [];
    this.saveCartToStorage(emptyCart);
  }
}

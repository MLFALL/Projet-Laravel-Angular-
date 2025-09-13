// DANS : src/app/pages/public/checkout/checkout.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable ,switchMap, take} from 'rxjs';
import { CartService, CartItem } from '../../../services/cart';
import { Router } from '@angular/router';
import { OrderService } from '../../../services/order';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss']
})
export class CheckoutComponent {
  cartItems$: Observable<CartItem[]>;
  cartTotal$: Observable<number>;
  isProcessing = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.cartItems$ = this.cartService.items$;
    this.cartTotal$ = this.cartService.total$;
  }

  onConfirmOrder(): void {
    if (this.isProcessing) return; // Empêcher les double-clics
    this.isProcessing = true;

    this.cartItems$.pipe(
      take(1), // 3. On ne prend que la valeur actuelle du panier, puis on se désabonne
      switchMap(items => {
        if (items.length === 0) {
          // Ne rien faire si le panier est vide
          throw new Error('Le panier est vide.');
        }
        // 4. Appeler notre nouveau service avec les articles
        return this.orderService.createOrder(items);
      })
    ).subscribe({
      next: (response) => {
        // 5. Succès !
        console.log('Commande créée avec succès !', response);
        alert('Merci, votre commande a été enregistrée !');
        this.cartService.clearCart(); // 6. Vider le panier
        this.router.navigate(['/account/orders']); // 7. Rediriger vers l'historique
      },
      error: (err) => {
        // 8. Gérer les erreurs
        console.error('Erreur lors de la création de la commande', err);
        alert('Une erreur est survenue. Veuillez réessayer.');
        this.isProcessing = false;
      }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { CartService } from '../../../services/cart';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule,   // <-- 2. AJOUTER CES IMPORTS
    RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent implements OnInit {

  // Un Observable qui contiendra le nombre total d'articles dans le panier
  cartItemCount$: Observable<number> | undefined;
  isLoggedIn$: Observable<boolean> | undefined;

  // On injecte le CartService pour accéder aux données du panier
  constructor(private cartService: CartService, private authService: AuthService) { }

  ngOnInit(): void {
    // On s'abonne à l'observable du panier (items$)
    this.cartItemCount$ = this.cartService.items$.pipe(
      map(items => items.reduce((total, item) => total + item.quantity, 0))
    );
      this.isLoggedIn$ = this.authService.isLoggedIn$;
  }
  // --- 5. AJOUTER LA MÉTHODE DE DÉCONNEXION ---
  logout(): void {
    this.authService.logout();
  }
}

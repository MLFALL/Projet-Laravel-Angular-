import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Commande } from '../../../models/commande';
import { AccountService } from '../../../services/account';

@Component({
  selector: 'app-orders',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss'
})

export class AccountOrdersComponent implements OnInit {
  orders: Commande[] = [];
  isLoading = true;

  constructor(private accountService: AccountService) { }

  ngOnInit(): void {
    this.accountService.getOrderHistory().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération de l\'historique', err);
        this.isLoading = false;
      }
    });
  }
}


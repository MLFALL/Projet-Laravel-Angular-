import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Promotion } from '../../../models/promotion';
import { PromotionService } from '../../../services/promotion';

@Component({
  selector: 'app-promotion-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './promotion-list.html',
  styleUrl: './promotion-list.scss'
})

export class PromotionListComponent implements OnInit {
  promotions: Promotion[] = [];

  constructor(private promotionService: PromotionService) {}

  ngOnInit(): void {
    this.loadPromotions();
  }

  loadPromotions(): void {
    this.promotionService.getPromotions().subscribe({
      next: (data) => {
        this.promotions = data;
        console.log('Promotions chargées :', this.promotions);
      },
      error: (err) => console.error('Erreur lors du chargement des promotions', err)
    });
  }

  deletePromotion(id: number): void {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette promotion ?')) {
    this.promotionService.deletePromotion(id).subscribe({
      next: () => {
        alert('Promotion supprimée avec succès.');
        this.loadPromotions(); // Recharger la liste
      },
      error: (err) => alert('Erreur lors de la suppression.')
    });
  }
}
}


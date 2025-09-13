import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Commande } from '../../../models/commande';
import { CommandeService } from '../../../services/commande';

@Component({
  selector: 'app-livraison-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livraison-list.html',
  styleUrl: './livraison-list.scss'
})

export class LivraisonListComponent implements OnInit {
  livraisons: Commande[] = [];

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    this.loadLivraisons();
  }

  loadLivraisons(): void {
    this.commandeService.getLivraisons().subscribe(data => {
      this.livraisons = data;
    });
  }

  marquerCommeLivree(id: number): void {
    if (confirm('Voulez-vous vraiment marquer cette commande comme "livrée" ?')) {
      this.commandeService.updateStatusCommande(id, 'livree').subscribe(() => {
        alert('Statut mis à jour avec succès !');
        // On retire la commande de la liste actuelle
        this.livraisons = this.livraisons.filter(l => l.id !== id);
      });
    }
  }
}

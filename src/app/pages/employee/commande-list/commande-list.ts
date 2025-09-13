// DANS employee-commande-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Commande } from '../../../models/commande';
import { CommandeService } from '../../../services/commande';


@Component({
  selector: 'app-employee-commande-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './commande-list.html',
  styleUrls: ['./commande-list.scss']
})
export class EmployeeCommandeListComponent implements OnInit {
  commandes: Commande[] = [];
  // On définit les statuts possibles pour la liste déroulante
  statutsPossibles = ['en_preparation', 'prete', 'en_livraison', 'livree', 'annulee'];

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    this.loadCommandes();
  }

  loadCommandes(): void {
    // On charge TOUTES les commandes
    this.commandeService.getCommandes().subscribe(data => {
      this.commandes = data;
    });
  }

  // Méthode appelée quand l'employé change la valeur de la liste déroulante
  onStatutChange(event: Event, commandeId: number): void {
    const selectElement = event.target as HTMLSelectElement;
    const nouveauStatut = selectElement.value;

    if (confirm(`Voulez-vous vraiment changer le statut de la commande #${commandeId} à "${nouveauStatut.replace('_', ' ')}" ?`)) {
      this.commandeService.updateStatusCommande(commandeId, nouveauStatut).subscribe({
        next: () => {
          alert('Statut mis à jour avec succès !');
          // On met à jour le statut localement pour éviter de recharger toute la liste
          const commandeModifiee = this.commandes.find(c => c.id === commandeId);
         if (commandeModifiee) {
  // On dit à TypeScript : "Fais-moi confiance, je sais que nouveauStatut est une des valeurs valides"
  commandeModifiee.statut = nouveauStatut as 'en_preparation' | 'prete' | 'en_livraison' | 'livree' | 'annulee';
}
        },
        error: (err) => {
          alert('Erreur lors de la mise à jour du statut.');
          console.error(err);
          // On remet l'ancienne valeur dans la liste déroulante en cas d'erreur
          this.loadCommandes(); 
        }
      });
    } else {
      // Si l'utilisateur annule, on remet la liste déroulante à sa valeur initiale
      const commande = this.commandes.find(c => c.id === commandeId);
      if (commande) {
        selectElement.value = commande.statut;
      }
    }
  }
}

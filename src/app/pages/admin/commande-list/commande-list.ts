import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Commande } from '../../../models/commande';
import { CommandeService } from '../../../services/commande';

@Component({
  selector: 'app-commande-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './commande-list.html',
  styleUrl: './commande-list.scss'
})


export class CommandeListComponent implements OnInit {
  commandes: Commande[] = [];

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    this.loadCommandes();
  }

  loadCommandes(): void {
    this.commandeService.getCommandes().subscribe({
      next: (data) => {
        this.commandes = data;
        console.log('Commandes chargées :', this.commandes);
      },
      error: (err) => console.error('Erreur lors du chargement des commandes', err)
    });
  }
}


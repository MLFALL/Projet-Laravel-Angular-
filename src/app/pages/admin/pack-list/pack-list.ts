import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';

@Component({
  selector: 'app-pack-list',
  standalone: true,
  imports: [CommonModule, RouterLink, StorageUrlPipe],
  templateUrl: './pack-list.html',
  styleUrl: './pack-list.scss'
})

export class PackListComponent implements OnInit {
  packs: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadPacks();
  }

  loadPacks(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        // La logique clé : on filtre pour ne garder que les packs
        this.packs = data.filter(product => product.est_pack);
        console.log('Packs chargés :', this.packs);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des packs', err);
      }
    });
  }

  deletePack(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce pack ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Pack supprimé avec succès.');
          this.loadPacks(); // Recharger la liste
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du pack', err);
          alert('Une erreur est survenue lors de la suppression.');
        }
      });
    }
  }
}


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, StorageUrlPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})

export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data.filter(p => !p.est_pack); 
        console.log('Produits chargés :', this.products);
      },
      error: (err) => console.error('Erreur lors du chargement des produits', err)
    });
  }

  deleteProduct(id: number): void {
   // On demande une confirmation avant de supprimer
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        alert('Produit supprimé avec succès.');
        // On recharge la liste pour que le produit disparaisse
        this.loadProducts(); 
        // Alternative plus performante : supprimer le produit du tableau local
        // this.products = this.products.filter(p => p.id !== id);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression', err);
        alert('Une erreur est survenue lors de la suppression.');
      }
    });
  }
  }

  

}


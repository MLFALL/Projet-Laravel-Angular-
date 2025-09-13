import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../../../models/product';
import { Category } from '../../../models/category';
import { PromotionService } from '../../../services/promotion';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-promotion-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './promotion-add.html',
  styleUrl: './promotion-add.scss'
})

export class PromotionAddComponent implements OnInit {
  promotionForm: FormGroup;
  products: Product[] = [];
  categories: Category[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private location: Location,
    private promotionService: PromotionService,
    private productService: ProductService // On injecte le service des produits
  ) {
    this.promotionForm = this.fb.group({
      nom: ['', Validators.required],
      reduction_pourcentage: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
      date_debut: ['', Validators.required],
      date_fin: ['', Validators.required],
      // On ne met pas de validateur "required" ici, on le gérera manuellement
      produit_id: [null], 
      categorie_id: [null],
    });
  }

  ngOnInit(): void {
    // On charge les listes pour les <select>
    this.productService.getProducts().subscribe(data => this.products = data);
    this.productService.getCategories().subscribe(data => this.categories = data);

    // Logique pour désactiver un champ si l'autre est rempli
    this.promotionForm.get('produit_id')?.valueChanges.subscribe(value => {
      if (value) {
        this.promotionForm.get('categorie_id')?.disable({ emitEvent: false });
      } else {
        this.promotionForm.get('categorie_id')?.enable({ emitEvent: false });
      }
    });

    this.promotionForm.get('categorie_id')?.valueChanges.subscribe(value => {
      if (value) {
        this.promotionForm.get('produit_id')?.disable({ emitEvent: false });
      } else {
        this.promotionForm.get('produit_id')?.enable({ emitEvent: false });
      }
    });
  }

  onSubmit(): void {
    if (this.promotionForm.invalid) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const formValue = this.promotionForm.getRawValue(); // getRawValue() pour inclure les champs désactivés

    if (!formValue.produit_id && !formValue.categorie_id) {
      alert('Veuillez sélectionner un produit OU une catégorie pour la promotion.');
      return;
    }

    this.promotionService.addPromotion(formValue).subscribe({
      next: () => {
        alert('Promotion ajoutée avec succès !');
        this.router.navigate(['/admin/promotions']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout de la promotion', err);
        alert('Une erreur est survenue.');
      }
    });
  }

  goBack(): void {
    this.location.back();
  }
}

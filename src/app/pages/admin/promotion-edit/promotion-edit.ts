import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Product } from '../../../models/product';
import { Category } from '../../../models/category';
import { PromotionService } from '../../../services/promotion';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-promotion-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './promotion-edit.html',
  styleUrl: './promotion-edit.scss'
})

export class PromotionEditComponent implements OnInit {
  promotionForm: FormGroup;
  products: Product[] = [];
  categories: Category[] = [];
  promotionId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private promotionService: PromotionService,
    private productService: ProductService
  ) {
    this.promotionForm = this.fb.group({
      nom: ['', Validators.required],
      reduction_pourcentage: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
      date_debut: ['', Validators.required],
      date_fin: ['', Validators.required],
      produit_id: [null],
      categorie_id: [null],
      active: [true] // Ajout du champ pour le statut
    });
  }

  ngOnInit(): void {
    this.loadProductsAndCategories();
    this.promotionId = this.route.snapshot.paramMap.get('id');
    if (this.promotionId) {
      this.promotionService.getPromotionById(+this.promotionId).subscribe(promo => {
        // On doit formater les dates pour le champ <input type="date">
        promo.date_debut = new Date(promo.date_debut).toISOString().split('T')[0];
        promo.date_fin = new Date(promo.date_fin).toISOString().split('T')[0];
        this.promotionForm.patchValue(promo);
      });
    }
  }

  loadProductsAndCategories(): void {
    this.productService.getProducts().subscribe(data => this.products = data);
    this.productService.getCategories().subscribe(data => this.categories = data);
  }

  onSubmit(): void {
    if (this.promotionForm.invalid || !this.promotionId) return;
    
    this.promotionService.updatePromotion(+this.promotionId, this.promotionForm.value).subscribe({
      next: () => {
        alert('Promotion modifiée avec succès !');
        this.router.navigate(['/admin/promotions']);
      },
      error: (err) => alert('Erreur lors de la modification.')
    });
  }

  goBack(): void {
    this.location.back();
  }
}

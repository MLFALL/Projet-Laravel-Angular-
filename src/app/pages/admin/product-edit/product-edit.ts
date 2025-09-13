// src/app/pages/admin/product-edit/product-edit.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';
import { Category } from '../../../models/category';
import { ProductService } from '../../../services/product';


@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StorageUrlPipe],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.scss'
})
export class ProductEditComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  productId: string | null = null;
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
 existingPhotoUrl: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private productService: ProductService
  ) {
    // Formulaire simplifié, sans 'est_pack' ni 'produits_contenus'
    this.productForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      prix: ['', [Validators.required, Validators.min(0)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      categorie_id: [null, Validators.required],
      allergenes: [''],
      photo: [null]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.productService.getProductById(+this.productId).subscribe(product => {
        console.log('Produit à modifier chargé :', product);
        this.productForm.patchValue(product);
        this.existingPhotoUrl = product.photo; 
      });
    }
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe(data => this.categories = data);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.productForm.patchValue({ photo: this.selectedFile });
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(this.selectedFile);
      this.existingPhotoUrl = null;// On cache l'ancienne image si on en choisit une nouvelle
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid || !this.productId) return;

    const formData = new FormData();
    const formValue = this.productForm.value;

    // On force 'est_pack' à false
    formData.append('est_pack', '0');
    
    // On doit envoyer _method: 'PUT' pour que Laravel comprenne la mise à jour avec FormData
    formData.append('_method', 'PUT');

    Object.keys(formValue).forEach(key => {
      if (key !== 'photo') {
        formData.append(key, formValue[key]);
      }
    });

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile, this.selectedFile.name);
    }

    this.productService.updateProduct(+this.productId, formData).subscribe({
      next: () => {
        alert('Produit modifié avec succès !');
        this.router.navigate(['/admin/products']);
      },
      error: (err) => {
        console.error('Erreur lors de la modification', err);
        alert('Une erreur est survenue.');
      }
    });
  }

  goBack(): void {
    this.location.back();
  }
}




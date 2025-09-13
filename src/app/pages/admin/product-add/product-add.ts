import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../../models/category';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-add.html',
  styleUrl: './product-add.scss'
})

export class ProductAddComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private location: Location,
    private productService: ProductService
  ) {
    this.productForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      prix: ['', [Validators.required, Validators.min(0)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      categorie_id: [null, Validators.required],
      allergenes: [''],
      photo: [null] // On ne valide pas le fichier ici, mais on le gère séparément
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.productForm.patchValue({ photo: this.selectedFile });

      // Pour l'aperçu de l'image
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
    alert('Formulaire invalide.');
    return;
  }

  // --- CORRECTION ICI ---
  // On déclare formData AU DÉBUT
  const formData = new FormData();
  const formValue = this.productForm.value;

  // On ajoute 'est_pack' à '0' (false) car c'est le formulaire de produit simple
  formData.append('est_pack', '0');

  // Ajout des champs simples
  Object.keys(formValue).forEach(key => {
    // On exclut les champs qui ne sont pas pertinents pour un produit simple
    if (key !== 'produits_contenus' && key !== 'photo' && key !== 'est_pack') {
      formData.append(key, formValue[key]);
    }
  });
   // Ajout de l'image si elle existe
  if (this.selectedFile) {
    formData.append('photo', this.selectedFile, this.selectedFile.name);
  }

  this.productService.addProduct(formData).subscribe({
    next: () => {
      alert('Produit ajouté avec succès !');
      this.router.navigate(['/admin/products']);
    },
    error: (err) => {
      console.error('Erreur lors de l\'ajout', err);
      alert('Une erreur est survenue.');
    }
  });
  }

  goBack(): void {
    this.location.back();
  }
}



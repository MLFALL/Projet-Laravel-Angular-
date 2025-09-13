import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../../models/category';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-pack-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pack-add.html',
  styleUrl: './pack-add.scss'
})

export class PackAddComponent implements OnInit {
  packForm: FormGroup;
  categories: Category[] = [];
  selectableProducts: Product[] = []; // Produits simples qu'on peut ajouter au pack
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private location: Location,
    private productService: ProductService
  ) {
    this.packForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      prix: ['', [Validators.required, Validators.min(0)]],
      categorie_id: [null, Validators.required],
      allergenes: [''],
      photo: [null],
      // Ces deux champs sont spécifiques à la logique des packs
      est_pack: [true], // Toujours vrai pour ce formulaire
      produits_contenus: this.fb.array([], Validators.required) // Le pack doit contenir au moins un produit
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.productService.getCategories().subscribe(data => this.categories = data);
    // On charge tous les produits pour filtrer ceux qui peuvent être dans un pack
    this.productService.getProducts().subscribe(data => {
      this.selectableProducts = data.filter(p => !p.est_pack);
    });
  }

  // Getter pour le FormArray
  get produitsContenus(): FormArray {
    return this.packForm.get('produits_contenus') as FormArray;
  }

  // Crée un FormGroup pour un produit dans le pack
  newProduitInPack(): FormGroup {
    return this.fb.group({
      id: [null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]]
    });
  }

  // Ajoute une ligne au FormArray
  ajouterProduitAuPack(): void {
    this.produitsContenus.push(this.newProduitInPack());
  }

  // Supprime une ligne du FormArray
  supprimerProduitDuPack(index: number): void {
    this.produitsContenus.removeAt(index);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.packForm.patchValue({ photo: this.selectedFile });
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit(): void {
    if (this.packForm.invalid) {
      alert('Formulaire invalide. Assurez-vous de remplir tous les champs et d\'ajouter au moins un produit au pack.');
      return;
    }

    const formData = new FormData();
    const formValue = this.packForm.value;

    // On ne met pas le stock, car il est calculé
    formData.append('nom', formValue.nom);
    formData.append('description', formValue.description);
    formData.append('prix', formValue.prix);
    formData.append('categorie_id', formValue.categorie_id);
    formData.append('allergenes', formValue.allergenes);
    formData.append('est_pack', '1'); // '1' pour true
    formData.append('stock', '0'); // Le stock d'un pack est géré différemment, on met 0 par défaut

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile, this.selectedFile.name);
    }

    // Formatage spécial du FormArray pour le backend
    formValue.produits_contenus.forEach((prod: any, index: number) => {
      formData.append(`produits_contenus[${index}][id]`, prod.id);
      formData.append(`produits_contenus[${index}][quantite]`, prod.quantite);
    });

    this.productService.addProduct(formData).subscribe({
      next: () => {
        alert('Pack ajouté avec succès !');
        this.router.navigate(['/admin/packs']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du pack', err);
        alert('Une erreur est survenue.');
      }
    });
  }

  goBack(): void {
    this.location.back();
  }
}

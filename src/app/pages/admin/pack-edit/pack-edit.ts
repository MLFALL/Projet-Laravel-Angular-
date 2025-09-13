import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Category } from '../../../models/category';
import { StorageUrlPipe } from '../../../pipes/storage-url-pipe';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-pack-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StorageUrlPipe],
  templateUrl: './pack-edit.html',
  styleUrl: './pack-edit.scss'
})

export class PackEditComponent implements OnInit {
  packForm: FormGroup;
  categories: Category[] = [];
  selectableProducts: Product[] = [];
  packId: string | null = null;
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
    this.packForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      prix: ['', [Validators.required, Validators.min(0)]],
      categorie_id: [null, Validators.required],
      allergenes: [''],
      photo: [null],
      est_pack: [true],
      produits_contenus: this.fb.array([], Validators.required)
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.packId = this.route.snapshot.paramMap.get('id');
    if (this.packId) {
      this.productService.getProductById(+this.packId).subscribe(pack => {
        // Pré-remplissage des champs simples
        this.packForm.patchValue(pack);
        this.existingPhotoUrl = pack.photo;

        // Pré-remplissage du FormArray pour les produits contenus
        if (pack.produits_contenus && pack.produits_contenus.length > 0) {
          pack.produits_contenus.forEach(prod => {
            this.produitsContenus.push(this.fb.group({
              id: [prod.id, Validators.required],
              quantite: [prod.pivot.quantite, [Validators.required, Validators.min(1)]]
            }));
          });
        }
      });
    }
  }

  loadInitialData(): void {
    this.productService.getCategories().subscribe(data => this.categories = data);
    this.productService.getProducts().subscribe(data => {
      this.selectableProducts = data.filter(p => !p.est_pack);
    });
  }

  get produitsContenus(): FormArray {
    return this.packForm.get('produits_contenus') as FormArray;
  }

  ajouterProduitAuPack(): void {
    this.produitsContenus.push(this.fb.group({
      id: [null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]]
    }));
  }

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
      this.existingPhotoUrl = null;
    }
  }

  onSubmit(): void {
    if (this.packForm.invalid || !this.packId) return;

    const formData = new FormData();
    const formValue = this.packForm.value;
    
    formData.append('_method', 'PUT');
    formData.append('nom', formValue.nom);
    formData.append('description', formValue.description);
    formData.append('prix', formValue.prix);
    formData.append('categorie_id', formValue.categorie_id);
    formData.append('allergenes', formValue.allergenes);
    formData.append('est_pack', '1');
    formData.append('stock', '0');

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile, this.selectedFile.name);
    }

    formValue.produits_contenus.forEach((prod: any, index: number) => {
      formData.append(`produits_contenus[${index}][id]`, prod.id);
      formData.append(`produits_contenus[${index}][quantite]`, prod.quantite);
    });

    this.productService.updateProduct(+this.packId, formData).subscribe({
      next: () => {
        alert('Pack modifié avec succès !');
        this.router.navigate(['/admin/packs']);
      },
      error: (err) => {
        console.error('Erreur lors de la modification du pack', err);
        alert('Une erreur est survenue.');
      }
    });
  }

  goBack(): void {
    this.location.back();
  }
}


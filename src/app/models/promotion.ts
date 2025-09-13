import { Category } from "./category";
import { Product } from "./product";


export interface Promotion {
  id: number;
  nom: string;
  description?: string;
  reduction_pourcentage: number;
  produit_id?: number;
  categorie_id?: number;
  date_debut: string;
  date_fin: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  // Pour l'affichage, on peut inclure les objets complets
  produit?: Product;
  categorie?: Category;
}

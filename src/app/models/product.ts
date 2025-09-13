import { Category } from "./category";

export interface Product {
  id: number;
  nom: string;
  description: string;
  prix: number;
  stock: number;
  photo: string;
  allergenes: string;
   est_pack: boolean; 
  categorie_id: number;
  categorie?: Category; // La catégorie complète, optionnelle

  prix_final?: number;
  promotion_appliquee?: string | null;

   produits_contenus?: any[];
}

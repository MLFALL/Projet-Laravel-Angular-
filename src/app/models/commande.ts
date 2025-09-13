import { Product } from "./product";
import { User } from "./user";



// Interface pour les données de la table pivot
export interface CommandeProduitPivot {
  quantite: number;
  prix: number;
}

// Interface pour un produit dans une commande
export interface ProduitDansCommande extends Product {
  pivot: CommandeProduitPivot;
}

export interface Commande {
  id: number;
  user_id: number;
  total: number;
  statut: 'en_preparation' | 'prete' | 'en_livraison' | 'livree' | 'annulee';
  statut_paiement: 'en_attente' | 'paye';
  mode_paiement: 'livraison' | 'en_ligne';
  created_at: string;
  updated_at: string;
  user: User; // L'objet complet de l'utilisateur (client)
  produits: ProduitDansCommande[]; // La liste des produits dans la commande
}

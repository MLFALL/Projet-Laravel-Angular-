<?php

namespace Database\Seeders;

use App\Models\Commande;
use App\Models\Produit;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CommandesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $client = User::where('role','public')->first();
        $produit = Produit::first();

        if ($client && $produit) {
            $commande = Commande::create([
                'user_id' => $client->id,
                'statut' => 'en_preparation',
                'mode_paiement' => 'livraison',
                'total' => $produit->prix * 2,
            ]);

            $commande->produits()->attach($produit->id, [
                'quantite' => 2,
                'prix_unitaire' => $produit->prix,
            ]);
        }
    }
}

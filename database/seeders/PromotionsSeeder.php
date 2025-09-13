<?php

namespace Database\Seeders;

use App\Models\Produit;
use App\Models\Promotion;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PromotionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $promotions = [
            [
                'titre' => 'Promo Petit Déjeuner',
                'description' => 'Un croissant + une baguette à prix réduit',
                'reduction' => 15,
                'date_debut' => now(),
                'date_fin' => now()->addDays(7),
                'photo' => 'images/promotions/promo1.jpg', // chemin complet dans storage/public
                'produits' => ['Baguette Tradition', 'Croissant au beurre'],
            ],
            [
                'titre' => 'Offre Spéciale Week-end',
                'description' => '2 croissants achetés = 1 offert',
                'reduction' => 20,
                'date_debut' => now(),
                'date_fin' => now()->addDays(5),
                'photo' => 'images/promotions/promo2.jpg',
                'produits' => ['Croissant au beurre'],
            ],
        ];

        foreach ($promotions as $p) {
            $promo = Promotion::firstOrCreate(
                ['titre' => $p['titre']],
                [
                    'description' => $p['description'],
                    'reduction' => $p['reduction'],
                    'date_debut' => $p['date_debut'],
                    'date_fin' => $p['date_fin'],
                    'photo' => $p['photo'],
                ]
            );

            // Associer les produits existants
            $produits = Produit::whereIn('nom', $p['produits'])->get();
            $promo->produits()->syncWithoutDetaching($produits->pluck('id'));
        }
    }
}

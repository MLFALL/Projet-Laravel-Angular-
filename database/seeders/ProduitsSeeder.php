<?php

namespace Database\Seeders;

use App\Models\Produit;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProduitsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $produits = [
            [
                'nom' => 'Baguette Tradition',
                'description' => 'Pain croustillant de tradition française',
                'prix' => 200,
                'stock' => 100,
                'categorie' => 'Boulangerie',
                'photo' => 'images/produits/baguette.jpg', // ✅ ajout photo
                'allergenes' => json_encode(['gluten'])
            ],
            [
                'nom' => 'Croissant au Beurre',
                'description' => 'Croissant frais du jour',
                'prix' => 300,
                'stock' => 50,
                'categorie' => 'Pâtisserie',
                'photo' => 'images/produits/croissant.jpg',
                'allergenes' => json_encode(['gluten','lactose']),
            ],
            [
                'nom' => 'Jus d’orange',
                'description' => 'Boisson naturelle pressée',
                'prix' => 1000,
                'stock' => 20,
                'categorie' => 'Boissons',
                'photo' => 'images/produits/jus_orange.jpg', // ✅ ajout photo
                'allergenes' => json_encode([])
            ],
        ];

        foreach ($produits as $p) {
            Produit::firstOrCreate(['nom' => $p['nom']], $p);
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Message;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MessagesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $client = User::where('role', 'public')->first();
        $employe = User::where('role', 'employe')->first();

        if ($client && $employe) {
            // Message du public
            Message::firstOrCreate([
                'user_id' => $client->id,
                'contenu' => 'Bonjour, est-ce que vous avez des croissants frais aujourd’hui ?',
            ]);

            // Réponse de l’employé
            Message::firstOrCreate([
                'user_id' => $employe->id,
                'contenu' => 'Bonjour ! Oui, nous avons des croissants sortis du four ce matin.',
            ]);

            // Suite du public
            Message::firstOrCreate([
                'user_id' => $client->id,
                'contenu' => 'Parfait, j’aimerais en commander 4 pour 9h.',
            ]);

            // Confirmation employé
            Message::firstOrCreate([
                'user_id' => $employe->id,
                'contenu' => 'Très bien, je vous réserve 4 croissants pour 9h.',
            ]);
        }
    }
}

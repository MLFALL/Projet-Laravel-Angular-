<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin
        User::firstOrCreate(
            ['email' => 'admin@boulangerie.com'],
            [
                'name' => 'Admin Boulangerie',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ]
        );

        // Employé
        User::firstOrCreate(
            ['email' => 'employe@boulangerie.com'],
            [
                'name' => 'Employé Boulangerie',
                'password' => Hash::make('employe123'),
                'role' => 'employe',
            ]
        );

        // ClientComponent
        User::firstOrCreate(
            ['email' => 'public@boulangerie.com'],
            [
                'name' => 'ClientComponent Test',
                'password' => Hash::make('client123'),
                'role' => 'public',
            ]
        );
    }
}

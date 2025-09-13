<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@boulangerie.com'], // on évite les doublons
            [
                'name' => 'Admin Boulangerie',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ]
        );
    }
}

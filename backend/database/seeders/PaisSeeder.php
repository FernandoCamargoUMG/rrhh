<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Pais;

class PaisSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $paises = [
            ['nombre' => 'Guatemala'],
            ['nombre' => 'El Salvador'],
            ['nombre' => 'Honduras'],
            ['nombre' => 'Nicaragua'],
            ['nombre' => 'Costa Rica'],
            ['nombre' => 'Panamá'],
        ];

        foreach ($paises as $pais) {
            Pais::create($pais);
        }
    }
}

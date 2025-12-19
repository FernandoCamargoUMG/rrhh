<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Colaborador;
use App\Models\Empresa;

class ColaboradorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $colaboradores = [
            [
                'nombre_completo' => 'Juan Carlos Pérez García',
                'edad' => 28,
                'telefono' => '5551-2345',
                'email' => 'jperez@email.com',
            ],
            [
                'nombre_completo' => 'María Fernanda López Mendoza',
                'edad' => 32,
                'telefono' => '5552-3456',
                'email' => 'mlopez@email.com',
            ],
            [
                'nombre_completo' => 'Carlos Alberto Ramírez Santos',
                'edad' => 25,
                'telefono' => '5553-4567',
                'email' => 'cramirez@email.com',
            ],
            [
                'nombre_completo' => 'Ana Lucía González Hernández',
                'edad' => 30,
                'telefono' => '5554-5678',
                'email' => 'agonzalez@email.com',
            ],
            [
                'nombre_completo' => 'Roberto Antonio Morales Cruz',
                'edad' => 35,
                'telefono' => '5555-6789',
                'email' => 'rmorales@email.com',
            ],
            [
                'nombre_completo' => 'Sofía Isabel Castillo Flores',
                'edad' => 27,
                'telefono' => '5556-7890',
                'email' => 'scastillo@email.com',
            ],
            [
                'nombre_completo' => 'Luis Fernando Díaz Ortiz',
                'edad' => 29,
                'telefono' => '5557-8901',
                'email' => 'ldiaz@email.com',
            ],
            [
                'nombre_completo' => 'Patricia Alejandra Gutiérrez Reyes',
                'edad' => 31,
                'telefono' => '5558-9012',
                'email' => 'pgutierrez@email.com',
            ],
        ];

        foreach ($colaboradores as $colaboradorData) {
            $colaborador = Colaborador::create($colaboradorData);
        }

        // Asociar colaboradores con empresas de forma aleatoria
        $empresas = Empresa::all();
        
        Colaborador::all()->each(function ($colaborador) use ($empresas) {
            // Cada colaborador trabaja en 1-3 empresas
            $colaborador->empresas()->attach(
                $empresas->random(rand(1, 3))->pluck('id')->toArray()
            );
        });
    }
}

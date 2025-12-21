<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Municipio;
use App\Models\Departamento;

class MunicipioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $guatemala = Departamento::where('nombre', 'Guatemala')->first();
        $sacatepequez = Departamento::where('nombre', 'Sacatepéquez')->first();
        $escuintla = Departamento::where('nombre', 'Escuintla')->first();

        $municipios = [
            // Municipios de Guatemala
            ['nombre' => 'Guatemala', 'departamento_id' => $guatemala->id],
            ['nombre' => 'Mixco', 'departamento_id' => $guatemala->id],
            ['nombre' => 'Villa Nueva', 'departamento_id' => $guatemala->id],
            ['nombre' => 'San Miguel Petapa', 'departamento_id' => $guatemala->id],
            ['nombre' => 'Villa Canales', 'departamento_id' => $guatemala->id],
            
            // Municipios de Sacatepéquez
            ['nombre' => 'Antigua Guatemala', 'departamento_id' => $sacatepequez->id],
            ['nombre' => 'Ciudad Vieja', 'departamento_id' => $sacatepequez->id],
            ['nombre' => 'San Lucas Sacatepéquez', 'departamento_id' => $sacatepequez->id],
            
            // Municipios de Escuintla
            ['nombre' => 'Escuintla', 'departamento_id' => $escuintla->id],
            ['nombre' => 'Santa Lucía Cotzumalguapa', 'departamento_id' => $escuintla->id],
        ];

        foreach ($municipios as $municipio) {
            Municipio::create($municipio);
        }
    }
}

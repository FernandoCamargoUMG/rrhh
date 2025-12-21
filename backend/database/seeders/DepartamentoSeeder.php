<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Departamento;
use App\Models\Pais;

class DepartamentoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $guatemala = Pais::where('nombre', 'Guatemala')->first();

        $departamentos = [
            ['nombre' => 'Guatemala', 'pais_id' => $guatemala->id],
            ['nombre' => 'Sacatepéquez', 'pais_id' => $guatemala->id],
            ['nombre' => 'Chimaltenango', 'pais_id' => $guatemala->id],
            ['nombre' => 'Escuintla', 'pais_id' => $guatemala->id],
            ['nombre' => 'Quetzaltenango', 'pais_id' => $guatemala->id],
            ['nombre' => 'Alta Verapaz', 'pais_id' => $guatemala->id],
            ['nombre' => 'Petén', 'pais_id' => $guatemala->id],
            ['nombre' => 'Huehuetenango', 'pais_id' => $guatemala->id],
        ];

        foreach ($departamentos as $departamento) {
            Departamento::create($departamento);
        }
    }
}

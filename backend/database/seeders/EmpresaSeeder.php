<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Empresa;
use App\Models\Municipio;

class EmpresaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $guatemala = Municipio::where('nombre', 'Guatemala')->first();
        $mixco = Municipio::where('nombre', 'Mixco')->first();
        $antigua = Municipio::where('nombre', 'Antigua Guatemala')->first();

        $empresas = [
            [
                'nit' => '12345678-9',
                'razon_social' => 'Tecnología Avanzada S.A.',
                'nombre_comercial' => 'TechAdvance',
                'telefono' => '2334-5678',
                'email' => 'info@techadvance.com.gt',
                'municipio_id' => $guatemala->id,
            ],
            [
                'nit' => '98765432-1',
                'razon_social' => 'Comercial El Progreso Limitada',
                'nombre_comercial' => 'El Progreso',
                'telefono' => '2445-6789',
                'email' => 'contacto@elprogreso.com.gt',
                'municipio_id' => $mixco->id,
            ],
            [
                'nit' => '55555555-5',
                'razon_social' => 'Servicios Profesionales Guatemala S.A.',
                'nombre_comercial' => 'ServiPro GT',
                'telefono' => '2556-7890',
                'email' => 'info@servipro.com.gt',
                'municipio_id' => $guatemala->id,
            ],
            [
                'nit' => '77777777-7',
                'razon_social' => 'Industrias Colonial S.A.',
                'nombre_comercial' => 'Colonial Industries',
                'telefono' => '7832-1234',
                'email' => 'rrhh@colonial.com.gt',
                'municipio_id' => $antigua->id,
            ],
            [
                'nit' => '33333333-3',
                'razon_social' => 'Distribuidora Nacional Limitada',
                'nombre_comercial' => 'DistriNacional',
                'telefono' => '2667-8901',
                'email' => 'ventas@distrinacional.com',
                'municipio_id' => $mixco->id,
            ],
        ];

        foreach ($empresas as $empresa) {
            Empresa::create($empresa);
        }
    }
}

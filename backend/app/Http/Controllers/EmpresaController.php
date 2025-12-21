<?php

namespace App\Http\Controllers;

use App\Models\Empresa;
use Illuminate\Http\Request;

class EmpresaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Empresa::with([
            'municipio.departamento.pais'
        ])->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nit' => 'required|string|max:50|unique:empresas,nit',
            'razon_social' => 'required|string|max:200',
            'nombre_comercial' => 'required|string|max:200',
            'telefono' => 'required|string|max:20',
            'email' => 'required|email|max:150',
            'municipio_id' => 'required|exists:municipios,id',
        ]);

        $empresa = Empresa::create($validated);
        return response()->json($empresa, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $empresa = Empresa::with([
            'municipio.departamento.pais',
            'colaboradores'
        ])->findOrFail($id);
        return response()->json($empresa);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $empresa = Empresa::findOrFail($id);
        
        $validated = $request->validate([
            'nit' => 'required|string|max:50|unique:empresas,nit,' . $id,
            'razon_social' => 'required|string|max:200',
            'nombre_comercial' => 'required|string|max:200',
            'telefono' => 'required|string|max:20',
            'email' => 'required|email|max:150',
            'municipio_id' => 'required|exists:municipios,id',
        ]);

        $empresa->update($validated);
        return response()->json($empresa);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $empresa = Empresa::findOrFail($id);
        $empresa->delete();
        return response()->json(null, 204);
    }
}

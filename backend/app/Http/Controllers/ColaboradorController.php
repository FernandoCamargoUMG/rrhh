<?php

namespace App\Http\Controllers;

use App\Models\Colaborador;
use Illuminate\Http\Request;

class ColaboradorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Colaborador::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre_completo' => 'required|string|max:200',
            'edad' => 'required|integer|min:18',
            'telefono' => 'required|string|max:20',
            'email' => 'required|email|max:150',
        ]);

        $colaborador = Colaborador::create($validated);
        return response()->json($colaborador, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $colaborador = Colaborador::with('empresas')->findOrFail($id);
        return response()->json($colaborador);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $colaborador = Colaborador::findOrFail($id);
        
        $validated = $request->validate([
            'nombre_completo' => 'required|string|max:200',
            'edad' => 'required|integer|min:18',
            'telefono' => 'required|string|max:20',
            'email' => 'required|email|max:150',
        ]);

        $colaborador->update($validated);
        return response()->json($colaborador);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $colaborador = Colaborador::findOrFail($id);
        $colaborador->delete();
        return response()->json(null, 204);
    }

    /**
     * Asociar empresas a un colaborador
     */
    public function asociarEmpresas(Request $request, string $id)
    {
        $colaborador = Colaborador::findOrFail($id);
        
        $validated = $request->validate([
            'empresa_ids' => 'required|array',
            'empresa_ids.*' => 'exists:empresas,id',
        ]);

        $colaborador->empresas()->sync($validated['empresa_ids']);
        
        return response()->json([
            'message' => 'Empresas asociadas correctamente',
            'colaborador' => $colaborador->load('empresas')
        ]);
    }

    /**
     * Obtener las empresas de un colaborador
     */
    public function empresas(string $id)
    {
        $colaborador = Colaborador::with('empresas')->findOrFail($id);
        return response()->json($colaborador->empresas);
    }
}

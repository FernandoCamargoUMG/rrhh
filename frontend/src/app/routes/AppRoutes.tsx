/**
 * AppRoutes - Configuración de rutas de la aplicación
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Páginas (se crearán próximamente)
import LoginPage from '@/features/auth/pages/LoginPage.tsx';
import RegisterPage from '@/features/auth/pages/RegisterPage.tsx';
import DashboardPage from '@/features/dashboard/pages/DashboardPage.tsx';
import PaisesPage from '@/features/paises/pages/PaisesPage.tsx';
import DepartamentosPage from '@/features/departamentos/pages/DepartamentosPage.tsx';
import MunicipiosPage from '@/features/municipios/pages/MunicipiosPage.tsx';
import EmpresasPage from '@/features/empresas/pages/EmpresasPage.tsx';
import ColaboradoresPage from '@/features/colaboradores/pages/ColaboradoresPage.tsx';

export function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas protegidas */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/paises"
        element={
          <ProtectedRoute>
            <PaisesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/departamentos"
        element={
          <ProtectedRoute>
            <DepartamentosPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/municipios"
        element={
          <ProtectedRoute>
            <MunicipiosPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/empresas"
        element={
          <ProtectedRoute>
            <EmpresasPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/colaboradores"
        element={
          <ProtectedRoute>
            <ColaboradoresPage />
          </ProtectedRoute>
        }
      />

      {/* Ruta por defecto */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/**
 * AppRoutes - Configuración de rutas de la aplicación
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { MainLayout } from '@/app/layouts/MainLayout';

// Páginas (se crearán próximamente)
import LoginPage from '@/features/auth/pages/LoginPage.tsx';
import DashboardPage from '@/features/dashboard/pages/DashboardPage.tsx';
import PaisesPage from '@/features/paises/pages/PaisesPage.tsx';
import DepartamentosPage from '@/features/departamentos/pages/DepartamentosPage.tsx';
import MunicipiosPage from '@/features/municipios/pages/MunicipiosPage.tsx';
import EmpresasPage from '@/features/empresas/pages/EmpresasPage.tsx';
import ColaboradoresPage from '@/features/colaboradores/pages/ColaboradoresPage.tsx';
import AsociacionesPage from '@/features/asociaciones/pages/AsociacionesPage.tsx';

export function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas protegidas con MainLayout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout>
              <DashboardPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/paises"
        element={
          <ProtectedRoute>
            <MainLayout>
              <PaisesPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/departamentos"
        element={
          <ProtectedRoute>
            <MainLayout>
              <DepartamentosPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/municipios"
        element={
          <ProtectedRoute>
            <MainLayout>
              <MunicipiosPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/empresas"
        element={
          <ProtectedRoute>
            <MainLayout>
              <EmpresasPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/colaboradores"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ColaboradoresPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/asociaciones"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AsociacionesPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Ruta por defecto */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

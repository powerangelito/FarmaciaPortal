import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box, Typography } from '@mui/material';

import { LoginView } from './presentation/views/LoginView';
import { MainLayout } from './presentation/layouts/MainLayout';
import { ConsultationView } from './presentation/views/ConsultationView';
import { UserAdminView } from './presentation/views/UserAdminView';
import { ProtectedRoute } from './presentation/components/ProtectedRoute';
import { DashboardView } from './presentation/views/DashboardView';
import { ForbiddenView } from './presentation/views/ForbiddenView';

import { ROUTES } from './core/config/routes';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          backgroundColor: '#f8fafc',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        },
        '#root': {
          width: '100%',
          minHeight: '100vh',
        },
      },
    },
  },
  palette: {
    primary: { main: '#1976d2' },
    background: { default: '#f0f2f5' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
  },
});

interface ModulePlaceholderProps {
  title: string;
}

const ModulePlaceholder = ({ title }: ModulePlaceholderProps) => (
  <Box sx={{ width: '100%' }}>
    <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
      {title}
    </Typography>

    <Typography color="text.secondary">Módulo en desarrollo.</Typography>
  </Box>
);

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.LOGIN} element={<LoginView />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />

              <Route path={ROUTES.DASHBOARD} element={<DashboardView />} />
              <Route path={ROUTES.FORBIDDEN} element={<ForbiddenView />} />

              <Route path={ROUTES.PACIENTES} element={<ModulePlaceholder title="Pacientes" />} />
              <Route path={ROUTES.CONSULTAS} element={<ConsultationView />} />
              <Route path={ROUTES.PRESCRIPCIONES} element={<ModulePlaceholder title="Prescripciones" />} />

              <Route path={ROUTES.PRODUCTOS} element={<ModulePlaceholder title="Productos" />} />
              <Route path={ROUTES.CATEGORIAS} element={<ModulePlaceholder title="Categorías" />} />
              <Route path={ROUTES.PROVEEDORES} element={<ModulePlaceholder title="Proveedores" />} />

              <Route path={ROUTES.INVENTARIO} element={<ModulePlaceholder title="Inventario" />} />
              <Route path={ROUTES.MOVIMIENTOS} element={<ModulePlaceholder title="Movimientos de inventario" />} />

              <Route path={ROUTES.VENTAS} element={<ModulePlaceholder title="Punto de venta" />} />
              <Route path={ROUTES.HISTORIAL_VENTAS} element={<ModulePlaceholder title="Historial de ventas" />} />

              <Route path={ROUTES.COMPRAS} element={<ModulePlaceholder title="Compras" />} />
              <Route path={ROUTES.CAJAS} element={<ModulePlaceholder title="Cajas" />} />
              <Route path={ROUTES.REPORTES} element={<ModulePlaceholder title="Reportes" />} />

              <Route path={ROUTES.USUARIOS} element={<UserAdminView />} />

              <Route path="*" element={<ModulePlaceholder title="Página no encontrada" />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

import { Box, Button, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import PeopleIcon from '@mui/icons-material/People';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CategoryIcon from '@mui/icons-material/Category';
import DescriptionIcon from '@mui/icons-material/Description';

import { getSession } from '../../core/config/session';
import { ROUTES } from '../../core/config/routes';
import { ROLES } from '../../core/entities/Role';
import { canAccessRoute } from '../../core/config/permissions';

const quickActions = [
  {
    title: 'Pacientes',
    description: 'Consultar y administrar pacientes.',
    path: ROUTES.PACIENTES,
    icon: <PeopleIcon />,
  },
  {
    title: 'Consultas médicas',
    description: 'Consultar y registrar consultas.',
    path: ROUTES.CONSULTAS,
    icon: <MedicalInformationIcon />,
  },
  {
    title: 'Prescripciones',
    description: 'Consultar y administrar recetas médicas.',
    path: ROUTES.PRESCRIPCIONES,
    icon: <DescriptionIcon />,
  },
  {
    title: 'Productos',
    description: 'Consultar el catálogo de medicamentos.',
    path: ROUTES.PRODUCTOS,
    icon: <CategoryIcon />,
  },
  {
    title: 'Inventario',
    description: 'Consultar existencias de productos.',
    path: ROUTES.INVENTARIO,
    icon: <InventoryIcon />,
  },
  {
    title: 'Punto de venta',
    description: 'Acceder al módulo de ventas.',
    path: ROUTES.VENTAS,
    icon: <ShoppingCartIcon />,
  },
  {
    title: 'Cajas',
    description: 'Consultar las operaciones de caja autorizadas.',
    path: ROUTES.CAJAS,
    icon: <PointOfSaleIcon />,
  },
  {
    title: 'Usuarios',
    description: 'Administrar usuarios y roles.',
    path: ROUTES.USUARIOS,
    icon: <ManageAccountsIcon />,
  },
  {
    title: 'Reportes',
    description: 'Consultar reportes de operación.',
    path: ROUTES.REPORTES,
    icon: <AssessmentIcon />,
  },
];

const dashboardTitles = {
  [ROLES.ADMINISTRADOR]: 'Panel de administración',
  [ROLES.DOCTOR]: 'Panel de consultorio',
  [ROLES.CAJERO]: 'Panel de operaciones',
};

export const DashboardView = () => {
  const navigate = useNavigate();
  const session = getSession();

  if (!session) return null;

  const actions = quickActions.filter((action) =>
    canAccessRoute(session.rol, action.path),
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
        {dashboardTitles[session.rol]}
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
        Bienvenido, {session.nombreCompleto}.
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Accesos rápidos
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 2,
        }}
      >
        {actions.map((action) => (
          <Paper
            key={action.path}
            variant="outlined"
            sx={{
              p: 3,
              borderRadius: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                color: 'primary.main',
                bgcolor: 'action.hover',
                borderRadius: 2,
                p: 1.5,
                display: 'flex',
              }}
            >
              {action.icon}
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {action.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
              {action.description}
            </Typography>

            <Button variant="outlined" onClick={() => navigate(action.path)}>
              Abrir módulo
            </Button>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

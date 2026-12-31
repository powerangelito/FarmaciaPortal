import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Typography,
  Divider,
  Collapse,
  Avatar,
  Chip,
} from '@mui/material';

import { useNavigate, useLocation } from 'react-router-dom';

import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import DescriptionIcon from '@mui/icons-material/Description';
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import LogoutIcon from '@mui/icons-material/Logout';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

import { ROUTES } from '../../core/config/routes';
import { clearSession, getSession } from '../../core/config/session';
import { canAccessRoute, normalizePath } from '../../core/config/permissions';
import type { RoleName } from '../../core/entities/Role';

interface MenuItem {
  text: string;
  icon?: ReactNode;
  path?: string;
  children?: MenuItem[];
}

interface MenuGroup {
  title?: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    items: [
      {
        text: 'Dashboard',
        icon: <DashboardIcon />,
        path: ROUTES.DASHBOARD,
      },
    ],
  },
  {
    title: 'Consultorio',
    items: [
      {
        text: 'Pacientes',
        icon: <PeopleIcon />,
        path: ROUTES.PACIENTES,
      },
      {
        text: 'Consultas',
        icon: <MedicalInformationIcon />,
        path: ROUTES.CONSULTAS,
      },
      {
        text: 'Prescripciones',
        icon: <DescriptionIcon />,
        path: ROUTES.PRESCRIPCIONES,
      },
    ],
  },
  {
    title: 'Operaciones',
    items: [
      {
        text: 'Catálogos',
        icon: <CategoryIcon />,
        children: [
          { text: 'Productos', path: ROUTES.PRODUCTOS },
          { text: 'Categorías', path: ROUTES.CATEGORIAS },
          { text: 'Proveedores', path: ROUTES.PROVEEDORES },
        ],
      },
      {
        text: 'Inventario',
        icon: <InventoryIcon />,
        children: [
          { text: 'Existencias', path: ROUTES.INVENTARIO },
          { text: 'Movimientos', path: ROUTES.MOVIMIENTOS },
        ],
      },
      {
        text: 'Ventas',
        icon: <ShoppingCartIcon />,
        children: [
          { text: 'Punto de venta', path: ROUTES.VENTAS },
          { text: 'Historial de ventas', path: ROUTES.HISTORIAL_VENTAS },
        ],
      },
      {
        text: 'Compras',
        icon: <LocalShippingIcon />,
        path: ROUTES.COMPRAS,
      },
      {
        text: 'Cajas',
        icon: <PointOfSaleIcon />,
        path: ROUTES.CAJAS,
      },
      {
        text: 'Reportes',
        icon: <AssessmentIcon />,
        path: ROUTES.REPORTES,
      },
    ],
  },
  {
    title: 'Administración',
    items: [
      {
        text: 'Usuarios',
        icon: <ManageAccountsIcon />,
        path: ROUTES.USUARIOS,
      },
    ],
  },
];

const filterMenuItems = (items: MenuItem[], role: RoleName): MenuItem[] => {
  return items.flatMap((item): MenuItem[] => {
    if (item.children) {
      const children = filterMenuItems(item.children, role);

      if (children.length === 0) {
        return [];
      }

      return [{ ...item, children }];
    }

    if (item.path && canAccessRoute(role, item.path)) {
      return [item];
    }

    return [];
  });
};

const filterMenuGroups = (groups: MenuGroup[], role: RoleName): MenuGroup[] => {
  return groups
    .map((group) => ({
      ...group,
      items: filterMenuItems(group.items, role),
    }))
    .filter((group) => group.items.length > 0);
};

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const session = getSession();

  const visibleMenuGroups = session ? filterMenuGroups(menuGroups, session.rol) : [];

  const currentPath = normalizePath(location.pathname);

  const toggleMenu = (name: string, isOpen: boolean) => {
    setExpanded((prev) => ({
      ...prev,
      [name]: !isOpen,
    }));
  };

  const handleLogout = () => {
    clearSession();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  const renderMenuItem = (item: MenuItem, nested = false) => {
    const hasChildren = Boolean(item.children?.length);

    const isSelected = item.path === currentPath;

    const hasActiveChild = item.children?.some((child) => child.path === currentPath) ?? false;

    const isExpanded = expanded[item.text] ?? hasActiveChild;

    return (
      <Box key={item.text}>
        <ListItemButton
          selected={isSelected || hasActiveChild}
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.text, isExpanded);
            } else if (item.path) {
              navigate(item.path);
            }
          }}
          sx={{
            borderRadius: 2,
            mb: 0.5,
            pl: nested ? 6 : 2,
            '&.Mui-selected': {
              bgcolor: '#e8f0fe',
              color: '#2563eb',
            },
            '&.Mui-selected:hover': {
              bgcolor: '#dbeafe',
            },
          }}
        >
          {item.icon && (
            <ListItemIcon
              sx={{
                minWidth: 40,
                color: isSelected || hasActiveChild ? '#2563eb' : '#64748b',
              }}
            >
              {item.icon}
            </ListItemIcon>
          )}

          <ListItemText
            primary={item.text}
            slotProps={{
              primary: {
                sx: {
                  fontSize: '0.9rem',
                  fontWeight: 500,
                },
              },
            }}
          />

          {hasChildren && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>

        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List disablePadding>{item.children?.map((child) => renderMenuItem(child, true))}</List>
          </Collapse>
        )}
      </Box>
    );
  };

  return (
    <Box
      sx={{
        width: 280,
        minWidth: 280,
        height: '100vh',
        bgcolor: 'white',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ px: 3, pt: 4, pb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            color: '#2563eb',
            letterSpacing: '-1px',
          }}
        >
          Farmacia
        </Typography>
        {session && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              mt: 3,
            }}
          >
            <Avatar sx={{ bgcolor: 'primary.main' }}>{session.nombreCompleto.trim().charAt(0).toUpperCase()}</Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap title={session.nombreCompleto}>
                {session.nombreCompleto}
              </Typography>

              <Chip label={session.rol} size="small" color="primary" variant="outlined" sx={{ mt: 0.5 }} />
            </Box>
          </Box>
        )}
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 2 }}>
        {visibleMenuGroups.map((group, index) => (
          <List
            key={group.title ?? index}
            disablePadding
            sx={{ mb: 2 }}
            subheader={
              group.title ? (
                <ListSubheader
                  disableSticky
                  sx={{
                    bgcolor: 'transparent',
                    textTransform: 'uppercase',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    lineHeight: '32px',
                    color: '#94a3b8',
                  }}
                >
                  {group.title}
                </ListSubheader>
              ) : undefined
            }
          >
            {group.items.map((item) => renderMenuItem(item))}
          </List>
        ))}
      </Box>

      <Divider />

      <List sx={{ px: 2 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main' }}>
          <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>

          <ListItemText primary="Cerrar sesión" />
        </ListItemButton>
      </List>
    </Box>
  );
};

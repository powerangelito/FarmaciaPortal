import { ROUTES } from './routes';
import { ROLES, type RoleName } from '../entities/Role';

export const ACCESS = {
  NONE: 'NONE',
  READ: 'READ',
  OWN: 'OWN',
  FULL: 'FULL',
} as const;

export type AccessLevel = (typeof ACCESS)[keyof typeof ACCESS];

export const MODULES = {
  DASHBOARD: 'dashboard',
  PACIENTES: 'pacientes',
  CONSULTAS: 'consultas',
  PRESCRIPCIONES: 'prescripciones',
  USUARIOS: 'usuarios',
  PRODUCTOS: 'productos',
  CATEGORIAS: 'categorias',
  PROVEEDORES: 'proveedores',
  INVENTARIO: 'inventario',
  MOVIMIENTOS: 'movimientos',
  VENTAS: 'ventas',
  HISTORIAL_VENTAS: 'historialVentas',
  COMPRAS: 'compras',
  CAJAS: 'cajas',
  REPORTES: 'reportes',
} as const;

export type ModuleName = (typeof MODULES)[keyof typeof MODULES];

type ModulePermissions = Record<ModuleName, AccessLevel>;

export const ROLE_PERMISSIONS: Record<RoleName, ModulePermissions> = {
  [ROLES.ADMINISTRADOR]: {
    dashboard: ACCESS.FULL,
    pacientes: ACCESS.FULL,
    consultas: ACCESS.FULL,
    prescripciones: ACCESS.FULL,
    usuarios: ACCESS.FULL,
    productos: ACCESS.FULL,
    categorias: ACCESS.FULL,
    proveedores: ACCESS.FULL,
    inventario: ACCESS.FULL,
    movimientos: ACCESS.FULL,
    ventas: ACCESS.FULL,
    historialVentas: ACCESS.FULL,
    compras: ACCESS.FULL,
    cajas: ACCESS.FULL,
    reportes: ACCESS.FULL,
  },

  [ROLES.DOCTOR]: {
    dashboard: ACCESS.READ,
    pacientes: ACCESS.FULL,
    consultas: ACCESS.FULL,
    prescripciones: ACCESS.FULL,
    usuarios: ACCESS.NONE,
    productos: ACCESS.READ,
    categorias: ACCESS.NONE,
    proveedores: ACCESS.NONE,
    inventario: ACCESS.READ,
    movimientos: ACCESS.NONE,
    ventas: ACCESS.NONE,
    historialVentas: ACCESS.NONE,
    compras: ACCESS.NONE,
    cajas: ACCESS.NONE,
    reportes: ACCESS.NONE,
  },

  [ROLES.CAJERO]: {
    dashboard: ACCESS.READ,
    pacientes: ACCESS.NONE,
    consultas: ACCESS.NONE,
    prescripciones: ACCESS.NONE,
    usuarios: ACCESS.NONE,
    productos: ACCESS.READ,
    categorias: ACCESS.NONE,
    proveedores: ACCESS.NONE,
    inventario: ACCESS.READ,
    movimientos: ACCESS.NONE,
    ventas: ACCESS.FULL,
    historialVentas: ACCESS.OWN,
    compras: ACCESS.NONE,
    cajas: ACCESS.OWN,
    reportes: ACCESS.NONE,
  },
};

export const ROUTE_MODULES: Readonly<Record<string, ModuleName>> = {
  [ROUTES.DASHBOARD]: MODULES.DASHBOARD,
  [ROUTES.PACIENTES]: MODULES.PACIENTES,
  [ROUTES.CONSULTAS]: MODULES.CONSULTAS,
  [ROUTES.PRESCRIPCIONES]: MODULES.PRESCRIPCIONES,
  [ROUTES.USUARIOS]: MODULES.USUARIOS,
  [ROUTES.PRODUCTOS]: MODULES.PRODUCTOS,
  [ROUTES.CATEGORIAS]: MODULES.CATEGORIAS,
  [ROUTES.PROVEEDORES]: MODULES.PROVEEDORES,
  [ROUTES.INVENTARIO]: MODULES.INVENTARIO,
  [ROUTES.MOVIMIENTOS]: MODULES.MOVIMIENTOS,
  [ROUTES.VENTAS]: MODULES.VENTAS,
  [ROUTES.HISTORIAL_VENTAS]: MODULES.HISTORIAL_VENTAS,
  [ROUTES.COMPRAS]: MODULES.COMPRAS,
  [ROUTES.CAJAS]: MODULES.CAJAS,
  [ROUTES.REPORTES]: MODULES.REPORTES,
};

export const normalizePath = (pathname: string): string => pathname.replace(/\/+$/, '').toLowerCase() || '/';

export const getAccess = (role: RoleName, module: ModuleName): AccessLevel =>
  ROLE_PERMISSIONS[role]?.[module] ?? ACCESS.NONE;

export const canRead = (role: RoleName, module: ModuleName): boolean => getAccess(role, module) !== ACCESS.NONE;

export const canWrite = (role: RoleName, module: ModuleName): boolean => getAccess(role, module) === ACCESS.FULL;

export const hasOwnAccess = (role: RoleName, module: ModuleName): boolean => getAccess(role, module) === ACCESS.OWN;

export const getModuleByPath = (pathname: string): ModuleName | undefined => {
  const path = normalizePath(pathname);

  return Object.hasOwn(ROUTE_MODULES, path) ? ROUTE_MODULES[path] : undefined;
};

export const canAccessRoute = (role: RoleName, pathname: string): boolean => {
  const module = getModuleByPath(pathname);

  return module !== undefined && canRead(role, module);
};

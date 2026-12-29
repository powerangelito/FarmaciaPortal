import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getSession } from '../../core/config/session';
import { ROUTES } from '../../core/config/routes';
import { ROLES } from '../../core/entities/Role';

export const ProtectedRoute = () => {
  const location = useLocation();
  const session = getSession();

  if (!session) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (location.pathname.replace(/\/+$/, '').toLowerCase() === ROUTES.USUARIOS && session.rol !== ROLES.ADMINISTRADOR) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
};

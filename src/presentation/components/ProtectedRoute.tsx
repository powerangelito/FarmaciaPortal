import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { getSession } from '../../core/config/session';
import { ROUTES } from '../../core/config/routes';

import {
  canAccessRoute,
  getModuleByPath,
  normalizePath,
} from '../../core/config/permissions';

export const ProtectedRoute = () => {
  const location = useLocation();
  const session = getSession();

  if (!session) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  const pathname = normalizePath(location.pathname);

  if (pathname === '/' || pathname === ROUTES.FORBIDDEN) {
    return <Outlet />;
  }

  const module = getModuleByPath(pathname);

  if (module && !canAccessRoute(session.rol, pathname)) {
    return (
      <Navigate
        to={ROUTES.FORBIDDEN}
        replace
        state={{ from: pathname }}
      />
    );
  }

  return <Outlet />;
};

import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { LOGIN_ROUTE, PROFILE_ROUTE } from '../utils/consts';

interface PrivateRouteProps {
  isAuth: boolean;
  allowedRoles?: string[];
  userRole?: string;
  children: ReactNode;
}

const PrivateRoute = ({ isAuth, allowedRoles, userRole, children }: PrivateRouteProps) => {
  if (!isAuth) {
    return <Navigate to={LOGIN_ROUTE} replace />;
  }
  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to={PROFILE_ROUTE} replace />;
  }
  return children;
};

export default PrivateRoute;
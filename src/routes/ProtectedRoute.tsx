/* eslint-disable react-hooks/rules-of-hooks */
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { jwtDecode } from 'jwt-decode';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/" />;
  }
  
  const decoded = jwtDecode(token);
  
  const userRole = decoded?.role;
  
  if (!allowedRoles.includes(userRole)) {
    console.log('Usuário não autorizado');
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;

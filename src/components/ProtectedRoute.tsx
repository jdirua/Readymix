import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';
import Spinner from '../components/Spinner';
import { adminIds } from '../utils/adminIds';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <Spinner />;
  }

  if (!user || !adminIds.includes(user.email!)) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;

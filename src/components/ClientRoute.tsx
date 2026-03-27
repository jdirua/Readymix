
import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';
import { Navigate, Outlet } from 'react-router-dom';
import Spinner from './Spinner';

const ClientRoute: React.FC = () => {
    const [user, loading] = useAuthState(auth);

    if (loading) {
        return <Spinner />;
    }

    return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ClientRoute;

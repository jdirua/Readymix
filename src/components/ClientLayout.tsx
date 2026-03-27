
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './client/Header';

const ClientLayout: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default ClientLayout;

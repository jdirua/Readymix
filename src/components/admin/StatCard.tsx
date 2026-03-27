
import React from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-lg flex items-center">
            {icon && <div className="mr-4">{icon}</div>}
            <div>
                <h4 className="text-gray-500 text-sm font-medium">{title}</h4>
                <p className="text-3xl font-bold">{value}</p>
            </div>
        </div>
    );
};

export default StatCard;

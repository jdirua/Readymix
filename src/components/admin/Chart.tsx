
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ChartProps {
    data: any[];
    title: string;
}

const Chart: React.FC<ChartProps> = ({ data, title }) => {
    // Assuming data is in a format suitable for the chart
    // e.g., [{ name: 'Page A', uv: 4000, pv: 2400, amt: 2400 }]

    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-4">{title}</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="pv" fill="#8884d8" />
                    <Bar dataKey="uv" fill="#82ca9d" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Chart;

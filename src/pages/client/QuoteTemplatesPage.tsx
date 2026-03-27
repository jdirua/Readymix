
import React from 'react';
import { useNavigate } from 'react-router-dom';

const templates = [
    {
        name: 'Residential Slab',
        data: { 
            projectDescription: 'Residential foundation slab', 
            concreteType: 'Standard Mix', 
            quantity: 20 
        }
    },
    {
        name: 'Commercial Foundation',
        data: { 
            projectDescription: 'Commercial building foundation', 
            concreteType: 'High-Strength Mix', 
            quantity: 100 
        }
    },
    {
        name: 'Driveway or Patio',
        data: { 
            projectDescription: 'Exterior flatwork (driveway/patio)', 
            concreteType: 'Standard Mix', 
            quantity: 10 
        }
    },
];

const QuoteTemplates: React.FC = () => {
    const navigate = useNavigate();

    const handleTemplateSelect = (templateData: any) => {
        navigate('/client/new-quote', { state: { orderData: templateData } });
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Quote from a Template</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map(template => (
                    <div key={template.name} className="bg-white shadow rounded-lg p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800">{template.name}</h3>
                            <p className="text-sm text-gray-600 mt-2">{template.data.projectDescription}</p>
                             <p className="text-sm text-gray-500 mt-2">{template.data.quantity} m³ of {template.data.concreteType}</p>
                        </div>
                        <button onClick={() => handleTemplateSelect(template.data)} className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                            Use Template
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuoteTemplates;

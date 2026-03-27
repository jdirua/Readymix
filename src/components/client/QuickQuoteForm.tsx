
import React, { useState, useEffect } from 'react';
import { type DocumentData } from 'firebase/firestore';

// Define common concrete types available for selection
const concreteTypes = [
  'Standard Mix',
  'High-Strength Mix',
  'Shotcrete / Gunite',
  'Lightweight Concrete',
  'Self-Consolidating Concrete',
  'Pervious Concrete',
  'Other (Specify in description)',
];

interface QuickQuoteFormProps {
    initialData?: DocumentData;
    onSubmit: (quoteData: any) => void;
    isSubmitting: boolean;
}

const QuickQuoteForm: React.FC<QuickQuoteFormProps> = ({ initialData, onSubmit, isSubmitting }) => {
    // Form fields state
    const [projectDescription, setProjectDescription] = useState('');
    const [concreteType, setConcreteType] = useState(concreteTypes[0]);
    const [quantity, setQuantity] = useState<number | ''>( '');
    const [deliveryDate, setDeliveryDate] = useState('');

    // Volume Calculator state
    const [length, setLength] = useState<number | ''>( '');
    const [width, setWidth] = useState<number | ''>( '');
    const [height, setHeight] = useState<number | ''>(0.15); // Default to 15cm slab height

    // Pre-fill form if initialData is provided (for re-ordering)
    useEffect(() => {
        if (initialData) {
            setProjectDescription(initialData.projectDescription || '');
            setConcreteType(initialData.concreteType || concreteTypes[0]);
            setQuantity(initialData.quantity || '');
            // deliveryDate is not pre-filled to ensure user provides a new one
        }
    }, [initialData]);

    const handleCalculateVolume = () => {
        const l = Number(length);
        const w = Number(width);
        const h = Number(height);
        if (l > 0 && w > 0 && h > 0) {
            const volume = parseFloat((l * w * h).toFixed(2));
            setQuantity(volume);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ projectDescription, concreteType, quantity, deliveryDate });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Volume Calculator Section */}
            <div className="p-4 border rounded-lg bg-gray-50">
                <h3 className="text-lg font-medium text-gray-800 mb-2">Volume Calculator (Optional)</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                     <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Length (m)</label>
                            <input type="number" value={length} onChange={e => setLength(Number(e.target.value))} className="mt-1 w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Width (m)</label>
                            <input type="number" value={width} onChange={e => setWidth(Number(e.target.value))} className="mt-1 w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Height (m)</label>
                            <input type="number" value={height} onChange={e => setHeight(Number(e.target.value))} className="mt-1 w-full p-2 border rounded" />
                        </div>
                    </div>
                    <button type="button" onClick={handleCalculateVolume} className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700">Calculate & Fill</button>
                </div>
            </div>

            {/* Quote Details Section */}
            <div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Volume (m³)</label>
                        <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="concreteType" className="block text-sm font-medium text-gray-700">Concrete Type</label>
                        <select id="concreteType" value={concreteType} onChange={e => setConcreteType(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm">
                            {concreteTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700">Project Description</label>
                        <textarea id="projectDescription" value={projectDescription} onChange={e => setProjectDescription(e.target.value)} required rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"></textarea>
                    </div>
                     <div>
                        <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700">Requested Delivery Date</label>
                        <input type="date" id="deliveryDate" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                 </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-5">
                <button type="submit" disabled={isSubmitting} className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg disabled:opacity-50">
                    {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                </button>
            </div>
        </form>
    );
};

export default QuickQuoteForm;

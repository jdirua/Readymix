
import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import { useNavigate, useLocation } from 'react-router-dom';
import { createQuote } from '../../services/clientService';
import QuickQuoteForm from '../../components/client/QuickQuoteForm';

const QuickQuotePage: React.FC = () => {
    const [user] = useAuthState(auth);
    const navigate = useNavigate();
    const location = useLocation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const initialData = location.state?.orderData;

    const handleQuoteSubmit = async (quoteData: any) => {
        if (!user) return;
        setIsSubmitting(true);
        try {
            const quotePayload = {
                ...quoteData,
                userId: user.uid, // Add userId to the quote data
                createdAt: new Date(),
                status: 'Submitted'
            };
            await createQuote(quotePayload);
            setSubmitSuccess(true);
            setTimeout(() => {
                navigate('/client/orders');
            }, 2000);
        } catch (error) {
            console.error("Error submitting quote: ", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                {initialData ? 'Re-order Based on a Previous Quote' : 'Request a New Quote'}
            </h1>
            
            {submitSuccess ? (
                <div className="p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg" role="alert">
                    Quote submitted successfully! Redirecting to your order history...
                </div>
            ) : (
                <div className="bg-white shadow rounded-lg p-6">
                    <QuickQuoteForm 
                        onSubmit={handleQuoteSubmit} 
                        isSubmitting={isSubmitting} 
                        initialData={initialData} 
                    />
                </div>
            )}
        </div>
    );
};

export default QuickQuotePage;

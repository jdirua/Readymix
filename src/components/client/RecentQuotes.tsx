
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { Link } from 'react-router-dom';

interface QuoteRequest {
    id: string;
    service: string;
    date: string;
    status: string;
}

interface RecentQuotesProps {
    userId: string;
}

const RecentQuotes: React.FC<RecentQuotesProps> = ({ userId }) => {
    const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;

        const quotesRef = collection(db, 'quote_requests');
        const q = query(quotesRef, where('userId', '==', userId), orderBy('date', 'desc'), limit(5));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const quotesData: QuoteRequest[] = [];
            querySnapshot.forEach((doc) => {
                quotesData.push({ id: doc.id, ...doc.data() } as QuoteRequest);
            });
            setQuotes(quotesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [userId]);

    if (loading) {
        return <p>Loading recent quotes...</p>;
    }

    if (quotes.length === 0) {
        return <p>You have no recent quote requests.</p>;
    }

    return (
        <div className="bg-white shadow rounded-lg p-4">
            <ul className="divide-y divide-gray-200">
                {quotes.map(quote => (
                    <li key={quote.id} className="py-4 flex justify-between items-center">
                        <div>
                            <p className="text-lg font-semibold">{quote.service}</p>
                            <p className="text-sm text-gray-500">{new Date(quote.date).toLocaleDateString()}</p>
                        </div>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            quote.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            quote.status === 'Approved' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                        }`}>
                            {quote.status}
                        </span>
                    </li>
                ))}
            </ul>
            <div className="text-right mt-4">
                <Link to="/client/quotes" className="text-blue-500 hover:underline">View all quotes</Link>
            </div>
        </div>
    );
};

export default RecentQuotes;

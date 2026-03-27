
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import { getOrderMessages, sendMessage } from '../../services/messagingService';
import type { Message } from '../../services/messagingService';

interface MessageThreadProps {
    orderId: string;
    salesRepId: string; // ID of the assigned sales representative
}

const MessageThread: React.FC<MessageThreadProps> = ({ orderId, salesRepId }) => {
    const [user] = useAuthState(auth);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (orderId) {
            getOrderMessages(orderId)
                .then(setMessages)
                .finally(() => setLoading(false));
        }
    }, [orderId]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;

        setIsSending(true);
        try {
            const sentMessage = await sendMessage(orderId, user.uid, salesRepId, newMessage);
            setMessages(prev => [...prev, sentMessage]);
            setNewMessage('');
        } catch (error) {
            console.error("Error sending message: ", error);
        } finally {
            setIsSending(false);
        }
    };
    
    const handleFileUpload = () => {
        // Placeholder for file upload logic
        alert('File upload functionality to be implemented.');
    };

    if (loading) return <p>Loading messages...</p>;

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Direct Message with Sales Rep</h3>
            <div className="h-64 overflow-y-auto mb-4 p-3 bg-gray-50 rounded-lg">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex items-end gap-2 mb-3 ${msg.senderId === user?.uid ? 'justify-end' : 'justify-start'}`}>
                         <div className={`px-4 py-2 rounded-lg max-w-xs lg:max-w-md ${msg.senderId === user?.uid ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            <p className="text-sm">{msg.text}</p>
                         </div>
                    </div>
                ))}
                 {messages.length === 0 && <p className='text-center text-gray-500'>No messages yet. Start the conversation!</p>}
            </div>
            <form onSubmit={handleSendMessage}>
                <div className="flex items-center">
                    <input 
                        type="text" 
                        value={newMessage}
                        onChange={e => setNewMessage(e.target.value)}
                        className="flex-grow p-2 border rounded-l-md focus:ring focus:ring-blue-300" 
                        placeholder="Type your message..." />
                     <button type="button" onClick={handleFileUpload} className="p-2 border-t border-b text-gray-600 hover:bg-gray-100">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                    </button>
                    <button type="submit" disabled={isSending} className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600 disabled:bg-blue-300">
                        {isSending ? 'Sending...' : 'Send'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MessageThread;

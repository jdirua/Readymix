
export interface Message {
    id: string;
    orderId: string;
    senderId: string;
    receiverId: string;
    text: string;
    createdAt: any; // Or a more specific Timestamp type
    attachments?: string[]; // URLs to attached files
}

// Fetch messages for a specific order
export const getOrderMessages = async (orderId: string): Promise<Message[]> => {
    console.log(`Fetching messages for orderId: ${orderId}`);
    const staticMessages: Message[] = [
        { id: 'msg1', orderId, senderId: 'sales_rep_1', receiverId: 'client_1', text: 'Hello, I am your assigned sales rep. How can I help you today?', createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        { id: 'msg2', orderId, senderId: 'client_1', receiverId: 'sales_rep_1', text: 'Hi, I have a question about my recent order.', createdAt: new Date() },
    ];
    return staticMessages;
};

// Send a new message
export const sendMessage = async (orderId: string, senderId: string, receiverId: string, text: string, attachments?: string[]): Promise<Message> => {
    console.log(`Sending message for orderId: ${orderId}`);
    const newMessage: Message = {
        id: `msg${Date.now()}`,
        orderId,
        senderId,
        receiverId,
        text,
        createdAt: new Date(),
        attachments
    };
    // In a real app, you would add this to Firestore
    // await addDoc(collection(db, 'messages'), { ...newMessage, createdAt: serverTimestamp() });
    return newMessage;
};

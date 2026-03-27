
import { collection, getDocs, query, where, doc, getDoc, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

// Define the Order type
export interface Order {
    id: string;
    status: string;
    createdAt: any; // Using 'any' for simplicity, consider a more specific type like firebase.firestore.Timestamp
    // Add other order properties as needed
}

// A placeholder function to simulate fetching orders for a user
export const getUserOrders = async (userId: string): Promise<Order[]> => {
    console.log(`Fetching orders for userId: ${userId}`);
    
    const staticOrders: Order[] = [
        {
            id: 'B3D5E6',
            status: 'Completed',
            createdAt: { toDate: () => new Date('2023-10-26T10:00:00Z') },
        },
        {
            id: 'A1B2C3',
            status: 'In Progress',
            createdAt: { toDate: () => new Date('2023-10-25T14:30:00Z') },
        },
    ];

    try {
        const ordersRef = collection(db, 'orders');
        const q = query(ordersRef, where('userId', '==', userId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const firestoreOrders = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
            })) as Order[];
            return firestoreOrders;
        }
    } catch (error) {
        console.error("Error fetching orders from Firestore: ", error);
    }
    return staticOrders; // Fallback to static data
};

// Placeholder for getting a single order
export const getOrderById = async (orderId: string): Promise<Order | null> => {
    console.log(`Fetching order for orderId: ${orderId}`);
    try {
        const orderRef = doc(db, 'orders', orderId);
        const docSnap = await getDoc(orderRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Order;
        }
    } catch (error) {
        console.error("Error fetching order by ID: ", error);
    }
    return null;
};

// Placeholder for creating a new quote
export const createQuote = async (quoteData: any): Promise<string> => {
    console.log('Creating a new quote with data:', quoteData);
    try {
        const docRef = await addDoc(collection(db, 'quotes'), quoteData);
        return docRef.id;
    } catch (error) {
        console.error("Error creating quote: ", error);
        throw error;
    }
};

// Placeholder for updating a user profile
export const updateUserProfile = async (userId: string, profileData: any): Promise<void> => {
    console.log(`Updating profile for userId: ${userId} with data:`, profileData);
    // In a real app, you would update the user document in Firestore
    // For example: await setDoc(doc(db, "users", userId), profileData, { merge: true });
    return Promise.resolve();
};

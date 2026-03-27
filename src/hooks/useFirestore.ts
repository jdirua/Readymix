import { useState, useEffect } from 'react';
import { db, COLLECTIONS } from '../firebase';
import { collection, getDocs, doc, getDoc, addDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import type { ContactFormData, QuoteRequestData } from '../types';

export const useCollection = <T,>(collectionName: string) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, collectionName));
        const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
        setData(docs);
      } catch (err) {
        setError(err as Error);
      }
      setLoading(false);
    };

    fetchData();
  }, [collectionName]);

  return { data, loading, error };
};

export const useDocument = <T,>(collectionName: string, docId: string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() } as T);
        }
      } catch (err) {
        setError(err as Error);
      }
      setLoading(false);
    };

    fetchData();
  }, [collectionName, docId]);

  return { data, loading, error };
};

export const submitContactForm = async (formData: ContactFormData) => {
  try {
    await addDoc(collection(db, COLLECTIONS.CONTACT_SUBMISSIONS), formData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const submitQuoteRequest = async (formData: QuoteRequestData) => {
  try {
    await addDoc(collection(db, COLLECTIONS.QUOTE_REQUESTS), formData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const useFirestore = () => {
  const deleteDocument = async (collectionName: string, docId: string): Promise<void> => {
    await deleteDoc(doc(db, collectionName, docId));
  };

  const moveDocument = async (fromCollection: string, toCollection: string, docId: string): Promise<void> => {
    const fromRef = doc(db, fromCollection, docId);
    const toRef = doc(db, toCollection, docId);

    const docSnap = await getDoc(fromRef);
    if (docSnap.exists()) {
      const batch = writeBatch(db);
      batch.set(toRef, docSnap.data());
      batch.delete(fromRef);
      await batch.commit();
    } else {
      console.error(`Document with ID ${docId} not found in ${fromCollection}.`);
    }
  };

  return { deleteDocument, moveDocument };
};

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

type FormState = {
  loading: boolean;
  error: string | null;
  success: string | null;
};

export const useForm = <T extends Record<string, any>>(
  initialState: T,
  collectionName: string
) => {
  const [formData, setFormData] = useState<T>(initialState);
  const [formState, setFormState] = useState<FormState>({ loading: false, error: null, success: null });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ loading: true, error: null, success: null });

    try {
      await addDoc(collection(db, collectionName), { 
        ...formData, 
        timestamp: serverTimestamp()
      });
      setFormState({ loading: false, error: null, success: 'Thank you for your message! We will get back to you shortly.' });
      setFormData(initialState); // Reset form
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormState({ loading: false, error: 'Sorry, there was an error submitting your form. Please try again.', success: null });
    }
  };

  return { formData, formState, handleInputChange, handleSubmit };
};

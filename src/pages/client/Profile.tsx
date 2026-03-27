
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import Spinner from '../../components/Spinner';

interface UserProfile {
    displayName: string;
    email: string;
    phoneNumber: string;
}

const Profile: React.FC = () => {
    const [user, loading] = useAuthState(auth);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (!user) return;

        const fetchProfile = async () => {
            const userDoc = doc(db, 'users', user.uid);
            const docSnap = await getDoc(userDoc);
            if (docSnap.exists()) {
                setProfile(docSnap.data() as UserProfile);
            } else {
                // If no profile exists, create a default one
                setProfile({ 
                    displayName: user.displayName || '', 
                    email: user.email || '', 
                    phoneNumber: user.phoneNumber || '' 
                });
            }
        };

        fetchProfile();
    }, [user]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !profile) return;

        const userDoc = doc(db, 'users', user.uid);
        await updateDoc(userDoc, { ...profile });
        setIsEditing(false);
        alert('Profile updated successfully!');
    };

    if (loading || !profile) {
        return <Spinner />;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Your Profile</h1>
            <div className="bg-white shadow rounded-lg p-6">
                {isEditing ? (
                    <form onSubmit={handleUpdate}>
                        <div className="mb-4">
                            <label className="block text-gray-700">Name</label>
                            <input 
                                type="text" 
                                value={profile.displayName}
                                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                                className="w-full px-3 py-2 border rounded"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700">Email</label>
                            <input type="email" value={profile.email} disabled className="w-full px-3 py-2 border rounded bg-gray-100" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700">Phone</label>
                            <input 
                                type="text" 
                                value={profile.phoneNumber}
                                onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })}
                                className="w-full px-3 py-2 border rounded"
                            />
                        </div>
                        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
                        <button onClick={() => setIsEditing(false)} className="ml-2 px-4 py-2 rounded">Cancel</button>
                    </form>
                ) : (
                    <div>
                        <p><strong>Name:</strong> {profile.displayName}</p>
                        <p><strong>Email:</strong> {profile.email}</p>
                        <p><strong>Phone:</strong> {profile.phoneNumber}</p>
                        <button onClick={() => setIsEditing(true)} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Edit Profile</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;

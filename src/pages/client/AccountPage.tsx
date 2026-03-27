
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../../firebase';
import { doc, getDoc } from 'firebase/firestore';
import ProfileForm from '../../components/client/ProfileForm';
import ChangePasswordForm from '../../components/client/ChangePasswordForm';
import Spinner from '../../components/Spinner';
import { type DocumentData } from 'firebase/firestore';

const AccountPage: React.FC = () => {
    const [user, loading] = useAuthState(auth);
    const [userData, setUserData] = useState<DocumentData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            if (user) {
                const userDocRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(userDocRef);
                if (docSnap.exists()) {
                    setUserData({email: user.email, ...docSnap.data()});
                }
                setIsLoading(false);
            }
        };

        if (!loading) {
            fetchUserData();
        }
    }, [user, loading]);

    if (loading || isLoading) {
        return <Spinner />;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Account</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-xl font-bold mb-4">Profile Information</h2>
                        {userData && <ProfileForm userData={userData} userId={user!.uid} />}
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="bg-white shadow rounded-lg p-6">
                         <h2 className="text-xl font-bold mb-4">Security</h2>
                        <ChangePasswordForm />
                    </div>
                     <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-xl font-bold mb-4">Login Activity</h2>
                        <p className="text-sm text-gray-500">Login activity log coming soon.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;

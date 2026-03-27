
import React, { useState } from 'react';
import { updateUserProfile } from '../../services/clientService';
import { type DocumentData } from 'firebase/firestore';

interface ProfileFormProps {
    userData: DocumentData;
    userId: string;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ userData, userId }) => {
    const [displayName, setDisplayName] = useState(userData.displayName || '');
    const [companyName, setCompanyName] = useState(userData.companyName || '');
    const [phone, setPhone] = useState(userData.phone || '');
    const [address, setAddress] = useState(userData.address || '');
    const [billingAddress, setBillingAddress] = useState(userData.billingAddress || '');
    const [deliveryPreferences, setDeliveryPreferences] = useState(userData.deliveryPreferences || '');
    const [notificationPreferences, setNotificationPreferences] = useState(userData.notificationPreferences || { emailAlerts: true });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await updateUserProfile(userId, { 
                displayName, 
                companyName, 
                phone, 
                address, 
                billingAddress, 
                deliveryPreferences, 
                notificationPreferences 
            });
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 3000);
        } catch (error) {
            console.error("Error updating profile: ", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Information */}
            <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">Contact Information</h3>
                <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                    <div>
                        <label htmlFor="displayName" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="displayName" value={displayName} onChange={e => setDisplayName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="text" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
                 <div className="mt-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" value={userData.email} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>

            {/* Company Details */}
            <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">Company Details</h3>
                <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                    <div>
                        <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                        <input type="text" id="companyName" value={companyName} onChange={e => setCompanyName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                        <input type="text" id="address" value={address} onChange={e => setAddress(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="billingAddress" className="block text-sm font-medium text-gray-700">Billing Address</label>
                        <textarea id="billingAddress" value={billingAddress} onChange={e => setBillingAddress(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"></textarea>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="deliveryPreferences" className="block text-sm font-medium text-gray-700">Delivery Preferences</label>
                        <textarea id="deliveryPreferences" value={deliveryPreferences} onChange={e => setDeliveryPreferences(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"></textarea>
                    </div>
                </div>
            </div>
            
            {/* Notifications */}
            <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">Notifications</h3>
                 <div className="mt-4 space-y-4">
                    <div className="flex items-start">
                        <div className="flex items-center h-5">
                            <input id="emailAlerts" name="emailAlerts" type="checkbox" checked={notificationPreferences.emailAlerts} onChange={e => setNotificationPreferences({ ...notificationPreferences, emailAlerts: e.target.checked })} className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="emailAlerts" className="font-medium text-gray-700">Email Alerts</label>
                            <p className="text-gray-500">Get notified by email about order status changes.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-5">
                 <button type="button" className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50">
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
                {isSuccess && <span className="text-green-600">Profile updated successfully!</span>}
            </div>
        </form>
    );
};

export default ProfileForm;

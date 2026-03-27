
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import { getUserNotifications } from '../../services/notificationService';
import type { Notification } from '../../services/notificationService';

const NotificationBell: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [user] = useAuthState(auth);

    useEffect(() => {
        if (user) {
            getUserNotifications(user.uid)
                .then(userNotifications => {
                    setNotifications(userNotifications);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching notifications: ", error);
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, [user]);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="relative z-10 block p-2 text-gray-700 bg-white border border-transparent rounded-md focus:border-blue-500 focus:ring-opacity-40 focus:ring-blue-300 focus:ring focus:outline-none">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.93 6 11V16L4 18H20L18 16Z" fill="currentColor"/>
                </svg>
                {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 z-20 w-80 mt-2 overflow-hidden bg-white rounded-md shadow-lg">
                    <div className="py-2">
                        {loading ? (
                            <div className="px-4 py-3 text-sm text-gray-600">Loading...</div>
                        ) : notifications.length === 0 ? (
                           <div className="px-4 py-3 text-sm text-gray-600">You have no new notifications.</div>
                        ) : (
                            notifications.map(notification => (
                                <a href="#" key={notification.id} className={`flex items-center px-4 py-3 border-b hover:bg-gray-100 ${notification.read ? '' : 'font-bold'}`}>
                                    <p className="text-sm text-gray-600">{notification.text}</p>
                                </a>
                            ))
                        )}
                    </div>
                    <a href="#" className="block py-2 font-bold text-center text-white bg-gray-800">See all notifications</a>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;

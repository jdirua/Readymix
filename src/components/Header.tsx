
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import NotificationBell from './client/NotificationBell';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
    const [user] = useAuthState(auth);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleSignOut = async () => {
        await signOut(auth);
    };

    return (
        <header className="bg-white shadow-md">
            <nav className="container mx-auto px-6 py-3">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold text-gray-800">Concrete Co.</Link>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center">
                        {user && (
                            <>
                                <NotificationBell />
                                <div className="ml-4">
                                    <span className="text-gray-800 text-sm">{user.email}</span>
                                    <button onClick={handleSignOut} className="ml-4 text-sm text-blue-600 hover:text-blue-800">Sign Out</button>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        {user && (
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? "Close menu" : "Open menu"}>
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && user && (
                    <div className="md:hidden mt-3">
                        <div className="flex flex-col items-start space-y-3">
                            <div className="w-full">
                                <NotificationBell />
                            </div>
                            <div>
                                <span className="text-gray-800 text-sm block mb-2">{user.email}</span>
                                <button onClick={handleSignOut} className="text-sm text-blue-600 hover:text-blue-800">Sign Out</button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;

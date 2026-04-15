import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Car, User, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="bg-vintage-black border-b border-vintage-gray py-4 px-6 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2">
                    <Car className="text-primary-500 w-8 h-8" />
                    <span className="text-2xl font-serif font-bold tracking-tighter text-white">
                        CLASSIC<span className="text-primary-500">GARAGE</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
                    <Link to="/" className="text-gray-300 hover:text-primary-500 transition-colors">HOME</Link>
                    <Link to="/garage" className="text-gray-300 hover:text-primary-500 transition-colors">GARAGE</Link>
                    
                    {user ? (
                        <div className="flex items-center space-x-6">
                            {user.isAdmin && (
                                <Link to="/admin" className="flex items-center text-primary-500 hover:text-primary-400 transition-colors">
                                    <LayoutDashboard size={18} className="mr-1" />
                                    DASHBOARD
                                </Link>
                            )}
                            <div className="flex items-center space-x-2 text-gray-300">
                                <User size={18} />
                                <span>{user.name.toUpperCase()}</span>
                            </div>
                            <button 
                                onClick={logout}
                                className="flex items-center text-red-500 hover:text-red-400 transition-colors"
                            >
                                <LogOut size={18} className="mr-1" />
                                LOGOUT
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-vintage">LOGIN</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

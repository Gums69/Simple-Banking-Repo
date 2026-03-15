import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    const authLinks = (
        <div className="flex items-center space-x-4">
            <span className="text-gray-300 hidden md:block">Welcome, {user && user.name}</span>
            {user && user.role === 'admin' && (
                <Link
                    to="/admin"
                    className="text-white hover:text-blue-400 font-medium transition duration-300"
                >
                    Admin
                </Link>
            )}
            <Link
                to="/dashboard"
                className="text-white hover:text-blue-400 font-medium transition duration-300"
            >
                Dashboard
            </Link>
            <button
                onClick={onLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition duration-300 shadow-md"
            >
                Logout
            </button>
        </div>
    );

    const guestLinks = null;

    return (
        <nav className="bg-gray-900 border-b border-gray-800 p-4 sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    NovaBank
                </Link>
                {isAuthenticated ? authLinks : guestLinks}
            </div>
        </nav>
    );
};

export default Navbar;

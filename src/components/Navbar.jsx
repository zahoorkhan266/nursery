import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, Menu, X, ShoppingBag, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsOpen(false);
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Plants', path: '/plants' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                            <Leaf className="h-8 w-8 text-[var(--color-primary)]" />
                            <span className="font-bold text-xl text-gray-800 tracking-tight">GreenHaven</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-gray-600 hover:text-[var(--color-primary)] px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-[var(--color-primary)] font-semibold' : ''
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
                            {isAuthenticated ? (
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-[var(--color-primary)] font-bold">
                                            {user.name ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                                        </div>
                                        <span className="text-sm font-medium hidden lg:block">{user.name || user.email.split('@')[0]}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-gray-500 hover:text-gray-700"
                                        title="Sign Out"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link to="/login" className="text-gray-600 hover:text-[var(--color-primary)] font-medium text-sm">
                                        Sign In
                                    </Link>
                                    <Link to="/signup" className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-green-700 transition-colors">
                                        Sign Up
                                    </Link>
                                </div>
                            )}

                            <Link to="/cart" className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
                                <ShoppingBag className="h-5 w-5" />
                                {cartCount > 0 && (
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[var(--color-primary)] rounded-full">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <Link to="/cart" className="relative p-2 mr-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
                            <ShoppingBag className="h-5 w-5" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[var(--color-primary)] rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-[var(--color-primary)] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--color-primary)]"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[var(--color-primary)] hover:bg-gray-50"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="border-t border-gray-100 my-2 pt-2">
                            {isAuthenticated ? (
                                <>
                                    <div className="px-3 py-2 flex items-center gap-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-[var(--color-primary)] font-bold">
                                            {user.name ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                                        </div>
                                        <span className="font-medium text-gray-900">{user.name || user.email}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <div className="space-y-2 px-3">
                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full text-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full text-center px-4 py-2 bg-[var(--color-primary)] text-white rounded-md font-medium hover:bg-green-700"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

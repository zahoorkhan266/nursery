import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

                    {/* Brand & Mission */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">GreenHaven</h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Bringing nature into your home with sustainably grown plants.
                            We believe in the power of plants to transform spaces and lives.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-[var(--color-secondary)]">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/plants" className="hover:text-white transition-colors">Shop Plants</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-[var(--color-secondary)]">Contact Us</h4>
                        <div className="space-y-3 text-sm text-gray-400">
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-[var(--color-primary)]" />
                                <span>123 Botanical Lane, Green City, GC 40404</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-[var(--color-primary)]" />
                                <span>(555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-[var(--color-primary)]" />
                                <span>hello@greenhaven.com</span>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} GreenHaven Nursery. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

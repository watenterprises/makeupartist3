import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-blush via-white to-secondary/30 border-t border-gold/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h3 className="font-serif text-3xl font-bold bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent mb-4">
                            MakeupByJane
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-xs mx-auto md:mx-0 leading-relaxed">
                            Enhancing your natural beauty for weddings, special events, and photoshoots.
                        </p>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="#" className="bg-gradient-to-br from-primary to-gold text-white p-3 rounded-full hover:shadow-lg hover:scale-110 transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="bg-gradient-to-br from-primary to-gold text-white p-3 rounded-full hover:shadow-lg hover:scale-110 transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center md:text-left">
                        <h4 className="font-serif text-xl font-semibold text-dark mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/portfolio" className="text-gray-600 hover:text-gold transition-colors inline-flex items-center group">
                                <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                Portfolio
                            </Link></li>
                            <li><Link to="/services" className="text-gray-600 hover:text-gold transition-colors inline-flex items-center group">
                                <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                Services & Pricing
                            </Link></li>
                            <li><Link to="/booking" className="text-gray-600 hover:text-gold transition-colors inline-flex items-center group">
                                <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                Book Now
                            </Link></li>
                            <li><Link to="/contact" className="text-gray-600 hover:text-gold transition-colors inline-flex items-center group">
                                <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                Contact Me
                            </Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="text-center md:text-left">
                        <h4 className="font-serif text-xl font-semibold text-dark mb-6">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center justify-center md:justify-start text-gray-600 group">
                                <div className="bg-blush p-2 rounded-full mr-3 group-hover:bg-gold/20 transition-colors">
                                    <Mail size={18} className="text-gold" />
                                </div>
                                <span>hello@makeupbyjane.com</span>
                            </li>
                            <li className="flex items-center justify-center md:justify-start text-gray-600 group">
                                <div className="bg-blush p-2 rounded-full mr-3 group-hover:bg-gold/20 transition-colors">
                                    <Phone size={18} className="text-gold" />
                                </div>
                                <span>(555) 123-4567</span>
                            </li>
                            <li className="flex items-center justify-center md:justify-start text-gray-600 group">
                                <div className="bg-blush p-2 rounded-full mr-3 group-hover:bg-gold/20 transition-colors">
                                    <MapPin size={18} className="text-gold" />
                                </div>
                                <span>New York, NY</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gold/10 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} MakeupByJane. All rights reserved. Crafted with love.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

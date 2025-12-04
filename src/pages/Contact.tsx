import Section from '../components/Section';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="pt-20">
            <SEO
                title="Contact Me"
                description="Get in touch with Jane for your makeup needs. Available for travel worldwide."
            />
            <div className="bg-gradient-to-br from-blush via-light to-secondary/30 py-24 text-center relative overflow-hidden">
                <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/10 rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
                <div className="relative z-10">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1 mb-4 text-xs font-medium tracking-widest text-gold uppercase border border-gold/30 rounded-full bg-white/50"
                    >
                        Let's Talk
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-6xl font-bold text-dark mb-4"
                    >
                        Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto px-4 text-lg"
                    >
                        Have questions? I'd love to hear from you.
                    </motion.p>
                </div>
            </div>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-serif text-3xl font-bold text-dark mb-8">Contact Information</h2>
                        <div className="space-y-6">
                            <div className="flex items-start group">
                                <div className="bg-gradient-to-br from-blush to-secondary p-4 rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                                    <Mail className="text-gold" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-dark mb-1">Email</h3>
                                    <p className="text-gray-600">hello@makeupbyjane.com</p>
                                </div>
                            </div>

                            <div className="flex items-start group">
                                <div className="bg-gradient-to-br from-blush to-secondary p-4 rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                                    <Phone className="text-gold" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-dark mb-1">Phone</h3>
                                    <p className="text-gray-600">(555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start group">
                                <div className="bg-gradient-to-br from-blush to-secondary p-4 rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                                    <MapPin className="text-gold" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-dark mb-1">Location</h3>
                                    <p className="text-gray-600">New York, NY<br />Available for travel worldwide</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h2 className="font-serif text-3xl font-bold text-dark mb-6">Follow Me</h2>
                            <div className="flex space-x-4">
                                <a href="#" className="bg-gradient-to-br from-primary to-gold text-white p-4 rounded-2xl hover:shadow-xl hover:scale-110 transition-all duration-300">
                                    <Instagram size={24} />
                                </a>
                                <a href="#" className="bg-gradient-to-br from-primary to-gold text-white p-4 rounded-2xl hover:shadow-xl hover:scale-110 transition-all duration-300">
                                    <Facebook size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="h-full min-h-[400px] bg-gray-100 rounded-3xl overflow-hidden relative shadow-2xl"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Makeup Brushes"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </motion.div>
                </div>
            </Section>
        </div>
    );
};

export default Contact;

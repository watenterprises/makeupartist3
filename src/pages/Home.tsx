import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import Testimonials from '../components/Testimonials';
import InstagramFeed from '../components/InstagramFeed';

import SEO from '../components/SEO';

const Home: React.FC = () => {
    return (
        <>
            <SEO
                title="Professional Makeup Artist"
                description="Jane is a professional makeup artist specializing in bridal, editorial, and special occasion makeup. Book your appointment today."
                keywords="makeup artist, bridal makeup, wedding makeup, editorial makeup, beauty"
            />
            {/* Hero Section */}
            <div className="relative min-h-screen flex items-center bg-gradient-to-r from-blush via-light to-secondary/30 overflow-hidden pt-16">
                {/* Background Elements */}
                <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full mix-blend-overlay filter blur-3xl opacity-50"></div>

                {/* Floating Micro-elements */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 right-[45%] w-4 h-4 bg-gold/20 rounded-full blur-sm"
                ></motion.div>
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/3 left-[10%] w-6 h-6 bg-primary/10 rounded-full blur-md"
                ></motion.div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-left z-10 order-2 lg:order-1">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="inline-block px-4 py-1 mb-6 text-sm font-medium tracking-widest text-gold uppercase border border-gold/30 rounded-full bg-white/50 backdrop-blur-sm"
                            >
                                Professional Artistry
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="font-serif text-5xl md:text-7xl font-bold text-dark mb-6 leading-tight"
                            >
                                Enhancing Your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Natural Beauty</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg font-sans leading-relaxed"
                            >
                                Professional Makeup Artistry for Brides, Parties, Photoshoots & All Special Moments.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="flex flex-col sm:flex-row gap-4"
                            >
                                <Button
                                    to="/booking"
                                    size="lg"
                                    className="bg-blush hover:bg-primary hover:text-white text-dark border border-gold/20 shadow-lg shadow-blush/50 rounded-full px-8"
                                >
                                    Book Your Appointment
                                </Button>
                                <Button
                                    to="/portfolio"
                                    variant="outline"
                                    size="lg"
                                    className="border-gold text-gold hover:bg-gold hover:text-white rounded-full px-8"
                                >
                                    View Portfolio
                                </Button>
                            </motion.div>
                        </div>

                        {/* Right Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative order-1 lg:order-2 h-[500px] lg:h-[700px] w-full"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 to-transparent rounded-[2rem] transform rotate-3 scale-95 z-0"></div>
                            <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 z-10">
                                <img
                                    src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                    alt="Elegant Makeup Model"
                                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-40"></div>
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
                            >
                                <div className="bg-blush p-2 rounded-full">
                                    <div className="w-3 h-3 bg-gold rounded-full"></div>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Experience</p>
                                    <p className="text-lg font-serif font-bold text-dark">10+ Years</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Introduction Section */}
            <Section background="white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 md:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-block px-4 py-1 mb-4 text-xs font-medium tracking-widest text-gold uppercase border border-gold/30 rounded-full bg-blush/50">
                                About Me
                            </span>
                            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-6">
                                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Jane</span>
                            </h2>
                            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                                With over 10 years of experience in the beauty industry, I specialize in creating timeless, elegant looks that highlight your best features. My philosophy is that makeup should not mask who you are, but rather celebrate your unique beauty.
                            </p>
                            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                                Whether you're a bride-to-be, attending a red carpet event, or looking for a professional photoshoot makeover, I bring passion, precision, and premium products to every appointment.
                            </p>
                            <Button to="/about" variant="outline" className="border-gold text-gold hover:bg-gold hover:text-white">More About Me</Button>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative order-1 md:order-2"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-[2rem] transform -rotate-3 scale-95 z-0"></div>
                        <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 z-10">
                            <img
                                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=987&q=80"
                                alt="Makeup Artist Portrait"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Testimonials Section */}
            <Section background="light">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-1 mb-4 text-xs font-medium tracking-widest text-gold uppercase border border-gold/30 rounded-full bg-white/50">
                        Testimonials
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">
                        Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Love</span>
                    </h2>
                    <p className="text-gray-600 text-lg">Kind words from beautiful people.</p>
                </motion.div>
                <Testimonials />
            </Section>

            {/* Instagram Feed Section */}
            <Section className="bg-gradient-to-br from-white via-blush/30 to-secondary/20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <InstagramFeed />
                </motion.div>
            </Section>
        </>
    );
};

export default Home;

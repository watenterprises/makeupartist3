import { useState } from 'react';
import Section from '../components/Section';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const categories = ['All', 'Bridal', 'Editorial', 'Special Occasion', 'Natural'];

const portfolioItems = [
    {
        id: 1,
        category: 'Bridal',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Summer Wedding',
    },
    {
        id: 2,
        category: 'Editorial',
        image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Fashion Week',
    },
    {
        id: 3,
        category: 'Special Occasion',
        image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Gala Night',
    },
    {
        id: 4,
        category: 'Natural',
        image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Daytime Glow',
    },
    {
        id: 5,
        category: 'Bridal',
        image: 'https://images.unsplash.com/photo-1457972851104-4fd469440bf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Spring Bride',
    },
    {
        id: 6,
        category: 'Editorial',
        image: 'https://images.unsplash.com/photo-1503236823255-943565d6191b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Vogue Shoot',
    },
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredItems = activeCategory === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeCategory);

    return (
        <div className="pt-20">
            <SEO
                title="Portfolio"
                description="View our portfolio of bridal, editorial, and special occasion makeup."
                keywords="makeup portfolio, bridal makeup photos, editorial makeup gallery"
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
                        My Work
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-6xl font-bold text-dark mb-4"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Portfolio</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto px-4 text-lg"
                    >
                        A collection of my favorite looks, ranging from soft and romantic bridal makeup to bold and creative editorial styles.
                    </motion.p>
                </div>
            </div>

            <Section>
                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? 'bg-gradient-to-r from-primary to-gold text-white shadow-lg shadow-gold/30'
                                    : 'bg-white text-gray-600 hover:bg-blush border border-gold/20'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={item.id}
                                className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end pb-8 text-white">
                                    <h3 className="font-serif text-2xl font-bold mb-2">{item.title}</h3>
                                    <span className="text-sm uppercase tracking-wider px-4 py-1 border border-white/50 rounded-full">{item.category}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </Section>
        </div>
    );
};

export default Portfolio;

import Section from '../components/Section';
import Button from '../components/Button';
import { Check } from 'lucide-react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

const services = [
    {
        title: 'Bridal Makeup',
        price: '$250',
        description: 'The perfect look for your special day. Includes a trial session to ensure everything is exactly how you want it.',
        features: [
            '90-minute trial session',
            'Day-of application (60-90 mins)',
            'Premium false lashes included',
            'Touch-up kit (lipstick sample, powder)',
            'Skin prep & priming',
        ],
        popular: true,
    },
    {
        title: 'Special Occasion',
        price: '$150',
        description: 'Look your best for proms, galas, parties, or any event where you want to shine.',
        features: [
            '60-minute application',
            'False lashes included',
            'Long-wearing products',
            'Contouring & highlighting',
            'Setting spray for all-night wear',
        ],
        popular: false,
    },
    {
        title: 'Editorial / Photoshoot',
        price: '$120/hr',
        description: 'Professional makeup for photography, ensuring you look flawless under studio lights.',
        features: [
            'High-definition makeup',
            'Creative direction collaboration',
            'On-set touch-ups available',
            'Multiple look changes (optional)',
            'Male grooming available',
        ],
        popular: false,
    },
];

const Services = () => {
    return (
        <div className="pt-20">
            <SEO
                title="Services & Pricing"
                description="Professional makeup services and pricing for weddings, events, and photoshoots."
                keywords="makeup prices, bridal makeup cost, makeup artist rates"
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
                        Investment
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-6xl font-bold text-dark mb-4"
                    >
                        Services & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Pricing</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto px-4 text-lg"
                    >
                        Transparent pricing for professional makeup services. Custom packages available for large groups or destination weddings.
                    </motion.p>
                </div>
            </div>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative rounded-3xl p-8 border-2 transition-all duration-300 ${service.popular
                                    ? 'border-gold bg-gradient-to-br from-blush to-white shadow-2xl shadow-gold/20 scale-105 z-10'
                                    : 'border-gold/20 bg-white hover:shadow-xl hover:border-gold/40'
                                }`}
                        >
                            {service.popular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-gold text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="font-serif text-3xl font-bold text-dark mb-2">{service.title}</h3>
                            <div className="text-5xl font-bold bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent mb-4">{service.price}</div>
                            <p className="text-gray-600 mb-8 text-sm leading-relaxed">{service.description}</p>

                            <ul className="space-y-4 mb-10">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-sm text-gray-600">
                                        <div className="bg-blush p-1 rounded-full mr-3 mt-0.5">
                                            <Check size={14} className="text-gold" />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                to="/booking"
                                variant={service.popular ? 'primary' : 'outline'}
                                fullWidth
                                className={service.popular ? 'bg-gradient-to-r from-primary to-gold border-0' : 'border-gold text-gold hover:bg-gold hover:text-white'}
                            >
                                Book Now
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </Section>

            <Section className="bg-gradient-to-br from-blush/30 via-white to-secondary/20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-dark mb-4">
                        Need a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Custom Package</span>?
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
                        I offer special rates for bridal parties of 4 or more, as well as full-day rates for commercial productions.
                    </p>
                    <Button to="/contact" className="bg-gradient-to-r from-primary to-gold border-0 text-white">Contact for Quote</Button>
                </motion.div>
            </Section>
        </div>
    );
};

export default Services;

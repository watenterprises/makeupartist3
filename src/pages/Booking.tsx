import { useForm } from 'react-hook-form';
import Section from '../components/Section';
import Button from '../components/Button';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

type BookingFormData = {
    name: string;
    email: string;
    phone: string;
    date: string;
    service: string;
    message: string;
};

const Booking = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>();

    const onSubmit = (data: BookingFormData) => {
        console.log(data);
        alert('Thank you for your booking request! I will get back to you shortly.');
    };

    return (
        <div className="pt-20">
            <SEO
                title="Book an Appointment"
                description="Book your makeup appointment online. Bridal, special occasion, and editorial services available."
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
                        Let's Connect
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-6xl font-bold text-dark mb-4"
                    >
                        Book an <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">Appointment</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto px-4 text-lg"
                    >
                        Ready to look your best? Fill out the form below to request a booking.
                    </motion.p>
                </div>
            </div>

            <Section>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-xl border-2 border-gold/10"
                >
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                <input
                                    {...register('name', { required: 'Name is required' })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                                    placeholder="Your Name"
                                />
                                {errors.name && <span className="text-red-500 text-sm mt-1">{errors.name.message}</span>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        }
                                    })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                                    placeholder="your@email.com"
                                />
                                {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                <input
                                    {...register('phone', { required: 'Phone is required' })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                                    placeholder="(555) 123-4567"
                                />
                                {errors.phone && <span className="text-red-500 text-sm mt-1">{errors.phone.message}</span>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Requested Date</label>
                                <input
                                    type="date"
                                    {...register('date', { required: 'Date is required' })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                                />
                                {errors.date && <span className="text-red-500 text-sm mt-1">{errors.date.message}</span>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                            <select
                                {...register('service', { required: 'Please select a service' })}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                            >
                                <option value="">Select a service...</option>
                                <option value="Bridal Makeup">Bridal Makeup</option>
                                <option value="Special Occasion">Special Occasion</option>
                                <option value="Editorial/Photoshoot">Editorial / Photoshoot</option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.service && <span className="text-red-500 text-sm mt-1">{errors.service.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Message / Special Requests</label>
                            <textarea
                                {...register('message')}
                                rows={4}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gold/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-blush/20"
                                placeholder="Tell me more about your event..."
                            ></textarea>
                        </div>

                        <Button type="submit" fullWidth size="lg" className="bg-gradient-to-r from-primary to-gold border-0 text-white shadow-lg shadow-gold/30">
                            Submit Request
                        </Button>
                    </form>
                </motion.div>
            </Section>
        </div>
    );
};

export default Booking;

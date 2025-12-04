import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        role: 'Bride',
        content: 'Jane was absolutely amazing! She made me feel so beautiful on my wedding day. The makeup lasted all night and looked perfect in photos.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
    {
        id: 2,
        name: 'Emily Chen',
        role: 'Model',
        content: 'I have worked with many makeup artists, but Jane is by far the best. She understands lighting and angles perfectly. Highly recommend!',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
    {
        id: 3,
        name: 'Jessica Williams',
        role: 'Event Attendee',
        content: 'I booked Jane for a gala and received so many compliments. She really listened to what I wanted and delivered beyond my expectations.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
];

const Testimonials: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-4">
                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} size={16} className="fill-primary text-primary" />
                        ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                    <div>
                        <h4 className="font-serif font-bold text-dark">{testimonial.name}</h4>
                        <span className="text-sm text-gray-500">{testimonial.role}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Testimonials;

import React from 'react';
import { Instagram } from 'lucide-react';

const feedImages = [
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1457972851104-4fd469440bf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
];

const InstagramFeed: React.FC = () => {
    return (
        <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-8">
                <Instagram className="text-primary" size={24} />
                <h3 className="font-serif text-2xl font-bold text-dark">@makeupbyjane</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {feedImages.map((img, index) => (
                    <a key={index} href="#" className="group relative block aspect-square overflow-hidden rounded-lg">
                        <img
                            src={img}
                            alt={`Instagram post ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Instagram className="text-white" size={32} />
                        </div>
                    </a>
                ))}
            </div>
            <div className="mt-8">
                <a href="#" className="text-primary font-medium hover:underline">Follow on Instagram</a>
            </div>
        </div>
    );
};

export default InstagramFeed;

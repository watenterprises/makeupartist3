import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
    background?: 'white' | 'light' | 'dark';
}

const Section: React.FC<SectionProps> = ({
    className,
    children,
    container = true,
    background = 'white',
    ...props
}) => {
    const bgColors = {
        white: 'bg-white',
        light: 'bg-light',
        dark: 'bg-dark text-white',
    };

    return (
        <section className={cn('py-16 md:py-24', bgColors[background], className)} {...props}>
            {container ? (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
};

export default Section;

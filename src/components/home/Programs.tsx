import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Programs() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);

    const basePrograms = [
        {
            id: 1,
            badge: 'Schedule',
            title: 'Training Calendar',
            description: 'Stay updated with HHI\'s annual training schedule featuring technical courses, management development programmes, workshops, seminars, and specialised learning initiatives.',
            image: '/gallery/training3.JPG',
            linkText: 'View Training Calendar ',
            // year: '2026–27',
        },
        {
            id: 2,
            badge: 'Internal',
            title: 'Internal Programs',
            description: 'HHI offers comprehensive training programmes exclusively for DFCCIL employees across Operations, Civil, Electrical, Mechanical, S&T, HR, Finance, and other functional domains. Designed to enhance technical expertise, leadership, safety awareness, and operational efficiency, these programmes support continuous learning at every stage of an employee\'s career.',
            image: '/gallery/training2.jpg',
            linkText: 'Explore Internal Programs',
            year: null,
        },
        {
            id: 3,
            badge: 'External',
            title: 'External Programs',
            description: 'HHI extends its expertise to professionals from government organisations, PSUs, industry partners, academic institutions, and international delegates. Our customised programmes focus logistics, infrastructure, leadership, emerging technologies, AI, Management Development, Safety, Awareness, etc through expert-led sessions and practical learning.',
            image: '/gallery/training1.JPG',
            linkText: 'Explore External Programs',
            year: null,
        },
    ];

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlay) return;

        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % basePrograms.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [isAutoPlay, basePrograms.length]);

    const handlePrevious = () => {
        setActiveSlide((prev) => (prev - 1 + basePrograms.length) % basePrograms.length);
    };

    const handleNext = () => {
        setActiveSlide((prev) => (prev + 1) % basePrograms.length);
    };

    const goToSlide = (index: number) => {
        setActiveSlide(index);
    };

    return (
        <section className="py-16 lg:py-24 bg-slate-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Training Programs
                    </h2>
                    <div className="flex justify-center">
                        <div className="w-24 h-1 bg-amber-500 rounded-full"></div>
                    </div>
                </div>

                {/* Slider Container */}
                <div
                    className="relative"
                    onMouseEnter={() => setIsAutoPlay(false)}
                    onMouseLeave={() => setIsAutoPlay(true)}
                >
                    {/* Carousel */}
                    <div className="overflow-hidden">
                        <div className="grid lg:grid-cols-3 gap-6">
                            {/* Show 3 cards at a time */}
                            {[0, 1, 2].map((offset) => {
                                const cardIndex = (activeSlide + offset) % basePrograms.length;
                                const card = basePrograms[cardIndex];

                                return (
                                    <div
                                        key={`card-${cardIndex}-${offset}`}
                                        className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-500 ease-in-out h-full flex flex-col transform"
                                    >
                                        {/* Image Container */}
                                        <div className="relative overflow-hidden bg-slate-200">
                                            <img
                                                src={card.image}
                                                alt={card.title}
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                            />

                                            {/* Badge */}
                                            <div className="absolute top-4 left-4">
                                                <span className="inline-block bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider">
                                                    {card.badge}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6 flex flex-col flex-grow">
                                            {/* Title */}
                                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                                {card.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-slate-600 text-sm lg:text-base leading-relaxed mb-6 flex-grow">
                                                {card.description}
                                            </p>

                                            {/* Footer */}
                                            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                                                <a
                                                    href="#"
                                                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                                                >
                                                    {card.linkText}
                                                    <ArrowRight size={16} />
                                                </a>
                                                {/* {card.year && (
                                                    <span className="text-slate-500 text-xs font-medium">
                                                        {card.year}
                                                    </span>
                                                )} */}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={handlePrevious}
                        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 lg:-translate-x-20 z-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full p-3 transition-all duration-300 shadow-lg active:scale-95"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft size={24} strokeWidth={2.5} />
                    </button>

                    <button
                        onClick={handleNext}
                        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 lg:translate-x-20 z-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full p-3 transition-all duration-300 shadow-lg active:scale-95"
                        aria-label="Next slide"
                    >
                        <ChevronRight size={24} strokeWidth={2.5} />
                    </button>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-3 mt-10">
                        {basePrograms.map((_, index) => (
                            <button
                                key={`dot-${index}`}
                                onClick={() => goToSlide(index)}
                                className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${index === activeSlide
                                        ? 'bg-amber-500 w-8'
                                        : 'bg-slate-300 hover:bg-slate-400 w-3'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
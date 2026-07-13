import {
    BookOpen,
    Monitor,
    Bed,
    UtensilsCrossed,
    Trophy,
    Zap,
    Flower2,
    Sun,
    Dumbbell,
    Activity,
    LucideChessRook,
    ShoppingBasket,
} from 'lucide-react';

export default function Facilities() {
    const facilities = [
        {
            id: 1,
            icon: BookOpen,
            title: 'Library',
        },
        {
            id: 2,
            icon: Monitor,
            title: 'Computer Lab',
        },
        {
            id: 3,
            icon: Bed,
            title: 'Hostel & Guest House',
        },
        {
            id: 4,
            icon: UtensilsCrossed,
            title: 'Canteen',
        },
        {
            id: 5,
            icon: Trophy,
            title: 'Cricket',
        },
        {
            id: 6,
            icon: Zap,
            title: 'Badminton',
        },
        {
            id: 7,
            icon: ShoppingBasket,
            title: 'Basketball',
        },
        {
            id: 8,
            icon: LucideChessRook,
            title: 'Chess',
        },
        {
            id: 9,
            icon: Activity,
            title: 'Table Tennis',
        },
        {
            id: 10,
            icon: Flower2,
            title: 'Yoga & Meditation',
        },
        {
            id: 11,
            icon: Sun,
            title: 'Morning Assembly',
        },
        {
            id: 12,
            icon: Dumbbell,
            title: 'Gymnasium',
        },
    ];

    return (
        <section className="relative py-20 lg:py-20 bg-[#0a1f44] overflow-hidden">
            {/* Grid Background Pattern */}
            <div className="absolute inset-0">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(135deg, rgba(13,27,42,.04) 0%, rgba(255,248,248,.05) 50%), repeating-linear-gradient(45deg, transparent, rgba(0,0,0,.08) 30px, rgba(255,253,253,.07) 30px, rgba(255,255,255,.01) 31px)"
                    }}
                ></div>
            </div>

            {/* Content */}
            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                        Facilities
                    </h2>
                    <div className="flex justify-center">
                        <div className="w-24 h-1 bg-amber-500 rounded-full"></div>
                    </div>
                </div>

                {/* Facilities Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {facilities.map((facility) => {
                        const IconComponent = facility.icon;
                        return (
                            <div
                                key={facility.id}
                                className="group bg-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 lg:p-2 flex items-center gap-4 hover:border-amber-500/50 hover:bg-slate-900/60 transition-all duration-300 cursor-pointer"
                            >
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <div className="p-3 rounded-lg group-hover:bg-amber-500/30 transition-colors duration-300">
                                        <IconComponent
                                            size={28}
                                            className="text-amber-500"
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-base lg:text-lg font-semibold text-white group-hover:text-amber-500 transition-colors duration-300">
                                    {facility.title}
                                </h3>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
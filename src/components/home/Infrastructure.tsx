import { BookOpen, Cuboid, HardHat, Zap, Gauge, } from 'lucide-react';

export default function Infrastructure() {
  const infraItems = [
    {
      id: 1,
      icon: BookOpen,
      title: 'Classrooms',
      link: '#',
    },
    {
      id: 2,
      icon:Cuboid,
      title: 'Model Room',
      link: '#',
    },
    {
      id: 3,
      icon: HardHat,
      title: 'Civil Demo Room',
      link: '#',
    },
    {
      id: 4,
      icon: Zap,
      title: 'EI Room',
      link: '#',
    },
    {
      id: 5,
      icon: Gauge,
      title: 'Demo Track',
      link: '#',
    },
  ];

  return (
    <section
      className="relative py-20 lg:py-15 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'url("/gallery/banner_bg.jpg")',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-50/50"></div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Infrastructure
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-1 bg-amber-500 rounded-full"></div>
          </div>
        </div>

        {/* Infrastructure Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {infraItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <a
                key={item.id}
                href={item.link}
                className="group bg-white rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                {/* Icon */}
                <div className="p-4 rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors duration-300">
                  <IconComponent
                    size={40}
                    className="text-blue-600"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Shield, Telescope, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function ChhrrdSection() {
  const Navigate = useNavigate();
  const cards = [
    {
      id: 1,
      type: 'quality',
      icon: Shield,
      label: 'Quality Policy',
      title: 'Committed to Excellence',
      description: 'Providing quality training, research, and innovation through best faculty, modern technology, and industry collaboration — continuously improving processes at Heavy Haul Institute Noida to enhance professional competencies, promote safety culture, and support national development.',
      borderColor: 'border-t-blue-400',
    },
    {
      id: 2,
      type: 'vision',
      icon: Telescope,
      label: 'Vision',
      title: 'Globally Recognized Centre of Excellence',
      description: 'To be a globally recognized Centre of Excellence in Heavy Haul Rail Research, Development, Training, and Innovation — driving transformative growth in freight transportation, logistics, and railway systems.',
      borderColor: 'border-t-amber-400',
    },
    {
      id: 3,
      type: 'mission',
      icon: Rocket,
      label: 'Mission',
      title: 'Advancing Excellence in Railway Systems',
      description: 'To advance excellence in heavy haul railway systems through world-class training, research, innovation, and knowledge creation — enabling safe, efficient, sustainable, and future-ready transportation solutions.',
      borderColor: 'border-t-emerald-400',
    },
  ];

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(255,255,255,.05) 25%, rgba(255,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.05) 75%, rgba(255,255,255,.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255,255,255,.05) 25%, rgba(255,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.05) 75%, rgba(255,255,255,.05) 76%, transparent 77%, transparent)`,
            backgroundSize: '60px 60px',
          }}
        ></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Vision, Mission & Quality Policy
          </h2>
          <div className="flex justify-center">
            <div className="w-32 h-1 bg-gradient-to-r from-blue-400 via-amber-400 to-emerald-400 rounded-full"></div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className={`group relative p-8 rounded-xl border-t-4 ${card.borderColor} bg-slate-900/40 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col h-full`}
              >
                {/* Icon Container */}
                <div className="mb-6">
                  <div className={`
                    w-12 h-12 rounded-lg flex items-center justify-center
                    ${card.type === 'quality' ? 'bg-blue-500/20 text-blue-400' : ''}
                    ${card.type === 'vision' ? 'bg-amber-500/20 text-amber-400' : ''}
                    ${card.type === 'mission' ? 'bg-emerald-500/20 text-emerald-400' : ''}
                  `}>
                    <IconComponent size={24} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Label */}
                <span className={`
                  text-xs font-bold tracking-widest uppercase mb-3
                  ${card.type === 'quality' ? 'text-blue-400' : ''}
                  ${card.type === 'vision' ? 'text-amber-400' : ''}
                  ${card.type === 'mission' ? 'text-emerald-400' : ''}
                `}>
                  {card.label}
                </span>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 leading-tight">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed mb-8 flex-grow">
                  {card.description}
                </p>

                {/* Read More Button */}
                <div className="flex justify-end pt-4 border-t border-slate-700/50">
                  <Button
  variant="outline"
  onClick={() => Navigate("/Quality")}
  className="border border-white hover:text-white text-slate-700 hover:bg-white/10 px-6 py-2 rounded font-semibold text-sm transition-colors"
>
  Read More
</Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
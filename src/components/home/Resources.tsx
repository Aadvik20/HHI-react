import {
  BookOpen,
  BookMarked,
  Newspaper,
  Monitor,
  Settings,
  Shield,
  Book,
  Film,
} from 'lucide-react';

export default function Resources() {
  const resources = [
    {
      id: 1,
      icon: BookOpen,
      title: 'E-Books',
      description: 'A digital repository of railway engineering, heavy haul operations, logistics, management, and professional learning resources.',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'hover:border-blue-200',
    },
    {
      id: 2,
      icon: BookMarked,
      title: 'Journals',
      description: 'Research publications and technical journals promoting innovation, knowledge sharing, and excellence in heavy haul railway systems.',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-700',
      borderColor: 'hover:border-amber-200',
    },
    {
      id: 3,
      icon: Newspaper,
      title: 'Newsletter',
      description: 'The official HHI publication featuring institutional achievements, training initiatives, research updates, and upcoming events.',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      borderColor: 'hover:border-emerald-200',
    },
    {
      id: 4,
      icon: Monitor,
      title: 'Presentations',
      description: 'Expert lecture presentations and learning materials from HHI\'s training programmes, workshops, seminars, and conferences.',
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'hover:border-purple-200',
    },
    {
      id: 5,
      icon: Settings,
      title: 'Technical Matters',
      description: 'A knowledge hub for technical papers, case studies, operational practices, and engineering guidance across all railway disciplines.',
      iconBg: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'hover:border-red-200',
    },
    {
      id: 6,
      icon: Shield,
      title: 'Policies',
      description: 'Official policies, SOPs, circulars, manuals, and governance documents supporting standardization and operational excellence.',
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      borderColor: 'hover:border-sky-200',
    },
    {
      id: 7,
      icon: Book,
      title: 'Codes & Manuals',
      description: 'Comprehensive standards, codes, technical specifications, operating procedures, and maintenance manuals for railway professionals.',
      iconBg: 'bg-pink-50',
      iconColor: 'text-pink-600',
      borderColor: 'hover:border-pink-200',
    },
    {
      id: 8,
      icon: Film,
      title: 'Technical Films',
      description: 'Interactive technical videos, equipment demonstrations, safety awareness films, and operational learning modules for practical skill enhancement.',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'hover:border-green-200',
    },
  ];

  return (
    <section
      className="relative py-20 lg:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'url(/gallery/banner_bg.jpg)',
      }}
    >
      {/* Background Overlay */}
      <div className="bg-overlay"></div>
      <div className="absolute inset-0 bg-white-900/50"></div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Resources
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-1 bg-amber-500 rounded-full"></div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource) => {
            const IconComponent = resource.icon;
            return (
              <div
                key={resource.id}
                // href="#"
                className={`group bg-white/80 rounded-2xl p-6 lg:p-8 transition-all duration-300 hover:shadow-xl hover:bg-white border border-white/50 ${resource.borderColor}`}
              >
                {/* Icon Container */}
                <div className={`${resource.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent
                    size={28}
                    className={resource.iconColor}
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg lg:text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                  {resource.title}
                </h3>

                {/* Description */}
                <p className="text-sm lg:text-base text-slate-700 leading-relaxed">
                  {resource.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { useEffect, useRef, useState } from 'react';

export default function IntegrationPartnersSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const partners = [
    {
      id: 1,
      name: "IRSE",
      logo: "/logos/irse-logo.png",
      link: "https://www.irse.org/",
    },
    {
      id: 2,
      name: "MONASH",
      logo: "/logos/monash-logo.svg",
      link: "https://www.monash.edu/",
    },
    {
      id: 3,
      name: "AIMA",
      logo: "/logos/AIMA-Logo1.png",
      link: "https://www.aima.in/",
    },
    {
      id: 4,
      name: "IILM",
      logo: "/logos/iilm-logo.png",
      link: "https://iilm.edu/",
      bgColor: "#0a1f44",
    },
    {
      id: 5,
      name: "MXV RAIL",
      logo: "/logos/MxV_Rail_logo.jpg",
      link: "https://www.mxvrail.com/",
    },
    {
      id: 6,
      name: "LORAM",
      logo: "/logos/loram-logo.svg",
      link: "https://loram.com/en-in/",
    },
    {
      id: 7,
      name: "PLASSER INDIA",
      logo: "/logos/LOGO_PlasserIndia.svg",
      link: "https://www.plasserindia.com/en/home/start",
    },
    {
      id: 8,
      name: "IITR",
      logo: "/logos/iitr_logo.png",
      link: "https://iitr.ac.in/",
    },
    {
      id: 9,
      name: "GATI SHAKTI VISHWAVIDYALAYA",
      logo: "/logos/Gati_Shakti_Vishwavidyalaya_Logo.png",
      link: "https://gsv.ac.in/",
    },
  ];

  const allPartners = [...partners, ...partners];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationFrame: number;

    const scroll = () => {
      if (!container || isHovered) return;

      container.scrollLeft += 1;

      // loop reset
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }

      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered]);

  return (
    <section className="py-16 lg:py-15 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-10">
          <p className="text-xs lg:text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
            Trusted by teams worldwide
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Our integration partners
          </h2>
          <div className="flex justify-center">
            <div className="w-16 h-1 bg-slate-300 rounded-full"></div>
          </div>
        </div>

        {/* Slider */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-4 pb-4 overflow-x-hidden"
          >
            {allPartners.map((partner, index) => {

              return (
                <div
                  key={`${partner.id}-${index}`}
                  className={`w-56 rounded-2xl border border-slate-200 p-2 flex flex-col items-center justify-center hover:shadow-md transition-all duration-300 ${partner.name === "IILM" ? "bg-[#0a1f44]" : "bg-white"
                    }`}
                >
                  <a
                    href={partner.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-36 h-24 flex items-center justify-center"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </a>

                  {/* <p className="mt-4 text-center font-semibold text-slate-700">
                    {partner.name}
                  </p> */}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
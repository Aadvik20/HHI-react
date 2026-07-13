import {
  Megaphone,
  Star,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
// import { Link } from "react-router-dom";

const newsItems = [
  {
    icon: Megaphone,
    text: "Safety Seminar Organised at HHI, Noida",
    // link: "/news/1",
  },
  {
    icon: Star,
    text: "MD/DFCCIL Leads Walkathon, Inspires HHI Trainees",
    // link: "/news/2",
  },
  {
    icon: CalendarDays,
    text: "HHI Organises ABHAYA 2026 Women's Self-Defence & Personal Safety Workshop",
    // link: "/news/3",
  },
  {
    icon: GraduationCap,
    text: "International Heavy Haul Seminar 2026 Successfully Organized",
    // link: "/news/4",
  },
];

export default function NewsTicker() {
  const tickerItems = [...newsItems, ...newsItems];

  return (
    <section className="overflow-hidden border-y border-[#d88f00] bg-[#f0a500]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="group overflow-hidden">
          <div className="flex w-max animate-ticker group-hover:[animation-play-state:paused]">
            {tickerItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center whitespace-nowrap"
                >
                  <div
                    // to={item.link}
                    className="flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#0a1f44] transition-colors hover:text-blue-900 hover:underline md:text-base"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.text}</span>
                  </div>

                  <span className="px-2 text-xl text-[#0a1f44]/60">•</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
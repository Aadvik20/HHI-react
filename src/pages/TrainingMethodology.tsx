import DevelopmentCard from "@/components/DevelopmentCard";
import MethodologySection from "@/components/MethodologySection";
import AdvancedMethodology from "@/components/AdvancedMethodology";

export default function TrainingMethodology() {
  return (
    <section className="bg-[#f7f7f2]">
      {/* HERO IMAGE */}

        <div className="group relative h-60 md:h-60 overflow-hidden shadow-2xl">

          <img
            src="/gallery/inner_banner.png"
            alt="Heavy Haul Railway"
            className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay */}

          <div className="absolute inset-0 bg-blue-900/20" />
        </div>
      <div className="max-w-7xl mx-auto px-6">
        <DevelopmentCard />
        <MethodologySection />
        <AdvancedMethodology />
      </div>

    </section>
  );
}
import { BookOpen, Wrench } from "lucide-react";
import MethodologyCard from "@/components/MethodologyCard";

export default function MethodologySection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10">

          <MethodologyCard
            number="01"
            icon={BookOpen}
            title="Knowledge Development"
            description="Knowledge is enhanced through structured classroom training, expert lectures, workshops, seminars, webinars, case studies, and digital learning platforms. Participants gain a strong understanding of railway operations, infrastructure, maintenance practices, safety systems, management principles, and emerging technologies."
          />

          <MethodologyCard
            number="02"
            icon={Wrench}
            title="Skill Enhancement"
            description="Technical and functional skills are developed through practical training, Model room sessions, Simulator, field visits, demonstrations, and on-the-job exposure. The emphasis is on “Learning by Doing”, enabling employees to translate theoretical knowledge into operational excellence and improved workplace performance."
          />

        </div>

      </div>
    </section>
  );
}
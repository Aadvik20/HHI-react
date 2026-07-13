import {
  Brain,
  Lightbulb,
  MonitorSmartphone,
  Trophy,
} from "lucide-react";

import MethodologyCard from "@/components/MethodologyCard";

export default function AdvancedMethodology() {
  return (
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* 03 */}

          <MethodologyCard
            number="03"
            icon={Brain}
            title="Attitude & Behavioural Excellence"
            description="CHHRR&D recognizes that professional success depends not only on knowledge and skills but also on the right attitude. Training programmes focus on leadership, communication, teamwork, ethics, safety culture, emotional intelligence, decision-making, and personal effectiveness. These interventions help employees develop a positive mindset, stronger organizational commitment, and enhanced professional conduct."
          />

          {/* 04 */}

          <MethodologyCard
            number="04"
            icon={Lightbulb}
            title="Research, Innovation & Continuous Improvement"
            description="As a Centre of Excellence for heavy haul railways, CHHRR&D actively promotes research, innovation, and problem-solving. Employees are encouraged to participate in research projects, technical studies, innovation initiatives, and knowledge-sharing activities. This culture of inquiry and continuous improvement supports the development of innovative solutions for operational and strategic challenges."
          />

          {/* 05 */}

          <MethodologyCard
            number="05"
            icon={MonitorSmartphone}
            title="Technology Enabled Learning"
            description="Modern learning technologies, virtual classrooms, simulators, digital content repositories, and hybrid learning platforms, are utilized to provide flexible, engaging, and outcome-based learning experiences."
          />

          {/* 06 */}

          <MethodologyCard
            number="06"
            icon={Trophy}
            title="Outcome Oriented Development"
            description="The ultimate objective of CHHRR&D’s Training and Research Methodology is to create technically proficient, safety-conscious, innovative, and future-ready professionals. Through a balanced focus on knowledge, skills, attitude, leadership, wellness, and research, the Centre strives to achieve the 360-degree development of employees, enabling them to contribute effectively to organizational growth."
          />

        </div>

      </div>
    </section>
  );
}
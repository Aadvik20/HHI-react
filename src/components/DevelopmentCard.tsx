import { Users } from "lucide-react";

export default function DevelopmentCard() {
  return (
    <section className="-mt-20 relative z-20">
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
          bg-white
          rounded-[28px]
          shadow-xl
          border
          border-slate-200
          overflow-hidden
          transition-all
          duration-500
          hover:shadow-2xl
          hover:-translate-y-1
          "
        >
          <div className="grid lg:grid-cols-[250px_1fr]">

            {/* Left Side */}

            <div
              className="
              flex
              items-center
              justify-center
              p-10
              border-r
              border-slate-200
              bg-gradient-to-br
              from-[#fdf2eb]
              to-[#f9e3d1]
              "
            >
              <div
                className="
                h-40
                w-40
                rounded-full
                border-[6px]
                border-[#e07234]
                flex
                flex-col
                items-center
                justify-center
                transition-all
                duration-500
                hover:scale-105
                "
              >
                <Users
                  size={56}
                  className="text-[#e07234]"
                />

                <span className="mt-3 text-3xl font-bold text-[#0b1f3a]">
                  360°
                </span>

                <p className="text-sm text-slate-500">
                  Development
                </p>
              </div>
            </div>

            {/* Right Side */}

            <div className="p-10 lg:p-14">

              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Holistic Employee Development
              </h2>

              <p className="text-lg text-slate-600 leading-9">

                At CHHRR&D, through the Heavy Haul Institute (HHI), training and research are viewed as key enablers for organizational excellence and the holistic development of railway professionals. The Centre is committed to the 
                <span className="font-semibold text-[#e07234]">
                  {" "}360-degree development of employees
                </span>,
                focusing not only on technical competence but also on leadership, innovation, behavioural excellence, and continuous learning.

              </p>

              <p className="mt-8 text-lg text-slate-600 leading-9">

                The methodology is based on the integrated development of 

                <span className="font-bold text-[#e07234]">
                  {" "}Knowledge, Skills, Attitude, and Research (K-S-A-R),
                </span>

                ensuring that employees are equipped to meet current operational requirements while preparing for future challenges in the railway sector.

              </p>

              {/* Tags */}

              <div className="flex-wrap hidden gap-4 mt-10">

                {[
                  "Knowledge",
                  "Skills",
                  "Attitude",
                  "Research",
                  "Innovation",
                  "Leadership",
                ].map((item) => (
                  <span
                    key={item}
                    className="
                    px-5
                    py-2
                    rounded-full
                    bg-white
                    border
                    border-[#e07234]
                    text-sm
                    text-[#e07234]
                    font-medium
                    hover:bg-[#e07234]
                    hover:text-white
                    transition
                    cursor-pointer
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
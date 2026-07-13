
import { Separator } from "@/components/ui/separator";
const PORTRAIT_SRC = "/gallery/President-img.png"; // TODO: replace with the real photograph


export default function PresidentMessage() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: "#ECE7DC" }}
    >
    <div className="relative h-60 md:h-60 overflow-hidden">
        <img
          src="/gallery/inner_banner.png"
          alt="Heavy Haul Railway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/20 bg-opacity-10" />
        {/* <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg">
            <Train size={24} />
            <span className="text-lg font-semibold">PRESIDENT'S MESSAGE</span>
          </div>
        </div> */}
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 md:grid-cols-[minmax(0,0.86fr)_auto_minmax(0,1.14fr)] items-stretch">
        {/* ---------------------------------------------------------- */}
        {/* LEFT — portrait panel, blueprint-blue                      */}
        {/* ---------------------------------------------------------- */}
        <div
          className="pm-fade-1 relative justify-between px-4 py-4 sm:px-4 md:py-20"
          style={{ backgroundColor: "#e07234" }}
        >
          {/* faint track motif in the background */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
            viewBox="0 0 400 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <line x1="120" y1="0" x2="120" y2="800" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="200" y1="0" x2="200" y2="800" stroke="#FFFFFF" strokeWidth="3" />
            {Array.from({ length: 26 }).map((_, i) => (
              <line
                key={i}
                x1="95"
                x2="225"
                y1={i * 32}
                y2={i * 32}
                stroke="#FFFFFF"
                strokeWidth="6"
              />
            ))}
          </svg>

          <div className="relative justify-center text-center md:flex md:flex-col md:items-center pb-4">
            <p
              className="pm-mono text-[14px] tracking-[0.1em]"
              style={{ color: "#ffffff" }}
            >
              CHHRR&amp;D · PRESIDENT&apos;S MESSAGE
            </p>
          </div>

          <div className="relative mt-10 md:mt-0 justify-center md:flex md:flex-col md:items-center">
            <div
              className="relative mx-auto w-full max-w-[300px] border-4 md:mx-0"
              style={{ borderColor: "#ECE7DC" }}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#12283f]">
                <img
                  src={PORTRAIT_SRC}
                  alt="Managing Director, DFCCIL and President, CHHRR&D"
                  className="h-full w-full object-cover grayscale-[15%]"
                  onError={(e) => {
                    // graceful placeholder if the image hasn't been supplied yet
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>
          </div>

          <div className="relative mt-10 justify-center text-center md:mt-6 md:flex md:flex-col md:items-center">
            <p className="pm-display text-xl leading-snug text-[#FFFFFF] sm:text-2xl">
              Shri Praveen Kumar
            </p>
            <p className="pm-display text-lg leading-snug text-[#FFFFFF] sm:text-2xs">
              Managing Director, DFCCIL & President, CHHRR&amp;D
            </p>
            {/* <p
              className="pm-body mt-1 text-md"
              style={{ color: "#ECE7DC" }}
            >
              President, CHHRR&amp;D
            </p> */}
          </div>
        </div>

        {/* ---------------------------------------------------------- */}
        {/* MIDDLE — broad-gauge ruler divider (desktop only)           */}
        {/* ---------------------------------------------------------- */}
        <div
          className="relative hidden md:flex md:w-14 md:flex-col md:items-center md:justify-center md:py-20"
          style={{ backgroundColor: "#ECE7DC" }}
          aria-hidden="true"
        >
          
          <div className="relative h-full w-px" style={{ backgroundColor: "#B5562B" }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="absolute left-1/2 h-px w-3 -translate-x-1/2"
                style={{ top: `${(i + 1) * 6.6}%`, backgroundColor: "#B5562B" }}
              />
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------------- */}
        {/* RIGHT — message, on paper                                   */}
        {/* ---------------------------------------------------------- */}
        <div className="pm-fade-2 flex flex-col justify-center px-5 py-8 sm:px-5 md:px-5 md:py-10">
          <span
            className="pm-display select-none text-6xl leading-none sm:text-7xl"
            style={{ color: "#B5562B" }}
            aria-hidden="true"
          >
            &ldquo;
          </span>

          <h1 className="pm-display -mt-4 text-xl leading-[1.12] tracking-tight text-[#1B2430] sm:text-[1.6rem]">
            Welcome to the Centre for Heavy Haul Rail Research & Development (CHHRR&D).
          </h1>

          <Separator className="my-6 w-16" style={{ backgroundColor: "#B5562B", height: 2 }} />

          <div className="pm-fade-3 pm-body space-y-5 text-justify text-[15px] leading-relaxed text-[#333B45] sm:text-base">
            <p>
              As India's freight transportation sector continues to grow, the need for innovation, research, and skilled human resources has become increasingly important. CHHRR&D has been established with the vision of serving as a Centre of Excellence for research, knowledge creation, training, and technological advancement in the field of heavy haul railways and related sectors.
            </p>
            <p>
              Our dedicated training arm, the {" "}
              <span className="font-semibold text-[#1B2430]">Heavy Haul Institute (HHI)</span>, plays a pivotal role in developing competent railway professionals through specialized training programmes, executive education, certification courses, and hands-on learning opportunities. HHI is committed to creating a future-ready workforce equipped to meet the evolving challenges of the railway industry.
            </p>
            <p>
                CHHRR&amp;D actively collaborates with leading institutions and industry partners, including <span className="font-semibold text-[#1B2430]">IIT Roorkee, Gati Shakti Vishwavidyalaya, Monash University, IILM University, Loram, Plasser, Vandana International</span>, and others, to promote research, innovation, technology transfer, and capacity building.
            </p>
            <p>
              Through the integration of research, training, and industry expertise, we aim to contribute to safer, smarter, and more sustainable freight transportation systems. I invite you to explore our initiatives and join us in shaping the future of heavy haul railways.
            </p>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <div
              className="h-px flex-1"
              style={{ backgroundColor: "#C9C2B2" }}
              aria-hidden="true"
            />
            <span
              className="pm-mono text-[13px] font-semibold text-[#1B2430]"
            >
                Managing Director, DFCCIL and President CHHRR&D
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

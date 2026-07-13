import { Phone, Mail } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#0a1f44] text-slate-300 text-sm">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex flex-col gap-2 py-2 md:flex-row md:items-center md:justify-between">
          
          {/* Left Side */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>+91 9876543210</span>
            </div>

            <span className="hidden sm:block text-slate-500">|</span>

            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              <span>info@hhi.org</span>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="transition-colors hover:text-[#f0a500]"
            >
              Quick Links
            </a>

            <a
              href="#"
              className="transition-colors hover:text-[#f0a500]"
            >
              Downloads
            </a>

            <a
              href="#"
              className="transition-colors hover:text-[#f0a500]"
            >
              RTI
            </a>

            <a
              href="#contact"
              className="transition-colors hover:text-[#f0a500]"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Download,
  Menu,
  Home,
  BookOpen,
  Building2,
  GraduationCap,
  Phone,
} from "lucide-react";
import { FaFacebookF, FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-4">
            <div className="flex items-center justify-center text-sm font-bold tracking-wider text-white">
              <img src="https://dfccil.com/images/logo.png" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#0a1f44]">
                CHHRR&amp;D
              </h1>

              <p className="hidden text-sm text-slate-700 sm:block">
                Centre for Heavy Haul Rail Research & Development
              </p>
            </div>
          </a>

          {/* Desktop Actions */}
          <div className="flex items-center gap-3">
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <FaFacebookF size={18} />

              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Twitter"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="YouTube"
              >
                
                <FaYoutube className="w-5 h-5" />

                
              </a>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-slate-200 text-[#0a1f44] md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[300px] border-l-slate-200 p-0"
              >
                {/* Header */}
                <div className="border-b bg-[#0a1f44] px-6 py-5">
                  <h2 className="text-lg font-semibold text-white">
                    CHHRR&amp;D
                  </h2>

                  <p className="mt-1 text-xs text-slate-300">
                    Centre for Human Resource Research &amp; Development
                  </p>
                </div>

                {/* Menu */}
                <nav className="flex flex-col py-4">
                  <a
                    href="/"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Home className="h-4 w-4 text-[#1a56db]" />
                    Home
                  </a>

                  <a
                    href="/under-chhrrd"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Building2 className="h-4 w-4 text-[#1a56db]" />
                    Under CHHRR&amp;D
                  </a>

                  <a
                    href="/programs"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <GraduationCap className="h-4 w-4 text-[#1a56db]" />
                    Programs
                  </a>

                  <a
                    href="/infrastructure"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Building2 className="h-4 w-4 text-[#1a56db]" />
                    Infrastructure
                  </a>

                  <a
                    href="/resources"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <BookOpen className="h-4 w-4 text-[#1a56db]" />
                    Resources
                  </a>

                  <a
                    href="#contact"
                    className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Phone className="h-4 w-4 text-[#1a56db]" />
                    Contact Us
                  </a>
                </nav>

                {/* Footer */}
                <div className="mt-auto border-t p-4">
                  <Button className="w-full bg-[#1a56db] hover:bg-[#1446c0]">
                    <Download className="mr-2 h-4 w-4" />
                    Download Brochure
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
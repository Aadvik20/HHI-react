export default function Footer() {
  const quickLinks = [
    { label: 'About Us', href: '#' },
    { label: 'Quality Policy', href: '#' },
    { label: "President's Message", href: '#' },
    { label: 'Faculty', href: '#' },
    { label: 'NCVET Accreditation ', href: '#' },
    { label: 'MOU', href: '#' },
  ];

  const programs = [
    { label: 'Training Calendar', href: '#' },
    { label: 'Internal Programs', href: '#' },
    { label: 'External Programs', href: '#' },
    { label: 'Infrastructure', href: '#' },
    { label: 'Facilities', href: '#' },
  ];

  const resources = [
    { label: 'E-Books', href: '#' },
    { label: 'Journals', href: '#' },
    { label: 'Newsletter', href: '#' },
    { label: 'Policies', href: '#' },
    { label: 'Technical Films', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-15 lg:py-15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-1">
            <div className="mb-6 flex gap-3 items-center">
              <img
                src="/logos/DFC_Logo_white.svg"
                alt="CHHRR&D Logo"
                className="h-20 w-auto"
              />
              <img
                src="/gallery/CHHRR&D-Logo.png"
                alt="CHHRR&D Logo"
                className="h-28 w-auto"
              />
            </div>
            <h3 className="text-white font-bold text-lg mb-3">CHHRR&D</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Centre for Heavy Haul Rail Research & Development — committed to
              excellence through training, research and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-white font-bold text-base mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="col-span-1">
            <h4 className="text-white font-bold text-base mb-6">Programs</h4>
            <ul className="space-y-3">
              {programs.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h4 className="text-white font-bold text-base mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 pt-8">
          {/* Footer Bottom */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-xs lg:text-sm text-center lg:text-left">
              © 2026 CHHRR&D — Centre for Heavy Haul Rail Research & Development. All Rights Reserved.
            </p>

            {/* Optional Social Links - Commented for now */}
            {/* <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Twitter"
              >
                <TwitterIcon size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="YouTube"
              >
                <YoutubeIcon size={18} />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
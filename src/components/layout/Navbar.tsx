import { useEffect, useRef, useState } from "react";
import { navigation } from "./navigation";
import {
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import "../../index.css"
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100); // 100px scroll ke baad fixed
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  // =============================
  // MOBILE MENU TOGGLE
  // =============================
  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
  };

  // =============================
  // MAIN DROPDOWN TOGGLE
  // =============================
  const toggleMenu = (id: string) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  // =============================
  // SUBMENU TOGGLE
  // =============================
  const toggleSubMenu = (id: string) => {
    setOpenSubMenu((prev) => (prev === id ? null : id));
  };

  // =============================
  // CLOSE OUTSIDE CLICK
  // =============================
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
        setOpenSubMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // =============================
  // ESC KEY CLOSE
  // =============================
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
        setOpenSubMenu(null);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // =============================
  // BODY SCROLL LOCK
  // =============================
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header ref={navRef} className="header">
      {/* ================= MAIN HEADER ================= */}
      <div className="header-main">
        <div className="w-full px-5 header-wrapper">

          <div className="logo-section">
            <img
              src="https://dfccil.com/images/logo.png"
              alt="logo"

            />
            <img className="h-24 w-24"
              src="/gallery/CHHRR&D-Logo.png"
              alt="logo"

            />
            <div className="logo-text">
              <h1>CHHRR&D</h1>
              <p>Centre for Heavy Haul Rail Research & Development</p>
            </div>
          </div>

          {/* HAMBURGER */}
          <button
            className={`hamburger ${mobileOpen ? "active" : ""}`}
            onClick={toggleMobileMenu}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

          <div className="flex hidden md:flex gap-2">
            <a href="https://www.facebook.com/HHI.Noida/" target="_blank"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
              aria-label="Facebook"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="https://www.x.com/hhi_noida/" target="_blank"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
              aria-label="Twitter"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="https://www.instagram.com/hhi_noida/" target="_blank"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
              aria-label="instagram"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://in.linkedin.com/in/heavy-haul-institute-noida" target="_blank"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="https://www.youtube.com/@HHI_Noida" target="_blank"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 flex items-center justify-center text-white transition-colors duration-300"
              aria-label="YouTube"
            >
              <FaYoutube size={18} />
            </a>
          </div>

        </div>
      </div>

      {/* ================= NAVIGATION ================= */}
      <nav
        className={`navbar 
    ${mobileOpen ? "mobile-open" : ""} 
    ${isSticky ? "sticky-nav" : ""}`}
      >
        <div className="w-full px-5">
          <ul className="nav-list">

            {navigation.map((item) => (
              <li
                key={item.id}
                className={`nav-item ${openMenu === item.id ? "open" : ""
                  }`}
              >

                {/* SIMPLE LINK */}
                {!item.children ? (
                  <a className="nav-link" href={item.href}>
                    {item.icon && <item.icon size={16} />}
                    <span>{item.title}</span>
                  </a>
                ) : (
                  <>
                    {/* DROPDOWN TOGGLE */}
                    <button
                      className="nav-link nav-toggle"
                      onClick={() => toggleMenu(item.id)}
                    >
                      {item.title}
                      <ChevronDown size={16} />
                    </button>

                    {/* DROPDOWN */}
                    <div className="dropdown">

                      {item.children.map((child) => (
                        <div key={child.id}>

                          {/* SIMPLE CHILD */}
                          {!child.children ? (
                            <a className="dd-item" href={child.href}>
                              {child.icon && <child.icon size={14} />}
                              <span>{child.title}</span>
                            </a>
                          ) : (
                            /* SUB DROPDOWN */
                            <div className="sub-dropdown">

                              <button
                                className="dd-item sub-toggle"
                                onClick={() => toggleSubMenu(child.id)}
                              >
                                <div className="flex items-center gap-2">
                                  {child.icon && <child.icon size={14} />}
                                  <span>{child.title}</span>
                                </div>

                                <ChevronDown size={14} />
                              </button>

                              <div
                                className={`sub-menu ${openSubMenu === child.id ? "active" : ""
                                  }`}
                              >
                                {child.children.map((sub) => (
                                  <a
                                    key={sub.id}
                                    href={sub.href}
                                    className="dd-item flex items-center gap-2"
                                  >
                                    {sub.icon && <sub.icon size={14} />}
                                    <span>{sub.title}</span>
                                  </a>
                                ))}

                              </div>

                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  </>
                )}
              </li>
            ))}

          </ul>
        </div>
      </nav>

      {/* ================= BACKDROP ================= */}
      {mobileOpen && (
        <div
          className="nav-backdrop active"
          onClick={() => setMobileOpen(false)}
        />
      )}

    </header>
  );
}
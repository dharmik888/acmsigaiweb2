import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  FaHouse,
  FaCalendarDays,
  FaUsers,
  FaNewspaper,
  FaBookOpen,
  FaBolt,
  FaBars,
  FaXmark,
} from "react-icons/fa6";
import logo from "../../assets/sigai-logo.webp";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "HOME", path: "/", icon: FaHouse },
    { name: "EVENTS", path: "/events", icon: FaCalendarDays },
    { name: "TEAM", path: "/team", icon: FaUsers },
    { name: "BLOGS", path: "/blogs", icon: FaNewspaper },
    { name: "ACM BYTES", path: "/acm-bytes", icon: FaBolt },
    { name: "MAGAZINE", path: "/publications", icon: FaBookOpen },
  ];

  return (
    <>
      {/* 1. STANDARD TOP NAVBAR */}
      <header
        className={`sticky top-0 z-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-6 transition-all duration-300 ${
          isScrolled
            ? "md:-translate-y-full md:opacity-0 md:pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        <nav className="bg-white border-3 border-black rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-brutal">
          <div className="flex items-center justify-between gap-3">
            {/* Brand / Logo Section */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
            >
              <div className="bg-white p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border-3 border-black shadow-brutal-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all shrink-0">
                <img
                  src={logo}
                  alt="TCET ACM SIGAI Logo"
                  className="h-7 sm:h-9 w-auto object-contain"
                />
              </div>
              <span className="font-black text-base sm:text-xl tracking-tight text-black uppercase truncate">
                TCET ACM SIGAI
              </span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-h-[44px] min-w-[44px] px-3 rounded-xl border-3 border-black bg-retroOrange text-black flex items-center justify-center shadow-brutal-sm btn-brutal-press shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <FaXmark className="w-5 h-5" />
              ) : (
                <FaBars className="w-5 h-5" />
              )}
            </button>

            {/* Desktop / Tablet Navigation Links */}
            <div className="hidden md:flex flex-wrap items-center justify-end gap-2 lg:gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `px-3.5 lg:px-4 py-2 rounded-xl font-black text-xs lg:text-sm tracking-wide border-3 border-black transition-all btn-brutal-press ${
                      isActive
                        ? "bg-retroOrange text-black"
                        : "bg-white text-black hover:bg-slate-100"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-3 pt-3 border-t-3 border-black grid grid-cols-2 gap-2.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `min-h-[44px] px-3 py-2.5 rounded-xl font-black text-xs tracking-wide border-3 border-black transition-all flex items-center gap-2 ${
                        isActive
                          ? "bg-retroOrange text-black shadow-brutal-sm"
                          : "bg-white text-black active:bg-slate-100"
                      }`
                    }
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          )}
        </nav>
      </header>

      {/* 2. COMPRESSED SIDE DOCK (Tablet / Desktop only) */}
      <div
        className={`hidden md:block fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 transform ${
          isScrolled
            ? "opacity-100 pointer-events-auto scale-100"
            : "opacity-0 pointer-events-none scale-95"
        }`}
      >
        <nav className="flex flex-col items-center gap-2 bg-white border-3 border-black p-2.5 rounded-2xl shadow-brutal">
          <div className="flex flex-col items-center gap-2.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  title={item.name}
                  className={({ isActive }) =>
                    `p-2.5 rounded-xl border-3 border-black transition-all btn-brutal-press flex items-center justify-center ${
                      isActive
                        ? "bg-retroOrange text-black font-black"
                        : "bg-white text-black hover:bg-slate-100"
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}

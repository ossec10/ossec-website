import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import darkLogo from "../assets/dark_logo.webp";
import logo from "../assets/logo.webp";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { navLinks } from "../data/site";
import JoinLink from "./JoinLink";

const joinStyle =
  "items-center justify-center rounded-full bg-[#122150] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2A7999] dark:bg-[#2A7999] dark:hover:bg-[#23677F]";

const iconButtonStyle =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-[#122150]/6 text-[#122150] transition-colors duration-200 hover:bg-[#2A7999]/12 hover:text-brand dark:bg-white/8 dark:text-white dark:hover:bg-white/14";

// Pages that light up a menu entry. Everything else is a home page section.
const pageLinks = {
  "/calendar": "/events",
  "/install-party": "/events",
  "/projects": "/projects",
  "/resources": "/resources",
  "/tunihack": "/events",
};

// The menu entry of the section in the middle of the screen, if it has one.
const useVisibleSection = (pathname) => {
  const [visible, setVisible] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          const link = `/${target.id}`;

          setVisible((current) => {
            if (isIntersecting) return link;
            return current === link ? null : current;
          });
        });
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );

    navLinks.forEach(({ href }) => {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
      setVisible(null);
    };
  }, [pathname]);

  return visible;
};

const NavBar = () => {
  const { pathname } = useLocation();
  const visibleSection = useVisibleSection(pathname);
  const currentLink = pageLinks[pathname] ?? visibleSection;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-[#122150]/8 bg-white/90 backdrop-blur-xl dark:border-white/8 dark:bg-[#080D1A]/90">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[68px] sm:px-6 md:px-8 lg:h-[70px] lg:px-12"
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="OSSEC home"
          className="flex min-h-11 min-w-11 shrink-0 items-center"
        >
          <img src={logo} alt="" className="h-9 w-auto dark:hidden" />
          <img src={darkLogo} alt="" className="hidden h-9 w-auto dark:block" />
          <span className="ml-2.5 text-lg font-semibold tracking-[-0.03em] text-[#122150] dark:text-white">
            OSSEC
          </span>
        </Link>

        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                aria-current={currentLink === link.href ? "true" : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm text-[#122150]/80 transition-colors duration-200 hover:text-[#122150] aria-[current=true]:border-brand aria-[current=true]:font-semibold aria-[current=true]:text-[#122150] dark:text-white/75 dark:hover:text-white dark:aria-[current=true]:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <JoinLink className={`${joinStyle} hidden h-11 px-5 sm:flex`}>
            Join us
          </JoinLink>

          <AnimatedThemeToggler
            variant="circle"
            duration={500}
            className={`${iconButtonStyle} [&_svg]:size-[18px]`}
          />

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className={`${iconButtonStyle} md:hidden`}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* `inert` keeps the closed menu out of the keyboard order. */}
      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#122150]/8 px-4 py-3 dark:border-white/8">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    aria-current={currentLink === link.href ? "true" : undefined}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center rounded-xl px-3 text-base text-[#122150]/85 aria-[current=true]:bg-[#2A7999]/12 aria-[current=true]:font-semibold dark:text-white/85"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <JoinLink
              onClick={closeMenu}
              className={`${joinStyle} mt-3 flex h-12 sm:hidden`}
            >
              Join us
            </JoinLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;

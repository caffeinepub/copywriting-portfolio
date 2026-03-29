import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Me", href: "#why-me" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <nav
          className="bg-navy rounded-2xl px-6 py-3 shadow-panel border border-panel-border flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-surface rounded-xl px-4 py-2">
              <span className="font-playfair text-gold font-bold text-lg tracking-wide">
                PM
              </span>
              <p className="text-warm-muted text-[10px] font-inter uppercase tracking-widest leading-none mt-0.5">
                Copywriter
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "-")}.link`}
                  onClick={() => handleNavClick(link.href)}
                  className="text-warm-muted hover:text-warm font-inter text-xs font-medium uppercase tracking-widest px-3 py-2 rounded-lg hover:bg-surface transition-all duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right side: theme toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              data-ocid="nav.theme.toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="w-9 h-9 rounded-full border border-panel-border flex items-center justify-center hover:border-gold-dim text-warm-muted hover:text-gold transition-all duration-200"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              data-ocid="nav.hire_me.button"
              onClick={() => handleNavClick("#contact")}
              className="bg-gold text-navy font-inter font-semibold text-xs uppercase tracking-widest px-5 py-2.5 rounded-full hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile right: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              data-ocid="nav.theme_mobile.toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="w-8 h-8 rounded-full border border-panel-border flex items-center justify-center text-warm-muted hover:text-gold transition-all duration-200"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              data-ocid="nav.menu.toggle"
              className="text-warm p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-warm transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-warm transition-all ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-warm transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-2 bg-navy rounded-2xl border border-panel-border shadow-panel p-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left text-warm-muted hover:text-warm font-inter text-sm font-medium uppercase tracking-wider px-3 py-2.5 rounded-lg hover:bg-surface transition-all"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              data-ocid="nav.hire_me_mobile.button"
              onClick={() => handleNavClick("#contact")}
              className="mt-3 w-full bg-gold text-navy font-inter font-semibold text-sm uppercase tracking-wider py-3 rounded-full"
            >
              Hire Me
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

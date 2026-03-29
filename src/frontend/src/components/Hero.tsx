import { useEffect, useState } from "react";

const skills = ["SEO", "Storytelling", "Conversion Writing"];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "100K+", label: "Words Written" },
  { value: "24hr", label: "Avg Response Time" },
];

export function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="flex items-center justify-center pt-20 pb-8 px-4"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="bg-navy rounded-3xl shadow-panel border border-panel-border relative overflow-hidden px-8 py-10 md:px-14 md:py-14">
          {/* Decorative gold geometric ornaments */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <svg
              aria-hidden="true"
              className="absolute -top-8 -right-8 w-64 h-64 animate-shimmer"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle
                cx="100"
                cy="100"
                r="80"
                stroke="oklch(0.68 0.090 75 / 0.15)"
                strokeWidth="1"
              />
              <circle
                cx="100"
                cy="100"
                r="60"
                stroke="oklch(0.68 0.090 75 / 0.10)"
                strokeWidth="0.5"
              />
              <line
                x1="20"
                y1="100"
                x2="180"
                y2="100"
                stroke="oklch(0.68 0.090 75 / 0.08)"
                strokeWidth="0.5"
              />
              <line
                x1="100"
                y1="20"
                x2="100"
                y2="180"
                stroke="oklch(0.68 0.090 75 / 0.08)"
                strokeWidth="0.5"
              />
              <polygon
                points="100,30 170,100 100,170 30,100"
                stroke="oklch(0.68 0.090 75 / 0.12)"
                strokeWidth="0.5"
                fill="none"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="absolute -bottom-12 -left-12 w-80 h-80 animate-shimmer"
              style={{ animationDelay: "1.5s" }}
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle
                cx="100"
                cy="100"
                r="90"
                stroke="oklch(0.68 0.090 75 / 0.08)"
                strokeWidth="1"
              />
              <circle
                cx="100"
                cy="100"
                r="50"
                stroke="oklch(0.68 0.090 75 / 0.12)"
                strokeWidth="0.5"
              />
              <polygon
                points="100,10 190,55 190,145 100,190 10,145 10,55"
                stroke="oklch(0.68 0.090 75 / 0.10)"
                strokeWidth="0.5"
                fill="none"
              />
            </svg>
            <div
              className="absolute top-1/2 right-12 -translate-y-1/2 w-px h-48 bg-gradient-to-b from-transparent via-gold-dim to-transparent animate-float"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="absolute top-1/3 left-8 w-20 h-px bg-gradient-to-r from-transparent via-gold-dim to-transparent animate-shimmer"
              style={{ animationDelay: "2s" }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            {/* Skills tags */}
            <div
              className={`flex flex-wrap justify-center gap-2 mb-6 transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-gold-dim text-gold font-inter text-xs font-medium uppercase tracking-widest px-4 py-1.5 rounded-full bg-gold/5"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Headline */}
            <h1
              className={`font-playfair font-bold leading-tight mb-5 transition-all duration-700 delay-100 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <span className="block text-4xl md:text-6xl lg:text-7xl text-warm">
                I help brands grow with
              </span>
              <span className="block text-4xl md:text-6xl lg:text-7xl text-gold italic mt-1">
                high-converting copy
              </span>
              <span className="block text-3xl md:text-5xl lg:text-6xl text-warm mt-1">
                &amp; engaging content
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`font-inter text-warm-muted text-base md:text-xl font-medium tracking-wide mb-7 transition-all duration-700 delay-200 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Website Copy&nbsp;•&nbsp;Blogs&nbsp;•&nbsp;Emails&nbsp;•&nbsp;SEO
              Content
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap justify-center gap-4 mb-7 transition-all duration-700 delay-300 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <button
                type="button"
                data-ocid="hero.view_portfolio.button"
                onClick={() => scrollTo("#portfolio")}
                className="border border-gold text-gold font-inter font-semibold text-sm uppercase tracking-widest px-7 py-3.5 rounded-full hover:bg-gold/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                View Portfolio
              </button>
              <button
                type="button"
                data-ocid="hero.free_sample.button"
                onClick={() => scrollTo("#contact")}
                className="bg-gold text-navy font-inter font-semibold text-sm uppercase tracking-widest px-7 py-3.5 rounded-full hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
              >
                Get a Free Sample
              </button>
              <button
                type="button"
                data-ocid="hero.hire_me.button"
                onClick={() => scrollTo("#contact")}
                className="border border-panel-border text-warm font-inter font-semibold text-sm uppercase tracking-widest px-7 py-3.5 rounded-full hover:border-gold/40 hover:bg-surface hover:-translate-y-0.5 transition-all duration-200"
              >
                Hire Me
              </button>
            </div>

            {/* Trust line */}
            <p
              className={`font-inter text-warm-muted text-sm italic transition-all duration-700 delay-400 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Helping startups, creators &amp; businesses turn ideas into
              results-driven content
            </p>

            {/* Stats strip */}
            <div
              className={`border-t border-panel-border mt-8 pt-6 grid grid-cols-3 divide-x divide-panel-border transition-all duration-700 delay-500 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-1 px-4"
                >
                  <span className="font-playfair text-2xl md:text-3xl font-bold text-gold">
                    {stat.value}
                  </span>
                  <span className="font-inter text-warm-muted text-[10px] uppercase tracking-widest text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

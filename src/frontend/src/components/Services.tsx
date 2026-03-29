import { FileText, PenTool } from "lucide-react";
import { useInView } from "../hooks/useInView";

const copywritingServices = [
  "Website copy that converts visitors into customers",
  "Landing pages designed to maximize sign-ups & sales",
  "Ad copy for Google, Meta & social platforms",
  "Email marketing sequences that nurture and close",
];

const contentServices = [
  "Blog writing with depth, research & personality",
  "SEO articles optimized for Google & readers alike",
  "Social media content that builds brand authority",
  "LinkedIn posts that position you as a thought leader",
];

export function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="services" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-3xl shadow-panel border border-panel-border px-8 py-14 md:px-14 animate-on-scroll relative overflow-hidden ${
            inView ? "in-view" : ""
          }`}
        >
          {/* Decorative dot-grid background */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='oklch(0.68 0.09 75 / 0.15)'/%3E%3C/svg%3E")`,
              backgroundSize: "24px 24px",
              opacity: 0.5,
            }}
          />

          {/* Section header */}
          <div className="relative z-10 text-center mb-12">
            <p className="font-inter text-gold text-xs uppercase tracking-widest font-medium mb-3">
              What I Offer
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-warm font-bold">
              Services
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8">
            {/* Copywriting */}
            <div
              className={`bg-surface rounded-2xl border border-panel-border p-8 hover:border-gold-dim hover:shadow-card transition-all duration-300 animate-on-scroll animate-on-scroll-delay-2 ${
                inView ? "in-view" : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl border border-gold-dim flex items-center justify-center">
                  <PenTool className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-playfair text-xl text-warm font-semibold">
                  Copywriting Services
                </h3>
              </div>
              <ul className="space-y-3">
                {copywritingServices.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    <span className="font-inter text-sm text-warm-muted leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-ocid="services.copywriting.button"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 border border-gold text-gold font-inter font-medium text-xs uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-gold/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Copywriting →
              </button>
            </div>

            {/* Content Writing */}
            <div
              className={`bg-surface rounded-2xl border border-panel-border p-8 hover:border-gold-dim hover:shadow-card transition-all duration-300 animate-on-scroll animate-on-scroll-delay-4 ${
                inView ? "in-view" : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl border border-gold-dim flex items-center justify-center">
                  <FileText className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-playfair text-xl text-warm font-semibold">
                  Content Writing Services
                </h3>
              </div>
              <ul className="space-y-3">
                {contentServices.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    <span className="font-inter text-sm text-warm-muted leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-ocid="services.content.button"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 border border-gold text-gold font-inter font-medium text-xs uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-gold/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Content Writing →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

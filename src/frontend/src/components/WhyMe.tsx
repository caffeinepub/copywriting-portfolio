import { DollarSign, Gift, PenTool, Search, Target, Zap } from "lucide-react";
import { useInView } from "../hooks/useInView";

const usps = [
  {
    icon: PenTool,
    title: "Clear & Engaging Writing",
    desc: "Every word is intentional. No fluff — just crisp, compelling copy that holds attention.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Content",
    desc: "Built for both Google and humans. Your content ranks and resonates at the same time.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "No waiting weeks. Most projects delivered within 3–7 days without sacrificing quality.",
  },
  {
    icon: Target,
    title: "Conversion-Focused Copy",
    desc: "Every piece is written with a goal — get more clicks, sign-ups, or sales for your business.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Premium quality without the agency price tag. Transparent, fair rates for every budget.",
  },
  {
    icon: Gift,
    title: "FREE Sample First",
    desc: "Not sure yet? Get a free writing sample before you commit. Zero risk, full transparency.",
  },
];

const delays = [
  "animate-on-scroll-delay-1",
  "animate-on-scroll-delay-2",
  "animate-on-scroll-delay-3",
  "animate-on-scroll-delay-4",
  "animate-on-scroll-delay-5",
  "animate-on-scroll-delay-6",
];

export function WhyMe() {
  const { ref, inView } = useInView();

  return (
    <section id="why-me" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-3xl shadow-panel border border-panel-border px-8 py-14 md:px-14 animate-on-scroll relative overflow-hidden ${
            inView ? "in-view" : ""
          }`}
        >
          {/* Decorative large quote mark */}
          <div
            className="absolute top-6 right-10 font-playfair text-gold select-none pointer-events-none"
            aria-hidden="true"
            style={{ fontSize: "14rem", lineHeight: 1, opacity: 0.06 }}
          >
            &ldquo;
          </div>

          <div className="relative z-10 text-center mb-12">
            <p className="font-inter text-gold text-xs uppercase tracking-widest font-medium mb-3">
              The Difference
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-warm font-bold">
              Why Choose Me
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {usps.map((usp, i) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.title}
                  className={`bg-surface rounded-2xl border border-panel-border p-7 hover:border-gold-dim hover:shadow-card hover:-translate-y-1 transition-all duration-300 group animate-on-scroll ${delays[i]} ${
                    inView ? "in-view" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl border border-gold-dim flex items-center justify-center mb-5 group-hover:border-gold transition-colors duration-200">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-playfair text-lg text-warm font-semibold mb-2">
                    {usp.title}
                  </h3>
                  <p className="font-inter text-sm text-warm-muted leading-relaxed">
                    {usp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

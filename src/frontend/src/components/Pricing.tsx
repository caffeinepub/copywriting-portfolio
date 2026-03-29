import { Check } from "lucide-react";
import { useInView } from "../hooks/useInView";

const plans = [
  {
    name: "Email Copy",
    price: "₹500 – ₹1,500",
    unit: "per email",
    desc: "Persuasive, conversion-focused emails that get opened, read, and clicked.",
    features: [
      "Subject line + preview text",
      "Compelling body copy",
      "Clear CTA optimization",
      "1 round of revisions",
      "Delivered in 2–3 days",
    ],
    highlighted: false,
  },
  {
    name: "Website Copy",
    price: "₹2,000 – ₹5,000",
    unit: "per page",
    desc: "Strategic, brand-aligned website copy that builds trust and drives action.",
    features: [
      "Homepage / Landing page copy",
      "SEO-optimized content",
      "Brand voice alignment",
      "Meta descriptions",
      "2 rounds of revisions",
      "Delivered in 5–7 days",
    ],
    highlighted: true,
  },
  {
    name: "Blog / Article",
    price: "₹800 – ₹1,500",
    unit: "per 800 words",
    desc: "Research-backed, SEO-friendly blog posts that rank and resonate with readers.",
    features: [
      "Keyword research included",
      "800–1000 words",
      "Engaging narrative structure",
      "Internal link suggestions",
      "1 round of revisions",
      "Delivered in 3–5 days",
    ],
    highlighted: false,
  },
];

const alwaysIncluded = [
  "✓ Revisions Included",
  "✓ Plagiarism-Free",
  "✓ On-Time Delivery",
];

export function Pricing() {
  const { ref, inView } = useInView();

  return (
    <section id="pricing" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-3xl shadow-panel border border-panel-border px-8 py-14 md:px-14 animate-on-scroll ${
            inView ? "in-view" : ""
          }`}
        >
          <div className="text-center mb-12">
            <p className="font-inter text-gold text-xs uppercase tracking-widest font-medium mb-3">
              Transparent Pricing
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-warm font-bold">
              Investment
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-card animate-on-scroll animate-on-scroll-delay-${((i + 1) * 2) as 2 | 4 | 6} ${
                  inView ? "in-view" : ""
                } ${
                  plan.highlighted
                    ? "border-gold bg-surface shadow-gold"
                    : "border-panel-border bg-surface hover:border-gold-dim"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-px left-0 right-0 h-0.5 bg-gold rounded-t-2xl" />
                )}
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gold text-navy font-inter font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-7">
                  <p className="font-inter text-xs font-semibold uppercase tracking-widest text-gold mb-2">
                    {plan.name}
                  </p>
                  <p className="font-playfair text-2xl md:text-3xl font-bold text-warm mb-1">
                    {plan.price}
                  </p>
                  <p className="font-inter text-xs text-warm-muted mb-4">
                    {plan.unit}
                  </p>
                  <p className="font-inter text-sm text-warm-muted leading-relaxed mb-6">
                    {plan.desc}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                        <span className="font-inter text-sm text-warm-muted">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    data-ocid={`pricing.${plan.name.toLowerCase().replace(/[^a-z]/g, "_")}.button`}
                    onClick={() =>
                      document
                        .querySelector("#contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className={`w-full font-inter font-semibold text-sm uppercase tracking-widest py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
                      plan.highlighted
                        ? "bg-gold text-navy hover:shadow-gold"
                        : "border border-gold text-gold hover:bg-gold/10"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* What's always included */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {alwaysIncluded.map((item) => (
              <span
                key={item}
                className="border border-gold-dim text-gold rounded-full px-4 py-1.5 text-xs font-inter font-medium tracking-wide"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="text-center font-inter text-sm text-warm-muted italic mt-6">
            Custom pricing available for bulk orders and long-term projects —{" "}
            <button
              type="button"
              data-ocid="pricing.custom.button"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-gold underline-offset-2 hover:underline"
            >
              let&apos;s talk
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

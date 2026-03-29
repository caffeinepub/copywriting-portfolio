import { useInView } from "../hooks/useInView";

const copywritingSamples = [
  {
    title: "SaaS Landing Page Copy",
    category: "Landing Page Copy",
    desc: "High-converting above-the-fold copy for a B2B SaaS product — hero headline, value props, social proof, and CTA sequence that increased trial sign-ups by 34%.",
  },
  {
    title: "Premium Skincare Product Description",
    category: "Product Description",
    desc: "Sensory-rich product copy for a luxury skincare brand — persuasive, benefit-led descriptions that communicate value and drive add-to-cart actions.",
  },
  {
    title: "5-Part Welcome Email Sequence",
    category: "Email Sequence",
    desc: "Onboarding email series for a digital course creator — builds trust, handles objections, and drives course completion with a 42% open rate.",
  },
];

const contentSamples = [
  {
    title: "The Ultimate Guide to Content Marketing in 2025",
    category: "Blog Post · 900 words",
    desc: "In-depth, SEO-optimized article covering content strategy, distribution, and measurement — ranked on page 1 for three target keywords within 60 days.",
  },
  {
    title: "How I Grew My LinkedIn to 10K Followers in 90 Days",
    category: "LinkedIn Post",
    desc: "Viral-format LinkedIn post with a personal narrative hook, 3-step framework, and strong CTA — generated 800+ reactions and 150 new followers.",
  },
  {
    title: "Why Most Startups Fail at Storytelling",
    category: "Editorial Article",
    desc: "Opinion-led feature article for a startup publication — contrarian perspective on brand narrative, packed with actionable insights and real examples.",
  },
];

function SampleCard({
  title,
  category,
  desc,
  delay,
  inView,
}: {
  title: string;
  category: string;
  desc: string;
  delay: string;
  inView: boolean;
}) {
  return (
    <div
      className={`bg-surface rounded-xl border border-panel-border p-6 hover:border-gold-dim hover:shadow-card hover:-translate-y-1 transition-all duration-300 animate-on-scroll ${delay} ${
        inView ? "in-view" : ""
      }`}
    >
      <span className="inline-block border border-gold-dim text-gold font-inter text-xs font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-4">
        {category}
      </span>
      <h4 className="font-playfair text-lg text-warm font-semibold mb-3 leading-snug">
        {title}
      </h4>
      <p className="font-inter text-sm text-warm-muted leading-relaxed mb-5">
        {desc}
      </p>
      <button
        type="button"
        className="text-gold font-inter text-xs font-medium uppercase tracking-widest hover:text-warm transition-colors"
      >
        Request Sample →
      </button>
    </div>
  );
}

export function Portfolio() {
  const { ref, inView } = useInView();

  return (
    <section id="portfolio" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-3xl shadow-panel border border-panel-border px-8 py-14 md:px-14 animate-on-scroll ${
            inView ? "in-view" : ""
          }`}
        >
          <div className="text-center mb-12">
            <p className="font-inter text-gold text-xs uppercase tracking-widest font-medium mb-3">
              My Work
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-warm font-bold">
              Portfolio Samples
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Copywriting Column */}
            <div>
              <h3 className="font-inter text-xs font-semibold uppercase tracking-widest text-gold mb-5 flex items-center gap-2">
                <span className="w-6 h-px bg-gold" />
                Copywriting Samples
              </h3>
              <div className="space-y-5">
                {copywritingSamples.map((s, i) => (
                  <SampleCard
                    key={s.title}
                    {...s}
                    delay={`animate-on-scroll-delay-${((i + 1) * 2) as 2 | 4 | 6}`}
                    inView={inView}
                  />
                ))}
              </div>
            </div>

            {/* Content Writing Column */}
            <div>
              <h3 className="font-inter text-xs font-semibold uppercase tracking-widest text-gold mb-5 flex items-center gap-2">
                <span className="w-6 h-px bg-gold" />
                Content Writing Samples
              </h3>
              <div className="space-y-5">
                {contentSamples.map((s, i) => (
                  <SampleCard
                    key={s.title}
                    {...s}
                    delay={`animate-on-scroll-delay-${((i + 1) * 2) as 2 | 4 | 6}`}
                    inView={inView}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

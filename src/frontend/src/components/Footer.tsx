export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="py-8 px-4 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-navy rounded-2xl border border-panel-border px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-surface rounded-xl px-4 py-2">
              <span className="font-playfair text-gold font-bold text-lg">
                PM
              </span>
            </div>
            <div>
              <p className="font-playfair text-warm font-semibold text-sm">
                Prajwal Madivala
              </p>
              <p className="font-inter text-warm-muted text-xs uppercase tracking-widest">
                Copywriter & Content Strategist
              </p>
            </div>
          </div>

          <p className="font-inter text-warm-muted text-xs text-center">
            © {year}. Built with <span className="text-gold">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>

          <div className="flex gap-4">
            <a
              href="https://wa.me/919136755366"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter text-xs text-warm-muted hover:text-gold uppercase tracking-widest transition-colors"
            >
              WhatsApp
            </a>
            <span className="text-panel-border">|</span>
            <a
              href="mailto:prajwalmadivala6@gmail.com"
              className="font-inter text-xs text-warm-muted hover:text-gold uppercase tracking-widest transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

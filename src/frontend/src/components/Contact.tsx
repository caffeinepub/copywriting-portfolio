import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { useInView } from "../hooks/useInView";

export function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-3xl shadow-panel border border-panel-border px-8 py-14 md:px-14 animate-on-scroll ${
            inView ? "in-view" : ""
          }`}
        >
          <div className="text-center mb-12">
            <p className="font-inter text-gold text-xs uppercase tracking-widest font-medium mb-3">
              Let&apos;s Work Together
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-warm font-bold">
              Get in Touch
            </h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact info */}
            <div
              className={`animate-on-scroll animate-on-scroll-delay-2 ${
                inView ? "in-view" : ""
              }`}
            >
              <p className="font-inter text-warm-muted text-sm leading-relaxed mb-8">
                Ready to elevate your brand&apos;s voice? Drop me a message or
                reach out directly. I&apos;ll respond within 24 hours — often
                much sooner.
              </p>

              <div className="space-y-5 mb-8">
                <a
                  href="tel:9136755366"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl border border-gold-dim flex items-center justify-center group-hover:border-gold transition-colors">
                    <Phone className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-warm-muted uppercase tracking-widest">
                      Mobile
                    </p>
                    <p className="font-inter text-warm font-medium">
                      9136755366
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:prajwalmadivala6@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl border border-gold-dim flex items-center justify-center group-hover:border-gold transition-colors">
                    <Mail className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-warm-muted uppercase tracking-widest">
                      Email
                    </p>
                    <p className="font-inter text-warm font-medium">
                      prajwalmadivala6@gmail.com
                    </p>
                  </div>
                </a>
              </div>

              <a
                data-ocid="contact.whatsapp.button"
                href="https://wa.me/919136755366"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gold text-navy font-inter font-semibold text-sm uppercase tracking-widest px-7 py-3.5 rounded-full hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              {/* Availability card */}
              <div className="bg-surface border border-panel-border rounded-xl p-4 mt-6">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0 animate-pulse" />
                  <span className="font-inter text-warm text-sm font-medium">
                    Available for new projects
                  </span>
                </div>
                <p className="font-inter text-warm-muted text-xs leading-relaxed pl-4">
                  Usually responds within a few hours
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div
              className={`animate-on-scroll animate-on-scroll-delay-4 ${
                inView ? "in-view" : ""
              }`}
            >
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-playfair text-2xl text-warm font-bold mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-inter text-sm text-warm-muted">
                    I&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 border border-gold text-gold font-inter text-xs uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-gold/10 transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  data-ocid="contact.modal"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-inter text-xs uppercase tracking-widest text-warm-muted mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      data-ocid="contact.name.input"
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full bg-surface border border-panel-border rounded-xl px-4 py-3 font-inter text-sm text-warm placeholder-warm-muted/50 focus:outline-none focus:border-gold transition-colors"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-inter text-xs uppercase tracking-widest text-warm-muted mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      data-ocid="contact.email.input"
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full bg-surface border border-panel-border rounded-xl px-4 py-3 font-inter text-sm text-warm placeholder-warm-muted/50 focus:outline-none focus:border-gold transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-inter text-xs uppercase tracking-widest text-warm-muted mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      data-ocid="contact.message.textarea"
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full bg-surface border border-panel-border rounded-xl px-4 py-3 font-inter text-sm text-warm placeholder-warm-muted/50 focus:outline-none focus:border-gold transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    data-ocid="contact.submit.button"
                    type="submit"
                    className="w-full bg-gold text-navy font-inter font-semibold text-sm uppercase tracking-widest py-3.5 rounded-full hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

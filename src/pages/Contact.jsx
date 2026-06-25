import { useState } from "react";
import { Mic, MapPin, Instagram, Facebook, Send } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { Hero } from "../components/Sections.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Hero
        eyebrow="Reach Out"
        title="Let's Connect"
        sub="A word with Pastor Ray. For readers, leaders, and those listening for what's next."
        tall={false}
        floats={false}
      />

      <section className="py-16 md:py-20 bg-ink">
        <div className="container mx-auto max-w-3xl px-5">
          <Reveal>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-black/60 border border-gold/30 rounded-lg px-4 py-3 text-cream"
                  placeholder="Your full name"
                />

                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-black/60 border border-gold/30 rounded-lg px-4 py-3 text-cream"
                  placeholder="you@example.com"
                />
              </div>

              <input
                required
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full bg-black/60 border border-gold/30 rounded-lg px-4 py-3 text-cream"
                placeholder="Subject"
              />

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-black/60 border border-gold/30 rounded-lg px-4 py-3 text-cream resize-none"
                placeholder="How can we help?"
              />

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] via-[#D4AF37] to-[#B8860B] text-black px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_24px_-2px_rgba(212,175,55,0.7)] hover:-translate-y-0.5 transition-all"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-b from-[#0D0D0D] to-[#160206]">
        <div className="mx-auto max-w-4xl grid md:grid-cols-2 gap-8">
          <Reveal direction="left">
            <div className="h-full rounded-2xl border border-gold/30 bg-black/60 p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold mb-5">
                <Mic className="h-5 w-5" />
              </div>

              <h3 className="font-display text-2xl text-gold-gradient font-serif mb-3">
                Invite Pastor Ray
              </h3>

              <p className="text-cream/75 leading-relaxed text-xs sm:text-[16px]  mb-4">
                Pastor Ray is available for select pulpits, conferences, men's
                events, and family gatherings.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="h-full rounded-2xl border border-gold/30 bg-black/60 p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold mb-5">
                <MapPin className="h-5 w-5" />
              </div>

              <h3 className="font-display text-2xl text-gold-gradient font-serif mb-3">
                Chicagowrite
              </h3>

              <p className="text-cream/75 leading-relaxed text-xs sm:text-[16px] mb-4">
                Creative Writing & Illustration Studio
                <br />
                Fulton Market District, Chicago
              </p>

              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/pastaray777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-gold/40 rounded-full text-cream hover:text-gold"
                >
                  <Instagram className="h-5 w-5" />
                </a>

                <a
                  href="https://www.facebook.com/raymond.e.allen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-gold/40 rounded-full text-cream hover:text-gold"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

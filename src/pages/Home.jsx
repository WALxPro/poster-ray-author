import { NavLink } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Heart,
  PlayCircle,
  Cross,
  ChevronDown,
  Section,
  Send,
} from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import BookCover from "../components/BookCover.jsx";
import { Hero, QuoteBlock, CTABand } from "../components/Sections.jsx";
import homeHero from "../assests/heroImage.jpeg";
import authorImage1 from "../assests/authorImage1.jpeg";
import authorImage2 from "../assests/authorImage2.jpeg";
import BookCarousel from "../components/BookCarousel.jsx";
import { BOOKS } from "../data/book.js";
import { useState, useEffect } from "react";
import { Instagram, Facebook } from "lucide-react";
import Particles from "../components/Particles.jsx";
import FloatingCover from "../components/FloatingCover.jsx";
import book1 from "../assests/book1.jpg";
function scrollToAnchor(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const book = {
  title: "Sensitivity: The Husband's Ministry to His Wife",
  image: book1,
  gradient: "from-black to-neutral-900",
};
const testimonials = [
  {
    quote:
      "I bought 'Sensitivity' for my husband and ended up healed myself. A treasure.",
    author: "Denise W.",
  },
  {
    quote:
      "Pastor Ray writes from a place of love and lived ministry. Profoundly moving.",
    author: "Pastor J. Reynolds",
  },
  {
    quote:
      "'Ray Nuggets' sits on my nightstand. One a night changes the morning.",
    author: "Linda M.",
  },
  {
    quote: "My son hugged 'The Ugly Little Fish' at the end. That says it all.",
    author: "Tasha B.",
  },
  {
    quote: "'From Jesus to Santa Claus' is our new Christmas Eve tradition.",
    author: "The Holt Family",
  },
];

const faqData = [
  {
    question: "Where can I purchase Raymond E. Allen Sr.'s books?",
    answer:
      "All four titles are available on Amazon, Barnes & Noble, Apple Books, Google Play Books, Kobo, and 25+ retailers worldwide.",
  },
  {
    question: "Is 'Sensitivity' available in paperback and ebook?",
    answer:
      "Yes, both paperback and ebook editions are available across major retailers.",
  },
  {
    question: "Are the children's books suitable for all ages?",
    answer:
      "'The Ugly Little Fish' and 'From Jesus to Santa Claus' are written for ages 4–10 and read beautifully aloud.",
  },
  {
    question: "Does Pastor Ray do speaking engagements?",
    answer:
      "Yes, Pastor Ray is available for select pulpits, conferences, and family events. Reach out via the Contact page.",
  },
  {
    question: "How can I contact the author for collaborations?",
    answer:
      "Use the contact form below or email through the Contact Us page, we respond personally.",
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const [openIndex, setOpenIndex] = useState(1); // default open second item

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <HomeHero />

      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden animated-gradient">
        <Particles />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(212,175,55,0.12),transparent_60%)]" />

        <div className="container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center min-w-0 relative z-10">
          {/* Left: Image */}
          <Reveal direction="left" className="md:order-1 min-w-0">
            <FloatingCover book={book} />
          </Reveal>

          {/* Right: Content */}
          <Reveal direction="right" className="md:order-2 min-w-0">
            <span className="eyebrow">Raymond E. Allen, Sr.</span>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-gold-gradient mb-5 mt-3 leading-tight break-words">
              Sensitivity: The Husband&apos;s Ministry to His Wife
            </h2>

            <p className="text-[#cfc4b3] text-sm sm:text-lg mt-5 leading-relaxed break-words">
              A heartfelt tribute and ministry guide for husbands to cherish,
              honor, and lead their wives in love, by Raymond E. Allen, Sr.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                target="_blank"
                href="https://www.amazon.com/stores/Raymond-E.-Allen-Sr./author/B0828DVDZM"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] to-[#B8860B] text-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_22px_-2px_rgba(212,175,55,0.6)] transition"
              >
                BUY on Amazon
              </a>

              {/* <NavLink
                to="/about-book"
                className="inline-flex items-center gap-2 rounded-full border border-gold text-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold/10 transition"
              >
                BUY ON WEBSITE
              </NavLink> */}
            </div>
          </Reveal>
        </div>
      </section>

      <section class="border-y border-gold/20 bg-black py-6 overflow-hidden">
        <div class="flex w-max marquee-track gap-4">
          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Amazon Kindle
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Barnes &amp; Noble
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Apple Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Google Play Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Kobo
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            + 25 more retailers worldwide
          </span>
          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Amazon Kindle
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Barnes &amp; Noble
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Apple Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Google Play Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Kobo
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            + 25 more retailers worldwide
          </span>
          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Amazon Kindle
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Barnes &amp; Noble
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Apple Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Google Play Books
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            Kobo
          </span>

          <span class="shrink-0 rounded-full border border-gold/40 px-6 py-2 text-sm text-cream/80 hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition">
            + 25 more retailers worldwide
          </span>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 md:py-32 bg-[#0D0D0D]">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <Reveal direction="right">
            <div className="flex justify-center mb-10">
              <div className="relative float-slow">
                {/* OUTER GLOW LAYER */}
                <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.25),transparent_65%)] blur-3xl" />

                {/* SECOND GLOW RING */}
                <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.35),transparent_70%)] blur-2xl" />

                {/* IMAGE WRAPPER */}
                <div
                  className="relative h-56 w-56 md:h-72 md:w-72 rounded-full overflow-hidden
                  ring-4 ring-gold/60 shadow-[0_0_60px_-15px_rgba(212,175,55,0.6)]
                  transform transition duration-500 hover:scale-[1.04] hover:shadow-[0_0_90px_-10px_rgba(212,175,55,0.8)]
                "
                >
                  <img
                    src={authorImage2}
                    alt="Raymond E. Allen, Sr."
                    className="h-full w-full object-cover scale-105"
                  />

                  {/* subtle overlay for cinematic tone */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <span className="eyebrow">About the Author</span>

            <h2 class="font-serif text-3xl md:text-4xl text-cream mb-5 mt-5 leading-tight">
              Explore a World Where{" "}
              <span class="text-gold-gradient">Faith and Creativity</span>{" "}
              Collide.
            </h2>
            <p className="text-[#cfc4b3] text-xs sm:text-lg mt-5 leading-relaxed mb-5">
              Raymond E. Allen, Sr. known to many simply as Pastor Ray writes at
              the intersection of scripture and imagination. As an ordained
              minister, author, and illustrator, he crafts stories that carry
              biblical truth into worlds of wonder, written for readers seeking
              faith with a sense of adventure.
            </p>
            <NavLink
              to={`/about-author`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] to-[#B8860B] text-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_22px_-2px_rgba(212,175,55,0.6)] transition"
            >
              READ FULL BIO <ArrowRight size={16} />
            </NavLink>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-[#0D0D0D] via-[#1a0408] to-[#0D0D0D]">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8">
          {/* Header */}
          <Reveal className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.5em] text-gold mb-3">
              Library
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-gold-gradient leading-tight">
              Our Books
            </h2>

            <div className="mt-5 mx-auto w-16 h-[1px] bg-gold/40" />
          </Reveal>

          {/* Carousel */}
          <div className="relative z-10">
            <BookCarousel books={BOOKS} onSelect={scrollToAnchor} />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 hero-gradient animate-gradientShift">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <Reveal direction="left">
            <span className="eyebrow">Speaking & Ministry</span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(1.9rem,3.6vw,3rem)" }}
            >
              Explore a World Where Faith and Creativity Collide.
            </h2>
            <p className="text-[#cfc4b3] text-xs sm:text-lg mt-5 leading-relaxed">
              Pastor Raymond E. Allen, Sr. is available for speaking
              engagements, pulpit ministry, author events, youth conferences,
              and family gatherings. Whether your audience needs a word of
              wisdom, a message of healing, or the joy of storytelling, Dr. Ray
              brings spirit, substance, and sincerity to every stage.
            </p>
            <ul class="space-y-4 mb-10 mt-5">
              <li class="flex items-center gap-4">
                <span class="grid place-items-center h-11 w-11 shrink-0 rounded-full bg-black/40 border border-gold/50 text-xl shadow-[0_0_18px_-4px_rgba(212,175,55,0.5)]">
                  🎤
                </span>
                <span class="text-cream text-base md:text-lg font-medium">
                  Pulpit &amp; Conference Speaking
                </span>
              </li>
              <li class="flex items-center gap-4">
                <span class="grid place-items-center h-11 w-11 shrink-0 rounded-full bg-black/40 border border-gold/50 text-xl shadow-[0_0_18px_-4px_rgba(212,175,55,0.5)]">
                  📖
                </span>
                <span class="text-cream text-base md:text-lg font-medium">
                  Author Meet &amp; Greet / Book Signings
                </span>
              </li>
              <li class="flex items-center gap-4">
                <span class="grid place-items-center h-11 w-11 shrink-0 rounded-full bg-black/40 border border-gold/50 text-xl shadow-[0_0_18px_-4px_rgba(212,175,55,0.5)]">
                  👨‍👩‍👧
                </span>
                <span class="text-cream text-base md:text-lg font-medium">
                  Family &amp; Youth Events
                </span>
              </li>
            </ul>
            <a
              target="_blank"
              href="https://www.raysworldofimagination.com/invite-dr-ray"
              className="btn mt-7 inline-flex"
            >
              <span className="btn-bg" />
              INVITE DR. RAY <ArrowRight size={16} />
            </a>
          </Reveal>
          <Reveal direction="right">
            <BookCover className="w-56 sm:w-44 md:w-52 lg:w-64 mx-auto">
              <img
                src={authorImage1}
                alt="Raymond E. Allen, Sr."
                className="h-full w-full object-cover"
              />
            </BookCover>
          </Reveal>
          
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-[#0D0D0D] to-[#160206]">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8">
          {/* Header */}
          <Reveal className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.5em] text-gold mb-3">
              Press
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-gold-gradient leading-tight">
              As Featured in
            </h2>

            <div className="mt-5 mx-auto w-16 h-[1px] bg-gold/40" />
          </Reveal>

          <div className="mx-auto max-w-6xl grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <TestimonialCard
              source="WGFT Radio, Youngstown"
              quote="Pastor Ray brings wisdom and ministry together in a powerful new way."
              className=""
            />
            <TestimonialCard
              source="The Gift Channel"
              quote="A voice that gently leads families back to what matters."
              className="md:p-8"
            />
            <TestimonialCard
              source="Local Youngstown Press"
              quote="Pastor Ray's books carry the warmth of a counselor and the conviction of a preacher."
              className="md:p-8"
            />
            <TestimonialCard
              source="Champions for Christ Network"
              quote="A leader of leaders, equipping a generation to walk in purpose."
              className="md:p-8"
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-cream text-ink">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-12">
            <p className="text-[11px] uppercase tracking-[0.5em] text-[#CC0017] mb-3">
              Readers
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-[#6E0012]">
              What Readers Are Saying
            </h2>
          </div>

          <div className="grid">
            {testimonials.map((t, i) => (
              <TestimonialSlide
                key={i}
                quote={t.quote}
                author={t.author}
                active={i === activeIndex}
              />
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-8 bg-[#CC0017]"
                    : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#0D0D0D]">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.5em] text-yellow-500 mb-3">
              Questions
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-gold">
              Frequently Asked
            </h2>

            <div className="mt-5 mx-auto w-16 h-[1px] bg-gold/40" />
          </div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`rounded-lg border transition-all duration-300 ${
                    isOpen
                      ? "border-gold/60 shadow-[0_0_20px_-6px_rgba(212,175,55,0.4)]"
                      : "border-gold/20"
                  }`}
                >
                  <button
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif font-light text-lg text-cream">
                      {item.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-white/70 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-b from-[#0D0D0D] to-[#1a0408]">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.5em] text-yellow-500 mb-3">
                Get in Touch
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-gold">
                A Word With Pastor Ray
              </h2>

              <div className="mt-5 mx-auto w-16 h-[1px] bg-gold/40" />
            </div>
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

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-black/60 border border-gold/30 rounded-lg px-4 py-3 text-cream resize-none"
                placeholder="How can we help?"
              />

              <div className="flex justify-start">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] via-[#D4AF37] to-[#B8860B] text-black px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_24px_-2px_rgba(212,175,55,0.7)] hover:-translate-y-0.5 transition-all"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            </form>
            <div className="mt-8 flex justify-center gap-4">
              <a
                href="https://www.instagram.com/pastaray777"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-3 border border-gold/40 text-cream hover:text-gold hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition"
              >
                <Instagram className="h-5 w-5" />
              </a>

              <a
                href="https://www.facebook.com/raymond.e.allen"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-3 border border-gold/40 text-cream hover:text-gold hover:shadow-[0_0_18px_-2px_rgba(212,175,55,0.6)] transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <NavLink
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-gold hover:underline"
            >
              Full Contact Page
              <ArrowRight className="h-4 w-4" />
            </NavLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function HomeHero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-0"
      style={{
        backgroundImage: `url(${homeHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/80" />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <span className="eyebrow tracking-[0.25em] sm:tracking-[0.32em] text-[8px]  md:text-xs text-gold">
          Raymond E. Allen, Sr
        </span>

        <h1
          className="
            font-serif text-cream leading-[1.05]
            mt-4 sm:mt-5 
            text-3xl sm:text-5xl md:text-6xl lg:text-7xl
            [text-shadow:0_6px_40px_rgba(0,0,0,0.6)]
          "
        >
          Explore a World
        </h1>

        <h2
          className="
            font-serif italic text-[#e9e2d6]
            mt-3 sm:mt-6  
            text-xl sm:text-2xl md:text-3xl lg:text-6xl
            
            leading-snug
          "
        >
          Where Faith & <span className="text-gold font-serif">Creativity</span>{" "}
          Collide
        </h2>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <NavLink
            to="/about-book"
            className="
              gold-pulse-btn inline-flex items-center gap-2 sm:gap-3
              rounded-full border-2 border-gold bg-transparent
              px-6 sm:px-10 py-3 sm:py-3
              text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] sm:tracking-[0.3em]
              text-white
              hover:bg-gold hover:text-black hover:-translate-y-0.5
              transition-all duration-500
            "
          >
            View Book <ArrowRight size={16} />
          </NavLink>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold animate-bob z-10 cursor-pointer">
        <ChevronDown size={22} />
      </div>
    </section>
  );
}

function TestimonialCard({ source, quote, className = "" }) {
  return (
    <div
      className={`h-[160px] rounded-lg border border-gold/20 bg-black/60 p-6 transition hover:border-gold/60 hover:shadow-[0_0_22px_-4px_rgba(212,175,55,0.4)] ${className}`}
    >
      {source && (
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">
          {source}
        </p>
      )}

      {quote && (
        <p className="text-cream/80 italic text-sm leading-relaxed">
          "{quote}"
        </p>
      )}
    </div>
  );
}

function TestimonialSlide({ quote, author, active }) {
  return (
    <div
      className={`[grid-area:1/1] transition-all duration-700 ease-out ${
        active
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-95 pointer-events-none"
      }`}
    >
      <div className="flex justify-center gap-1 mb-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className="h-5 w-5 text-gold fill-gold"
            viewBox="0 0 24 24"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
        ))}
      </div>

      <p className="font-serif2 text-xl md:text-3xl italic leading-relaxed text-ink/90 mb-6">
        "{quote}"
      </p>

      <p className="text-sm uppercase tracking-[0.2em] text-[#6E0012]">
        {author}
      </p>
    </div>
  );
}

import { NavLink } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  PenTool,
  Cross,
  Users,
  Sparkles,
  Crown,
  Instagram,
  Facebook,
} from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { QuoteBlock, CTABand } from "../components/Sections.jsx";

import { motion } from "framer-motion";
import authorImage1 from "../assests/authorImage1.jpeg";
import { AUTHOR_BIO, BOOKS } from "../data/book.js";
import book5 from "../assests/book5.jpg";
export default function AboutAuthor() {
  const values = [
    {
      title: "Faith",
      description: "Anchored in the Word, lived out in love.",
      icon: Cross,
    },
    {
      title: "Creativity",
      description: "Stories and art that carry the Gospel.",
      icon: Sparkles,
    },
    {
      title: "Ministry",
      description: "Equipping believers to walk in purpose.",
      icon: BookOpen,
    },
    {
      title: "Leadership",
      description: "Raising up leaders of leaders.",
      icon: Crown,
    },
  ];
  return (
    <>
      <Hero
        eyebrow="Pastor Ray"
        title="Raymond E. Allen, Sr."
        sub="A Leader of Leaders and a Champion for Christ"
        tall={false}
      />

      <section className="py-20 px-6 bg-[#0D0D0D]">
        <div className=" w-full mx-auto sm:max-w-3xl space-y-7">
          {AUTHOR_BIO.sections.map((item) => (
            <Reveal key={item.id}>
              <DropCapParagraph dropCap>{item.content}</DropCapParagraph>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-[#0D0D0D] to-[#160206]">
        <div className="mx-auto max-w-7xl">
          <h2 class="text-center font-serif text-4xl md:text-5xl text-gold-gradient mb-14">
            Published Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {BOOKS.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0D0D0D]">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center font-serif text-4xl md:text-5xl text-gold-gradient mb-3">
              Our Mission
            </h2>

            <p className="text-center text-cream/70 mb-14 max-w-2xl mx-auto">
              Four pillars that shape every page, every pulpit, every encounter.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item) => (
              <Reveal key={item.title}>
                <FeatureCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-28 px-6 bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10),transparent_65%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(212, 175, 55) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.5em] text-gold mb-4">
              Founded 1975
            </p>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              Champions for Christ
            </h2>

            <p className="font-serif2 italic text-lg md:text-2xl text-gold mb-12">
              Coram Deo, Forward Ever, Forward Forever
            </p>
          </Reveal>
          <Reveal className="flex justify-center mb-14">
            <div className="relative">
              <div class="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.45),transparent_70%)] blur-3xl"></div>
              <div class="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#D4AF37]/40 via-[#7c3aed]/20 to-[#D4AF37]/40 blur-xl"></div>
              <img
                src={book5}
                alt="Champions for Christ, founded 1975"
                className="relative w-[260px] sm:w-[300px] md:w-[320px] h-auto rounded-xl shadow-[0_0_60px_-5px_rgba(212,175,55,0.6),0_0_120px_-20px_rgba(124,58,237,0.4)]"
              />
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            <Reveal>
              <div className="h-full rounded-xl border border-gold/25 bg-black/60 p-6 text-center transition hover:border-gold/70 hover:shadow-[0_0_30px_-6px_rgba(212,175,55,0.5)] hover:-translate-y-1">
                <div className="text-3xl mb-3 flex justify-center">📅</div>

                <h3 className="font-serif text-xl text-gold mb-2">Est. 1975</h3>

                <p className="text-sm text-cream/75 leading-relaxed">
                  A Legacy of Kingdom Leadership
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-full rounded-xl border border-gold/25 bg-black/60 p-6 text-center transition hover:border-gold/70 hover:shadow-[0_0_30px_-6px_rgba(212,175,55,0.5)] hover:-translate-y-1">
                <div className="text-3xl mb-3 flex justify-center">✝️</div>

                <h3 className="font-serif text-xl text-gold mb-2">Coram Deo</h3>

                <p className="text-sm text-cream/75 leading-relaxed">
                  Living Before the Face of God
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-full rounded-xl border border-gold/25 bg-black/60 p-6 text-center transition hover:border-gold/70 hover:shadow-[0_0_30px_-6px_rgba(212,175,55,0.5)] hover:-translate-y-1">
                <div className="text-3xl mb-3 flex justify-center">🏆</div>

                <h3 className="font-serif text-xl text-gold mb-2">Champions</h3>

                <p className="text-sm text-cream/75 leading-relaxed">
                  Raising Leaders Who Walk in Purpose
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <a
              href="https://www.raysworldofimagination.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
    inline-flex items-center gap-2 rounded-full
    bg-gradient-to-r from-[#E9C76A] via-[#D4AF37] to-[#B8860B]
    text-black px-9 py-4 text-xs font-semibold
    uppercase tracking-[0.22em]

    w-fit self-start

    hover:shadow-[0_0_30px_-2px_rgba(212,175,55,0.8)]
    hover:-translate-y-0.5 transition-all
  "
            >
              Learn More About Champions for Christ
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-[#0D0D0D] to-[#1a0408]">
        <div className="mx-auto max-w-3xl text-center">
          <div className="opacity-100">
            <h2
              className="
      font-serif text-4xl md:text-5xl
      text-gold-gradient
      mb-8
      text-center
    "
            >
              Walk With Pastor Ray
            </h2>

            <div className="flex justify-center gap-5">
              <a
                href="https://www.instagram.com/pastaray777"
                target="_blank"
                rel="noopener noreferrer"
                className="
        rounded-full p-5
        border border-gold/40
        text-cream

        hover:text-gold
        hover:shadow-[0_0_30px_-2px_rgba(212,175,55,0.7)]
        hover:scale-110

        transition-all
      "
              >
                <Instagram className="h-8 w-8" />
              </a>

              <a
                href="https://www.facebook.com/raymond.e.allen"
                target="_blank"
                rel="noopener noreferrer"
                className="
        rounded-full p-5
        border border-gold/40
        text-cream

        hover:text-gold
        hover:shadow-[0_0_30px_-2px_rgba(212,175,55,0.7)]
        hover:scale-110

        transition-all
      "
              >
                <Facebook className="h-8 w-8" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Hero({
  eyebrow,
  title,
  sub,
  ctaTo,
  ctaLabel,
  tall = true,
  floats = true,
}) {
  return (
    <section
      className={`relative ${tall ? "min-h-screen" : "min-h-[58vh]"} flex flex-col items-center justify-center text-center overflow-hidden
        animated-gradient pt-32 pb-16`}
    >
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
              src={authorImage1}
              alt="Raymond E. Allen, Sr."
              className="h-full w-full object-cover scale-105"
            />

            {/* subtle overlay for cinematic tone */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 hero-stars animate-twinkle opacity-90" />
      {floats && (
        <>
          <div className="hidden md:block absolute top-[20%] left-[10%] text-3xl opacity-50 animate-floaty">
            ✝
          </div>
          <div
            className="hidden md:block absolute top-[22%] right-[10%] text-2xl opacity-50 animate-floaty"
            style={{ animationDelay: "1.4s" }}
          >
            ✨
          </div>
          <div
            className="hidden md:block absolute bottom-[18%] left-[14%] text-2xl opacity-50 animate-floaty"
            style={{ animationDelay: "2.6s" }}
          >
            📖
          </div>
        </>
      )}
      <div className="relative z-10 max-w-4xl px-6">
        <span className="eyebrow tracking-[0.32em]">{eyebrow}</span>
        <h1 className="font-serif text-gold-gradient leading-[1.05] mt-3 mb-4 [text-shadow:0_6px_40px_rgba(0,0,0,0.6)] text-3xl sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {sub && (
          <p className="font-serif2 text-cream/80 text-lg sm:text-2xl max-w-2xl mx-auto italic">
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}

function DropCapParagraph({
  children,
  className = "",
  dropCap = false,
  dropCapColor = "var(--color-gold)",
}) {
  return (
    <p
      className={`
        text-cream/80 text-xs sm:text-lg
        ${
          dropCap
            ? `
          first-letter:font-serif
          first-letter:text-3xl
          sm:first-letter:text-5xl
          first-letter:text-gold
          first-letter:float-left
          first-letter:mr-3
          first-letter:relative
          
        `
            : ""
        }
        ${className}
      `}
      style={{
        "--dropcap-color": dropCapColor,
        lineHeight: 1.9,
      }}
    >
      {children}
    </p>
  );
}

// import { NavLink } from "react-router-dom";
function BookCard({ book }) {
  return (
    <NavLink to="/about-book" className="block group">
      <div
        className="
          cover-tilt relative aspect-[2/3]
          w-48 sm:w-56
          rounded-md overflow-hidden
          ring-1 ring-gold/30
          shadow-[0_25px_60px_-20px_rgba(212,175,55,0.4)]
          transition-transform duration-300
          group-hover:-translate-y-2 group-hover:shadow-[0_35px_80px_-25px_rgba(212,175,55,0.55)]
          mx-auto
        "
      >
        <img
          src={book.image}
          alt={book.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-gold/10" />
      </div>

      <p className="mt-4 font-display text-center text-cream group-hover:text-gold transition">
        {book.title}
      </p>
    </NavLink>
  );
}

function FeatureCard({ icon: Icon = Cross, title, description }) {
  return (
    <div className="group h-full rounded-xl border border-gold/20 bg-black/60 p-8 text-center transition hover:gold/60 hover:shadow-[0_0_30px_-6px_rgba(212,175,55,0.5)] hover:-translate-y-1">
      <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold group-hover:shadow-[0_0_20px_-2px_rgba(212,175,55,0.7)] transition">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="font-display text-2xl text-gold-gradient mb-2">{title}</h3>

      <p className="text-sm text-cream/70 leading-relaxed">{description}</p>
    </div>
  );
}

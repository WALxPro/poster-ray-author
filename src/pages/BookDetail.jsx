import { useMemo } from "react";
import { useParams, NavLink, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, PlayCircle, Star, Quote } from "lucide-react";

import Reveal from "../components/Reveal.jsx";
import FloatingCover from "../components/FloatingCover.jsx";
import BuyButtons from "../components/BuyButtons.jsx";
import { BOOKS } from "../data/book.js";

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          className={i < count ? "text-gold" : "text-[#3a3228]"}
          fill={i < count ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

export default function BookDetail() {
  const { bookId } = useParams();

  const book = useMemo(
    () => BOOKS.find((b) => b.id === bookId || b.anchor === bookId),
    [bookId]
  );

  // If the id in the URL doesn't match any book, send them back to the list.
  if (!book) return <Navigate to="/about-book" replace />;

  const currentIndex = BOOKS.findIndex((b) => b.id === book.id);
  const nextBook = BOOKS[(currentIndex + 1) % BOOKS.length];

  const handleWebsiteBuy = (b) => {
    // Stripe checkout code here
    console.log("Buy:", b);
  };

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden animated-gradient pt-32 pb-20 px-6">
        <div className="absolute inset-0 hero-stars animate-twinkle opacity-90" />

        <div className="relative z-10 container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center min-w-0">
          <Reveal direction="left" className="min-w-0">
            <FloatingCover book={book} />
          </Reveal>

          <Reveal direction="right" className="min-w-0">
           <NavLink
  to="/about-book"
  className="flex w-fit items-center mb-10 gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 bg-gradient-to-r from-[#8B0000] to-[#C8102E] text-cream hover:shadow-[0_0_22px_-2px_rgba(200,16,46,0.6)] hover:-translate-y-0.5"
>
  <ArrowLeft size={16} /> All Books
</NavLink>
          

            <span className="eyebrow tracking-[0.28em]">Raymond E. Allen, Sr.</span>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gold-gradient mt-3 mb-5 leading-tight">
              {book.title}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <Stars count={book.rating} />
            </div>

            {book.tagline && (
              <p className="font-serif2 italic text-[#e9e2d6] text-lg sm:text-xl leading-relaxed break-words">
                {book.tagline}
              </p>
            )}

            <div className="flex flex-wrap gap-4 mt-8">
              <NavLink
                to="/trailer"
                className="inline-flex items-center gap-2 rounded-full border border-gold text-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold/10 transition"
              >
                <PlayCircle size={16} /> Watch Trailer
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SYNOPSIS */}
      <section className="py-24 md:py-28 bg-[#0D0D0D] overflow-hidden">
        <div className="container mx-auto max-w-[820px] px-5 md:px-8 min-w-0">
          <Reveal direction="up">
            <div className="text-[0.75rem] tracking-[0.22em] uppercase text-[#a89c89] mb-4">
              About the Book
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gold-gradient mb-8 leading-tight">
              What it's about
            </h2>

            <div className="space-y-6">
              {(book.fullSynopsis ?? [book.shortSynopsis]).map((para, i) => (
                <p
                  key={i}
                  className="text-[#cfc4b3] text-base sm:text-lg leading-relaxed break-words"
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* BUY */}
      <section className="py-20 bg-[#120203] overflow-hidden">
        <div className="container mx-auto max-w-[820px] px-5 md:px-8 text-center min-w-0">
          <Reveal direction="up">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gold-gradient mb-3 leading-tight">
              Bring this book home
            </h2>
            <p className="text-[#cfc4b3] text-sm sm:text-base mb-8">
              Available on Amazon and directly from us.
            </p>
            <div className="flex justify-center">
              <BuyButtons amazonUrl={book.amazonUrl} onWebsiteBuy={() => handleWebsiteBuy(book)} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {book.testimonials?.length > 0 && (
        <section className="py-24 md:py-28 bg-[#0D0D0D] overflow-hidden">
          <div className="container mx-auto max-w-[1240px] px-5 md:px-8 min-w-0">
            <Reveal direction="up">
              <div className="text-center mb-14">
                <div className="text-[0.75rem] tracking-[0.22em] uppercase text-[#a89c89] mb-3">
                  What readers say
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gold-gradient leading-tight">
                  Testimonials
                </h2>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {book.testimonials.map((t, i) => (
                <Reveal key={i} direction="up" delay={i * 0.1}>
                  <figure className="h-full rounded-2xl border border-gold/15 bg-[#150808]/60 p-7 flex flex-col">
                    <Quote size={22} className="text-gold mb-4 opacity-70" />
                    <blockquote className="text-[#cfc4b3] text-sm sm:text-base leading-relaxed break-words flex-1">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-5 text-gold text-xs font-semibold uppercase tracking-[0.16em]">
                      {t.name}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEXT BOOK */}
      <section className="py-20 bg-[#120203] overflow-hidden">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8 min-w-0">
          <Reveal direction="up">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-gold/15 bg-[#0D0D0D]/60 p-8">
              <div>
                <div className="text-[0.72rem] tracking-[0.2em] uppercase text-[#a89c89] mb-2">
                  Next book
                </div>
                <div className="font-serif text-xl sm:text-2xl text-gold-gradient">
                  {nextBook.title}
                </div>
              </div>
              <NavLink
                to={`/book/${nextBook.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] to-[#B8860B] text-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_22px_-2px_rgba(212,175,55,0.6)] transition whitespace-nowrap"
              >
                Read More <ArrowRight size={16} />
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
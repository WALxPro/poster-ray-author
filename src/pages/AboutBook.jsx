import { NavLink } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import FloatingCover from "../components/FloatingCover.jsx";
import BookCarousel from "../components/BookCarousel.jsx";
import BuyButtons from "../components/BuyButtons.jsx";
import { BOOKS } from "../data/book.js";

function scrollToAnchor(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function BookSection({ book, reverse }) {
  const handleWebsiteBuy = (book) => {
    // Yahan Stripe checkout ka code aayega
    console.log("Buy:", book);
  };
  return (
    <section
      id={book.anchor}
      className={`py-24 md:py-28 scroll-mt-24 overflow-hidden ${
        reverse ? "bg-[#120203]" : "bg-[#0D0D0D]"
      }`}
    >
      <div className="container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center min-w-0">
        <Reveal
          direction={reverse ? "right" : "left"}
          className={`${reverse ? "md:order-2" : "md:order-1"} min-w-0`}
        >
          <FloatingCover book={book} />
        </Reveal>

        <Reveal
          direction={reverse ? "left" : "right"}
          className={`${reverse ? "md:order-1" : "md:order-2"} min-w-0`}
        >
          <span className="eyebrow ">Raymond E. Allen, Sr.</span>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-gold-gradient mb-5  mt-3 leading-tight">
            {book.title}
          </h2>
          <p className="text-[#cfc4b3] text-sm sm:text-lg mt-5 leading-relaxed break-words">
            {book.shortSynopsis}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <NavLink
              to={`/book/${book.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E9C76A] to-[#B8860B] text-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:shadow-[0_0_22px_-2px_rgba(212,175,55,0.6)] transition"
            >
              View Full Details <ArrowRight size={16} />
            </NavLink>

            <NavLink
              to="/trailer"
              className="inline-flex items-center gap-2 rounded-full border border-gold text-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold/10 transition"
            >
              <PlayCircle size={16} /> Watch Trailer
            </NavLink>
          </div>

          <div className="mt-7">
            <div className="text-[0.75rem] tracking-[0.18em] uppercase text-[#a89c89] mb-3">
              Buy Now
            </div>
            <BuyButtons
              amazonUrl={book.amazonUrl}
              onWebsiteBuy={handleWebsiteBuy}
            />
            
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function AboutBook() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[64vh] flex flex-col items-center justify-center text-center overflow-hidden animated-gradient pt-32 pb-16 px-6">
        <div className="absolute inset-0 hero-stars animate-twinkle opacity-90" />
        <div className="relative z-10 max-w-3xl px-6">
          <span className="eyebrow tracking-[0.32em]">Library Books</span>
          <h1
            className="font-serif text-gold mt-5 leading-[1.1] [text-shadow:0_6px_40px_rgba(0,0,0,0.6)]"
            style={{ fontSize: "clamp(2.2rem, 5.2vw, 4rem)" }}
          >
            About the Books
          </h1>
          <p
            className="font-serif2  text-[#e9e2d6] mt-6"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.5rem)" }}
          >
            Four books. One mission to inspire, heal, and uplift through faith
            and storytelling.
          </p>
        </div>
      </section>
      <div className="relative z-10 mt-12 w-full py-24 bg-gradient-to-b from-[#0D0D0D] via-[#1a0408]/60 to-[#0D0D0D] ">
        <BookCarousel books={BOOKS} onSelect={scrollToAnchor} />
      </div>
      {BOOKS.map((book, i) => (
        <BookSection key={book.id} book={book} reverse={i % 2 === 1} />
      ))}
    </>
  );
}

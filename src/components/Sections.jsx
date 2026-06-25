import { ChevronDown } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function Hero({ eyebrow, title, sub, ctaTo, ctaLabel, tall = true, floats = true }) {
  return (
    <section
      className={`relative ${tall ? 'min-h-screen' : 'min-h-[58vh]'} flex flex-col items-center justify-center text-center overflow-hidden
        animated-gradient pt-32 pb-16 px-6`}
    >
      <div className="absolute inset-0 hero-stars animate-twinkle opacity-90" />
      {floats && (
        <>
          <div className="hidden md:block absolute top-[20%] left-[10%] text-3xl opacity-50 animate-floaty">✝</div>
          <div className="hidden md:block absolute top-[22%] right-[10%] text-2xl opacity-50 animate-floaty" style={{ animationDelay: '1.4s' }}>✨</div>
          <div className="hidden md:block absolute bottom-[18%] left-[14%] text-2xl opacity-50 animate-floaty" style={{ animationDelay: '2.6s' }}>📖</div>
        </>
      )}
      <div className="relative z-10 max-w-4xl px-6">
        <span className="eyebrow tracking-[0.32em]">{eyebrow}</span>
        <h1 className="font-serif text-gold-gradient leading-[1.05] mt-3 mb-4 [text-shadow:0_6px_40px_rgba(0,0,0,0.6)] text-3xl sm:text-5xl md:text-6xl"
             >
          {title}
        </h1>
        {sub && (
          <p className="font-serif2 text-cream/80 text-lg sm:text-2xl max-w-2xl mx-auto " >
            {sub}
          </p>
        )}
        {ctaTo && (
          <NavLink to={ctaTo} className="btn btn-solid mt-10 inline-flex">
            {ctaLabel} <ArrowRight size={16} />
          </NavLink>
        )}
      </div>
      {tall && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold animate-bob z-10">
          <ChevronDown size={22} />
        </div>
      )}
    </section>
  );
}

export function QuoteBlock({ quote, by }) {
  return (
    <p className="quote-block">
      "{quote}"
      <span className="block not-italic font-sans mt-5 text-[0.85rem] tracking-[0.2em] uppercase text-cream">
        — {by}
      </span>
    </p>
  );
}

export function CTABand({ title, text, ctaTo, ctaLabel }) {
  return (
    <section className="text-center py-24 bg-ink border-t border-b border-gold/20"
      style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(200,16,46,0.35), transparent 60%)' }}>
      <div className="container mx-auto max-w-[1240px] px-5">
        <h2 className="font-serif mb-4" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>{title}</h2>
        <p className="text-[#cfc4b3] mb-9">{text}</p>
        <NavLink to={ctaTo} className="btn btn-solid inline-flex">
          {ctaLabel} <ArrowRight size={16} />
        </NavLink>
      </div>
    </section>
  );
}

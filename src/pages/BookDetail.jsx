import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import BookCover from '../components/BookCover.jsx';
import { Hero, CTABand } from '../components/Sections.jsx';

const SPECS = [
  { label: 'Author', value: 'Raymond E. Allen, Sr.' },
  { label: 'Illustrations', value: 'Original, hand-rendered' },
  { label: 'Genre', value: 'Christian Fiction / Allegory' },
  { label: 'Audience', value: 'Family / All Ages' },
  { label: 'Publisher', value: 'Chicagowrite Studio' },
];

const CHAPTERS = [
  { tag: 'Chapter One', title: 'The Calling', text: 'A young believer hears a voice that will change the course of New Eden forever.' },
  { tag: 'Chapter Five', title: 'The Trial', text: "Faith is tested in the shadow of the kingdom's darkest hour." },
  { tag: 'Final Chapter', title: 'The Champions Rise', text: 'A triumphant stand reveals what it truly means to be a champion for Christ.' },
];

export default function BookDetail() {
  return (
    <>
      <Hero eyebrow="Book Details" title={<>Inside <span className="font-serif2 italic text-gold">New Eden</span></>} tall={false} floats={false} />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <Reveal direction="left">
            <BookCover>
              <div className="absolute inset-0 bg-gradient-to-br from-[#1c1010] via-[#3a0a0a] to-[#1c1010] flex items-center justify-center p-9 text-center">
                <div>
                  <div className="eyebrow mb-4">A Novel</div>
                  <h3 className="font-serif text-cream text-2xl leading-snug">
                    The Champions of<br /><span className="text-gold">New Eden</span>
                  </h3>
                  <div className="divider center" />
                  <p className="font-serif2 italic text-[#cfae6a]">Raymond E. Allen, Sr.</p>
                </div>
              </div>
            </BookCover>
          </Reveal>

          <Reveal direction="right">
            <span className="eyebrow">Specifications</span>
            <div className="divider" />
            <h2 className="font-serif" style={{ fontSize: 'clamp(1.9rem,3.6vw,3rem)' }}>Everything You Need to Know</h2>
            <div className="mt-7 grid gap-3">
              {SPECS.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex justify-between pb-3 ${i < SPECS.length - 1 ? 'border-b border-gold/20' : ''}`}
                >
                  <span className="text-[#a89c89]">{s.label}</span>
                  <span className="text-gold">{s.value}</span>
                </div>
              ))}
            </div>
            <NavLink to="/contact" className="btn btn-solid mt-8 inline-flex">
              Inquire About a Copy <ArrowRight size={16} />
            </NavLink>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-inksoft">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="text-center max-w-xl mx-auto mb-14">
            <span className="eyebrow">Chapter Glimpses</span>
            <h2 className="font-serif mt-3" style={{ fontSize: 'clamp(1.9rem,3.6vw,3rem)' }}>A Story Unfolding</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-9">
            {CHAPTERS.map((c, i) => (
              <Reveal key={c.title} delay={i * 110}>
                <div className="card h-full">
                  <span className="tag-pill">{c.tag}</span>
                  <h4 className="font-serif text-cream text-lg mt-5">{c.title}</h4>
                  <p className="text-[#cfc4b3] mt-3">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Watch the Story Come Alive"
        text="Experience the official trailer for The Champions of New Eden."
        ctaTo="/trailer"
        ctaLabel="Watch Trailer"
      />
    </>
  );
}

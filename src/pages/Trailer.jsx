import { PlayCircle } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { Hero, CTABand } from "../components/Sections.jsx";
import { Play } from "lucide-react";
import book1 from "../assests/book1.jpg";
import book2 from "../assests/book2.jpg";
import book3 from "../assests/book3.jpg";
import book4 from "../assests/book4.jpg";
import trailer3 from "../assests/trailer3.mp4"
export default function Trailer() {
  return (
    <>
      <Hero
        eyebrow="Watch"
        title="Book Trailersr"
        sub="Step inside each story, visually, cinematically, heart-first."
        tall={false}
        floats={false}
      />

      <TrailerGrid />
    </>
  );
}

import { useState } from "react";

function VideoCard({ title, description, image, video }) {
  const [play, setPlay] = useState(false);

  return (
    <div className="rounded-2xl border border-gold/30 bg-black/60 overflow-hidden hover:border-gold/60 hover:shadow-[0_0_30px_-6px_rgba(212,175,55,0.5)] transition">
      {/* VIDEO AREA */}
      <div className="relative aspect-video group">
        {!play ? (
          <>
            {/* Thumbnail */}
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Play Button */}
            <button
              onClick={() => setPlay(true)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={`Play ${title}`}
            >
              <div className="h-10 w-10 sm:h-20 sm:w-20 rounded-full bg-gold text-black  glow-pulse group-hover:scale-110  flex items-center justify-center hover:scale-110 transition shadow-lg">
                <Play className="h-5 w-5 sm:h-9 sm:w-9 text-black ml-1" />
              </div>
            </button>
          </>
        ) : (
          /* YouTube IFRAME (INLINE PLAY) */
          // <iframe
          //   className="w-full h-full"
          //   src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          //   title={title}
          //   frameBorder="0"
          //   allow="autoplay; encrypted-media"
          //   allowFullScreen
          // />
          <video
  className="w-full h-full object-cover"
  controls
  autoPlay
>
  <source src={video} type="video/mp4" />
</video>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-6 border-t border-gold/30">
        <h3 className="font-serif text-lg sm:text-2xl text-gold-gradient mb-2">
          {title}
        </h3>

        <p className="text-cream/70 text-xs sm:text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function TrailerGrid() {
  return (
    <section className="py-20 px-6 bg-[#0D0D0D]">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-8">
        <Reveal>
          <VideoCard
            title="Sensitivity: The Husband's Ministry to His Wife"
            description="A deeply personal tribute honoring his late wife, Alma Jean Coleman Allen, and a ministry guide for husbands."
            image={book1}
            videoId="VIDEO_ID_1"
          />
        </Reveal>
        <Reveal>
          <VideoCard
            title="Ray Nuggets"
            description="Inspired by Proverbs 25:11, the right word spoken at the right time."
            image={book2}
            videoId="VIDEO_ID_2"
          />
        </Reveal>
        <Reveal>
          <VideoCard
            title="The Ugly Little Fish"
            description="Join our lovable little fish on a heartwarming journey of self-discovery, as he learns that being different is what makes him truly special. A gentle, beautifully illustrated story that teaches children the importance of self-acceptance and inner beauty."
            image={book3}
              video={trailer3}

          />
        </Reveal>
        <Reveal>
          <VideoCard
            title="From Jesus to Santa Claus"
            description="A heartwarming holiday story bridging faith and the magic of the season."
            image={book4}
            videoId="VIDEO_ID_4"
          />
        </Reveal>
      </div>
    </section>
  );
}

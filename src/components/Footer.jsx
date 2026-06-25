import { NavLink } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-author', label: 'About the Author' },
  { to: '/about-book', label: 'About the Book' },
  { to: '/trailer', label: 'Trailer' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-gold/30 pt-16">
      <div className="container mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 md:gap-12 md:grid-cols-[1.4fr_1fr_1fr] pb-12">
          <div>
            <NavLink to="/">
              <Logo />
            </NavLink>
            <p className="font-serif2 italic text-[#cfc4b3] mt-4 max-w-xs">
              "Explore a World Where Faith and Creativity Collide."
            </p>
          </div>

          <div>
            <h4 className="font-serif text-gold text-[1.05rem] mb-4">Quick Links</h4>
            <nav className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="py-1.5 text-[#cfc4b3] text-[0.92rem] transition-all duration-200 hover:text-gold hover:pl-1.5"
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-serif text-gold text-[1.05rem] mb-4">Connect</h4>
            <div className="flex gap-3.5 mb-5">
              <a
                href="https://www.instagram.com/pastaray777"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-gold/45 flex items-center justify-center text-cream transition-all duration-300 hover:text-gold hover:border-gold hover:shadow-[0_0_16px_rgba(212,175,55,0.55)] hover:-translate-y-0.5"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://www.facebook.com/raymond.e.allen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-gold/45 flex items-center justify-center text-cream transition-all duration-300 hover:text-gold hover:border-gold hover:shadow-[0_0_16px_rgba(212,175,55,0.55)] hover:-translate-y-0.5"
              >
                <Facebook size={17} />
              </a>
            </div>
            <div className="font-serif text-gold text-[1.05rem]">Chicagowrite</div>
            <div className="text-[#a89c89] text-[0.88rem] mt-1 leading-relaxed">
              Creative Writing &amp; Illustration Studio
              <br />
              Fulton Market District, Chicago
            </div>
          </div>
        </div>

        <div className="border-t border-gold/30 py-5 text-center text-[0.82rem] text-[#8a7e6c] tracking-wide">
          &copy; 2026 Raymond E. Allen, Sr. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

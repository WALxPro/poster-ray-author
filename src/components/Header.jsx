import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-author', label: 'About the Author' },
  { to: '/about-book', label: 'About the Book' },
  { to: '/trailer', label: 'Trailer' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] flex items-center transition-all duration-300
      ${scrolled
        ? 'h-[72px] bg-black/90 backdrop-blur-md border-b border-gold/55 shadow-[0_2px_30px_rgba(200,16,46,0.18)]'
        : 'h-[84px] bg-transparent border-b border-transparent'}`}
    >

      <div className="container mx-auto max-w-[1240px] px-5 lg:px-8 w-full flex items-center justify-between">


        {/* Logo */}
        <NavLink to="/" onClick={() => setOpen(false)}>
          <Logo />
        </NavLink>


        {/* NAV */}
        <nav
          className={`
          fixed top-[70px] left-0 right-0

          lg:static lg:flex lg:items-center lg:gap-9

          flex flex-col lg:flex-row

          bg-black/98 lg:bg-transparent

          overflow-hidden transition-all duration-300

          lg:max-h-none

          ${open
            ? 'max-h-[420px] py-4 bg-black'
            : 'max-h-0 lg:max-h-none'}
          `}
        >

          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `
                w-full lg:w-auto
                text-center lg:text-left

                px-8 lg:px-0
                py-3 lg:py-0

                border-b lg:border-0
                border-white/5

                nav-link

                ${isActive ? 'active' : ''}
                `
              }
            >
              {l.label}
            </NavLink>
          ))}

        </nav>


        {/* Social Icons */}
        <div className="hidden lg:flex items-center gap-4">

          <a
            href="https://www.instagram.com/pastaray777"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-cream transition-all duration-300 hover:text-gold hover:border-gold"
          >
            <Instagram size={17} />
          </a>


          <a
            href="https://www.facebook.com/raymond.e.allen"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-cream transition-all duration-300 hover:text-gold hover:border-gold"
          >
            <Facebook size={17} />
          </a>

        </div>



        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gold"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>


      </div>

    </header>
  );
}
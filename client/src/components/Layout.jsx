import { Link, NavLink } from 'react-router-dom';
import { Phone, Mail, Clock, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/book-a-table', label: 'Book a Table' },
];

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf8ef] text-[#3b1206]">
      {/* Top Rust-Brown Info Bar */}
      <div className="bg-[#6d1e08] text-[#fdf8ef] text-xs py-2.5 px-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#f7be2b]" />
              +33 1 39 00 00 00
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#f7be2b]" />
              reservations@chickenbenettes.fr
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#f7be2b]" />
              Mon–Sun: 11:30 AM – 11:00 PM
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {['in', 'f', 'ig', 'x'].map((label) => (
              <a
                key={label}
                href="#contact"
                aria-label={label}
                className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 text-[10px] font-bold uppercase text-white/90 hover:bg-[#f7be2b] hover:text-[#3b1206] hover:border-[#f7be2b] transition"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-50 bg-[#fdf8ef]/95 backdrop-blur-md border-b border-[#e8dcc8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 py-4">
          <Link to="/" className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#6d1e08]">
            CHICKEN BENETTES
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3b1206]">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `transition hover:text-[#6d1e08] ${
                    isActive ? 'font-bold text-[#6d1e08] underline decoration-[#f7be2b] decoration-2 underline-offset-4' : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/book-a-table"
              className="rounded-full bg-[#f7be2b] px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#3b1206] shadow-sm transition hover:bg-[#eab01e]"
            >
              Book a Table
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg border border-[#d6c4ab] p-2 text-[#6d1e08]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#e8dcc8] bg-[#fdf8ef] px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-1.5 text-sm font-medium ${
                    isActive ? 'font-bold text-[#6d1e08]' : 'text-[#3b1206]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Shared Footer with Yellow CTA Banner & Giant Wordmark */}
      <footer className="bg-[#6d1e08] text-[#fdf8ef] pt-14 pb-0 px-4 sm:px-8 mt-16">
        <div className="mx-auto max-w-7xl">
          {/* Yellow CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-[#f7be2b] px-6 py-12 sm:px-14 sm:py-16 text-center text-[#3b1206] shadow-xl">
            {/* Floating price-tagged dishes */}
            <div className="hidden md:block absolute left-6 top-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=220&q=80"
                  alt="Tacos XL"
                  className="h-24 w-28 rounded-2xl object-cover shadow-md border-2 border-white -rotate-6"
                />
                <span className="absolute -top-2 -right-3 rounded-full bg-[#6d1e08] px-2.5 py-1 text-xs font-extrabold text-white rotate-6">
                  €14.50
                </span>
              </div>
            </div>

            <div className="hidden md:block absolute right-6 top-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=220&q=80"
                  alt="Double Géant"
                  className="h-24 w-28 rounded-2xl object-cover shadow-md border-2 border-white rotate-6"
                />
                <span className="absolute -top-2 -left-3 rounded-full bg-[#6d1e08] px-2.5 py-1 text-xs font-extrabold text-white -rotate-6">
                  €13.50
                </span>
              </div>
            </div>

            <div className="hidden lg:block absolute left-10 bottom-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=220&q=80"
                  alt="Hot Wings"
                  className="h-20 w-24 rounded-2xl object-cover shadow-md border-2 border-white rotate-3"
                />
                <span className="absolute -top-2 -left-2 rounded-full bg-[#6d1e08] px-2.5 py-1 text-xs font-extrabold text-white">
                  €10.00
                </span>
              </div>
            </div>

            <div className="hidden lg:block absolute right-10 bottom-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=220&q=80"
                  alt="Menu Familial B"
                  className="h-20 w-24 rounded-2xl object-cover shadow-md border-2 border-white -rotate-3"
                />
                <span className="absolute -top-2 -right-2 rounded-full bg-[#6d1e08] px-2.5 py-1 text-xs font-extrabold text-white">
                  €24.30
                </span>
              </div>
            </div>

            <h2 className="font-display mx-auto max-w-lg text-3xl sm:text-4xl font-extrabold uppercase leading-tight text-[#5a1604]">
              Are You Hungry?
              <br />
              We&apos;re Ready.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-xs sm:text-sm text-[#4a1809]/90 leading-relaxed">
              Book a table or explore our crispy French chicken menus — fresh ingredients,
              24-hour marinades, zero compromises.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/book-a-table"
                className="rounded-full bg-[#6d1e08] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#521404]"
              >
                Book a Table
              </Link>
              <Link
                to="/menu"
                className="rounded-full border border-[#6d1e08] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-[#3b1206] transition hover:bg-[#6d1e08] hover:text-white"
              >
                Order Now
              </Link>
            </div>
          </div>

          {/* Footer Middle Info */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              CHICKEN BENETTES
            </span>
            <div className="flex flex-wrap items-center gap-5 text-xs text-white/85">
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#f7be2b]" /> +33 1 39 00 00 00
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#f7be2b]" /> reservations@chickenbenettes.fr
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#f7be2b]" /> Mon–Sun: 11:30 AM – 11:00 PM
              </span>
            </div>
          </div>

          {/* Footer Nav Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-5 border-b border-white/15 text-xs text-white/80">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-[#f7be2b] transition">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Copyright + Socials */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-white/75">
            <p>
              Copyright © {new Date().getFullYear()}{' '}
              <span className="text-[#f7be2b] font-semibold">Chicken Benettes</span>. All
              Rights Reserved.
            </p>
            <div className="flex items-center gap-2.5">
              {['in', 'f', 'ig', 'x'].map((label) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[10px] font-bold uppercase text-white hover:bg-[#f7be2b] hover:text-[#3b1206] hover:border-[#f7be2b] transition"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Giant Wordmark */}
          <div className="overflow-hidden pt-2 text-center select-none">
            <span className="font-display block text-[11vw] sm:text-[9.5vw] font-extrabold uppercase leading-[0.82] tracking-tighter text-[#fdf8ef]">
              BENETTES
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

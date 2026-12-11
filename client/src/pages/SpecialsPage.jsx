import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

export default function SpecialsPage() {
  const specials = MENU_ITEMS.filter((item) => item.badge || item.price >= 13);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <div className="rounded-3xl bg-[#6d1e08] px-8 py-12 text-white text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7be2b] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#3b1206]">
          <Flame className="h-3.5 w-3.5" /> Chef&apos;s Specials
        </span>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl font-extrabold uppercase">
          Signature Picks &amp; Family Platters
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          Our highest-rated French tacos, double burgers, and shareable family boxes.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {specials.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white p-4 shadow-sm border border-[#efe4d2] flex flex-col justify-between"
          >
            <div>
              <img
                src={item.image}
                alt={item.name}
                className="h-52 w-full rounded-xl object-cover"
              />
              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-extrabold uppercase text-[#5a1604]">
                  {item.name}
                </h3>
                <span className="rounded-full bg-[#f7be2b] px-3 py-1 font-display text-xs font-extrabold text-[#3b1206]">
                  €{item.price.toFixed(2)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5e3a2c] leading-relaxed">
                {item.description}
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#6d1e08] py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#8a280c]"
            >
              Book a Table for This <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

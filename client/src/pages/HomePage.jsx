import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Play, Star } from 'lucide-react';
import { CATEGORY_ICONS, MENU_CATEGORIES, MENU_ITEMS, TESTIMONIALS } from '../data/menuData';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('All Meals');

  const specialItems =
    activeTab === 'All Meals'
      ? MENU_ITEMS.slice(0, 4)
      : MENU_ITEMS.filter((item) => item.category === activeTab).slice(0, 4);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0a1d3f] min-h-[460px] sm:min-h-[520px] flex items-end">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80"
            alt="Chicken Benettes Kitchen"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1d3f]/95 via-[#0f2b5b]/65 to-transparent" />

          <div className="relative z-10 max-w-xl p-8 sm:p-14 text-white">
            <span className="inline-block rounded-full bg-[#38bdf8] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#0a1d3f] mb-4">
              Le Pecq • Marly-le-Roi
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight">
              Flavor That Feels{' '}
              <span className="font-serif-accent italic lowercase text-[#38bdf8]">
                like home.
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              Freshly marinated French crispy chicken, loaded Tacos XL, and signature
              burgers crafted daily for unforgettable taste.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-a-table"
                className="rounded-full bg-[#2563eb] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Book a Table
              </Link>
              <Link
                to="/menu"
                className="rounded-full border border-white/60 px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#0f2b5b]"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Meal Menus (Circular Icons) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-16 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0f2b5b]">
          Our Meal Menus
        </h2>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORY_ICONS.map((cat) => (
            <Link
              key={cat.name}
              to={`/menu?category=${encodeURIComponent(cat.category)}`}
              className="group flex flex-col items-center"
            >
              <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-white p-2 shadow-md border border-[#dbeafe] transition group-hover:scale-105 group-hover:border-[#38bdf8]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="mt-3 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0f2b5b] group-hover:text-[#2563eb]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Why Choose Us Collage */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 relative grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
              alt="Crispy Burger"
              className="h-80 sm:h-96 w-full rounded-2xl object-cover shadow-md"
            />
            <div className="grid gap-4">
              <img
                src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
                alt="Chicken Dish"
                className="h-44 w-full rounded-2xl object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
                alt="French Tacos"
                className="h-44 w-full rounded-2xl object-cover shadow-md"
              />
            </div>
            <Link
              to="/about"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 items-center justify-center rounded-full bg-[#38bdf8] text-[#0a1d3f] shadow-xl border-4 border-[#f3f7fc] hover:scale-110 transition"
              aria-label="Our Story"
            >
              <Play className="h-7 w-7 fill-[#0a1d3f] ml-1" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-tight text-[#0f2b5b]">
              Why Choose{' '}
              <span className="font-serif-accent italic lowercase text-[#2563eb]">
                Chicken
              </span>{' '}
              Benettes?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
              We don&apos;t just serve food — we craft unforgettable crispy experiences
              with quality, speed, and French street-food passion. Every cut is marinated
              for 24 hours and cooked fresh to order.
            </p>
            <h3 className="font-display mt-6 text-sm font-extrabold uppercase tracking-wider text-[#0f2b5b]">
              Fresh Ingredients, Always
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1e3a5f]">
              {[
                '24-Hour Signature Marinades',
                'House-Made Cheese & Spicy Sauces',
                '100% Fresh Selected Poultry',
                'Served Hot with Fries & 33cl Drink',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2563eb] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <Link
              to="/menu"
              className="mt-7 inline-block rounded-full bg-[#38bdf8] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-[#0a1d3f] shadow-sm transition hover:bg-[#7dd3fc]"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Chef's Special Picks (Royal Navy Section) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 my-12">
        <div className="rounded-3xl bg-[#0f2b5b] px-6 py-14 sm:px-12 text-white">
          <h2 className="font-display text-center text-3xl sm:text-4xl font-extrabold uppercase">
            Chef&apos;s Special Picks
          </h2>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 border-b border-white/15 pb-4">
            {MENU_CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium transition ${
                  activeTab === tab
                    ? 'text-[#38bdf8] font-bold border-b-2 border-[#38bdf8]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialItems.map((item) => (
              <Link
                key={item.id}
                to="/menu"
                className="group rounded-2xl bg-[#f3f7fc] p-3.5 text-[#0f2b5b] shadow-lg transition hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase text-[#0f2b5b] line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#334155]">
                      Price: €{item.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#38bdf8] text-[#0a1d3f] transition group-hover:bg-[#0f2b5b] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Happy Customers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-14">
        <h2 className="font-display text-center text-3xl sm:text-4xl font-extrabold uppercase text-[#0f2b5b]">
          Our Happy Customers
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => {
            const isFeatured = idx === 1;
            return (
              <div
                key={t.name}
                className={`rounded-2xl p-7 shadow-md flex flex-col justify-between ${
                  isFeatured
                    ? 'bg-[#0f2b5b] text-white'
                    : 'bg-white text-[#0f2b5b] border border-[#dbeafe]'
                }`}
              >
                <div>
                  <div className="flex gap-1 text-[#38bdf8]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#38bdf8]" />
                    ))}
                  </div>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/90' : 'text-[#334155]'
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div
                  className={`mt-6 border-t pt-4 ${
                    isFeatured ? 'border-white/15' : 'border-[#dbeafe]'
                  }`}
                >
                  <p className="font-display text-xs font-extrabold uppercase">
                    {t.name}
                  </p>
                  <p
                    className={`text-xs ${
                      isFeatured ? 'text-white/70' : 'text-[#64748b]'
                    }`}
                  >
                    {t.location}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Our Dish Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0f2b5b]">
            Our Dish Gallery
          </h2>
          <Link
            to="/gallery"
            className="text-xs font-display font-extrabold uppercase tracking-wider text-[#0f2b5b] underline decoration-[#38bdf8] decoration-2 underline-offset-4"
          >
            View All →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
            alt="Signature Burger"
            className="h-64 sm:h-full w-full rounded-2xl object-cover shadow-sm"
          />
          <div className="grid gap-4">
            <img
              src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
              alt="Tacos XL"
              className="h-44 w-full rounded-2xl object-cover shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80"
              alt="Hot Wings"
              className="h-44 w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
          <div className="grid gap-4">
            <img
              src="https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
              alt="Crispy Tenders"
              className="h-44 w-full rounded-2xl object-cover shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
              alt="Family Platter"
              className="h-44 w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

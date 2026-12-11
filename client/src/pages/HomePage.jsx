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
        <div className="relative overflow-hidden rounded-3xl bg-[#1a0b06] min-h-[460px] sm:min-h-[520px] flex items-end">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80"
            alt="Chicken Benettes Kitchen"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0804]/95 via-[#1a0804]/60 to-transparent" />

          <div className="relative z-10 max-w-xl p-8 sm:p-14 text-white">
            <span className="inline-block rounded-full bg-[#f7be2b] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#3b1206] mb-4">
              Le Pecq • Marly-le-Roi
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight">
              Flavor That Feels{' '}
              <span className="font-serif-accent italic lowercase text-[#f7be2b]">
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
                className="rounded-full bg-[#6d1e08] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#8a280c]"
              >
                Book a Table
              </Link>
              <Link
                to="/menu"
                className="rounded-full border border-white/60 px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#3b1206]"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Meal Menus (Circular Icons) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-16 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#6d1e08]">
          Our Meal Menus
        </h2>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORY_ICONS.map((cat) => (
            <Link
              key={cat.name}
              to={`/menu?category=${encodeURIComponent(cat.category)}`}
              className="group flex flex-col items-center"
            >
              <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-white p-2 shadow-md border border-[#efe4d2] transition group-hover:scale-105 group-hover:border-[#f7be2b]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="mt-3 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#5a1604] group-hover:text-[#d97706]">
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
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 items-center justify-center rounded-full bg-[#f7be2b] text-[#6d1e08] shadow-xl border-4 border-[#fdf8ef] hover:scale-110 transition"
              aria-label="Our Story"
            >
              <Play className="h-7 w-7 fill-[#6d1e08] ml-1" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-tight text-[#6d1e08]">
              Why Choose{' '}
              <span className="font-serif-accent italic lowercase text-[#d97706]">
                Chicken
              </span>{' '}
              Benettes?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5e3a2c] leading-relaxed">
              We don&apos;t just serve food — we craft unforgettable crispy experiences
              with quality, speed, and French street-food passion. Every cut is marinated
              for 24 hours and cooked fresh to order.
            </p>
            <h3 className="font-display mt-6 text-sm font-extrabold uppercase tracking-wider text-[#6d1e08]">
              Fresh Ingredients, Always
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#4a281c]">
              {[
                '24-Hour Signature Marinades',
                'House-Made Cheese & Spicy Sauces',
                '100% Fresh Selected Poultry',
                'Served Hot with Fries & 33cl Drink',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#f7be2b] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <Link
              to="/menu"
              className="mt-7 inline-block rounded-full bg-[#f7be2b] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-[#3b1206] shadow-sm transition hover:bg-[#eab01e]"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Chef's Special Picks (Rust-Brown Section) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 my-12">
        <div className="rounded-3xl bg-[#6d1e08] px-6 py-14 sm:px-12 text-white">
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
                    ? 'text-[#f7be2b] font-bold border-b-2 border-[#f7be2b]'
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
                className="group rounded-2xl bg-[#fdf8ef] p-3.5 text-[#3b1206] shadow-lg transition hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase text-[#5a1604] line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#7a4b3a]">
                      Price: €{item.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7be2b] text-[#3b1206] transition group-hover:bg-[#6d1e08] group-hover:text-white">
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
        <h2 className="font-display text-center text-3xl sm:text-4xl font-extrabold uppercase text-[#6d1e08]">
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
                    ? 'bg-[#6d1e08] text-white'
                    : 'bg-white text-[#3b1206] border border-[#efe4d2]'
                }`}
              >
                <div>
                  <div className="flex gap-1 text-[#f7be2b]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#f7be2b]" />
                    ))}
                  </div>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/90' : 'text-[#5e3a2c]'
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div
                  className={`mt-6 border-t pt-4 ${
                    isFeatured ? 'border-white/15' : 'border-[#efe4d2]'
                  }`}
                >
                  <p className="font-display text-xs font-extrabold uppercase">
                    {t.name}
                  </p>
                  <p
                    className={`text-xs ${
                      isFeatured ? 'text-white/70' : 'text-[#8c6252]'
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
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#6d1e08]">
            Our Dish Gallery
          </h2>
          <Link
            to="/gallery"
            className="text-xs font-display font-extrabold uppercase tracking-wider text-[#6d1e08] underline decoration-[#f7be2b] decoration-2 underline-offset-4"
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

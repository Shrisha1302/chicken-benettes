import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function MenusPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All Meals';
  const [activeCategory, setActiveCategory] = useState(
    MENU_CATEGORIES.includes(initialCat) ? initialCat : 'All Meals'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCat = activeCategory === 'All Meals' || item.category === activeCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <div className="rounded-3xl bg-[#0f2b5b] px-8 py-12 text-white text-center">
        <span className="inline-block rounded-full bg-[#38bdf8] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#0a1d3f]">
          La Carte Complète
        </span>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl font-extrabold uppercase">
          Our Full Menu
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          All solo menus are served with crispy French fries and a 33cl drink of your
          choice.
        </p>

        <div className="mx-auto mt-7 max-w-md relative">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#0f2b5b]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Tacos, Wings, Montagnard..."
            className="w-full rounded-full bg-[#f3f7fc] py-3 pl-11 pr-4 text-sm text-[#0f2b5b] placeholder-[#64748b] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {MENU_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider transition ${
              activeCategory === category
                ? 'bg-[#0f2b5b] text-white shadow-sm'
                : 'bg-white text-[#0f2b5b] border border-[#dbeafe] hover:border-[#2563eb]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm border border-[#dbeafe] transition hover:shadow-md"
          >
            <div>
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full rounded-xl object-cover"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#38bdf8] px-3 py-1 font-display text-[10px] font-extrabold uppercase text-[#0a1d3f]">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-extrabold uppercase text-[#0f2b5b]">
                  {item.name}
                </h3>
                <span className="shrink-0 rounded-full bg-[#0f2b5b] px-3 py-1 font-display text-xs font-extrabold text-white">
                  €{item.price.toFixed(2)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                {item.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#dbeafe] pt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                {item.category}
              </span>
              <Link
                to="/book-a-table"
                className="inline-flex items-center gap-1 font-display text-xs font-extrabold uppercase text-[#0f2b5b] hover:text-[#2563eb]"
              >
                Reserve <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

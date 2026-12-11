import { MENU_ITEMS } from '../data/menuData';

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <div className="text-center">
        <span className="inline-block rounded-full bg-[#38bdf8] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#0a1d3f]">
          Visual Feast
        </span>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl font-extrabold uppercase text-[#0f2b5b]">
          Our Dish Gallery
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#334155]">
          Golden crunch, melted raclette, and loaded French tacos straight from our
          kitchen.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {MENU_ITEMS.slice(0, 8).map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-[#dbeafe]"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a1d3f]/90 to-transparent p-4 text-white">
              <p className="font-display text-sm font-extrabold uppercase">{item.name}</p>
              <p className="text-xs text-[#38bdf8] font-bold">€{item.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

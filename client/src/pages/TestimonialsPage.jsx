import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/menuData';

export default function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <div className="text-center">
        <span className="inline-block rounded-full bg-[#f7be2b] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#3b1206]">
          Guest Reviews
        </span>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl font-extrabold uppercase text-[#6d1e08]">
          Our Happy Customers
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#5e3a2c]">
          Real feedback from our regulars in Le Pecq, Marly-le-Roi, and beyond.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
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
                <p className="font-display text-xs font-extrabold uppercase">{t.name}</p>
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
    </div>
  );
}

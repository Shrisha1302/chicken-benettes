import { Link } from 'react-router-dom';
import { Award, ChefHat, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full bg-[#38bdf8] px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#0a1d3f]">
            Our Story
          </span>
          <h1 className="font-display mt-4 text-4xl sm:text-5xl font-extrabold uppercase leading-tight text-[#0f2b5b]">
            Crafted in{' '}
            <span className="font-serif-accent italic lowercase text-[#2563eb]">
              Le Pecq
            </span>{' '}
            With Passion.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            Born in the Le Pecq / Marly-le-Roi community, Chicken Benettes brings together
            French street-food generosity and golden crispy chicken craftsmanship. Every
            cut is marinated for 24 hours in our house spice blends and cooked fresh to
            order.
          </p>
          <div className="mt-6 space-y-3 text-sm text-[#0f2b5b]">
            {[
              '100% fresh poultry, never frozen',
              'Signature Montagnard, Boursin, and Thai recipes',
              'Warm dine-in hospitality & fast takeaway',
            ].map((item) => (
              <p key={item} className="flex items-center gap-2.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#2563eb]" />
                {item}
              </p>
            ))}
          </div>
          <Link
            to="/book-a-table"
            className="mt-8 inline-block rounded-full bg-[#0f2b5b] px-7 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#163a78]"
          >
            Reserve Your Table
          </Link>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
            alt="Kitchen Craft"
            className="h-72 w-full rounded-2xl object-cover shadow-md"
          />
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
            alt="Gourmet Burger"
            className="h-72 w-full rounded-2xl object-cover shadow-md mt-8"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: 'Selected Quality',
            desc: 'Strict kitchen hygiene and fresh daily poultry preparation.',
          },
          {
            icon: ChefHat,
            title: 'House Marinades',
            desc: '24-hour herb & spice marinades mixed in our own kitchen.',
          },
          {
            icon: Sparkles,
            title: 'Neighborhood Favorite',
            desc: 'Loved across Le Pecq, Marly-le-Roi, and Saint-Germain-en-Laye.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl bg-white p-7 border border-[#dbeafe] shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#38bdf8] text-[#0a1d3f]">
              <card.icon className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-5 text-lg font-extrabold uppercase text-[#0f2b5b]">
              {card.title}
            </h3>
            <p className="mt-2 text-sm text-[#334155]">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

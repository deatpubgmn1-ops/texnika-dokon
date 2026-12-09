import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onShowPromos: () => void;
}

export function Hero({ onShowPromos }: HeroProps) {
  return (
    <section id="bosh-sahifa" className="bg-[#F4F6F9] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2563EB] mb-4">
                Rasmiy maishiy texnika do‘koni · O‘zbekiston
              </p>
              <h1 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight mb-5">
                Uyingiz uchun eng zamonaviy maishiy texnikalar
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Muddatli to‘lov va bepul yetkazib berish. Samsung, LG, Sony, Bosch va Artel
                brendlarining asl mahsulotlari rasmiy kafolat bilan.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#katalog"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Katalogni ko‘rish</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#katalog"
                  onClick={onShowPromos}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-[#F4F6F9] hover:bg-slate-200/70 text-[#0F172A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Aksiyalarni ko‘rish
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4">
              <div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] tabular-nums">0-0-12</div>
                <div className="text-xs text-slate-500 mt-0.5">Foizsiz muddatli to‘lov</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] tabular-nums">3 yilgacha</div>
                <div className="text-xs text-slate-500 mt-0.5">Rasmiy kafolat</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] tabular-nums">Bepul</div>
                <div className="text-xs text-slate-500 mt-0.5">Yetkazib berish</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-slate-900 min-h-[280px] sm:min-h-[360px] lg:min-h-0 border border-slate-200/80">
            <img
              src={HERO_IMAGE}
              alt="Zamonaviy oshxona va yashash xonasidagi maishiy texnikalar"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
              <div className="text-white">
                <p className="text-xs font-medium text-slate-300">Mavsumiy taklif</p>
                <p className="text-lg sm:text-xl font-bold mt-1">
                  Oshxona va uy texnikalariga −18% gacha chegirma
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold whitespace-nowrap shrink-0 tabular-nums">
                −18% gacha
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

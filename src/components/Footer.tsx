import { Clock, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer id="aloqa" className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          <div>
            <a href="#bosh-sahifa" className="text-xl font-extrabold tracking-tight text-white">
              Texno<span className="text-[#3B82F6]">Uy</span>
            </a>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              O‘zbekistondagi ishonchli zamonaviy maishiy texnika va elektronika do‘koni. Asl
              brendlar, qulay muddatli to‘lov va tezkor yetkazib berish.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Do‘kon filiallari</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Toshkent, Chilonzor tumani, Bunyodkor shoh ko‘chasi, 42-uy</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Toshkent, Yunusobod tumani, Amir Temur ko‘chasi, 108-uy</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Samarqand shahri, Mirzo Ulug‘bek ko‘chasi, 19-uy</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Mijozlar xizmati</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+998712004545"
                  className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#60A5FA] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>+998 71 200 45 45</span>
                </a>
                <p className="text-xs text-slate-400 mt-1">Bepul maslahat va buyurtma markazi</p>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span>Ish vaqti: Har kuni 09:00 – 21:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">To‘lov turlari</h3>
            <p className="text-xs text-slate-400 mb-3">
              Onlayn va yetkazib berishda qulay to‘lov usullari:
            </p>
            <div className="flex flex-wrap gap-2">
              {['Uzcard', 'Humo', 'Visa', 'Mastercard', 'Naqd pul'].map((method) => (
                <span
                  key={method}
                  className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs font-semibold text-slate-200"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 TexnoUy. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-5">
            <a href="#katalog" className="hover:text-white transition-colors">
              Katalog
            </a>
            <a href="#afzalliklarimiz" className="hover:text-white transition-colors">
              Kafolat shartlari
            </a>
            <a href="#aloqa" className="hover:text-white transition-colors">
              Filiallar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { CalendarClock, Headphones, ShieldCheck, Truck } from 'lucide-react';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Rasmiy kafolat (3 yilgacha)',
    description:
      'Barcha maishiy texnikalar ishlab chiqaruvchining asl sertifikati va 3 yilgacha rasmiy servis kafolati bilan taqdim etiladi.',
  },
  {
    icon: Truck,
    title: "Bepul yetkazib berish va o'rnatish",
    description:
      'Toshkent shahri bo‘ylab 24 soat ichida, viloyatlarga esa 2–3 kun ichida uyingizgacha bepul yetkazib beramiz.',
  },
  {
    icon: CalendarClock,
    title: "0-0-12 Muddatli to'lov",
    description:
      'Boshlang‘ich to‘lovsiz, ortiqcha foizlarsiz va birgina pasport orqali 12 oygacha qulay bo‘lib to‘lash imkoniyati.',
  },
  {
    icon: Headphones,
    title: "24/7 Qo'llab-quvvatlash",
    description:
      'Malakali mutaxassislarimiz kunning istalgan vaqtida texnika tanlash va texnik masalalar bo‘yicha yordam beradi.',
  },
];

export function TrustSection() {
  return (
    <section id="afzalliklarimiz" className="bg-[#F4F6F9] border-t border-slate-200/80 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#2563EB] mb-2">Xizmat standartlarimiz</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Nega bizni tanlashadi?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Xaridingiz qulay, xavfsiz va uzoq yillar foyda keltirishi uchun har bir bosqichda sifatni
            kafolatlaymiz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

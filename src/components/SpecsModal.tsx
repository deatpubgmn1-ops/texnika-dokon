import { CheckCircle2, ShoppingCart, X } from 'lucide-react';
import { useEffect } from 'react';
import { formatSom, type Product } from '../data/products';
import { ApplianceVisual } from './ApplianceVisual';

interface SpecsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function SpecsModal({ product, onClose, onAddToCart }: SpecsModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const specRows = [
    { label: 'Brend', value: product.brand },
    { label: 'Quvvati', value: product.specs.power },
    { label: 'Kafolat muddati', value: product.specs.warranty },
    { label: "O'lchamlari", value: product.specs.dimensions },
    { label: 'Rangi', value: product.specs.color },
    { label: 'Energiya klassi', value: product.specs.energyClass },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specs-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {product.brand} · {product.categoryLabel}
            </p>
            <h2 id="specs-modal-title" className="text-lg sm:text-xl font-bold text-[#0F172A]">
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-[#F4F6F9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] rounded-xl bg-[#F4F6F9] overflow-hidden border border-slate-200/80">
              <ApplianceVisual
                name={product.name}
                image={product.image}
                illustration={product.illustration}
              />
              {product.badge && (
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold tabular-nums ${
                    product.badgeType === 'discount'
                      ? 'bg-[#F97316] text-white'
                      : 'bg-[#2563EB] text-white'
                  }`}
                >
                  {product.badge}
                </span>
              )}
            </div>

            <div className="mt-4 p-4 rounded-xl bg-[#F4F6F9] border border-slate-200/70">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  {formatSom(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    {formatSom(product.oldPrice)}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-[#2563EB] mt-1 tabular-nums">
                0-0-12 muddatli to‘lov: oyiga {formatSom(product.monthlyInstallment)}dan
              </p>
              <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Omborda mavjud · Bepul yetkazib berish</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] mb-2">Mahsulot haqida</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{product.description}</p>

              <h3 className="text-sm font-bold text-[#0F172A] mb-3">Texnik xususiyatlari</h3>
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <tbody className="divide-y divide-slate-200">
                    {specRows.map((row) => (
                      <tr key={row.label} className="odd:bg-[#F4F6F9]/60 even:bg-white">
                        <th
                          scope="row"
                          className="py-2.5 px-3.5 font-medium text-slate-500 w-2/5 text-xs sm:text-sm"
                        >
                          {row.label}
                        </th>
                        <td className="py-2.5 px-3.5 font-semibold text-[#0F172A] text-xs sm:text-sm tabular-nums">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span>Savatga qo‘shish</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="h-11 px-5 rounded-xl border border-slate-200 hover:bg-[#F4F6F9] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

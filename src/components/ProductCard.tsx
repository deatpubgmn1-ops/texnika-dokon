import { Info, ShoppingCart } from 'lucide-react';
import { formatSom, type Product } from '../data/products';
import { ApplianceVisual } from './ApplianceVisual';

interface ProductCardProps {
  product: Product;
  onOpenSpecs: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onOpenSpecs, onAddToCart }: ProductCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5">
      <div className="relative aspect-[4/3] bg-[#F4F6F9] overflow-hidden">
        <ApplianceVisual
          name={product.name}
          image={product.image}
          illustration={product.illustration}
        />

        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold tracking-tight tabular-nums ${
              product.badgeType === 'discount'
                ? 'bg-[#F97316] text-white'
                : 'bg-[#2563EB] text-white'
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5 truncate">
          <span className="text-[#2563EB] font-semibold">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.categoryLabel}</span>
        </div>

        <h3 className="text-base font-bold text-[#0F172A] mt-1.5 leading-snug line-clamp-2 min-h-[2.75rem]">
          {product.name}
        </h3>

        <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2 min-h-[2rem]">
          {product.shortSpecs.join(' · ')}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <span className="text-lg font-extrabold text-[#0F172A] tabular-nums">
              {formatSom(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatSom(product.oldPrice)}
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-slate-600 mt-1 tabular-nums">
            oyiga {formatSom(product.monthlyInstallment)}dan (12 oy)
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenSpecs(product)}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-slate-200 bg-white hover:bg-[#F4F6F9] text-[#0F172A] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Info className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Xususiyatlari</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Savatga qo‘shish</span>
          </button>
        </div>
      </div>
    </article>
  );
}

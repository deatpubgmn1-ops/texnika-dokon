import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onSelectPromoNav: () => void;
  onResetPromoNav: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onSelectPromoNav,
  onResetPromoNav,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action?: () => void) => {
    setMobileMenuOpen(false);
    if (action) action();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#bosh-sahifa"
          onClick={() => handleNavClick(onResetPromoNav)}
          className="text-xl font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          Texno<span className="text-[#2563EB]">Uy</span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a
            href="#bosh-sahifa"
            onClick={onResetPromoNav}
            className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#2563EB]"
          >
            Bosh sahifa
          </a>
          <a
            href="#katalog"
            onClick={onResetPromoNav}
            className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#2563EB]"
          >
            Katalog
          </a>
          <a
            href="#katalog"
            onClick={onSelectPromoNav}
            className="hover:text-[#F97316] text-[#0F172A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F97316]"
          >
            Aksiyalar
          </a>
          <a
            href="#afzalliklarimiz"
            className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#2563EB]"
          >
            Afzalliklarimiz
          </a>
          <a
            href="#aloqa"
            className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#2563EB]"
          >
            Aloqa
          </a>
        </nav>

        <div className="flex items-center gap-3 flex-1 lg:flex-initial justify-end max-w-sm lg:max-w-none">
          <div className="relative flex-1 sm:w-56 md:w-64 lg:w-60">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (e.target.value.trim().length > 0) {
                  const el = document.getElementById('katalog');
                  if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top > window.innerHeight * 0.85) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }
                }
              }}
              placeholder="Texnika yoki brend qidirish..."
              aria-label="Mahsulot qidirish"
              className="w-full h-10 pl-9 pr-8 text-sm bg-[#F4F6F9] text-[#0F172A] placeholder:text-slate-400 rounded-lg border border-transparent focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Savatni ochish, ${cartCount} ta mahsulot`}
            className="relative inline-flex items-center gap-2 h-10 px-3.5 sm:px-4 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Savat</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-[#F97316] text-white text-xs font-bold tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#0F172A] hover:bg-[#F4F6F9] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
          <a
            href="#bosh-sahifa"
            onClick={() => handleNavClick(onResetPromoNav)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F6F9]"
          >
            Bosh sahifa
          </a>
          <a
            href="#katalog"
            onClick={() => handleNavClick(onResetPromoNav)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F6F9]"
          >
            Katalog
          </a>
          <a
            href="#katalog"
            onClick={() => handleNavClick(onSelectPromoNav)}
            className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#F97316] hover:bg-[#F4F6F9]"
          >
            Aksiyalar
          </a>
          <a
            href="#afzalliklarimiz"
            onClick={() => handleNavClick()}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F6F9]"
          >
            Afzalliklarimiz
          </a>
          <a
            href="#aloqa"
            onClick={() => handleNavClick()}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F6F9]"
          >
            Aloqa
          </a>
        </nav>
      )}
    </header>
  );
}

import { CheckCircle2, Search, Tag } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { SpecsModal } from './components/SpecsModal';
import { TrustSection } from './components/TrustSection';
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from './data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CART_STORAGE_KEY = 'texnouy_cart_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeSpecsProduct, setActiveSpecsProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
      return parsed
        .map((entry) => {
          const found = PRODUCTS.find((p) => p.id === entry.id);
          return found ? { product: found, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({ id: item.product.id, quantity: item.quantity }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
      if (onlyDiscounts && product.badgeType !== 'discount') return false;
      if (q) {
        const haystack = `${product.name} ${product.brand} ${product.categoryLabel} ${product.shortSpecs.join(' ')}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, onlyDiscounts, searchQuery, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastMessage(`"${product.name}" savatga qo‘shildi`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSelectPromoFilter = () => {
    setSelectedCategory('all');
    setOnlyDiscounts(true);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setOnlyDiscounts(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectPromoNav={handleSelectPromoFilter}
        onResetPromoNav={() => setOnlyDiscounts(false)}
      />

      <main className="flex-1">
        <Hero onShowPromos={handleSelectPromoFilter} />

        <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-semibold text-[#2563EB] mb-1.5">
                Keng assortiment · 12 ta ommabop model
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                {onlyDiscounts ? 'Chegirmadagi texnikalar' : 'Maishiy texnikalar katalogi'}
              </h2>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => setOnlyDiscounts((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onlyDiscounts
                    ? 'bg-[#F97316] text-white border-[#F97316]'
                    : 'bg-white text-[#0F172A] border-slate-200 hover:bg-[#F4F6F9]'
                }`}
              >
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Faqat aksiyalar</span>
              </button>

              <label className="sr-only" htmlFor="catalog-sort">
                Saralash
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none cursor-pointer"
              >
                <option value="featured">Saralash: Ommabop</option>
                <option value="price-asc">Avval arzonroq</option>
                <option value="price-desc">Avval qimmatroq</option>
              </select>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Mahsulot toifalari"
            className="flex items-center gap-1.5 p-1.5 bg-[#F4F6F9] rounded-xl overflow-x-auto mb-8 border border-slate-200/70"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] py-16 px-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">
                So‘rovingiz bo‘yicha mahsulot topilmadi
              </h3>
              <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto">
                Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha toifalarni qayta tiklang.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 h-10 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Barcha mahsulotlarni ko‘rish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenSpecs={setActiveSpecsProduct}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <TrustSection />
      </main>

      <Footer />

      <SpecsModal
        product={activeSpecsProduct}
        onClose={() => setActiveSpecsProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 text-sm font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 text-xs font-bold text-[#60A5FA] hover:underline whitespace-nowrap cursor-pointer"
          >
            Savatga o‘tish
          </button>
        </div>
      )}
    </div>
  );
}

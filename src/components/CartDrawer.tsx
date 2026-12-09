import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formatSom, type Product } from '../data/products';
import { ApplianceVisual } from './ApplianceVisual';

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = 'cash' | 'card' | 'installment';

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentLabel: string;
  total: number;
  itemCount: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; note: string }[] = [
  { id: 'cash', label: 'Naqd pul', note: 'Yetkazib berganda to‘lash' },
  { id: 'card', label: 'Karta orqali', note: 'Uzcard / Humo / Visa' },
  { id: 'installment', label: 'Muddatli to‘lov', note: '0-0-12 foizsiz bo‘lib to‘lash' },
];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const monthlyEstimate = Math.round(totalPrice / 12);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.replace(/\s+/g, '');
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setFormError('Iltimos, ismingizni to‘liq kiriting.');
      return;
    }
    if (trimmedPhone.length < 9) {
      setFormError('Iltimos, aloqa uchun telefon raqamingizni kiriting.');
      return;
    }
    if (trimmedAddress.length < 5) {
      setFormError('Iltimos, yetkazib berish manzilini aniq kiriting.');
      return;
    }

    setFormError('');
    const selectedPayment =
      PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod)?.label ?? 'Naqd pul';
    const orderNum = `TU-${Math.floor(1000 + Math.random() * 9000)}`;

    setReceipt({
      orderNumber: orderNum,
      customerName: trimmedName,
      phone: phone.trim(),
      address: trimmedAddress,
      paymentLabel: selectedPayment,
      total: totalPrice,
      itemCount: totalCount,
    });

    onClearCart();
    setName('');
    setPhone('+998 ');
    setAddress('');
  };

  const handleCloseDrawer = () => {
    if (receipt) setReceipt(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-lg font-bold text-[#0F172A]">
              Savat
            </h2>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              ({totalCount} ta mahsulot)
            </span>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Savatni yopish"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {receipt ? (
            <div className="bg-[#F4F6F9] border border-slate-200 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                Buyurtmangiz qabul qilindi!
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                Buyurtma raqami:{' '}
                <span className="font-mono font-bold text-[#2563EB]">#{receipt.orderNumber}</span>
              </p>

              <div className="mt-5 bg-white rounded-xl border border-slate-200 p-4 text-left text-xs space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Mijoz:</span>
                  <span className="font-semibold text-[#0F172A]">{receipt.customerName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Telefon:</span>
                  <span className="font-semibold text-[#0F172A] tabular-nums">{receipt.phone}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Manzil:</span>
                  <span className="font-semibold text-[#0F172A] text-right">{receipt.address}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">To‘lov turi:</span>
                  <span className="font-semibold text-[#0F172A]">{receipt.paymentLabel}</span>
                </div>
                <div className="pt-2 border-t border-slate-100 flex justify-between gap-2 text-sm">
                  <span className="font-semibold text-[#0F172A]">Jami summa:</span>
                  <span className="font-extrabold text-[#0F172A] tabular-nums">
                    {formatSom(receipt.total)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                Operatorimiz 15 daqiqa ichida siz bilan bog‘lanib, bepul yetkazib berish vaqtini
                tasdiqlaydi.
              </p>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 w-full h-11 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Xaridni davom ettirish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-slate-400 mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A]">Savatingiz hozircha bo‘sh</h3>
              <p className="text-sm text-slate-500 mt-1.5 max-w-xs">
                Katalogdan o‘zingizga mos zamonaviy maishiy texnikani tanlab savatga qo‘shing.
              </p>
              <a
                href="#katalog"
                onClick={handleCloseDrawer}
                className="mt-5 inline-flex items-center justify-center h-10 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
              >
                Katalogga o‘tish
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex gap-3.5 p-3 rounded-xl bg-[#F4F6F9] border border-slate-200/80"
                  >
                    <div className="w-20 h-20 rounded-lg bg-white overflow-hidden shrink-0 border border-slate-200/70">
                      <ApplianceVisual
                        name={product.name}
                        image={product.image}
                        illustration={product.illustration}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0F172A] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`${product.name} ni o'chirish`}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label="Miqdorni kamaytirish"
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#0F172A] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#0F172A] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label="Miqdorni oshirish"
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#0F172A] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-extrabold text-[#0F172A] tabular-nums">
                            {formatSom(product.price * quantity)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Yetkazib berish:</span>
                  <span className="font-semibold text-emerald-700">Bepul</span>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold text-[#0F172A]">
                  <span>Jami to‘lov:</span>
                  <span className="tabular-nums">{formatSom(totalPrice)}</span>
                </div>
                {paymentMethod === 'installment' && (
                  <p className="text-xs font-semibold text-[#2563EB] tabular-nums">
                    12 oylik muddatli to‘lov: oyiga {formatSom(monthlyEstimate)}dan
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pb-2" noValidate>
                <div>
                  <span className="block text-xs font-bold text-[#0F172A] mb-2">
                    To‘lov usulini tanlang
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const active = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#0F172A]'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-xs font-bold leading-tight">{opt.label}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">
                            {opt.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="customer-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Ismingiz
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Sardorbek Karimov"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Telefon raqamingiz
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] tabular-nums focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customer-address" className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Yetkazib berish manzili
                  </label>
                  <input
                    id="customer-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Shahar, tuman, ko‘cha va uy raqami"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-red-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Buyurtma berish
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

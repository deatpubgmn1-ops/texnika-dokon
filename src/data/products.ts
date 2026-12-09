export type CategoryId =
  | 'all'
  | 'kitchen'
  | 'large'
  | 'climate'
  | 'cleaning'
  | 'tv';

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export type IllustrationKind =
  | 'ac'
  | 'microwave'
  | 'dishwasher'
  | 'iron'
  | 'blender'
  | 'purifier'
  | 'stove';

export interface ProductSpecs {
  power: string;
  warranty: string;
  dimensions: string;
  color: string;
  energyClass: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  badge?: string;
  badgeType?: 'discount' | 'new';
  price: number;
  oldPrice?: number;
  monthlyInstallment: number;
  shortSpecs: string[];
  description: string;
  image?: string;
  illustration?: IllustrationKind;
  specs: ProductSpecs;
}

export const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'kitchen', label: 'Oshxona texnikasi' },
  { id: 'large', label: 'Katta maishiy texnika' },
  { id: 'climate', label: 'Iqlim texnikasi' },
  { id: 'cleaning', label: 'Tozalash texnikasi' },
  { id: 'tv', label: 'Televizorlar' },
];

export const HERO_IMAGE = '/src/assets/images/hero_texnouy_kitchen_1796812058290.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'samsung-rb38-muzlatkich',
    name: 'Samsung RB38 Smart Muzlatkich',
    brand: 'Samsung',
    categoryId: 'large',
    categoryLabel: 'Katta maishiy texnika',
    badge: '-15%',
    badgeType: 'discount',
    price: 7990000,
    oldPrice: 9400000,
    monthlyInstallment: 665000,
    shortSpecs: ['No Frost tizimi', 'Inverter kompressor', '385 litr'],
    description:
      'SpaceMax texnologiyasi tufayli tashqi o‘lchamlarini oshirmasdan ichki hajmi kengaytirilgan zamonaviy muzlatkich. All-Around Cooling tizimi har bir javonda bir tekis haroratni saqlab, mahsulotlarni uzoq muddat yangi holda tutadi.',
    image: '/src/assets/images/prod_samsung_fridge_1796812059111.jpg',
    specs: {
      power: '215 kVt/yil',
      warranty: '3 yil rasmiy kafolat (kompressorga 10 yil)',
      dimensions: '203 × 59.5 × 65.8 sm',
      color: 'Zanglamaydigan po‘lat (kumushrang)',
      energyClass: 'A++ energiya tejamkor',
    },
  },
  {
    id: 'lg-f2v5-kir-yuvish',
    name: 'LG AI DD F2V5 Kir yuvish mashinasi',
    brand: 'LG',
    categoryId: 'large',
    categoryLabel: 'Katta maishiy texnika',
    badge: '-12%',
    badgeType: 'discount',
    price: 6160000,
    oldPrice: 7000000,
    monthlyInstallment: 513000,
    shortSpecs: ['9 kg yuklama', 'Steam+ bug‘da yuvish', '1200 ayl/min'],
    description:
      'AI DD intellektual tizimi mato turini va vaznini avtomatik aniqlab, eng maqbul yuvish rejimini tanlaydi. Steam+ funksiyasi kiyimlardagi allergenlarni 99,9% gacha yo‘q qiladi va g‘ijimlanishni kamaytiradi.',
    image: '/src/assets/images/prod_lg_washer_1796812058590.jpg',
    specs: {
      power: '1850 Vt',
      warranty: '3 yil rasmiy kafolat',
      dimensions: '85 × 60 × 47.5 sm',
      color: 'To‘q kumushrang',
      energyClass: 'A+++ energiya tejamkor',
    },
  },
  {
    id: 'sony-bravia-55-tv',
    name: 'Sony Bravia 55" 4K OLED Smart TV',
    brand: 'Sony',
    categoryId: 'tv',
    categoryLabel: 'Televizorlar',
    badge: 'Yangi',
    badgeType: 'new',
    price: 11400000,
    monthlyInstallment: 950000,
    shortSpecs: ['55 dyuym 4K OLED', '120 Hz yangilanish', 'Google TV'],
    description:
      'Cognitive Processor XR protsessori tasvir va ovozni inson idroki kabi tahlil qilib, nihoyatda tiniq ranglar va chuqur qora tuslarni taqdim etadi. Kino va o‘yin ishqibozlari uchun ideal tanlov.',
    image: '/src/assets/images/prod_sony_tv_1796812058241.jpg',
    specs: {
      power: '165 Vt',
      warranty: '2 yil rasmiy kafolat',
      dimensions: '122.7 × 71.2 × 5.3 sm',
      color: 'Qora titan',
      energyClass: 'A+ energiya tejamkor',
    },
  },
  {
    id: 'delonghi-magnifica-qahva',
    name: "De'Longhi Magnifica Qahva qaynatgich",
    brand: "De'Longhi",
    categoryId: 'kitchen',
    categoryLabel: 'Oshxona texnikasi',
    badge: '-10%',
    badgeType: 'discount',
    price: 5850000,
    oldPrice: 6500000,
    monthlyInstallment: 487000,
    shortSpecs: ['15 bar bosim', 'O‘rnatilgan maydalagich', 'Kapuchinator'],
    description:
      'Bir tugmani bosish orqali yangi maydalangan donlardan xushbo‘y espresso, kapuchino yoki latte tayyorlaydi. 13 bosqichli po‘lat tegirmon qahva ta’mini o‘zingizga moslab sozlash imkonini beradi.',
    image: '/src/assets/images/prod_delonghi_coffee_1796812058843.jpg',
    specs: {
      power: '1450 Vt',
      warranty: '2 yil rasmiy kafolat',
      dimensions: '35.1 × 23.8 × 43 sm',
      color: 'Mat po‘lat',
      energyClass: 'A energiya klassi',
    },
  },
  {
    id: 'dyson-v15-changyutkich',
    name: 'Dyson V15 Detect Simsiz changyutkich',
    brand: 'Dyson',
    categoryId: 'cleaning',
    categoryLabel: 'Tozalash texnikasi',
    badge: '-18%',
    badgeType: 'discount',
    price: 7380000,
    oldPrice: 9000000,
    monthlyInstallment: 615000,
    shortSpecs: ['240 AW so‘rish kuchi', '60 daqiqa quvvat', 'HEPA filtr'],
    description:
      'Lazerli yoritish cho‘tkasi qattiq pollardagi ko‘zga ko‘rinmas mayda chang zarrachalarini ham aniqlaydi. Piezo sensori chang hajmini o‘lchab, so‘rish quvvatini avtomatik oshiradi.',
    image: '/src/assets/images/prod_dyson_vacuum_1796812059463.jpg',
    specs: {
      power: '660 Vt (240 AW)',
      warranty: '2 yil rasmiy kafolat',
      dimensions: '126 × 25 × 26.6 sm',
      color: 'Kulrang va ko‘k metallik',
      energyClass: 'Yuqori samarali akkumulyator',
    },
  },
  {
    id: 'artel-inverter-konditsioner',
    name: 'Artel Inverter 12 BTU Konditsioner',
    brand: 'Artel',
    categoryId: 'climate',
    categoryLabel: 'Iqlim texnikasi',
    badge: '-10%',
    badgeType: 'discount',
    price: 4500000,
    oldPrice: 5000000,
    monthlyInstallment: 375000,
    shortSpecs: ['35 m² gacha maydon', 'Inverter motor', 'Past kuchlanishga chidamli'],
    description:
      'O‘zbekiston iqlimiga maxsus moslashtirilgan split-tizim. Yozning +52°C issig‘ida ham barqaror sovitadi va qishda samarali isitadi. Wi-Fi orqali masofadan boshqarish funksiyasiga ega.',
    illustration: 'ac',
    specs: {
      power: '1100 Vt (12 000 BTU)',
      warranty: '3 yil rasmiy kafolat',
      dimensions: '80.5 × 28.5 × 19.4 sm',
      color: 'Oq marvarid',
      energyClass: 'A++ energiya tejamkor',
    },
  },
  {
    id: 'samsung-ms23-mikrotolqinli',
    name: "Samsung MS23 Mikroto'lqinli pech",
    brand: 'Samsung',
    categoryId: 'kitchen',
    categoryLabel: 'Oshxona texnikasi',
    price: 1580000,
    monthlyInstallment: 132000,
    shortSpecs: ['23 litr hajm', 'Bio-keramika qoplama', 'Tez muzdan tushirish'],
    description:
      'Tirnalishga chidamli va oson tozalanadigan bio-keramika ichki qoplamali pech. Uch tomonlama to‘lqin tarqatish tizimi taomni har tomondan bir tekis isitadi.',
    illustration: 'microwave',
    specs: {
      power: '800 Vt (6 bosqich)',
      warranty: '1 yil rasmiy kafolat',
      dimensions: '48.9 × 27.5 × 37.4 sm',
      color: 'Qora shisha va kumush',
      energyClass: 'Eco Mode tejamkor rejim',
    },
  },
  {
    id: 'bosch-serie6-idish-yuvish',
    name: 'Bosch Serie 6 Idish yuvish mashinasi',
    brand: 'Bosch',
    categoryId: 'large',
    categoryLabel: 'Katta maishiy texnika',
    badge: '-14%',
    badgeType: 'discount',
    price: 7560000,
    oldPrice: 8800000,
    monthlyInstallment: 630000,
    shortSpecs: ['14 komplekt idish', 'PerfectDry quritish', '42 dB jim ishlash'],
    description:
      'Zeolith texnologiyasi plastik idishlarni ham tomchisiz mukammal quritadi. EcoSilence Drive cho‘tkasiz dvigateli kam suv sarflab, juda jim ishlaydi.',
    illustration: 'dishwasher',
    specs: {
      power: '2400 Vt',
      warranty: '3 yil rasmiy kafolat',
      dimensions: '84.5 × 60 × 60 sm',
      color: 'Zanglamaydigan po‘lat',
      energyClass: 'A+++ energiya tejamkor',
    },
  },
  {
    id: 'philips-azur-dazmol',
    name: "Philips Azur 7000 Bug'li dazmol",
    brand: 'Philips',
    categoryId: 'cleaning',
    categoryLabel: 'Tozalash texnikasi',
    price: 980000,
    monthlyInstallment: 82000,
    shortSpecs: ['2800 Vt quvvat', '250 g bug‘ zarbasi', 'SteamGlide Plus taglik'],
    description:
      'Kuchli uzluksiz bug‘ berishi tufayli eng qattiq g‘ijimlarni ham bir necha soniyada tekislaydi. Ohakdan o‘zini tozalash tizimi dazmolning uzoq yillar xizmat qilishini ta’minlaydi.',
    illustration: 'iron',
    specs: {
      power: '2800 Vt',
      warranty: '2 yil rasmiy kafolat',
      dimensions: '31.9 × 12.8 × 15.3 sm',
      color: 'To‘q ko‘k va xrom',
      energyClass: 'Avto-o‘chirish himoyasi',
    },
  },
  {
    id: 'braun-multiquick-blender',
    name: 'Braun MultiQuick 7 Qo‘l blenderi',
    brand: 'Braun',
    categoryId: 'kitchen',
    categoryLabel: 'Oshxona texnikasi',
    badge: 'Yangi',
    badgeType: 'new',
    price: 1420000,
    monthlyInstallment: 118000,
    shortSpecs: ['1000 Vt motor', 'ActiveBlade pichoqlar', '4 ta nasadka'],
    description:
      'SmartSpeed texnologiyasi tugmani bosish kuchiga qarab tezlikni silliq boshqaradi. Yuqoriga va pastga harakatlanuvchi ActiveBlade pichoqlari qattiq sabzavot va yong‘oqlarni ham oson maydalaydi.',
    illustration: 'blender',
    specs: {
      power: '1000 Vt',
      warranty: '2 yil rasmiy kafolat',
      dimensions: '40 × 6.8 × 6.8 sm',
      color: 'Qora va zanglamaydigan po‘lat',
      energyClass: 'Germaniya muhandisligi',
    },
  },
  {
    id: 'xiaomi-havo-tozalagich',
    name: 'Xiaomi Smart Havo tozalagich 4',
    brand: 'Xiaomi',
    categoryId: 'climate',
    categoryLabel: 'Iqlim texnikasi',
    badge: '-15%',
    badgeType: 'discount',
    price: 2295000,
    oldPrice: 2700000,
    monthlyInstallment: 191000,
    shortSpecs: ['48 m² gacha', '360° HEPA filtr', 'OLED sensor displey'],
    description:
      'Havodagi PM2.5 chang zarrachalari, tutun, gulchang va yoqimsiz hidlarni 99,97% gacha tozalaydi. Mi Home ilovasi orqali havo sifatini real vaqtda kuzatib borishingiz mumkin.',
    illustration: 'purifier',
    specs: {
      power: '30 Vt',
      warranty: '1 yil rasmiy kafolat',
      dimensions: '55.5 × 25 × 25 sm',
      color: 'Oq mat',
      energyClass: 'A+ (kam quvvat sarfi)',
    },
  },
  {
    id: 'hofmann-gaz-plitasi',
    name: 'Hofmann 60 sm 4 ko‘zli Gaz plitasi',
    brand: 'Hofmann',
    categoryId: 'kitchen',
    categoryLabel: 'Oshxona texnikasi',
    price: 4250000,
    monthlyInstallment: 354000,
    shortSpecs: ['Elektr duxovka 65 L', 'Avto-yoqish va gaz-nazorat', 'Cho‘yan panjara'],
    description:
      'Mustahkam cho‘yan panjarali 4 ta gaz konforkasi va konveksiyali elektr duxovkaga ega zamonaviy oshxona plitasi. Gaz o‘chganda avtomatik to‘xtatish xavfsizlik tizimi bilan jihozlangan.',
    illustration: 'stove',
    specs: {
      power: '2900 Vt (duxovka) + Gaz',
      warranty: '3 yil rasmiy kafolat',
      dimensions: '85 × 60 × 60 sm',
      color: 'Kvars kulrang / Po‘lat',
      energyClass: 'A energiya klassi',
    },
  },
];

export function formatSom(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

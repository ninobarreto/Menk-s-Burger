import type {
  CartItem,
  Currency,
  CustomerInfo,
  Locale,
  OrderRecord,
  OrderRecordItem,
  Product,
  ProductCategory,
} from '../types';

export const WHATSAPP_NUMBER = '393516516066';
export const WHATSAPP_DISPLAY = '+39 351 651 6066';

export const BUSINESS_INFO = {
  legalName: 'MENK FOOD HOUSE DI',
  streetAddress: 'Via Corso Gramsci 105A',
  postalCode: '51100',
  city: 'Pistoia',
  province: 'PT',
  countryCode: 'IT',
  fullAddressIt: 'Via Corso Gramsci 105A, 51100 Pistoia (PT), Italia',
  fullAddressEn: 'Via Corso Gramsci 105A, 51100 Pistoia (PT), Italy',
  phone: '+39 351 651 6066',
  regCode: '02145240475',
  mapsQuery: 'Via Corso Gramsci 105A, 51100 Pistoia PT, Italia',
} as const;

export const BRAND_IMAGES = {
  logo: '/assets/menks/logo.jpg',
  wall: '/assets/menks/wall.jpg',
  cut: '/assets/menks/cut.jpg',
  full: '/assets/menks/full.jpg',
  hand: '/assets/menks/hand.jpg',
} as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Classica',
  'Chicken',
  'Toscano',
  'Internationali',
  'Tenders',
  'Estudentes',
  'Salada',
  'Sobremesas',
  'Bebida',
  'Bebida Alcolica',
  'Sucos',
  'Café',
];

const LEGACY_CATEGORY_MAP: Record<string, ProductCategory> = {
  Burgers: 'Classica',
  Pinsas: 'Toscano',
  'Street Food': 'Internationali',
  Acompanhamentos: 'Tenders',
  Bebidas: 'Bebida',
};

export function normalizeProductCategory(raw: string): ProductCategory {
  if ((PRODUCT_CATEGORIES as string[]).includes(raw)) {
    return raw as ProductCategory;
  }
  return LEGACY_CATEGORY_MAP[raw] ?? 'Classica';
}

export const RESTAURANT_TABLES = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
] as const;

export function normalizeTableNumber(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/^(mesa|tavolo|table)\s*/i, '')
    .trim();
  if (!cleaned) return '';
  if (/^\d+$/.test(cleaned)) {
    const num = Number(cleaned);
    if (num >= 1 && num <= 9) return `0${num}`;
    return String(num);
  }
  return cleaned.toUpperCase();
}

export const MENU_IMAGES = {
  toscanoWedges: '/assets/aistudio/01-20261209-182836-e7ddcd_12af8ded.webp',
  studentCombo: '/assets/aistudio/02-20261209-182836-f945b1_bf38f9ed.webp',
  tendersBox: '/assets/aistudio/03-20261209-182836-fade30_68241968.webp',
  mixCrispyBox: '/assets/aistudio/04-20261209-182836-68beec_246a925d.webp',
  toscanoRustico: '/assets/aistudio/05-20261209-182839-43d7d3_7d453e62.webp',
  baconClassicFries: '/assets/aistudio/06-20261209-182839-202caa_1a5e57ab.webp',
  doubleBaconCheddar: '/assets/aistudio/07-20261209-182839-262321_f071820e.webp',
  menksClassico: '/assets/aistudio/08-20261209-182839-445ff3_86cfc85f.webp',
  smokyBbqOnion: '/assets/aistudio/09-20261209-182842-c4fb3d_cad7cb40.webp',
  crispyChickenBbq: '/assets/aistudio/10-20261209-182841-f3cd38_54e4a22d.webp',
  cheddarBaconFries: '/assets/aistudio/11-20261209-182842-0d5b4f_c64da97d.webp',
} as const;

const LEGACY_MENU_IMAGE_MAP: Record<string, string> = {
  '/assets/aistudio/01-20261209-162935-bf67cd_37b2a1c3.jpg': MENU_IMAGES.toscanoWedges,
  '/assets/aistudio/02-20261209-162935-6d848f_32c28380.jpg': MENU_IMAGES.studentCombo,
  '/assets/aistudio/03-20261209-162935-f2a2e8_78113585.jpg': MENU_IMAGES.tendersBox,
  '/assets/aistudio/04-20261209-162935-774b70_6fa89b46.jpg': MENU_IMAGES.mixCrispyBox,
  '/assets/aistudio/05-20261209-162938-e14de7_e05a9a2d.jpg': MENU_IMAGES.toscanoRustico,
  '/assets/aistudio/06-20261209-162938-a81260_cedd33d2.jpg': MENU_IMAGES.baconClassicFries,
  '/assets/aistudio/07-20261209-162938-b9f1c1_f676e31e.jpg': MENU_IMAGES.doubleBaconCheddar,
  '/assets/aistudio/08-20261209-162938-8c3e01_9d0de3f6.jpg': MENU_IMAGES.menksClassico,
  '/assets/aistudio/09-20261209-162940-4f5aaa_1c83e7f8.jpg': MENU_IMAGES.smokyBbqOnion,
  '/assets/aistudio/10-20261209-162940-8651bf_9d0137e5.jpg': MENU_IMAGES.crispyChickenBbq,
  '/assets/aistudio/11-20261209-162940-02afcb_6994de7e.jpg': MENU_IMAGES.cheddarBaconFries,
};

export function normalizeProductImage(raw: string): string {
  return LEGACY_MENU_IMAGE_MAP[raw] ?? raw;
}

export const SEED_CATALOG: Product[] = [
  {
    id: 'mb-1',
    name: 'Menk’s Classico',
    category: 'Classica',
    badge: 'Classico',
    description:
      'Pane morbido al sesamo, burger artigianale succoso, crema di formaggio fuso, lattuga croccante, pomodoro e cetriolini.',
    image: MENU_IMAGES.menksClassico,
    price: 11.5,
  },
  {
    id: 'mb-2',
    name: 'Bacon Classic & Fries',
    category: 'Classica',
    badge: 'Con patatine',
    description:
      'Pane al sesamo, burger alla griglia, bacon croccante, salsa bianca cremosa, pomodoro, lattuga e bicchiere di patatine Menk’s.',
    image: MENU_IMAGES.baconClassicFries,
    price: 14.5,
  },
  {
    id: 'mb-3',
    name: 'Crispy Chicken BBQ',
    category: 'Chicken',
    badge: 'Chicken',
    description:
      'Filetto di pollo croccante panato, salsa BBQ affumicata, lattuga fresca, pomodoro e cetriolini su pane al sesamo.',
    image: MENU_IMAGES.crispyChickenBbq,
    price: 11.9,
  },
  {
    id: 'mb-4',
    name: 'Toscano ai Cereali & Patate',
    category: 'Toscano',
    badge: 'Toscano',
    description:
      'Pane rustico ai cereali e semi, burger alla griglia, formaggio fuso, salsa cremosa della casa e patate rustiche.',
    image: MENU_IMAGES.toscanoWedges,
    price: 14.9,
  },
  {
    id: 'mb-5',
    name: 'Toscano Rustico',
    category: 'Toscano',
    badge: 'Ai cereali',
    description:
      'Pane ai semi croccante fuori e soffice dentro, carne selezionata, cheddar fuso, pomodoro fresco, lattuga e maionese.',
    image: MENU_IMAGES.toscanoRustico,
    price: 12.5,
  },
  {
    id: 'mb-6',
    name: 'Double Bacon Cheddar',
    category: 'Internationali',
    badge: 'Doppio',
    description:
      'Doppio burger succoso, cheddar filante, fette di bacon croccante, cetriolini, pomodoro, lattuga e salsa speciale Menk’s.',
    image: MENU_IMAGES.doubleBaconCheddar,
    price: 15.9,
  },
  {
    id: 'mb-7',
    name: 'Smoky BBQ Crispy Onion',
    category: 'Internationali',
    badge: 'BBQ',
    description:
      'Burger alla piastra con salsa BBQ intensa, cipolla croccante dorata, cetriolini, pomodoro fresco e lattuga su pane al sesamo.',
    image: MENU_IMAGES.smokyBbqOnion,
    price: 13.5,
  },
  {
    id: 'mb-8',
    name: 'Box Chicken Tenders & Fries',
    category: 'Tenders',
    badge: 'Tenders',
    description:
      'Filetti di pollo dorati e croccanti serviti con bicchiere di patatine fritte e tris di salse Menk’s.',
    image: MENU_IMAGES.tendersBox,
    price: 12.9,
  },
  {
    id: 'mb-9',
    name: 'Mix Crispy Box',
    category: 'Tenders',
    badge: 'Da condividere',
    description:
      'Selezione di sfizi fritti croccanti — bocconcini di pollo, bastoncini filanti e crocchette — accompagnati da tre salse.',
    image: MENU_IMAGES.mixCrispyBox,
    price: 11.5,
  },
  {
    id: 'mb-10',
    name: 'Patatine Cheddar & Bacon',
    category: 'Tenders',
    badge: 'Sfizio',
    description:
      'Patatine dorate e croccanti ricoperte di calda crema al cheddar e cubetti di bacon croccante.',
    image: MENU_IMAGES.cheddarBaconFries,
    price: 6.9,
  },
  {
    id: 'mb-11',
    name: 'Menù Studenti Combo',
    category: 'Estudentes',
    badge: 'Combo',
    description:
      'Doppio burger a tre piani con cheddar, bacon e salsa BBQ, accompagnato da patatine Menk’s e bibita in lattina.',
    image: MENU_IMAGES.studentCombo,
    price: 13.9,
  },
  {
    id: 'mb-12',
    name: 'Bibita in Lattina',
    category: 'Bebida',
    badge: 'Fresca',
    description:
      'Lattina ghiacciata (Coca-Cola, Coca-Cola Zero, Fanta, Sprite). Chiedi i gusti disponibili al team.',
    image: BRAND_IMAGES.wall,
    price: 3.5,
  },
  {
    id: 'mb-13',
    name: 'Birra',
    category: 'Bebida Alcolica',
    badge: 'Alcolica',
    description:
      'Birra fresca per accompagnare il tuo burger o i tenders. Chiedi le etichette disponibili al team.',
    image: BRAND_IMAGES.logo,
    price: 5.5,
  },
];

export const DEFAULT_CUSTOMER: CustomerInfo = {
  mode: 'mesa',
  tableNumber: '',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  street: '',
  number: '',
  neighborhood: '',
  complement: '',
  orderNotes: '',
};

const MONEY_FORMATTERS: Record<`${Currency}_${Locale}`, Intl.NumberFormat> = {
  EUR_it: new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }),
  EUR_en: new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }),
  USD_it: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
  USD_en: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
};

export function getCurrencySymbol(currency: Currency): string {
  return currency === 'USD' ? '$' : '€';
}

export function formatMoney(
  value: number | null | undefined,
  currency: Currency = 'EUR',
  locale: Locale = 'it'
): string {
  const formatter = MONEY_FORMATTERS[`${currency}_${locale}`] || MONEY_FORMATTERS.EUR_it;
  return formatter.format(Number(value) || 0);
}

export function formatPhoneMask(raw: string): string {
  const trimmed = raw.trimStart();
  const hasPlus = trimmed.startsWith('+');
  const cleaned = trimmed.replace(/[^\d\s()-]/g, '').slice(0, 19);
  return `${hasPlus ? '+' : ''}${cleaned}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export const SEED_CATALOG_MAP: Record<string, Product> = Object.fromEntries(
  SEED_CATALOG.map((item) => [item.id, item])
);

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function buildWhatsAppMessage(
  cart: CartItem[],
  catalog: Product[],
  customer: CustomerInfo,
  locale: Locale = 'it',
  getItemName?: (product: Product) => string,
  existingProtocol?: string,
  currency: Currency = 'EUR'
): { protocol: string; message: string; url: string; record: OrderRecord } {
  const now = new Date();
  const protocol =
    existingProtocol || `MNK-${now.toISOString().replace(/\D/g, '').slice(2, 14)}`;

  let total = 0;
  const recordItems: OrderRecordItem[] = [];
  const itemLines = cart
    .map((entry, idx) => {
      const prod = catalog.find((p) => p.id === entry.id);
      if (!prod || !prod.price) return null;
      const lineTotal = prod.price * entry.qty;
      total += lineTotal;
      const displayName = getItemName ? getItemName(prod) : prod.name;
      recordItems.push({
        productId: prod.id,
        name: displayName,
        category: prod.category,
        qty: entry.qty,
        unitPrice: prod.price,
        lineTotal,
      });
      return `${idx + 1}. ${displayName} — ${entry.qty} x ${formatMoney(prod.price, currency, locale)} = ${formatMoney(lineTotal, currency, locale)}`;
    })
    .filter(Boolean)
    .join('\n');

  const isIt = locale === 'it';
  const isTable = customer.mode === 'mesa';
  const isDelivery = customer.mode === 'delivery';
  const cleanTable = normalizeTableNumber(customer.tableNumber);
  const formattedAddress = isDelivery
    ? `${customer.street.trim()}, ${customer.number.trim()} — ${customer.neighborhood.trim()}${
        customer.complement.trim() ? ` · ${customer.complement.trim()}` : ''
      }`
    : '';

  const addressLabel = isIt ? 'Indirizzo' : 'Address';
  const addressBlock = formattedAddress ? `\n${addressLabel}: ${formattedAddress}` : '';

  const modeLineIt = isTable
    ? `SERVIZIO AL TAVOLO (Tavolo ${cleanTable})`
    : isDelivery
      ? 'CONSEGNA A DOMICILIO (DELIVERY)'
      : 'RITIRO IN SEDE';

  const modeLineEn = isTable
    ? `TABLE SERVICE (Table ${cleanTable})`
    : isDelivery
      ? 'HOME DELIVERY'
      : 'PICKUP AT LOCATION';

  const paymentLineIt = isTable
    ? 'Pagamento tramite PayPal o al tavolo alla chiusura del conto.'
    : 'Pagamento tramite PayPal. Sono consapevole che l’ordine verrà preparato e rilasciato dopo la conferma del pagamento PayPal.';

  const paymentLineEn = isTable
    ? 'Payment via PayPal or at the table when closing the bill.'
    : 'Payment via PayPal. I understand that the order will be prepared and released after PayPal payment confirmation.';

  const phoneLine = customer.customerPhone.trim()
    ? `WhatsApp: ${customer.customerPhone.trim()}`
    : null;
  const emailLine = customer.customerEmail.trim()
    ? `E-mail: ${customer.customerEmail.trim()}`
    : null;

  const message = isIt
    ? [
        '*ORDINE MENK’S BURGER*',
        `Protocollo: ${protocol}`,
        `Data/ora: ${now.toLocaleString('it-IT')}`,
        `Modalità: ${modeLineIt}`,
        '',
        '*PRODOTTI*',
        itemLines,
        '',
        `*TOTALE ORDINE: ${formatMoney(total, currency, locale)}*`,
        '',
        '*CLIENTE*',
        `Nome: ${customer.customerName.trim()}`,
        ...(isTable ? [`Tavolo: ${cleanTable}`] : []),
        ...(phoneLine ? [phoneLine] : []),
        ...(emailLine ? [emailLine] : []),
        ...(addressBlock ? [addressBlock.trim()] : []),
        `Note: ${customer.orderNotes.trim() || '—'}`,
        '',
        paymentLineIt,
      ].join('\n')
    : [
        '*MENK’S BURGER ORDER*',
        `Order ID: ${protocol}`,
        `Date/time: ${now.toLocaleString('en-US')}`,
        `Service: ${modeLineEn}`,
        '',
        '*ITEMS*',
        itemLines,
        '',
        `*ORDER TOTAL: ${formatMoney(total, currency, locale)}*`,
        '',
        '*CUSTOMER*',
        `Name: ${customer.customerName.trim()}`,
        ...(isTable ? [`Table: ${cleanTable}`] : []),
        ...(phoneLine ? [phoneLine] : []),
        ...(emailLine ? [emailLine] : []),
        ...(addressBlock ? [addressBlock.trim()] : []),
        `Notes: ${customer.orderNotes.trim() || '—'}`,
        '',
        paymentLineEn,
      ].join('\n');

  const record: OrderRecord = {
    id: protocol,
    protocol,
    createdAt: now.toISOString(),
    dateKey: getLocalDateKey(now),
    mode: customer.mode,
    tableNumber: isTable ? cleanTable : '',
    customerName: customer.customerName.trim(),
    customerPhone: customer.customerPhone.trim(),
    customerEmail: customer.customerEmail.trim(),
    address: formattedAddress,
    notes: customer.orderNotes.trim(),
    items: recordItems,
    total,
    paymentMethod: isTable ? 'mesa' : 'paypal',
    paymentStatus: 'pendente',
    paidAt: null,
  };

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  return { protocol, message, url, record };
}

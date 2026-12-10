import type { Locale, Product, ProductCategory } from '../types';

export interface Translations {
  nav: {
    experience: string;
    menu: string;
    howToOrder: string;
    about: string;
    location: string;
    myOrder: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    languageLabel: string;
    currencyLabel: string;
  };
  hero: {
    country: string;
    headlineLine1: string;
    headlineLine2Prefix: string;
    headlineLine2Accent: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust1: string;
    trust2: string;
    trust3: string;
    posterAlt: string;
  };
  experience: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    lede: string;
    cta: string;
    cards: Array<{ num: string; title: string; body: string }>;
  };
  menu: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    ownerPrompt: string;
    ownerButton: string;
    ownerLogout: string;
    localSyncNotice: (localCount: number, cloudCount: number) => string;
    localSyncButton: (count: number) => string;
    localSyncing: (done: number, total: number) => string;
    filterAria: string;
    allCategory: string;
    categories: Record<ProductCategory, string>;
    priceLabel: string;
    valueLabel: string;
    onRequest: string;
    add: string;
    added: string;
    askTeam: string;
    editProduct: string;
    decreaseQty: string;
    increaseQty: string;
    quantity: string;
    defaultDesc: string;
    emptyTitle: string;
    emptyBody: string;
    viewAll: string;
    createProduct: string;
  };
  steps: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lede: string;
    items: Array<{ num: string; title: string; body: string }>;
  };
  story: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    lede: string;
    points: string[];
    wallAlt: string;
    handAlt: string;
  };
  reviews: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    body: string;
    cta: string;
    whatsappText: string;
    panelTitleLine1: string;
    panelTitleLine2: string;
    panelBody: string;
    keywords: string[];
  };
  location: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    lede: string;
    regionLabel: string;
    regionValue: string;
    whatsappLabel: string;
    hoursLabel: string;
    hoursValue: string;
    cta: string;
    mapTitle: string;
    finalCtaTitle: string;
    finalCtaBody: string;
    finalCtaButton: string;
    footerHome: string;
    footerMenu: string;
    footerHowToOrder: string;
    footerLocation: string;
    footerOwnerLogin: string;
    footerAdmin: string;
    footerNavAria: string;
    copyrightSuffix: string;
    footerClosing: string;
    developedByPrefix: string;
  };
  ownerAuth: {
    modalTitle: string;
    modalSubtitle: string;
    googleSignInButton: string;
    signingIn: string;
    googleSignInError: string;
    unauthorizedDomainError: (host: string) => string;
    switchAccount: string;
    cancel: string;
    closeAria: string;
    invalidCredentials: string;
    logoutButton: string;
    toastLoggedIn: string;
    toastLoggedOut: string;
  };
  cart: {
    title: string;
    closeAria: string;
    emptyTitle: string;
    emptyBody: string;
    viewMenu: string;
    each: string;
    remove: string;
    totalLabel: string;
    deliveryQuestion: string;
    table: string;
    pickup: string;
    delivery: string;
    tableNumberLabel: string;
    tableNumberPlaceholder: string;
    tableSelectTitle: string;
    tableCustomLabel: string;
    tableFree: string;
    tableOccupied: string;
    tableLockNotice: string;
    tablePayTitle: string;
    tablePayBody: string;
    pickupNotePrefix: string;
    pickupRegion: string;
    pickupNoteSuffix: string;
    street: string;
    number: string;
    neighborhood: string;
    complement: string;
    fullName: string;
    phone: string;
    phoneOptional: string;
    phonePlaceholder: string;
    email: string;
    emailOptional: string;
    notes: string;
    notesPlaceholder: string;
    paypalTitle: string;
    paypalSubtitle: string;
    paypalWarningPrefix: string;
    paypalWarningBody1: string;
    paypalWarningHighlight: string;
    paypalWarningBody2: string;
    paypalAgreeText: string;
    paypalBoxTitle: string;
    paypalBoxSubtitle: string;
    paypalPayNow: string;
    paypalPendingConfigHint: string;
    paypalSdkLoading: string;
    paypalSdkFallback: string;
    paypalSecureBadge: string;
    errEmptyCart: string;
    errTable: string;
    errTableOccupied: (table: string) => string;
    errTableName: string;
    errContact: string;
    errAddress: string;
    errPayPal: string;
    errOrderSave: string;
    previewLabel: string;
    copySummary: string;
    copied: string;
    openWhatsApp: string;
    newOrderButton: string;
    ctaEmpty: string;
    ctaUpdate: string;
    ctaGenerate: string;
    ctaGenerateTable: string;
    toastReady: (protocol: string) => string;
    toastTableSaved: (table: string, protocol: string) => string;
    toastCopied: string;
    toastCopyManual: string;
  };
  admin: {
    title: string;
    closeAria: string;
    cloudSyncedBanner: string;
    cloudPendingBanner: (count: number) => string;
    syncLocalButton: (count: number) => string;
    syncingLocalButton: string;
    toastLocalSynced: (count: number) => string;
    toastSaveError: string;
    editTitle: string;
    newTitle: string;
    cancelEdit: string;
    nameLabel: string;
    currencyLabel: string;
    priceLabel: (symbol: string) => string;
    pricePlaceholder: string;
    categoryLabel: string;
    badgeLabel: string;
    badgePlaceholder: string;
    descLabel: string;
    imageUrlLabel: string;
    imageFileLabel: string;
    chooseFile: string;
    previewAlt: string;
    saveChanges: string;
    saveProduct: string;
    savingProduct: string;
    clear: string;
    registeredTitle: (count: number) => string;
    noProducts: string;
    edit: string;
    deleteAria: (name: string) => string;
    editAria: (name: string) => string;
    restoreButton: string;
    errFileSize: string;
    errNameRequired: string;
    errInvalidPrice: string;
    toastUpdated: (name: string) => string;
    toastCreated: (name: string) => string;
  };
  confirm: {
    deleteTitle: string;
    restoreTitle: string;
    deleteDesc: (name: string) => string;
    restoreDesc: string;
    deleteConfirm: string;
    restoreConfirm: string;
    cancel: string;
    closeAria: string;
  };
  cashier: {
    tabMenu: string;
    tabCashier: string;
    dateLabel: string;
    todayButton: string;
    allDatesButton: string;
    exportCsv: string;
    copyClosing: string;
    kpiTotal: string;
    kpiPaid: string;
    kpiPending: string;
    kpiOrders: string;
    avgTicket: string;
    byModeTitle: string;
    topItemsTitle: string;
    noStatsYet: string;
    filterAll: string;
    filterPending: string;
    filterPaid: string;
    modeTable: string;
    modePickup: string;
    modeDelivery: string;
    tablePrefix: string;
    tablesBoardTitle: string;
    tablesBoardSubtitle: string;
    tableFree: string;
    tableOccupied: string;
    closeTableButton: string;
    toastTableClosed: (table: string) => string;
    statusPaid: string;
    statusPendingTable: string;
    statusPendingPayPal: string;
    paypalConfigTitle: string;
    paypalConfigSubtitle: string;
    paypalButtonIdLabel: string;
    paypalButtonIdPlaceholder: string;
    paypalLinkLabel: string;
    paypalLinkPlaceholder: string;
    paypalSaveButton: string;
    paypalSavedToast: string;
    paypalInvalidUrlError: string;
    markPaid: string;
    reopenOrder: string;
    deleteOrderAria: (protocol: string) => string;
    emptyOrders: string;
    toastMarkedPaid: (protocol: string) => string;
    toastReopened: (protocol: string) => string;
    toastOrderDeleted: (protocol: string) => string;
    toastClosingCopied: string;
    toastCsvExported: string;
    closingReportTitle: string;
    confirmDeleteOrderTitle: string;
    confirmDeleteOrderDesc: (protocol: string) => string;
    confirmDeleteOrderAction: string;
  };
  floating: {
    whatsappAria: string;
    openCartAria: string;
    backToTopAria: string;
    backToTopLabel: string;
    itemSingular: string;
    itemPlural: string;
    viewOrder: string;
  };
  toasts: {
    addedToCart: (qty: number, name: string) => string;
    removedProduct: (name: string) => string;
    restoredCatalog: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    nav: {
      experience: 'The experience',
      menu: 'Menu',
      howToOrder: 'How to order',
      about: 'About',
      location: 'Location',
      myOrder: 'My order',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      homeAria: 'Menk’s Burger, home',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile menu',
      languageLabel: 'Language',
      currencyLabel: 'Currency',
    },
    hero: {
      country: 'PISTOIA · ITALY',
      headlineLine1: 'The taste of the street.',
      headlineLine2Prefix: 'The warmth of ',
      headlineLine2Accent: 'home.',
      description:
        'Burgers, pinsas, and street food with character. Pick your favorites, build your order, and reach out to us on WhatsApp.',
      ctaPrimary: 'Build my order',
      ctaSecondary: 'View menu',
      trust1: 'Made to share',
      trust2: 'Quick ordering',
      trust3: 'WhatsApp support',
      posterAlt:
        'Fame Davvero? — Menk’s Burger artisanal burger served on a wooden board',
    },
    experience: {
      eyebrow: 'Our way',
      titleLine1: 'A break with',
      titleLine2Accent: 'more flavor.',
      lede: 'From the first bite to the last chat of the evening, Menk’s is made to be enjoyed unhurriedly — with street attitude and the warmth of home.',
      cta: 'Discover Menk’s',
      cards: [
        {
          num: '01',
          title: 'Street spirit',
          body: 'Burger, pinsa, and street food all in one place, to choose at your own pace.',
        },
        {
          num: '02',
          title: 'Feel at home',
          body: 'A good table calls for great food and favorite people around it.',
        },
        {
          num: '03',
          title: 'Your order, your way',
          body: 'Put together your selection, add your notes, and review everything before sending.',
        },
        {
          num: '04',
          title: 'Direct contact',
          body: 'Your order goes straight to our WhatsApp so we can confirm every detail.',
        },
      ],
    },
    menu: {
      eyebrow: 'Take your time',
      titlePrefix: 'The Menk’s ',
      titleAccent: 'menu',
      subtitle:
        'Build your order below and confirm via WhatsApp. Ask our team about daily flavors and availability.',
      ownerPrompt:
        'Owner mode active: menu items, prices, and photos sync automatically across all devices.',
      ownerButton: 'Edit menu',
      ownerLogout: 'Log out',
      localSyncNotice: (localCount, cloudCount) =>
        `This browser has ${localCount} menu items saved locally (${cloudCount} in the cloud). Sync them so Vercel and all customer phones show all ${localCount} items.`,
      localSyncButton: (count) => `Sync ${count} items to cloud`,
      localSyncing: (done, total) => `Syncing ${done}/${total}...`,
      filterAria: 'Filter menu by category',
      allCategory: 'All',
      categories: {
        Classica: 'Classica',
        Chicken: 'Chicken',
        Toscano: 'Toscano',
        Internationali: 'International',
        Tenders: 'Tenders',
        Estudentes: 'Students',
        Salada: 'Salads',
        Sobremesas: 'Desserts',
        Bebida: 'Drinks',
        'Bebida Alcolica': 'Alcoholic Drinks',
        Sucos: 'Juices',
        'Café': 'Coffee',
      },
      priceLabel: 'Price',
      valueLabel: 'Price',
      onRequest: 'On request',
      add: 'Add',
      added: 'Added',
      askTeam: 'Ask us',
      editProduct: 'Edit product',
      decreaseQty: 'Decrease quantity of',
      increaseQty: 'Increase quantity of',
      quantity: 'Quantity',
      defaultDesc:
        'Ask our team on WhatsApp about ingredients and availability.',
      emptyTitle: 'No items in this category',
      emptyBody:
        'Choose another category above or add new items from the owner area.',
      viewAll: 'View full menu',
      createProduct: 'Add product',
    },
    steps: {
      eyebrow: 'Simple as that',
      titleLine1: 'Your way,',
      titleLine2: 'in three steps.',
      lede: 'Make your selection and send your order directly to our team.',
      items: [
        {
          num: '01',
          title: 'Pick your favorites',
          body: 'Explore the menu and add whatever you are craving to your order.',
        },
        {
          num: '02',
          title: 'Table, pickup, or delivery',
          body: 'Enter your details, choose how you want to be served, and review the summary.',
        },
        {
          num: '03',
          title: 'Confirm on WhatsApp',
          body: 'Send your order and coordinate any final details directly with our team.',
        },
      ],
    },
    story: {
      eyebrow: 'Il gusto di strada',
      titleLine1: 'Menk’s: street',
      titleLine2Prefix: 'with the ',
      titleLine2Accent: 'warmth of home.',
      lede: 'A brand with an urban soul and a simple invitation: gather good company around burgers, pinsa, and street food. The rest of the experience is built on every visit.',
      points: [
        'Burger • Pinsa • Street Food',
        'Freedom to build your own order',
        'Direct service on WhatsApp',
      ],
      wallAlt:
        'Cozy dining space with tables and Menk’s Burger visual identity',
      handAlt: 'Artisanal burger served with fresh vegetables',
    },
    reviews: {
      eyebrow: 'Your voice matters',
      titleLine1: 'The next',
      titleLine2Prefix: 'story is ',
      titleLine2Accent: 'yours.',
      body: 'We do not have verified reviews published here yet. Once you try our food, tell the team what you thought — your feedback helps Menk’s keep getting better.',
      cta: 'Send feedback on WhatsApp',
      whatsappText: 'Hi Menk’s! I would like to leave a review.',
      panelTitleLine1: 'A good table',
      panelTitleLine2: 'is better together.',
      panelBody:
        'Call your favorite people, order what you are craving, and turn a quick break into a great moment. The experience comes alive at every gathering.',
      keywords: ['Burger', 'Pinsa', 'Street food', 'Good company'],
    },
    location: {
      eyebrow: 'Where to find us',
      titleLine1: 'Find us',
      titleLine2Prefix: 'in ',
      titleLine2Accent: 'Pistoia.',
      lede: 'Visit us at Via Corso Gramsci 105A, Pistoia (PT), Italy, or message our team on WhatsApp for opening hours and delivery.',
      regionLabel: 'Address',
      regionValue: 'Via Corso Gramsci 105A, 51100 Pistoia (PT), Italy',
      whatsappLabel: 'Phone / WhatsApp',
      hoursLabel: 'Hours',
      hoursValue: 'Ask our team',
      cta: 'Message on WhatsApp',
      mapTitle: 'Map — Via Corso Gramsci 105A, 51100 Pistoia (PT), Italy',
      finalCtaTitle: 'Feeling hungry?',
      finalCtaBody: 'Choose from the menu and send your order to Menk’s.',
      finalCtaButton: 'Explore menu',
      footerHome: 'Home',
      footerMenu: 'Menu',
      footerHowToOrder: 'How to order',
      footerLocation: 'Location',
      footerOwnerLogin: 'Owner area',
      footerAdmin: 'Menu admin',
      footerNavAria: 'Footer links',
      copyrightSuffix:
        'Menk’s Burger · MENK FOOD HOUSE DI · RegCode 02145240475 · IT.',
      footerClosing: 'Made for people who love good food, with no fuss.',
      developedByPrefix: 'Developed by',
    },
    ownerAuth: {
      modalTitle: 'Owner access',
      modalSubtitle:
        'Sign in with the store owner Google account to manage the live menu, tables, and daily cashier across all devices.',
      googleSignInButton: 'Sign in with Google',
      signingIn: 'Signing in...',
      googleSignInError:
        'Could not complete Google sign-in. Allow popups for this site and try again.',
      unauthorizedDomainError: (host) =>
        `Domain "${host}" is not authorized yet in Firebase Auth. Add it in Firebase Console → Authentication → Settings → Authorized domains.`,
      switchAccount: 'Sign out & switch Google account',
      cancel: 'Cancel',
      closeAria: 'Close owner access',
      invalidCredentials:
        'This Google account does not have owner permission for Menk’s Burger.',
      logoutButton: 'Exit owner mode',
      toastLoggedIn: 'Owner mode enabled.',
      toastLoggedOut: 'Owner session ended.',
    },
    cart: {
      title: 'My order',
      closeAria: 'Close order',
      emptyTitle: 'Your order is waiting.',
      emptyBody: 'Add your favorites from the menu to get started.',
      viewMenu: 'View menu',
      each: 'each',
      remove: 'Remove',
      totalLabel: 'Order total',
      deliveryQuestion: 'How would you like to order?',
      table: 'Table',
      pickup: 'Pickup',
      delivery: 'Delivery',
      tableNumberLabel: 'Table number / name *',
      tableNumberPlaceholder: 'E.g., Patio 1, Outside',
      tableSelectTitle: 'Select the table where you are seated *',
      tableCustomLabel: 'Or enter another table',
      tableFree: 'Free',
      tableOccupied: 'Occupied',
      tableLockNotice:
        'The chosen table will remain occupied and will only be released after final payment when closing the bill.',
      tablePayTitle: 'Pay via PayPal or at the table (when closing the bill)',
      tablePayBody:
        'Your order is saved to your table and our cashier. You can close the bill with PayPal or at the table — the table is released after final payment.',
      pickupNotePrefix: 'Pickup at ',
      pickupRegion: 'Via Corso Gramsci 105A, 51100 Pistoia (PT), Italy',
      pickupNoteSuffix: '. Confirm pickup time with our team on WhatsApp.',
      street: 'Street / Avenue *',
      number: 'Number *',
      neighborhood: 'Neighborhood / District *',
      complement: 'Apartment / reference',
      fullName: 'Full name *',
      phone: 'Phone / WhatsApp *',
      phoneOptional: 'Phone / WhatsApp (optional at table)',
      phonePlaceholder: '+39 351 000 0000',
      email: 'E-mail *',
      emailOptional: 'E-mail (optional at table)',
      notes: 'Order notes',
      notesPlaceholder: 'E.g., meat doneness, no onions, no sauce...',
      paypalTitle: 'Payment via PayPal',
      paypalSubtitle:
        'We accept PayPal for online checkout. Close your order below to proceed to PayPal.',
      paypalWarningPrefix: 'IMPORTANT:',
      paypalWarningBody1:
        'Orders for pickup or delivery are prepared and released after completing ',
      paypalWarningHighlight: 'PAYPAL PAYMENT',
      paypalWarningBody2: ' and confirming your order with our team.',
      paypalAgreeText:
        'I understand that payment is made via PayPal and that my pickup/delivery order will be released after payment confirmation.',
      paypalBoxTitle: 'PayPal Checkout',
      paypalBoxSubtitle:
        'Complete payment for your order via PayPal, then share the order summary on WhatsApp if needed.',
      paypalPayNow: 'Pay now with PayPal',
      paypalPendingConfigHint:
        'PayPal SDK connected. To enable the instant PayPal button, add your PayPal Hosted Button ID or PayPal payment link in Owner Area → Cashier.',
      paypalSdkLoading: 'Loading PayPal button...',
      paypalSdkFallback:
        'If the embedded PayPal button does not load, use the direct PayPal checkout button below.',
      paypalSecureBadge: 'Processed securely via PayPal (EUR)',
      errEmptyCart: 'Add priced items to your order before continuing.',
      errTable: 'Select or enter the table where you are seated.',
      errTableOccupied: (table) =>
        `Table ${table} is currently occupied and will only be released after final payment when closing the bill.`,
      errTableName: 'Enter your name to identify the order at the table.',
      errContact:
        'Check your full name, valid phone/WhatsApp number, and valid e-mail address.',
      errAddress: 'For delivery, fill in street/avenue, number, and neighborhood.',
      errPayPal:
        'Check the PayPal payment acknowledgment box to close your order.',
      errOrderSave:
        'Could not save your order right now. Please check your connection and try again.',
      previewLabel: 'Order summary',
      copySummary: 'Copy summary',
      copied: 'Copied',
      openWhatsApp: 'Send order summary on WhatsApp',
      newOrderButton: 'Start new order',
      ctaEmpty: 'Add items to your order',
      ctaUpdate: 'Update order & pay with PayPal',
      ctaGenerate: 'Close order & pay with PayPal',
      ctaGenerateTable: 'Register table & pay with PayPal',
      toastReady: (protocol) =>
        `Order ${protocol} ready — proceed to PayPal payment below.`,
      toastTableSaved: (table, protocol) =>
        `Table ${table} (${protocol}) registered — PayPal checkout ready below.`,
      toastCopied: 'Order summary copied.',
      toastCopyManual: 'Please select and copy the summary text above manually.',
    },
    admin: {
      title: 'Owner area',
      closeAria: 'Close owner panel',
      cloudSyncedBanner:
        'Cloud sync active: every menu, table, and PayPal change publishes automatically to Vercel and all customer devices.',
      cloudPendingBanner: (count) =>
        `Found ${count} menu items saved locally in this browser that are not yet published in the cloud. Click below to upload them so Vercel and all devices show the full menu.`,
      syncLocalButton: (count) => `Publish local menu to cloud (${count} items)`,
      syncingLocalButton: 'Publishing to cloud...',
      toastLocalSynced: (count) =>
        `${count} products published to the cloud! All devices and Vercel are now in sync.`,
      toastSaveError: 'Could not save to cloud. Check your connection and try again.',
      editTitle: 'Edit product',
      newTitle: 'New product',
      cancelEdit: 'Cancel edit',
      nameLabel: 'Product name *',
      currencyLabel: 'Currency',
      priceLabel: (symbol) => `Unit price (${symbol})`,
      pricePlaceholder: 'Empty = On request',
      categoryLabel: 'Category',
      badgeLabel: 'Tag / highlight',
      badgePlaceholder: 'E.g., Classic, Double, New',
      descLabel: 'Description',
      imageUrlLabel: 'Image URL (optional)',
      imageFileLabel: 'Or upload a photo (up to 3 MB)',
      chooseFile: 'Choose file',
      previewAlt: 'Product photo preview',
      saveChanges: 'Save changes',
      saveProduct: 'Save product',
      savingProduct: 'Saving...',
      clear: 'Clear',
      registeredTitle: (count) => `Menu products (${count})`,
      noProducts: 'No products added yet.',
      edit: 'Edit',
      deleteAria: (name) => `Delete ${name}`,
      editAria: (name) => `Edit ${name}`,
      restoreButton: 'Restore starter catalog (13 items)',
      errFileSize: 'Please choose an image up to 3 MB.',
      errNameRequired: 'Please enter the product name.',
      errInvalidPrice:
        'Enter a price greater than zero or leave blank for "On request".',
      toastUpdated: (name) => `"${name}" updated on the live menu.`,
      toastCreated: (name) => `"${name}" published to the live menu.`,
    },
    confirm: {
      deleteTitle: 'Delete product?',
      restoreTitle: 'Restore starter catalog?',
      deleteDesc: (name) =>
        `Are you sure you want to delete "${name}" from the menu? It will also be removed from the current order.`,
      restoreDesc:
        'This will replace the current catalog with the 13 default Menk’s Burger items and clear the current cart.',
      deleteConfirm: 'Delete product',
      restoreConfirm: 'Restore',
      cancel: 'Cancel',
      closeAria: 'Close confirmation',
    },
    cashier: {
      tabMenu: 'Menu',
      tabCashier: 'Cashier & Stats',
      dateLabel: 'Cashier date',
      todayButton: 'Today',
      allDatesButton: 'All dates',
      exportCsv: 'Export CSV',
      copyClosing: 'Copy closing',
      kpiTotal: 'Total sales',
      kpiPaid: 'Received (paid)',
      kpiPending: 'Open (tables / pending)',
      kpiOrders: 'Recorded orders',
      avgTicket: 'Avg. ticket',
      byModeTitle: 'Breakdown by service',
      topItemsTitle: 'Most ordered items',
      noStatsYet: 'Not enough data in the selected period.',
      filterAll: 'All',
      filterPending: 'Open',
      filterPaid: 'Paid',
      modeTable: 'Table',
      modePickup: 'Pickup',
      modeDelivery: 'Delivery',
      tablePrefix: 'Table',
      tablesBoardTitle: 'Table control',
      tablesBoardSubtitle:
        'Occupied tables remain locked until final payment is confirmed.',
      tableFree: 'Free',
      tableOccupied: 'Occupied',
      closeTableButton: 'Close bill & release',
      toastTableClosed: (table) =>
        `Table ${table} bill paid and table released for new guests.`,
      statusPaid: 'Paid',
      statusPendingTable: 'Open · Pay at table / PayPal',
      statusPendingPayPal: 'Awaiting PayPal payment',
      paypalConfigTitle: 'PayPal Checkout Configuration',
      paypalConfigSubtitle:
        'Paste your PayPal Hosted Button ID (part 2 of the PayPal snippet) or your direct PayPal payment link (paypal.com / paypal.me).',
      paypalButtonIdLabel: 'PayPal Hosted Button ID',
      paypalButtonIdPlaceholder: 'E.g., XXXXXXXXXXXXX',
      paypalLinkLabel: 'Direct PayPal Payment Link (optional)',
      paypalLinkPlaceholder: 'https://www.paypal.com/ncp/payment/...',
      paypalSaveButton: 'Save PayPal settings',
      paypalSavedToast: 'PayPal checkout settings saved.',
      paypalInvalidUrlError:
        'Enter a valid HTTPS PayPal link (paypal.com or paypal.me) or leave blank.',
      markPaid: 'Close / Mark paid',
      reopenOrder: 'Reopen',
      deleteOrderAria: (protocol) => `Delete record ${protocol}`,
      emptyOrders: 'No orders recorded for this filter.',
      toastMarkedPaid: (protocol) => `Order ${protocol} marked as paid in cashier.`,
      toastReopened: (protocol) => `Order ${protocol} reopened as pending.`,
      toastOrderDeleted: (protocol) => `Record ${protocol} removed from cashier.`,
      toastClosingCopied: 'Daily cashier closing summary copied.',
      toastCsvExported: 'Orders CSV spreadsheet exported.',
      closingReportTitle: 'DAILY CASHIER CLOSING — MENK’S BURGER',
      confirmDeleteOrderTitle: 'Delete cashier record?',
      confirmDeleteOrderDesc: (protocol) =>
        `Do you want to remove order ${protocol} from the cashier history? This action cannot be undone.`,
      confirmDeleteOrderAction: 'Delete record',
    },
    floating: {
      whatsappAria: 'Message Menk’s Burger on WhatsApp',
      openCartAria: 'Open my order',
      backToTopAria: 'Back to top of page',
      backToTopLabel: 'Top',
      itemSingular: 'item',
      itemPlural: 'items',
      viewOrder: 'View order',
    },
    toasts: {
      addedToCart: (qty, name) => `${qty}× ${name} added to your order.`,
      removedProduct: (name) => `"${name}" removed from the menu.`,
      restoredCatalog: 'Starter catalog restored (13 products).',
    },
  },

  it: {
    nav: {
      experience: 'L’esperienza',
      menu: 'Menù',
      howToOrder: 'Come ordinare',
      about: 'Chi siamo',
      location: 'Dove siamo',
      myOrder: 'Il mio ordine',
      openMenu: 'Apri menù',
      closeMenu: 'Chiudi menù',
      homeAria: 'Menk’s Burger, inizio',
      mainNavAria: 'Navigazione principale',
      mobileNavAria: 'Menù mobile',
      languageLabel: 'Lingua',
      currencyLabel: 'Valuta',
    },
    hero: {
      country: 'PISTOIA · ITALIA',
      headlineLine1: 'Il gusto di strada.',
      headlineLine2Prefix: 'Il calore di ',
      headlineLine2Accent: 'casa.',
      description:
        'Burger, pinse e street food con carattere. Scegli i tuoi preferiti, componi l’ordine e scrivici su WhatsApp.',
      ctaPrimary: 'Componi il mio ordine',
      ctaSecondary: 'Vedi il menù',
      trust1: 'Fatto per condividere',
      trust2: 'Ordine veloce',
      trust3: 'Assistenza su WhatsApp',
      posterAlt:
        'Fame Davvero? — Burger artigianale Menk’s Burger servito su tagliere di legno',
    },
    experience: {
      eyebrow: 'A modo nostro',
      titleLine1: 'Una pausa con',
      titleLine2Accent: 'più gusto.',
      lede: 'Dal primo morso all’ultima chiacchiera della serata, Menk’s è pensato per godersi il momento senza fretta — con spirito di strada e calore di casa.',
      cta: 'Scopri Menk’s',
      cards: [
        {
          num: '01',
          title: 'Spirito di strada',
          body: 'Burger, pinsa e street food nello stesso posto, da scegliere al tuo ritmo.',
        },
        {
          num: '02',
          title: 'Calore di casa',
          body: 'Una buona tavola chiede cibo genuino e le persone giuste accanto.',
        },
        {
          num: '03',
          title: 'Il tuo ordine, a modo tuo',
          body: 'Componi la selezione, aggiungi le tue note e controlla tutto prima di inviare.',
        },
        {
          num: '04',
          title: 'Contatto diretto',
          body: 'L’ordine arriva direttamente sul WhatsApp del locale per confermare ogni dettaglio.',
        },
      ],
    },
    menu: {
      eyebrow: 'Scegli con calma',
      titlePrefix: 'Il menù ',
      titleAccent: 'Menk’s',
      subtitle:
        'Componi il tuo ordine qui sotto e invialo su WhatsApp. Chiedi al team i gusti del giorno e la disponibilità.',
      ownerPrompt:
        'Modalità titolare attiva: piatti, prezzi e foto si sincronizzano automaticamente nel cloud su tutti i dispositivi.',
      ownerButton: 'Modifica menù',
      ownerLogout: 'Esci',
      localSyncNotice: (localCount, cloudCount) =>
        `Questo browser ha ${localCount} prodotti salvati in locale (${cloudCount} nel cloud). Sincronizzali ora così Vercel e tutti i dispositivi mostrano tutti i ${localCount} prodotti.`,
      localSyncButton: (count) => `Sincronizza ${count} prodotti nel cloud`,
      localSyncing: (done, total) => `Sincronizzazione ${done}/${total}...`,
      filterAria: 'Filtra il menù per categoria',
      allCategory: 'Tutti',
      categories: {
        Classica: 'Classica',
        Chicken: 'Chicken',
        Toscano: 'Toscano',
        Internationali: 'Internationali',
        Tenders: 'Tenders',
        Estudentes: 'Studenti',
        Salada: 'Insalate',
        Sobremesas: 'Dolci',
        Bebida: 'Bevande',
        'Bebida Alcolica': 'Bevande Alcoliche',
        Sucos: 'Succhi',
        'Café': 'Caffè',
      },
      priceLabel: 'Prezzo',
      valueLabel: 'Prezzo',
      onRequest: 'Su richiesta',
      add: 'Aggiungi',
      added: 'Aggiunto',
      askTeam: 'Chiedi',
      editProduct: 'Modifica prodotto',
      decreaseQty: 'Diminuisci quantità di',
      increaseQty: 'Aumenta quantità di',
      quantity: 'Quantità',
      defaultDesc:
        'Chiedi composizione e disponibilità al nostro team su WhatsApp.',
      emptyTitle: 'Nessun prodotto in questa categoria',
      emptyBody:
        'Scegli un’altra categoria qui sopra oppure aggiungi nuovi piatti dall’area titolare.',
      viewAll: 'Vedi tutto il menù',
      createProduct: 'Aggiungi prodotto',
    },
    steps: {
      eyebrow: 'Semplice così',
      titleLine1: 'A modo tuo,',
      titleLine2: 'in tre passi.',
      lede: 'Scegli cosa ti va e invia il riepilogo direttamente sul nostro WhatsApp.',
      items: [
        {
          num: '01',
          title: 'Scegli i tuoi preferiti',
          body: 'Esplora il menù e aggiungi all’ordine tutto ciò che ti fa venire fame.',
        },
        {
          num: '02',
          title: 'Ritiro o consegna',
          body: 'Inserisci i tuoi dati, scegli la modalità e controlla il riepilogo.',
        },
        {
          num: '03',
          title: 'Conferma su WhatsApp',
          body: 'Invia l’ordine e concorda i dettagli direttamente con il nostro team.',
        },
      ],
    },
    story: {
      eyebrow: 'Il gusto di strada',
      titleLine1: 'Menk’s: strada',
      titleLine2Prefix: 'con ',
      titleLine2Accent: 'calore di casa.',
      lede: 'Un marchio dall’anima urbana con un invito semplice: riunire buona compagnia intorno a burger, pinsa e street food. Il resto nasce a ogni visita.',
      points: [
        'Burger • Pinsa • Street Food',
        'Scelta libera dal menù',
        'Contatto diretto su WhatsApp',
      ],
      wallAlt:
        'Ambiente accogliente con tavoli e identità visiva Menk’s Burger',
      handAlt: 'Burger servito con verdure fresche',
    },
    reviews: {
      eyebrow: 'La tua voce conta',
      titleLine1: 'La prossima',
      titleLine2Prefix: 'storia è ',
      titleLine2Accent: 'tua.',
      body: 'Non abbiamo ancora recensioni verificate da pubblicare qui. Dopo aver provato i nostri piatti, raccontaci cosa ne pensi — la tua opinione aiuta Menk’s a migliorare sempre.',
      cta: 'Invia opinione su WhatsApp',
      whatsappText: 'Ciao Menk’s! Vorrei lasciare una recensione.',
      panelTitleLine1: 'Una buona tavola',
      panelTitleLine2: 'è più bella insieme.',
      panelBody:
        'Chiama chi ami, scegli ciò che ti ispira e trasforma la pausa in un momento speciale. L’esperienza nasce da ogni incontro.',
      keywords: ['Burger', 'Pinsa', 'Street food', 'Buona compagnia'],
    },
    location: {
      eyebrow: 'Dove trovarci',
      titleLine1: 'Ci troviamo',
      titleLine2Prefix: 'a ',
      titleLine2Accent: 'Pistoia.',
      lede: 'Vieni a trovarci in Via Corso Gramsci 105A, 51100 Pistoia (PT), oppure scrivici su WhatsApp per orari e consegne.',
      regionLabel: 'Indirizzo',
      regionValue: 'Via Corso Gramsci 105A, 51100 Pistoia (PT), Italia',
      whatsappLabel: 'Telefono / WhatsApp',
      hoursLabel: 'Orari',
      hoursValue: 'Chiedi al team',
      cta: 'Scrivici su WhatsApp',
      mapTitle: 'Mappa — Via Corso Gramsci 105A, 51100 Pistoia (PT), Italia',
      finalCtaTitle: 'Ti è venuta fame?',
      finalCtaBody: 'Scegli dal menù e manda il tuo ordine a Menk’s.',
      finalCtaButton: 'Esplora il menù',
      footerHome: 'Inizio',
      footerMenu: 'Menù',
      footerHowToOrder: 'Come ordinare',
      footerLocation: 'Dove siamo',
      footerOwnerLogin: 'Area titolare',
      footerAdmin: 'Gestione menù',
      footerNavAria: 'Link del piè di pagina',
      copyrightSuffix:
        'Menk’s Burger · MENK FOOD HOUSE DI · RegCode 02145240475 · IT.',
      footerClosing: 'Fatto per chi ama mangiare bene, senza formalità.',
      developedByPrefix: 'Sviluppato da',
    },
    ownerAuth: {
      modalTitle: 'Accesso titolare',
      modalSubtitle:
        'Accedi con l’account Google del titolare per gestire il menù online, i tavoli e la cassa su tutti i dispositivi.',
      googleSignInButton: 'Accedi con Google',
      signingIn: 'Accesso in corso...',
      googleSignInError:
        'Impossibile completare l’accesso con Google. Consenti i popup e riprova.',
      unauthorizedDomainError: (host) =>
        `Il dominio "${host}" non è ancora autorizzato su Firebase Auth. Aggiungilo in Firebase Console → Authentication → Settings → Authorized domains.`,
      switchAccount: 'Esci e cambia account Google',
      cancel: 'Annulla',
      closeAria: 'Chiudi accesso titolare',
      invalidCredentials:
        'Questo account Google non ha i permessi di titolare per Menk’s Burger.',
      logoutButton: 'Esci dalla modalità titolare',
      toastLoggedIn: 'Modalità titolare attivata.',
      toastLoggedOut: 'Sessione titolare terminata.',
    },
    cart: {
      title: 'Il mio ordine',
      closeAria: 'Chiudi ordine',
      emptyTitle: 'Il tuo ordine ti sta aspettando.',
      emptyBody: 'Aggiungi i tuoi preferiti dal menù per iniziare.',
      viewMenu: 'Vedi il menù',
      each: 'cad.',
      remove: 'Rimuovi',
      totalLabel: 'Totale dell’ordine',
      deliveryQuestion: 'Come preferisci riceverlo?',
      table: 'Tavolo',
      pickup: 'Ritiro in sede',
      delivery: 'Consegna',
      tableNumberLabel: 'Numero / nome del tavolo *',
      tableNumberPlaceholder: 'Es.: Terrazza 1, Esterno',
      tableSelectTitle: 'Indica il tavolo dove sei seduto *',
      tableCustomLabel: 'Oppure indica un altro tavolo',
      tableFree: 'Libero',
      tableOccupied: 'Occupato',
      tableLockNotice:
        'Il tavolo scelto resterà occupato e sarà liberato solo dopo il pagamento finale alla chiusura del conto.',
      tablePayTitle: 'Pagamento con PayPal o al tavolo (alla chiusura)',
      tablePayBody:
        'L’ordine viene registrato sul tuo tavolo e in cassa. Puoi saldare con PayPal oppure al tavolo — il tavolo viene liberato dopo il pagamento finale.',
      pickupNotePrefix: 'Ritiro presso ',
      pickupRegion: 'Via Corso Gramsci 105A, 51100 Pistoia (PT)',
      pickupNoteSuffix: '. Conferma l’orario con il team su WhatsApp.',
      street: 'Via / Viale *',
      number: 'Civico *',
      neighborhood: 'Quartiere *',
      complement: 'Interno / riferimento',
      fullName: 'Nome completo *',
      phone: 'Telefono / WhatsApp *',
      phoneOptional: 'Telefono / WhatsApp (opzionale al tavolo)',
      phonePlaceholder: '+39 351 000 0000',
      email: 'E-mail *',
      emailOptional: 'E-mail (opzionale al tavolo)',
      notes: 'Note dell’ordine',
      notesPlaceholder: 'Es.: cottura carne, senza cipolla...',
      paypalTitle: 'Pagamento con PayPal',
      paypalSubtitle:
        'Utilizziamo PayPal come metodo di pagamento. Chiudi la comanda qui sotto per accedere al pagamento PayPal.',
      paypalWarningPrefix: 'IMPORTANTE:',
      paypalWarningBody1:
        'L’ordine per ritiro in sede o consegna a domicilio sarà preparato e rilasciato dopo la conferma del ',
      paypalWarningHighlight: 'PAGAMENTO TRAMITE PAYPAL',
      paypalWarningBody2: ' e del riepilogo con il nostro team.',
      paypalAgreeText:
        'Confermo di essere consapevole che il pagamento avviene tramite PayPal e che l’ordine sarà rilasciato dopo la conferma del pagamento.',
      paypalBoxTitle: 'Pagamento PayPal',
      paypalBoxSubtitle:
        'Completa il pagamento della comanda con PayPal e, se vuoi, invia anche il riepilogo dell’ordine su WhatsApp.',
      paypalPayNow: 'Paga ora con PayPal',
      paypalPendingConfigHint:
        'SDK PayPal collegato. Per attivare il pulsante PayPal istantaneo, inserisci il tuo Hosted Button ID o link PayPal in Area titolare → Cassa.',
      paypalSdkLoading: 'Caricamento pulsante PayPal...',
      paypalSdkFallback:
        'Se il pulsante PayPal incorporato non compare, usa il pulsante diretto PayPal qui sotto.',
      paypalSecureBadge: 'Pagamento elaborato in sicurezza tramite PayPal (EUR)',
      errEmptyCart: 'Aggiungi prodotti con prezzo prima di continuare.',
      errTable: 'Seleziona o indica il tavolo dove sei seduto.',
      errTableOccupied: (table) =>
        `Il Tavolo ${table} è occupato e sarà liberato solo dopo il pagamento finale alla chiusura del conto.`,
      errTableName: 'Inserisci il tuo nome per identificare l’ordine al tavolo.',
      errContact:
        'Controlla nome completo, numero di telefono/WhatsApp valido ed e-mail valida.',
      errAddress: 'Per la consegna, compila via/viale, civico e quartiere.',
      errPayPal:
        'Seleziona la conferma sul pagamento tramite PayPal per chiudere la comanda.',
      errOrderSave:
        'Impossibile salvare l’ordine in questo momento. Controlla la connessione e riprova.',
      previewLabel: 'Riepilogo ordine',
      copySummary: 'Copia riepilogo',
      copied: 'Copiato',
      openWhatsApp: 'Invia riepilogo ordine su WhatsApp',
      newOrderButton: 'Nuovo ordine',
      ctaEmpty: 'Aggiungi prodotti all’ordine',
      ctaUpdate: 'Aggiorna comanda e paga con PayPal',
      ctaGenerate: 'Chiudi comanda e paga con PayPal',
      ctaGenerateTable: 'Registra tavolo e paga con PayPal',
      toastReady: (protocol) =>
        `Ordine ${protocol} pronto — completa il pagamento con PayPal qui sotto.`,
      toastTableSaved: (table, protocol) =>
        `Tavolo ${table} (${protocol}) registrato — pagamento PayPal disponibile qui sotto.`,
      toastCopied: 'Riepilogo dell’ordine copiato.',
      toastCopyManual: 'Seleziona e copia manualmente il riepilogo qui sopra.',
    },
    admin: {
      title: 'Area titolare',
      closeAria: 'Chiudi pannello titolare',
      cloudSyncedBanner:
        'Sincronizzazione cloud attiva: ogni modifica al menù, ai tavoli e a PayPal si aggiorna subito su Vercel e su tutti i dispositivi.',
      cloudPendingBanner: (count) =>
        `Trovati ${count} prodotti salvati localmente in questo browser non ancora pubblicati nel cloud. Clicca sotto per pubblicarli su Vercel e su tutti i dispositivi.`,
      syncLocalButton: (count) => `Pubblica menù locale nel cloud (${count} prodotti)`,
      syncingLocalButton: 'Pubblicazione nel cloud...',
      toastLocalSynced: (count) =>
        `${count} prodotti pubblicati nel cloud! Vercel e tutti i dispositivi sono ora sincronizzati.`,
      toastSaveError: 'Impossibile salvare nel cloud. Controlla la connessione e riprova.',
      editTitle: 'Modifica prodotto',
      newTitle: 'Nuovo prodotto',
      cancelEdit: 'Annulla modifica',
      nameLabel: 'Nome del prodotto *',
      currencyLabel: 'Valuta',
      priceLabel: (symbol) => `Prezzo unitario (${symbol})`,
      pricePlaceholder: 'Vuoto = Su richiesta',
      categoryLabel: 'Categoria',
      badgeLabel: 'Etichetta / evidenza',
      badgePlaceholder: 'Es.: Classico, Doppio, Novità',
      descLabel: 'Descrizione',
      imageUrlLabel: 'URL immagine (opzionale)',
      imageFileLabel: 'Oppure carica una foto (max 3 MB)',
      chooseFile: 'Scegli file',
      previewAlt: 'Anteprima foto del prodotto',
      saveChanges: 'Salva modifiche',
      saveProduct: 'Salva prodotto',
      savingProduct: 'Salvataggio...',
      clear: 'Pulisci',
      registeredTitle: (count) => `Prodotti nel menù (${count})`,
      noProducts: 'Nessun prodotto inserito.',
      edit: 'Modifica',
      deleteAria: (name) => `Elimina ${name}`,
      editAria: (name) => `Modifica ${name}`,
      restoreButton: 'Ripristina catalogo iniziale (13 prodotti)',
      errFileSize: 'Scegli un’immagine fino a 3 MB.',
      errNameRequired: 'Inserisci il nome del prodotto.',
      errInvalidPrice:
        'Inserisci un prezzo maggiore di zero oppure lascia vuoto per "Su richiesta".',
      toastUpdated: (name) => `"${name}" aggiornato nel menù online.`,
      toastCreated: (name) => `"${name}" pubblicato nel menù online.`,
    },
    confirm: {
      deleteTitle: 'Eliminare prodotto?',
      restoreTitle: 'Ripristinare catalogo iniziale?',
      deleteDesc: (name) =>
        `Vuoi davvero eliminare "${name}" dal menù? Verrà rimosso anche dall’ordine attuale.`,
      restoreDesc:
        'Questa azione sostituirà il catalogo attuale con i 13 prodotti iniziali di Menk’s Burger e svuoterà l’ordine in corso.',
      deleteConfirm: 'Elimina prodotto',
      restoreConfirm: 'Ripristina',
      cancel: 'Annulla',
      closeAria: 'Chiudi conferma',
    },
    cashier: {
      tabMenu: 'Menù',
      tabCashier: 'Cassa & Statistiche',
      dateLabel: 'Giorno cassa',
      todayButton: 'Oggi',
      allDatesButton: 'Tutti i giorni',
      exportCsv: 'Esporta CSV',
      copyClosing: 'Copia chiusura',
      kpiTotal: 'Totale movimento',
      kpiPaid: 'Incassato (pagato)',
      kpiPending: 'Aperto (tavoli / in attesa)',
      kpiOrders: 'Ordini registrati',
      avgTicket: 'Scontrino medio',
      byModeTitle: 'Riepilogo per modalità',
      topItemsTitle: 'Prodotti più richiesti',
      noStatsYet: 'Nessun dato disponibile nel periodo selezionato.',
      filterAll: 'Tutti',
      filterPending: 'Aperti',
      filterPaid: 'Pagati',
      modeTable: 'Tavolo',
      modePickup: 'Ritiro',
      modeDelivery: 'Consegna',
      tablePrefix: 'Tavolo',
      tablesBoardTitle: 'Controllo tavoli',
      tablesBoardSubtitle:
        'I tavoli occupati restano bloccati fino alla conferma del pagamento finale.',
      tableFree: 'Libero',
      tableOccupied: 'Occupato',
      closeTableButton: 'Chiudi conto e libera',
      toastTableClosed: (table) =>
        `Conto del Tavolo ${table} saldato e tavolo liberato per nuovi clienti.`,
      statusPaid: 'Pagato',
      statusPendingTable: 'Aperto · Tavolo / PayPal',
      statusPendingPayPal: 'In attesa pagamento PayPal',
      paypalConfigTitle: 'Configurazione Pagamento PayPal',
      paypalConfigSubtitle:
        'Incolla il tuo PayPal Hosted Button ID (seconda parte del codice PayPal) oppure il link diretto PayPal (paypal.com / paypal.me).',
      paypalButtonIdLabel: 'PayPal Hosted Button ID',
      paypalButtonIdPlaceholder: 'Es.: XXXXXXXXXXXXX',
      paypalLinkLabel: 'Link diretto PayPal (opzionale)',
      paypalLinkPlaceholder: 'https://www.paypal.com/ncp/payment/...',
      paypalSaveButton: 'Salva PayPal',
      paypalSavedToast: 'Impostazioni PayPal salvate.',
      paypalInvalidUrlError:
        'Inserisci un link PayPal HTTPS valido (paypal.com o paypal.me) oppure lascia vuoto.',
      markPaid: 'Chiudi / Segna pagato',
      reopenOrder: 'Riapri',
      deleteOrderAria: (protocol) => `Elimina registrazione ${protocol}`,
      emptyOrders: 'Nessun ordine registrato per questo filtro.',
      toastMarkedPaid: (protocol) => `Ordine ${protocol} segnato come pagato in cassa.`,
      toastReopened: (protocol) => `Ordine ${protocol} riaperto come in attesa.`,
      toastOrderDeleted: (protocol) => `Registrazione ${protocol} rimossa dalla cassa.`,
      toastClosingCopied: 'Riepilogo di chiusura cassa copiato.',
      toastCsvExported: 'File CSV degli ordini esportato.',
      closingReportTitle: 'CHIUSURA CASSA — MENK’S BURGER',
      confirmDeleteOrderTitle: 'Eliminare ordine dalla cassa?',
      confirmDeleteOrderDesc: (protocol) =>
        `Vuoi rimuovere l’ordine ${protocol} dallo storico cassa? Questa azione non può essere annullata.`,
      confirmDeleteOrderAction: 'Elimina ordine',
    },
    floating: {
      whatsappAria: 'Scrivi a Menk’s Burger su WhatsApp',
      openCartAria: 'Apri il mio ordine',
      backToTopAria: 'Torna all’inizio della pagina',
      backToTopLabel: 'Inizio',
      itemSingular: 'articolo',
      itemPlural: 'articoli',
      viewOrder: 'Vedi ordine',
    },
    toasts: {
      addedToCart: (qty, name) =>
        `${qty}× ${name} aggiunt${qty > 1 ? 'i' : 'o'} all’ordine.`,
      removedProduct: (name) => `"${name}" rimosso dal menù.`,
      restoredCatalog: 'Catalogo iniziale ripristinato (13 prodotti).',
    },
  },
};

interface SeedTranslation {
  name: string;
  badge: string;
  description: string;
}

const SEED_IT_TRANSLATIONS: Record<string, SeedTranslation> = {
  'mb-1': {
    name: 'Menk’s Classico',
    badge: 'Classico',
    description:
      'Pane morbido al sesamo, burger artigianale succoso, crema di formaggio fuso, lattuga croccante, pomodoro e cetriolini.',
  },
  'mb-2': {
    name: 'Bacon Classic & Fries',
    badge: 'Con patatine',
    description:
      'Pane al sesamo, burger alla griglia, bacon croccante, salsa bianca cremosa, pomodoro, lattuga e bicchiere di patatine Menk’s.',
  },
  'mb-3': {
    name: 'Crispy Chicken BBQ',
    badge: 'Chicken',
    description:
      'Filetto di pollo croccante panato, salsa BBQ affumicata, lattuga fresca, pomodoro e cetriolini su pane al sesamo.',
  },
  'mb-4': {
    name: 'Toscano ai Cereali & Patate',
    badge: 'Toscano',
    description:
      'Pane rustico ai cereali e semi, burger alla griglia, formaggio fuso, salsa cremosa della casa e patate rustiche.',
  },
  'mb-5': {
    name: 'Toscano Rustico',
    badge: 'Ai cereali',
    description:
      'Pane ai semi croccante fuori e soffice dentro, carne selezionata, cheddar fuso, pomodoro fresco, lattuga e maionese.',
  },
  'mb-6': {
    name: 'Double Bacon Cheddar',
    badge: 'Doppio',
    description:
      'Doppio burger succoso, cheddar filante, fette di bacon croccante, cetriolini, pomodoro, lattuga e salsa speciale Menk’s.',
  },
  'mb-7': {
    name: 'Smoky BBQ Crispy Onion',
    badge: 'BBQ',
    description:
      'Burger alla piastra con salsa BBQ intensa, cipolla croccante dorata, cetriolini, pomodoro fresco e lattuga su pane al sesamo.',
  },
  'mb-8': {
    name: 'Box Chicken Tenders & Fries',
    badge: 'Tenders',
    description:
      'Filetti di pollo dorati e croccanti serviti con bicchiere di patatine fritte e tris di salse Menk’s.',
  },
  'mb-9': {
    name: 'Mix Crispy Box',
    badge: 'Da condividere',
    description:
      'Selezione di sfizi fritti croccanti — bocconcini di pollo, bastoncini filanti e crocchette — accompagnati da tre salse.',
  },
  'mb-10': {
    name: 'Patatine Cheddar & Bacon',
    badge: 'Sfizio',
    description:
      'Patatine dorate e croccanti ricoperte di calda crema al cheddar e cubetti di bacon croccante.',
  },
  'mb-11': {
    name: 'Menù Studenti Combo',
    badge: 'Combo',
    description:
      'Doppio burger a tre piani con cheddar, bacon e salsa BBQ, accompagnato da patatine Menk’s e bibita in lattina.',
  },
  'mb-12': {
    name: 'Bibita in Lattina',
    badge: 'Fresca',
    description:
      'Lattina ghiacciata (Coca-Cola, Coca-Cola Zero, Fanta, Sprite). Chiedi i gusti disponibili al team.',
  },
  'mb-13': {
    name: 'Birra',
    badge: 'Bevande',
    description:
      'Birra fresca per accompagnare il tuo burger o i tenders. Chiedi le etichette disponibili al team.',
  },
};

const SEED_EN_TRANSLATIONS: Record<string, SeedTranslation> = {
  'mb-1': {
    name: 'Menk’s Classic',
    badge: 'Classic',
    description:
      'Soft sesame bun, juicy artisanal beef patty, melted cheese sauce, crisp lettuce, fresh tomato, and pickles.',
  },
  'mb-2': {
    name: 'Bacon Classic & Fries',
    badge: 'With fries',
    description:
      'Sesame bun, grilled beef patty, crispy bacon, creamy white sauce, tomato, lettuce, and a Menk’s cup of fries.',
  },
  'mb-3': {
    name: 'Crispy Chicken BBQ',
    badge: 'Chicken',
    description:
      'Crispy breaded chicken fillet, smoky BBQ sauce, fresh lettuce, tomato, and pickles on a sesame bun.',
  },
  'mb-4': {
    name: 'Toscano Multigrain & Wedges',
    badge: 'Toscano',
    description:
      'Rustic multigrain seeded bun, grilled patty, melted cheese, creamy house sauce, and seasoned potato wedges.',
  },
  'mb-5': {
    name: 'Rustic Toscano',
    badge: 'Multigrain',
    description:
      'Seeded multigrain bun, seared beef patty, melted cheddar, fresh tomato, crisp lettuce, and creamy mayo.',
  },
  'mb-6': {
    name: 'Double Bacon Cheddar',
    badge: 'Double',
    description:
      'Double beef patties, melted cheddar, crispy bacon strips, pickles, tomato, lettuce, and signature Menk’s burger sauce.',
  },
  'mb-7': {
    name: 'Smoky BBQ Crispy Onion',
    badge: 'BBQ',
    description:
      'Grilled burger glazed with rich BBQ sauce, golden crispy onions, thick pickles, tomato, and fresh lettuce on a sesame bun.',
  },
  'mb-8': {
    name: 'Chicken Tenders Box & Fries',
    badge: 'Tenders',
    description:
      'Golden crispy breaded chicken tenders served with a cup of French fries and three Menk’s dipping sauces.',
  },
  'mb-9': {
    name: 'Mix Crispy Box',
    badge: 'Shareable',
    description:
      'Assorted crispy fried favorites — chicken bites, mozzarella sticks, and breaded croquettes — served with three dipping sauces.',
  },
  'mb-10': {
    name: 'Cheddar & Bacon Fries',
    badge: 'Loaded',
    description:
      'Golden French fries topped with warm melted cheddar cheese sauce and crispy bacon bits.',
  },
  'mb-11': {
    name: 'Student Combo Menu',
    badge: 'Combo',
    description:
      'Double-decker burger with cheddar, crispy bacon, and BBQ sauce, paired with Menk’s fries and a canned soft drink.',
  },
  'mb-12': {
    name: 'Canned Soft Drink',
    badge: 'Chilled',
    description:
      'Ice-cold can (Coca-Cola, Coca-Cola Zero, Fanta, Sprite). Ask our team about available flavors.',
  },
  'mb-13': {
    name: 'Beer',
    badge: 'Drinks',
    description:
      'Cold beer to pair with your burger or tenders. Ask our team about available labels.',
  },
};

/**
 * Returns localized display fields for seed products in Italian or English,
 * while preserving any custom edits made by the owner in Admin.
 */
export function getLocalizedProduct(
  product: Product,
  locale: Locale,
  seedMap: Record<string, Product>
): { name: string; badge: string; description: string } {
  const localizedSeed =
    locale === 'it'
      ? SEED_IT_TRANSLATIONS[product.id]
      : SEED_EN_TRANSLATIONS[product.id];
  const baseSeed = seedMap[product.id];

  if (!localizedSeed || !baseSeed) {
    return {
      name: product.name,
      badge: product.badge,
      description: product.description,
    };
  }

  return {
    name: product.name === baseSeed.name ? localizedSeed.name : product.name,
    badge: product.badge === baseSeed.badge ? localizedSeed.badge : product.badge,
    description:
      product.description === baseSeed.description
        ? localizedSeed.description
        : product.description,
  };
}

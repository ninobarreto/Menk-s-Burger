import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_CUSTOMER,
  normalizeProductCategory,
  normalizeProductImage,
  normalizeTableNumber,
  SEED_CATALOG,
} from '../data/catalog';
import {
  compressImageForFirestore,
  db,
  handleFirestoreError,
  OperationType,
  sanitizeFirestoreId,
} from '../firebase';
import type {
  CartItem,
  Currency,
  CustomerInfo,
  OrderRecord,
  PayPalConfig,
  Product,
} from '../types';
import {
  extractHostedButtonId,
  getDefaultPayPalConfig,
  sanitizePayPalUrl,
} from '../utils/paypal';

const STORAGE_KEYS = {
  catalog: 'menks_catalog_v2',
  cart: 'menks_cart',
  customer: 'menks_customer',
  orders: 'menks_orders',
  paypal: 'menks_paypal_config_v1',
  currency: 'menks_currency_v1',
} as const;

interface PublicTableDoc {
  tableId: string;
  tableNumber: string;
  occupied: boolean;
  activeOrderId: string;
  updatedAt: string;
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    return parsed ?? structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function readLocalCatalogRaw(): Product[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.catalog);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed.map((item: Partial<Product>, idx: number) => ({
      id: sanitizeFirestoreId(String(item.id ?? `prod-${idx + 1}`), 'prod'),
      name: String(item.name ?? 'Item').trim().slice(0, 100) || 'Item',
      category: normalizeProductCategory(String(item.category ?? 'Classica')),
      badge: String(item.badge ?? '').trim().slice(0, 40),
      description: String(item.description ?? '').trim().slice(0, 300),
      image: normalizeProductImage(String(item.image ?? '')),
      price:
        typeof item.price === 'number' && Number.isFinite(item.price) && item.price > 0
          ? Math.min(10000, Math.round(item.price * 100) / 100)
          : null,
    }));
  } catch {
    return null;
  }
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.trim()) {
    return value;
  }
  return new Date().toISOString();
}

function toSafeTableNumber(raw: string): string {
  const normalized = normalizeTableNumber(raw);
  return normalized.replace(/[^a-zA-Z0-9_\- ]/g, '').trim().slice(0, 24);
}

interface UseMenksStoreOptions {
  authReady: boolean;
  isOwner: boolean;
  onAutoSynced?: (count: number) => void;
}

export function useMenksStore({
  authReady,
  isOwner,
  onAutoSynced,
}: UseMenksStoreOptions) {
  // Capture pre-existing local catalog snapshot (e.g., items edited in this browser before Firestore was connected)
  const initialLocalSnapshotRef = useRef<Product[] | null>(readLocalCatalogRaw());
  const autoSyncedRef = useRef(false);
  const syncingRef = useRef(false);

  const [cloudProducts, setCloudProducts] = useState<Product[] | null>(null);
  const [cloudLoaded, setCloudLoaded] = useState(false);
  const [catalogInitialized, setCatalogInitialized] = useState(false);
  const [syncingCloud, setSyncingCloud] = useState(false);
  const [syncProgress, setSyncProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);

  const [localFallbackCatalog, setLocalFallbackCatalog] = useState<Product[]>(() => {
    const local = initialLocalSnapshotRef.current;
    if (local && local.length > 0) return local;
    return structuredClone(SEED_CATALOG);
  });

  const [currency, setCurrencyState] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.currency);
      if (saved === 'EUR' || saved === 'USD') return saved;
    } catch {
      // Ignore storage read errors
    }
    return 'EUR';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = readStorage<CartItem[]>(STORAGE_KEYS.cart, []);
    return Array.isArray(stored) ? stored : [];
  });

  const [customer, setCustomer] = useState<CustomerInfo>(() => ({
    ...DEFAULT_CUSTOMER,
    ...readStorage<Partial<CustomerInfo>>(STORAGE_KEYS.customer, DEFAULT_CUSTOMER),
  }));

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [publicTables, setPublicTables] = useState<PublicTableDoc[]>([]);

  const [paypalConfig, setPaypalConfig] = useState<PayPalConfig>(() => {
    const fallback = getDefaultPayPalConfig();
    const stored = readStorage<Partial<PayPalConfig>>(STORAGE_KEYS.paypal, fallback);
    const storedButtonId = extractHostedButtonId(String(stored.hostedButtonId ?? ''));
    const storedUrl = sanitizePayPalUrl(String(stored.paymentUrl ?? '')) ?? '';
    return {
      hostedButtonId: storedButtonId || fallback.hostedButtonId,
      paymentUrl: storedUrl || fallback.paymentUrl,
    };
  });

  // 1. Live Firestore subscription: Public Menu Catalog (/products)
  useEffect(() => {
    const productsPath = 'products';
    const q = query(
      collection(db, productsPath),
      orderBy('sortOrder', 'asc'),
      limit(200)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: Product[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: snap.id,
            name: String(data.name ?? ''),
            category: normalizeProductCategory(String(data.category ?? 'Classica')),
            badge: String(data.badge ?? ''),
            description: String(data.description ?? ''),
            image: normalizeProductImage(String(data.image ?? '')),
            price:
              typeof data.price === 'number' && data.price > 0 ? data.price : null,
          };
        });
        setCloudProducts(docs);
        setCloudLoaded(true);
        if (docs.length > 0) {
          setCatalogInitialized(true);
          try {
            localStorage.setItem(STORAGE_KEYS.catalog, JSON.stringify(docs));
          } catch {
            // Ignore local cache quota errors
          }
        }
      },
      (error) => {
        console.error('Products listener error:', error);
        setCloudLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  // 2. Live Firestore subscription: Store Settings (/settings/store)
  useEffect(() => {
    const settingsRef = doc(db, 'settings', 'store');
    const unsubscribe = onSnapshot(
      settingsRef,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        const fallback = getDefaultPayPalConfig();
        const nextButtonId =
          extractHostedButtonId(String(data.paypalHostedButtonId ?? '')) ||
          fallback.hostedButtonId;
        const nextUrl =
          sanitizePayPalUrl(String(data.paypalPaymentUrl ?? '')) ??
          fallback.paymentUrl;
        setPaypalConfig({
          hostedButtonId: nextButtonId,
          paymentUrl: nextUrl,
        });
        if (data.currency === 'EUR' || data.currency === 'USD') {
          setCurrencyState(data.currency);
          try {
            localStorage.setItem(STORAGE_KEYS.currency, data.currency);
          } catch {
            // Ignore storage errors
          }
        }
        if (typeof data.catalogInitialized === 'boolean') {
          setCatalogInitialized(data.catalogInitialized);
        }
      },
      (error) => {
        console.error('Settings listener error:', error);
      }
    );
    return unsubscribe;
  }, []);

  // 3. Live Firestore subscription: Public Non-PII Table Occupancy (/tables)
  useEffect(() => {
    const tablesPath = 'tables';
    const q = query(collection(db, tablesPath), limit(100));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: PublicTableDoc[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            tableId: snap.id,
            tableNumber: normalizeTableNumber(String(data.tableNumber ?? snap.id)),
            occupied: Boolean(data.occupied),
            activeOrderId: String(data.activeOrderId ?? ''),
            updatedAt: timestampToIso(data.updatedAt),
          };
        });
        setPublicTables(list);
      },
      (error) => {
        console.error('Tables listener error:', error);
      }
    );
    return unsubscribe;
  }, []);

  // 4. Admin-only Live Firestore subscription: Full Orders (/orders)
  useEffect(() => {
    if (!authReady || !isOwner) {
      setOrders([]);
      return;
    }

    const ordersPath = 'orders';
    const q = query(
      collection(db, ordersPath),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: OrderRecord[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: snap.id,
            protocol: String(data.protocol ?? snap.id),
            createdAt: timestampToIso(data.createdAt),
            dateKey: String(data.dateKey ?? ''),
            mode:
              data.mode === 'mesa' || data.mode === 'delivery'
                ? data.mode
                : 'retirada',
            tableNumber: String(data.tableNumber ?? ''),
            customerName: String(data.customerName ?? ''),
            customerPhone: String(data.customerPhone ?? ''),
            customerEmail: String(data.customerEmail ?? ''),
            address: String(data.address ?? ''),
            notes: String(data.notes ?? ''),
            items: Array.isArray(data.items) ? data.items : [],
            total: Number(data.total) || 0,
            paymentMethod: data.paymentMethod === 'mesa' ? 'mesa' : 'paypal',
            paymentStatus: data.paymentStatus === 'pago' ? 'pago' : 'pendente',
            paidAt: typeof data.paidAt === 'string' ? data.paidAt : null,
          };
        });
        setOrders(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, ordersPath);
      }
    );
    return unsubscribe;
  }, [authReady, isOwner]);

  // Active catalog: use cloud products once cloud has products (or was explicitly initialized);
  // before first cloud sync, display local/starter catalog so no unsynced local work vanishes.
  const catalog = useMemo(() => {
    if (cloudProducts && (cloudProducts.length > 0 || catalogInitialized)) {
      return cloudProducts;
    }
    return localFallbackCatalog;
  }, [cloudProducts, catalogInitialized, localFallbackCatalog]);

  const localUnsyncedProducts = useMemo(() => {
    const localSnapshot = initialLocalSnapshotRef.current;
    if (!localSnapshot || localSnapshot.length === 0) return [];
    if (!cloudProducts || cloudProducts.length === 0) {
      return localSnapshot;
    }
    const cloudIds = new Set(cloudProducts.map((p) => p.id));
    const hasMissingLocal =
      localSnapshot.length > cloudProducts.length ||
      localSnapshot.some((p) => !cloudIds.has(p.id));
    return hasMissingLocal ? localSnapshot : [];
  }, [cloudProducts]);

  // Normalize cart whenever catalog changes (removes deleted or unpriced items)
  const normalizedCart = useMemo(() => {
    return cart
      .filter((entry) => {
        const prod = catalog.find((p) => p.id === entry.id);
        return Boolean(prod && typeof prod.price === 'number' && prod.price > 0);
      })
      .map((entry) => ({
        ...entry,
        qty: Math.max(1, Math.floor(Number(entry.qty) || 1)),
      }));
  }, [cart, catalog]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(normalizedCart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [normalizedCart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customer, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.paypal, JSON.stringify(paypalConfig));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [paypalConfig]);

  const cartCount = useMemo(
    () => normalizedCart.reduce((sum, item) => sum + item.qty, 0),
    [normalizedCart]
  );

  const cartTotal = useMemo(() => {
    return normalizedCart.reduce((sum, item) => {
      const prod = catalog.find((p) => p.id === item.id);
      return sum + (Number(prod?.price) || 0) * item.qty;
    }, 0);
  }, [normalizedCart, catalog]);

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const prod = catalog.find((p) => p.id === productId);
      if (!prod || !prod.price || prod.price <= 0) return false;
      const safeQty = Math.max(1, Math.floor(qty));
      setCart((prev) => {
        const existing = prev.find((c) => c.id === productId);
        if (existing) {
          return prev.map((c) =>
            c.id === productId ? { ...c, qty: c.qty + safeQty } : c
          );
        }
        return [...prev, { id: productId, qty: safeQty }];
      });
      return true;
    },
    [catalog]
  );

  const changeCartQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === productId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const writeStoreSettings = useCallback(
    async (patch: {
      paypalHostedButtonId?: string;
      paypalPaymentUrl?: string;
      currency?: Currency;
      catalogInitialized?: boolean;
    }) => {
      const path = 'settings/store';
      try {
        await setDoc(doc(db, 'settings', 'store'), {
          paypalHostedButtonId: (
            patch.paypalHostedButtonId ?? paypalConfig.hostedButtonId
          ).slice(0, 64),
          paypalPaymentUrl: (
            patch.paypalPaymentUrl ?? paypalConfig.paymentUrl
          ).slice(0, 300),
          currency: patch.currency ?? currency,
          catalogInitialized: patch.catalogInitialized ?? catalogInitialized,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [paypalConfig, currency, catalogInitialized]
  );

  const batchUploadProducts = useCallback(
    async (items: Product[], replaceExisting: boolean) => {
      if (syncingRef.current) return items.length;
      syncingRef.current = true;
      setSyncingCloud(true);
      setSyncProgress({ done: 0, total: items.length });
      try {
        const usedIds = new Set<string>();
        const prepared: Array<{
          safeId: string;
          payload: {
            id: string;
            name: string;
            category: Product['category'];
            badge: string;
            description: string;
            image: string;
            price: number | null;
            sortOrder: number;
            updatedAt: ReturnType<typeof serverTimestamp>;
          };
        }> = [];

        for (let index = 0; index < items.length; index++) {
          const prod = items[index];
          let safeId = sanitizeFirestoreId(prod.id, `prod-${index + 1}`);
          if (usedIds.has(safeId)) {
            safeId = sanitizeFirestoreId(`${safeId}-${index + 1}`, `prod-${index + 1}`);
          }
          usedIds.add(safeId);

          const safeImage = await compressImageForFirestore(
            normalizeProductImage(prod.image || '/assets/menks/logo.jpg')
          );
          const safePrice =
            typeof prod.price === 'number' &&
            Number.isFinite(prod.price) &&
            prod.price > 0
              ? Math.min(10000, Math.round(prod.price * 100) / 100)
              : null;

          prepared.push({
            safeId,
            payload: {
              id: safeId,
              name: (prod.name || '').trim().slice(0, 100) || 'Item',
              category: normalizeProductCategory(String(prod.category)),
              badge: (prod.badge || '').trim().slice(0, 40),
              description: (prod.description || '').trim().slice(0, 300),
              image: safeImage,
              price: safePrice,
              sortOrder: index,
              updatedAt: serverTimestamp(),
            },
          });
        }

        if (replaceExisting) {
          const existingSnap = await getDocs(
            query(collection(db, 'products'), limit(200))
          );
          const keepIds = new Set(prepared.map((p) => p.safeId));
          const toDelete = existingSnap.docs.filter((d) => !keepIds.has(d.id));
          for (let i = 0; i < toDelete.length; i += 25) {
            const deleteBatch = writeBatch(db);
            for (const d of toDelete.slice(i, i + 25)) {
              deleteBatch.delete(d.ref);
            }
            await deleteBatch.commit();
          }
        }

        // Upload in small 4-doc batches so multiple base64 photos never exceed Firestore's 10 MiB request cap
        let uploadedCount = 0;
        for (let i = 0; i < prepared.length; i += 4) {
          const chunk = prepared.slice(i, i + 4);
          const batch = writeBatch(db);
          for (const entry of chunk) {
            batch.set(doc(db, 'products', entry.safeId), entry.payload);
          }
          await batch.commit();
          uploadedCount += chunk.length;
          setSyncProgress({ done: uploadedCount, total: prepared.length });
        }

        await writeStoreSettings({ catalogInitialized: true });
        initialLocalSnapshotRef.current = null;
        return prepared.length;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'products');
      } finally {
        syncingRef.current = false;
        setSyncingCloud(false);
        setSyncProgress(null);
      }
    },
    [writeStoreSettings]
  );

  const syncLocalCatalogToCloud = useCallback(async () => {
    const source =
      localUnsyncedProducts.length > 0 ? localUnsyncedProducts : catalog;
    return batchUploadProducts(source, false);
  }, [batchUploadProducts, catalog, localUnsyncedProducts]);

  // Automatically publish unsynced local catalog to Firestore as soon as the owner signs in
  useEffect(() => {
    if (
      !authReady ||
      !isOwner ||
      !cloudLoaded ||
      syncingCloud ||
      autoSyncedRef.current
    ) {
      return;
    }
    const cloudCount = cloudProducts?.length ?? 0;
    if (cloudCount === 0 && localUnsyncedProducts.length > 0) {
      autoSyncedRef.current = true;
      void batchUploadProducts(localUnsyncedProducts, false)
        .then((count) => {
          onAutoSynced?.(count);
        })
        .catch(() => {
          autoSyncedRef.current = false;
        });
    }
  }, [
    authReady,
    batchUploadProducts,
    cloudLoaded,
    cloudProducts,
    isOwner,
    localUnsyncedProducts,
    onAutoSynced,
    syncingCloud,
  ]);

  const saveProduct = useCallback(
    async (product: Product) => {
      const safeId = sanitizeFirestoreId(product.id, 'prod');
      const existingIndex = catalog.findIndex((p) => p.id === safeId);

      // If Firestore hasn't been initialized yet, upload the entire active catalog + this edit so nothing disappears!
      if (!catalogInitialized && (!cloudProducts || cloudProducts.length === 0)) {
        const merged =
          existingIndex >= 0
            ? catalog.map((p) => (p.id === safeId ? { ...product, id: safeId } : p))
            : [...catalog, { ...product, id: safeId }];
        await batchUploadProducts(merged, false);
        return;
      }

      const sortOrder = existingIndex >= 0 ? existingIndex : catalog.length;
      const safeImage = await compressImageForFirestore(
        normalizeProductImage(product.image || '/assets/menks/logo.jpg')
      );
      const safePrice =
        typeof product.price === 'number' &&
        Number.isFinite(product.price) &&
        product.price > 0
          ? Math.min(10000, Math.round(product.price * 100) / 100)
          : null;

      const payload = {
        id: safeId,
        name: product.name.trim().slice(0, 100),
        category: normalizeProductCategory(String(product.category)),
        badge: (product.badge || '').trim().slice(0, 40),
        description: (product.description || '').trim().slice(0, 300),
        image: safeImage,
        price: safePrice,
        sortOrder,
        updatedAt: serverTimestamp(),
      };

      const path = `products/${safeId}`;
      try {
        await setDoc(doc(db, 'products', safeId), payload);
        if (!catalogInitialized) {
          await writeStoreSettings({ catalogInitialized: true });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [batchUploadProducts, catalog, catalogInitialized, cloudProducts, writeStoreSettings]
  );

  const deleteProduct = useCallback(
    async (productId: string) => {
      const safeId = sanitizeFirestoreId(productId, 'prod');
      setCart((prev) => prev.filter((c) => c.id !== safeId));

      if (!catalogInitialized && (!cloudProducts || cloudProducts.length === 0)) {
        const remaining = catalog.filter((p) => p.id !== safeId);
        setLocalFallbackCatalog(remaining);
        await batchUploadProducts(remaining, true);
        return;
      }

      const path = `products/${safeId}`;
      try {
        await deleteDoc(doc(db, 'products', safeId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [batchUploadProducts, catalog, catalogInitialized, cloudProducts]
  );

  const restoreCatalog = useCallback(async () => {
    setCart([]);
    await batchUploadProducts(structuredClone(SEED_CATALOG), true);
  }, [batchUploadProducts]);

  const updateCustomer = useCallback((patch: Partial<CustomerInfo>) => {
    setCustomer((prev) => ({ ...prev, ...patch }));
  }, []);

  const recordOrder = useCallback(async (order: OrderRecord) => {
    const safeOrderId = sanitizeFirestoreId(order.protocol || order.id, 'MNK');
    const safeTable = toSafeTableNumber(order.tableNumber);
    const safeItems = order.items.slice(0, 50).map((item) => ({
      productId: sanitizeFirestoreId(item.productId || 'item', 'item'),
      name: item.name.trim().slice(0, 100) || 'Item',
      category: normalizeProductCategory(String(item.category)),
      qty: Math.min(99, Math.max(1, Math.floor(Number(item.qty) || 1))),
      unitPrice: Math.min(10000, Math.max(0.01, Number(item.unitPrice) || 0.01)),
      lineTotal: Math.min(100000, Math.max(0.01, Number(item.lineTotal) || 0.01)),
    }));

    const orderPayload = {
      id: safeOrderId,
      protocol: order.protocol.trim().slice(0, 64) || safeOrderId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      dateKey: order.dateKey.slice(0, 10),
      mode: order.mode,
      tableNumber: order.mode === 'mesa' ? safeTable : '',
      customerName: order.customerName.trim().slice(0, 100) || 'Cliente',
      customerPhone: order.customerPhone.trim().slice(0, 30),
      customerEmail: order.customerEmail.trim().slice(0, 120),
      address: order.address.trim().slice(0, 250),
      notes: order.notes.trim().slice(0, 500),
      items: safeItems,
      total: Math.min(100000, Math.max(0.01, Math.round(order.total * 100) / 100)),
      paymentMethod: order.mode === 'mesa' ? 'mesa' : 'paypal',
      paymentStatus: 'pendente',
      paidAt: null,
    };

    const batch = writeBatch(db);
    batch.set(doc(db, 'orders', safeOrderId), orderPayload);

    if (order.mode === 'mesa' && safeTable) {
      const tableDocId = sanitizeFirestoreId(safeTable, 'tbl');
      batch.set(doc(db, 'tables', tableDocId), {
        tableNumber: safeTable,
        occupied: true,
        activeOrderId: safeOrderId,
        updatedAt: serverTimestamp(),
      });
    }

    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `orders/${safeOrderId}`);
    }
  }, []);

  const toggleOrderPaid = useCallback(
    async (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;
      const nextPaid = target.paymentStatus !== 'pago';
      const path = `orders/${orderId}`;
      try {
        await updateDoc(doc(db, 'orders', orderId), {
          paymentStatus: nextPaid ? 'pago' : 'pendente',
          paidAt: nextPaid ? new Date().toISOString() : null,
          updatedAt: serverTimestamp(),
        });

        if (target.mode === 'mesa' && target.tableNumber) {
          const safeTable = toSafeTableNumber(target.tableNumber);
          if (safeTable) {
            const tableDocId = sanitizeFirestoreId(safeTable, 'tbl');
            const otherPendingOnTable = orders.some(
              (o) =>
                o.id !== orderId &&
                o.mode === 'mesa' &&
                o.paymentStatus === 'pendente' &&
                toSafeTableNumber(o.tableNumber) === safeTable
            );
            const stillOccupied = !nextPaid || otherPendingOnTable;
            await setDoc(doc(db, 'tables', tableDocId), {
              tableNumber: safeTable,
              occupied: stillOccupied,
              activeOrderId: stillOccupied ? orderId : '',
              updatedAt: serverTimestamp(),
            });
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [orders]
  );

  const occupiedTables = useMemo(() => {
    const map: Record<
      string,
      {
        tableNumber: string;
        total: number;
        orderCount: number;
        customerName: string;
        openedAt: string;
        orderIds: string[];
      }
    > = {};

    // Start from public non-PII /tables occupancy (works for both guests and owner)
    for (const tbl of publicTables) {
      if (!tbl.occupied || !tbl.tableNumber) continue;
      map[tbl.tableNumber] = {
        tableNumber: tbl.tableNumber,
        total: 0,
        orderCount: 1,
        customerName: '',
        openedAt: tbl.updatedAt,
        orderIds: tbl.activeOrderId ? [tbl.activeOrderId] : [],
      };
    }

    // Enrich with full order totals & guest name when owner is signed in
    for (const order of orders) {
      if (order.mode !== 'mesa' || order.paymentStatus !== 'pendente') continue;
      const key = normalizeTableNumber(order.tableNumber);
      if (!key) continue;
      const existing = map[key];
      if (existing && existing.customerName) {
        existing.total += order.total;
        existing.orderCount += 1;
        if (!existing.orderIds.includes(order.id)) {
          existing.orderIds.push(order.id);
        }
      } else {
        map[key] = {
          tableNumber: key,
          total: order.total,
          orderCount: 1,
          customerName: order.customerName,
          openedAt: order.createdAt,
          orderIds: [order.id],
        };
      }
    }
    return map;
  }, [orders, publicTables]);

  const closeTableAccount = useCallback(
    async (tableNumber: string) => {
      const safeTable = toSafeTableNumber(tableNumber);
      if (!safeTable) return;
      const nowIso = new Date().toISOString();
      const tableDocId = sanitizeFirestoreId(safeTable, 'tbl');

      const batch = writeBatch(db);
      for (const order of orders) {
        if (
          order.mode === 'mesa' &&
          order.paymentStatus === 'pendente' &&
          toSafeTableNumber(order.tableNumber) === safeTable
        ) {
          batch.update(doc(db, 'orders', order.id), {
            paymentStatus: 'pago',
            paidAt: nowIso,
            updatedAt: serverTimestamp(),
          });
        }
      }
      batch.set(doc(db, 'tables', tableDocId), {
        tableNumber: safeTable,
        occupied: false,
        activeOrderId: '',
        updatedAt: serverTimestamp(),
      });

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `tables/${tableDocId}`);
      }
    },
    [orders]
  );

  const deleteOrder = useCallback(
    async (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      const path = `orders/${orderId}`;
      try {
        await deleteDoc(doc(db, 'orders', orderId));
        if (target?.mode === 'mesa' && target.tableNumber) {
          const safeTable = toSafeTableNumber(target.tableNumber);
          if (safeTable) {
            const remainingPending = orders.some(
              (o) =>
                o.id !== orderId &&
                o.mode === 'mesa' &&
                o.paymentStatus === 'pendente' &&
                toSafeTableNumber(o.tableNumber) === safeTable
            );
            if (!remainingPending) {
              const tableDocId = sanitizeFirestoreId(safeTable, 'tbl');
              await setDoc(doc(db, 'tables', tableDocId), {
                tableNumber: safeTable,
                occupied: false,
                activeOrderId: '',
                updatedAt: serverTimestamp(),
              });
            }
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [orders]
  );

  const updatePayPalConfig = useCallback(
    async (next: PayPalConfig) => {
      const cleanButtonId = extractHostedButtonId(next.hostedButtonId);
      const cleanUrl = sanitizePayPalUrl(next.paymentUrl) ?? '';
      setPaypalConfig({
        hostedButtonId: cleanButtonId,
        paymentUrl: cleanUrl,
      });
      await writeStoreSettings({
        paypalHostedButtonId: cleanButtonId,
        paypalPaymentUrl: cleanUrl,
      });
    },
    [writeStoreSettings]
  );

  const updateStoreCurrency = useCallback(
    async (next: Currency, persistToCloud: boolean) => {
      setCurrencyState(next);
      try {
        localStorage.setItem(STORAGE_KEYS.currency, next);
      } catch {
        // Ignore storage write errors
      }
      if (persistToCloud && isOwner) {
        await writeStoreSettings({ currency: next });
      }
    },
    [isOwner, writeStoreSettings]
  );

  return {
    catalog,
    cloudLoaded,
    cloudProductCount: cloudProducts?.length ?? 0,
    localUnsyncedCount: localUnsyncedProducts.length,
    syncingCloud,
    syncProgress,
    currency,
    cart: normalizedCart,
    customer,
    orders,
    paypalConfig,
    occupiedTables,
    cartCount,
    cartTotal,
    addToCart,
    changeCartQty,
    removeFromCart,
    clearCart,
    saveProduct,
    deleteProduct,
    restoreCatalog,
    syncLocalCatalogToCloud,
    updateCustomer,
    recordOrder,
    toggleOrderPaid,
    closeTableAccount,
    deleteOrder,
    updatePayPalConfig,
    updateStoreCurrency,
  };
}

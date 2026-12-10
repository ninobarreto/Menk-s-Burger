import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import { AdminModal } from './components/AdminModal';
import { CartDrawer } from './components/CartDrawer';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingActions } from './components/FloatingActions';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { MenuSection } from './components/MenuSection';
import { OwnerLoginModal } from './components/OwnerLoginModal';
import { StoryAndReviewsSection } from './components/StoryAndReviewsSection';
import { SEED_CATALOG_MAP } from './data/catalog';
import { auth, checkIsAdminUser, googleProvider } from './firebase';
import { useMenksStore } from './hooks/useMenksStore';
import { getLocalizedProduct, TRANSLATIONS } from './i18n/translations';
import type { Currency, Locale, OrderRecord, Product, ToastMessage } from './types';

type PendingConfirm =
  | { kind: 'delete'; product: Product }
  | { kind: 'restore' }
  | { kind: 'deleteOrder'; order: OrderRecord }
  | null;

const LOCALE_STORAGE_KEY = 'menks_locale_v3';

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'it' || saved === 'en') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'it';
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isOwner, setIsOwner] = useState(false);

  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const pendingSyncAfterLoginRef = useRef(false);

  const t = TRANSLATIONS[locale];

  const notify = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'info') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3500);
    },
    []
  );

  const handleAutoSynced = useCallback(
    (count: number) => {
      notify(t.admin.toastLocalSynced(count), 'success');
    },
    [notify, t.admin]
  );

  const {
    catalog,
    cloudLoaded,
    cloudProductCount,
    localUnsyncedCount,
    syncingCloud,
    syncProgress,
    currency,
    cart,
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
  } = useMenksStore({ authReady, isOwner, onAutoSynced: handleAutoSynced });

  // Subscribe to Firebase Auth state (including redirect sign-in result) and verify admin permissions
  useEffect(() => {
    let active = true;
    void getRedirectResult(auth).catch(() => {
      // Ignore redirect errors if not coming from a redirect flow
    });
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      if (!user) {
        setIsOwner(false);
        setAuthReady(true);
        return;
      }
      void checkIsAdminUser(user).then((adminOk) => {
        if (!active) return;
        setIsOwner(adminOk);
        setAuthReady(true);
      });
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === 'it' ? 'it' : 'en';
  }, [locale]);

  const handleChangeLocale = useCallback((next: Locale) => {
    setLocale(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const handleChangeCurrency = useCallback(
    (next: Currency, persistToCloud = false) => {
      void updateStoreCurrency(next, persistToCloud);
    },
    [updateStoreCurrency]
  );

  // Lock body scroll when any overlay is active
  useEffect(() => {
    const locked =
      cartOpen || adminOpen || loginOpen || Boolean(pendingConfirm);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen, adminOpen, loginOpen, pendingConfirm]);

  const handleOpenAdmin = useCallback(
    (productId?: string) => {
      if (!isOwner) {
        setCartOpen(false);
        setLoginOpen(true);
        return;
      }
      setCartOpen(false);
      setEditingProductId(productId ?? null);
      setAdminOpen(true);
    },
    [isOwner]
  );

  const clearAdminHash = useCallback(() => {
    if (window.location.hash.toLowerCase() === '#admin') {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleOpenOwnerArea = useCallback(() => {
    setCartOpen(false);
    if (isOwner) {
      setEditingProductId(null);
      setAdminOpen(true);
    } else {
      setLoginOpen(true);
    }
  }, [isOwner]);

  // Open owner login (or admin panel if already logged in) via #admin hash or Alt+Shift+A
  useEffect(() => {
    const checkAdminHash = () => {
      if (window.location.hash.toLowerCase() === '#admin') {
        handleOpenOwnerArea();
      }
    };
    const handleShortcut = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleOpenOwnerArea();
      }
    };
    checkAdminHash();
    window.addEventListener('hashchange', checkAdminHash);
    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('hashchange', checkAdminHash);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, [handleOpenOwnerArea]);

  const handleSyncLocalToCloud = useCallback(async () => {
    try {
      const count = await syncLocalCatalogToCloud();
      notify(t.admin.toastLocalSynced(count), 'success');
    } catch {
      notify(t.admin.toastSaveError, 'error');
    }
  }, [notify, syncLocalCatalogToCloud, t.admin]);

  const handleGoogleSignIn = useCallback(async (): Promise<
    'ok' | 'unauthorized' | 'unauthorized-domain' | 'cancelled' | 'error'
  > => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const adminOk = await checkIsAdminUser(cred.user);
      if (!adminOk) {
        setIsOwner(false);
        return 'unauthorized';
      }
      setIsOwner(true);
      setLoginOpen(false);
      setEditingProductId(null);
      if (pendingSyncAfterLoginRef.current) {
        pendingSyncAfterLoginRef.current = false;
        void handleSyncLocalToCloud();
      } else {
        setAdminOpen(true);
      }
      notify(t.ownerAuth.toastLoggedIn, 'success');
      return 'ok';
    } catch (error) {
      const code =
        typeof error === 'object' && error && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        return 'cancelled';
      }
      if (code === 'auth/unauthorized-domain') {
        return 'unauthorized-domain';
      }
      if (code === 'auth/popup-blocked') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return 'ok';
        } catch {
          return 'error';
        }
      }
      return 'error';
    }
  }, [handleSyncLocalToCloud, notify, t.ownerAuth.toastLoggedIn]);

  const handleQuickSyncLocalToCloud = useCallback(() => {
    if (isOwner) {
      void handleSyncLocalToCloud();
      return;
    }
    pendingSyncAfterLoginRef.current = true;
    setCartOpen(false);
    setLoginOpen(true);
  }, [handleSyncLocalToCloud, isOwner]);

  const handleOwnerLogout = useCallback(async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
    setIsOwner(false);
    setAdminOpen(false);
    setEditingProductId(null);
    clearAdminHash();
    notify(t.ownerAuth.toastLoggedOut, 'info');
  }, [clearAdminHash, notify, t.ownerAuth.toastLoggedOut]);

  const handleToggleOrderPaid = useCallback(
    (order: OrderRecord) => {
      void toggleOrderPaid(order.id).then(() => {
        if (order.paymentStatus === 'pago') {
          notify(t.cashier.toastReopened(order.protocol), 'info');
        } else {
          notify(t.cashier.toastMarkedPaid(order.protocol), 'success');
        }
      });
    },
    [notify, t.cashier, toggleOrderPaid]
  );

  const handleCloseTable = useCallback(
    (tableNumber: string) => {
      void closeTableAccount(tableNumber).then(() => {
        notify(t.cashier.toastTableClosed(tableNumber), 'success');
      });
    },
    [closeTableAccount, notify, t.cashier]
  );

  const handleOpenCart = useCallback(() => {
    setAdminOpen(false);
    setLoginOpen(false);
    setCartOpen(true);
  }, []);

  const handleAddToCart = useCallback(
    (productId: string, qty: number) => {
      const ok = addToCart(productId, qty);
      if (ok) {
        const prod = catalog.find((p) => p.id === productId);
        if (prod) {
          const localizedName = getLocalizedProduct(
            prod,
            locale,
            SEED_CATALOG_MAP
          ).name;
          notify(t.toasts.addedToCart(qty, localizedName), 'success');
        }
      }
    },
    [addToCart, catalog, locale, notify, t.toasts]
  );

  const handleConfirmAction = async () => {
    if (!pendingConfirm) return;
    const action = pendingConfirm;
    setPendingConfirm(null);
    if (action.kind === 'delete') {
      const localizedName = getLocalizedProduct(
        action.product,
        locale,
        SEED_CATALOG_MAP
      ).name;
      await deleteProduct(action.product.id);
      notify(t.toasts.removedProduct(localizedName), 'info');
    } else if (action.kind === 'restore') {
      await restoreCatalog();
      notify(t.toasts.restoredCatalog, 'success');
    } else if (action.kind === 'deleteOrder') {
      await deleteOrder(action.order.id);
      notify(t.cashier.toastOrderDeleted(action.order.protocol), 'info');
    }
  };

  return (
    <div className="min-h-screen bg-[#171514] text-[#f8f4ec]">
      <Header
        cartCount={cartCount}
        locale={locale}
        currency={currency}
        t={t.nav}
        onChangeLocale={handleChangeLocale}
        onChangeCurrency={(next) => handleChangeCurrency(next, false)}
        onOpenCart={handleOpenCart}
      />

      <main>
        <HeroSection t={t.hero} />
        <MenuSection
          catalog={catalog}
          locale={locale}
          currency={currency}
          isOwner={isOwner}
          cloudLoaded={cloudLoaded}
          cloudProductCount={cloudProductCount}
          localUnsyncedCount={localUnsyncedCount}
          syncingCloud={syncingCloud}
          syncProgress={syncProgress}
          t={t.menu}
          onAddToCart={handleAddToCart}
          onOpenAdmin={handleOpenAdmin}
          onOwnerLogout={() => void handleOwnerLogout()}
          onQuickSyncLocalToCloud={handleQuickSyncLocalToCloud}
        />
        <HowToOrderSection t={t.steps} />
        <StoryAndReviewsSection story={t.story} reviews={t.reviews} />
        <ExperienceSection t={t.experience} />
        <LocationAndFooter
          t={t.location}
          isOwner={isOwner}
          onOpenOwnerArea={handleOpenOwnerArea}
        />
      </main>

      <FloatingActions
        t={t.floating}
        locale={locale}
        currency={currency}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={handleOpenCart}
        toasts={toasts}
      />

      <CartDrawer
        open={cartOpen}
        locale={locale}
        currency={currency}
        t={t.cart}
        cart={cart}
        catalog={catalog}
        cartTotal={cartTotal}
        customer={customer}
        paypalConfig={paypalConfig}
        occupiedTables={occupiedTables}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeCartQty}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        onUpdateCustomer={updateCustomer}
        onRecordOrder={recordOrder}
        onNotify={notify}
      />

      <OwnerLoginModal
        open={loginOpen}
        t={t.ownerAuth}
        signedInEmail={authUser?.email ?? null}
        onClose={() => {
          setLoginOpen(false);
          clearAdminHash();
        }}
        onGoogleSignIn={handleGoogleSignIn}
        onSignOut={async () => {
          await signOut(auth);
          setIsOwner(false);
        }}
      />

      <AdminModal
        open={adminOpen && isOwner}
        locale={locale}
        currency={currency}
        onChangeCurrency={(next) => handleChangeCurrency(next, true)}
        t={t.admin}
        menuT={t.menu}
        ownerAuthT={t.ownerAuth}
        cashierT={t.cashier}
        editingProductId={editingProductId}
        catalog={catalog}
        cloudProductCount={cloudProductCount}
        localUnsyncedCount={localUnsyncedCount}
        syncingCloud={syncingCloud}
        syncProgress={syncProgress}
        orders={orders}
        paypalConfig={paypalConfig}
        occupiedTables={occupiedTables}
        onClose={() => {
          setAdminOpen(false);
          setEditingProductId(null);
          clearAdminHash();
        }}
        onSaveProduct={saveProduct}
        onSyncLocalToCloud={handleSyncLocalToCloud}
        onRequestDeleteProduct={(product) =>
          setPendingConfirm({ kind: 'delete', product })
        }
        onRequestRestoreCatalog={() => setPendingConfirm({ kind: 'restore' })}
        onToggleOrderPaid={handleToggleOrderPaid}
        onCloseTable={handleCloseTable}
        onRequestDeleteOrder={(order) =>
          setPendingConfirm({ kind: 'deleteOrder', order })
        }
        onUpdatePayPalConfig={(next) => void updatePayPalConfig(next)}
        onLogout={() => void handleOwnerLogout()}
        onNotify={notify}
      />

      <ConfirmDialog
        open={Boolean(pendingConfirm)}
        title={
          pendingConfirm?.kind === 'delete'
            ? t.confirm.deleteTitle
            : pendingConfirm?.kind === 'deleteOrder'
              ? t.cashier.confirmDeleteOrderTitle
              : t.confirm.restoreTitle
        }
        description={
          pendingConfirm?.kind === 'delete'
            ? t.confirm.deleteDesc(
                getLocalizedProduct(
                  pendingConfirm.product,
                  locale,
                  SEED_CATALOG_MAP
                ).name
              )
            : pendingConfirm?.kind === 'deleteOrder'
              ? t.cashier.confirmDeleteOrderDesc(pendingConfirm.order.protocol)
              : t.confirm.restoreDesc
        }
        confirmLabel={
          pendingConfirm?.kind === 'delete'
            ? t.confirm.deleteConfirm
            : pendingConfirm?.kind === 'deleteOrder'
              ? t.cashier.confirmDeleteOrderAction
              : t.confirm.restoreConfirm
        }
        cancelLabel={t.confirm.cancel}
        closeAria={t.confirm.closeAria}
        destructive={
          pendingConfirm?.kind === 'delete' ||
          pendingConfirm?.kind === 'deleteOrder'
        }
        onConfirm={() => void handleConfirmAction()}
        onCancel={() => setPendingConfirm(null)}
      />
    </div>
  );
}

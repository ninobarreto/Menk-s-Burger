import { useEffect, useState } from 'react';
import { AlertCircle, Lock, LogIn, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface OwnerLoginModalProps {
  open: boolean;
  t: Translations['ownerAuth'];
  signedInEmail: string | null;
  onClose: () => void;
  onGoogleSignIn: () => Promise<
    'ok' | 'unauthorized' | 'unauthorized-domain' | 'cancelled' | 'error'
  >;
  onSignOut: () => Promise<void>;
}

export function OwnerLoginModal({
  open,
  t,
  signedInEmail,
  onClose,
  onGoogleSignIn,
  onSignOut,
}: OwnerLoginModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSubmitting(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSignIn = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const result = await onGoogleSignIn();
      if (result === 'unauthorized') {
        setError(t.invalidCredentials);
      } else if (result === 'unauthorized-domain') {
        setError(t.unauthorizedDomainError(window.location.hostname));
      } else if (result === 'error') {
        setError(t.googleSignInError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="owner-login-title"
        className="relative z-10 w-full max-w-[420px] overflow-hidden rounded-[4px] bg-[#f6f1e8] text-[#211d1a] shadow-2xl"
      >
        <div className="flex items-center justify-between bg-[#171514] px-6 py-4 text-[#f8f4ec]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5a623]/15 text-[#f5a623]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2
              id="owner-login-title"
              className="font-display text-2xl uppercase leading-none tracking-wide"
            >
              {t.modalTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="flex h-9 w-9 items-center justify-center rounded-[3px] text-[#c1b9ae] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-xs leading-relaxed text-[#5c544c]">
            {t.modalSubtitle}
          </p>

          {signedInEmail && (
            <div className="rounded-[2px] border border-[#d6c29d] bg-[#fdf5e6] p-3 text-xs text-[#5c4521]">
              <p className="font-semibold">{signedInEmail}</p>
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="mt-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#a23e1e] hover:underline"
              >
                {t.switchAccount}
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[2px] border border-[#a83b2f] bg-[#a83b2f]/10 p-2.5 text-xs font-semibold text-[#7a2016]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleSignIn()}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-[#f5a623] px-5 text-xs font-extrabold uppercase tracking-[0.07em] text-[#23190e] transition-colors hover:bg-[#ffc34f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitting ? t.signingIn : t.googleSignInButton}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="h-10 w-full rounded-[3px] border border-[#cfc6ba] px-4 text-xs font-extrabold uppercase tracking-[0.07em] text-[#3a332d] transition-colors hover:bg-[#e9e2d7]"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
